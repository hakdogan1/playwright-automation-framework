/**
 * Evidence retention.
 *
 * No test run deletes evidence. `npm run evidence:prune` deletes a run only when it is old enough:
 *   - passed runs: after 7 days,
 *   - failed runs: after 30 days,
 *   - unfinished runs (no run.json, for example a stopped run): 7 days after their start.
 * Always kept: runs with a KEEP file, "milestone", "release" and "security" runs, the newest
 * finished runs, corrupt manifests, symlinks and anything that is not a run folder.
 * Nothing is deleted unless the caller passes `dryRun: false`.
 *
 * Self-contained (node: imports only) so the CLI runs with plain `node`.
 */
import { appendFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, statSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';

export const RUN_CLASSES = ['routine', 'milestone', 'release', 'security', 'unclassified'] as const;
export type RunClass = (typeof RUN_CLASSES)[number];

export const RUN_ID_PATTERN = /^\d{8}T\d{6}Z-[0-9a-f]{6}$/;

/** Runs of these classes are never deleted. */
const PROTECTED_CLASSES: readonly RunClass[] = ['milestone', 'release', 'security'];

export interface RetentionPolicy {
  /** The newest finished runs are always kept. */
  keepNewestRuns: number;
  /** Passed and unfinished runs are kept for this many days. */
  keepPassedDays: number;
  /** Failed runs are kept for this many days. */
  keepFailedDays: number;
}

export const DEFAULT_RETENTION: RetentionPolicy = { keepNewestRuns: 10, keepPassedDays: 7, keepFailedDays: 30 };

export function retentionFromEnv(env: Record<string, string | undefined> = process.env): RetentionPolicy {
  const num = (v: string | undefined, d: number) => (v !== undefined && /^\d+$/.test(v) ? Number(v) : d);
  return {
    keepNewestRuns: num(env.PQF_KEEP_NEWEST_RUNS, DEFAULT_RETENTION.keepNewestRuns),
    keepPassedDays: num(env.PQF_KEEP_PASSED_DAYS, DEFAULT_RETENTION.keepPassedDays),
    keepFailedDays: num(env.PQF_KEEP_FAILED_DAYS, DEFAULT_RETENTION.keepFailedDays),
  };
}

/** Run class from the environment. Anything unknown is "unclassified" (an everyday run). */
export function runClassFromEnv(env: Record<string, string | undefined> = process.env): RunClass {
  const v = env.PQF_RUN_CLASS?.trim().toLowerCase();
  return (RUN_CLASSES as readonly string[]).includes(v ?? '') ? (v as RunClass) : 'unclassified';
}

export interface RunInfo {
  name: string;
  path: string;
  kind: 'run' | 'symlink' | 'not-a-run';
  pinned: boolean;
  manifest: 'ok' | 'missing' | 'corrupt';
  status?: string;
  runClass?: RunClass;
  finishedAt?: number;
}

export interface Decision {
  runId: string;
  action: 'keep' | 'delete';
  reason: string;
}

export function scanRuns(root: string): RunInfo[] {
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .sort()
    .map((name): RunInfo => {
      const path = join(root, name);
      const st = lstatSync(path);
      if (st.isSymbolicLink()) return { name, path, kind: 'symlink', pinned: false, manifest: 'missing' };
      if (!st.isDirectory() || !RUN_ID_PATTERN.test(name)) return { name, path, kind: 'not-a-run', pinned: false, manifest: 'missing' };
      const pinned = existsSync(join(path, 'KEEP'));
      const manifestPath = join(path, 'run.json');
      if (!existsSync(manifestPath)) return { name, path, kind: 'run', pinned, manifest: 'missing' };
      try {
        const m = JSON.parse(readFileSync(manifestPath, 'utf8')) as { runId?: unknown; status?: unknown; finishedAt?: unknown; retention?: { class?: unknown } };
        const finishedAt = typeof m.finishedAt === 'string' ? Date.parse(m.finishedAt) : NaN;
        const cls = m.retention?.class;
        if (m.runId !== name || typeof m.status !== 'string' || Number.isNaN(finishedAt)) return { name, path, kind: 'run', pinned, manifest: 'corrupt' };
        return {
          name,
          path,
          kind: 'run',
          pinned,
          manifest: 'ok',
          status: m.status,
          runClass: (RUN_CLASSES as readonly unknown[]).includes(cls) ? (cls as RunClass) : 'unclassified',
          finishedAt,
        };
      } catch {
        return { name, path, kind: 'run', pinned, manifest: 'corrupt' };
      }
    });
}

/** Start time from the run ID (YYYYMMDDTHHMMSSZ-hex). An unfinished run has no other date. */
function startedAt(runId: string): number {
  return Date.parse(runId.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z-.*$/, '$1-$2-$3T$4:$5:$6Z'));
}

/** Pure decision for every entry of the evidence root. */
export function decide(runs: readonly RunInfo[], policy: RetentionPolicy, currentRunId: string, now = Date.now()): Decision[] {
  const newest = new Set(
    runs
      .filter((r) => r.kind === 'run' && r.manifest === 'ok' && r.name !== currentRunId)
      .sort((a, b) => (b.finishedAt ?? 0) - (a.finishedAt ?? 0))
      .slice(0, policy.keepNewestRuns)
      .map((r) => r.name),
  );

  return runs.map((r): Decision => {
    const keep = (reason: string): Decision => ({ runId: r.name, action: 'keep', reason });
    const byAge = (label: string, date: number, days: number): Decision => {
      // An unreadable date is never a reason to delete.
      if (Number.isNaN(date)) return keep(`${label} run without a valid date`);
      if (date >= now - days * 24 * 3600 * 1000) return keep(`${label} run, not older than ${days} days`);
      return { runId: r.name, action: 'delete', reason: `${label} run older than ${days} days` };
    };
    if (r.name === currentRunId) return keep('current run');
    if (r.kind === 'symlink') return keep('symlink: never followed or deleted');
    if (r.kind === 'not-a-run') return keep('not a run folder (name or type)');
    if (r.pinned) return keep('KEEP file');
    if (r.manifest === 'corrupt') return keep('manifest corrupt or inconsistent: never deleted automatically');
    if (r.manifest === 'missing') return byAge('unfinished', startedAt(r.name), policy.keepPassedDays);
    if (r.runClass && PROTECTED_CLASSES.includes(r.runClass)) return keep(`class ${r.runClass}: always kept`);
    if (newest.has(r.name)) return keep(`among the newest ${policy.keepNewestRuns} finished runs`);
    return r.status === 'passed'
      ? byAge('passed', r.finishedAt ?? NaN, policy.keepPassedDays)
      : byAge('failed', r.finishedAt ?? NaN, policy.keepFailedDays);
  });
}

/** Re-checks a deletion target right before removal: a real run directory directly inside root. */
function safeTarget(root: string, runId: string): string | null {
  if (!RUN_ID_PATTERN.test(runId)) return null;
  const realRoot = realpathSync(root);
  const target = join(realRoot, runId);
  const st = lstatSync(target, { throwIfNoEntry: false });
  if (!st || st.isSymbolicLink() || !st.isDirectory()) return null;
  const realTarget = realpathSync(target);
  return dirname(realTarget) === realRoot && realTarget.startsWith(realRoot + sep) ? realTarget : null;
}

export interface ApplyOptions {
  root: string;
  currentRunId?: string;
  policy?: RetentionPolicy;
  /** Default true: report only, delete nothing. */
  dryRun?: boolean;
  /** JSON-lines audit log; every decision is appended. */
  auditLog?: string;
  now?: number;
}

export interface ApplyResult {
  dryRun: boolean;
  decisions: Decision[];
  deleted: string[];
}

export function applyRetention(options: ApplyOptions): ApplyResult {
  const dryRun = options.dryRun ?? true;
  const root = options.root;
  if (!existsSync(root) || lstatSync(root).isSymbolicLink() || !statSync(root).isDirectory()) {
    throw new Error(`[retention] evidence root "${root}" must be an existing directory (not a symlink).`);
  }
  const decisions = decide(scanRuns(root), options.policy ?? DEFAULT_RETENTION, options.currentRunId ?? '', options.now);
  const deleted: string[] = [];
  const at = new Date(options.now ?? Date.now()).toISOString();
  const audit = (entry: object) => {
    if (!options.auditLog) return;
    mkdirSync(dirname(options.auditLog), { recursive: true });
    appendFileSync(options.auditLog, `${JSON.stringify({ at, dryRun, ...entry })}\n`);
  };
  for (const d of decisions) {
    if (d.action === 'delete' && !dryRun) {
      const target = safeTarget(root, d.runId);
      if (!target) {
        audit({ ...d, action: 'keep', reason: `refused: path check failed (${d.reason})` });
        continue;
      }
      rmSync(target, { recursive: true });
      deleted.push(d.runId);
      audit({ ...d, action: 'deleted' });
      continue;
    }
    audit(d);
  }
  return { dryRun, decisions, deleted };
}

/** Manifest consistency report for `evidence:verify`. */
export function verifyRuns(root: string): { runId: string; problems: string[] }[] {
  return scanRuns(root).map((r) => {
    const problems: string[] = [];
    if (r.kind !== 'run') problems.push(r.kind);
    if (r.manifest !== 'ok') problems.push(`manifest ${r.manifest}`);
    if (r.manifest === 'ok') {
      const m = JSON.parse(readFileSync(join(r.path, 'run.json'), 'utf8')) as { failures?: { attempts?: { attachments?: { path?: string }[] }[] }[] };
      for (const f of m.failures ?? []) {
        for (const a of (f.attempts ?? []).flatMap((x) => x.attachments ?? [])) {
          if (a.path && !existsSync(a.path)) problems.push(`missing attachment ${a.path}`);
        }
      }
    }
    return { runId: r.name, problems };
  });
}

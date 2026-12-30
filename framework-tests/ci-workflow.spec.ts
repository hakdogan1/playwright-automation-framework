import { test, expect } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/**
 * Invariants of .github/workflows/ci.yml that keep the first push from passing without the
 * approved AI Guard baseline. GitHub itself cannot run here, so the gate script is extracted from
 * the workflow file and executed with bash for every combination of job results.
 * (Within a pull request the workflow file can be edited; the boundary for that is branch
 * protection and code-owner review in GitHub, see docs/ai-workflow.md.)
 */
const WORKFLOW = readFileSync('.github/workflows/ci.yml', 'utf8');
const lines = WORKFLOW.split('\n');

/** The lines of one job (from "  <name>:" to the next job). */
function job(name: string): string {
  const start = lines.indexOf(`  ${name}:`);
  expect(start, `job ${name}`).toBeGreaterThan(-1);
  const end = lines.findIndex((l, i) => i > start && /^ {2}[\w-]+:\s*$/.test(l));
  return lines.slice(start, end === -1 ? undefined : end).join('\n');
}

/** The `run: |` block of the step with the given name. */
function stepScript(name: string): string {
  const at = lines.findIndex((l) => l.includes(`name: ${name}`));
  expect(at, `step ${name}`).toBeGreaterThan(-1);
  const runAt = lines.findIndex((l, i) => i > at && /^\s+run: \|\s*$/.test(l));
  const indent = (lines[runAt + 1] ?? '').search(/\S/);
  const body: string[] = [];
  for (let i = runAt + 1; i < lines.length && ((lines[i] ?? '').trim() === '' || (lines[i] ?? '').search(/\S/) >= indent); i++) body.push((lines[i] ?? '').slice(indent));
  return body.join('\n');
}

test.describe('CI workflow: first push cannot skip the baseline approval', () => {
  const gate = stepScript('AI Guard gate (fail closed)');

  const RESULTS = ['success', 'failure', 'cancelled', 'skipped', ''];
  for (const scan of RESULTS) {
    for (const isRoot of ['true', 'false', '']) {
      for (const baseline of RESULTS) {
        const expected = scan === 'success' && (isRoot !== 'true' || baseline === 'success') ? 0 : 1;

        test(`gate: scan=${scan || 'none'} root=${isRoot || 'none'} baseline=${baseline || 'none'} → ${expected === 0 ? 'pass' : 'FAIL'}`, () => {
          const r = spawnSync('bash', ['-e', '-c', gate], { env: { PATH: process.env.PATH ?? '', SCAN: scan, IS_ROOT: isRoot, BASELINE: baseline }, encoding: 'utf8' });
          expect(r.status).toBe(expected);
        });
      }
    }
  }

  test('the baseline job runs only for a push of the root commit to main, in the protected environment', () => {
    const baseline = job('ai-guard-baseline');
    expect(baseline).toContain("github.event_name == 'push'");
    expect(baseline).toContain("github.ref == 'refs/heads/main'");
    expect(baseline).toContain("needs.ai-guard-scan.outputs.is_root == 'true'");
    expect(baseline).toMatch(/^ {4}environment: ai-guard-baseline$/m);
    // Environment protection is verified before the baseline itself.
    expect(baseline.indexOf('--verify-environment')).toBeGreaterThan(-1);
    expect(baseline.indexOf('--verify-environment')).toBeLessThan(baseline.indexOf("AI_GUARD_BASELINE: '1'"));
  });

  test('the reference secret is used only by the baseline job', () => {
    expect(WORKFLOW.match(/secrets\.AI_GUARD_BASELINE_REF/g)).toHaveLength(1);
    expect(job('ai-guard-baseline')).toContain('secrets.AI_GUARD_BASELINE_REF');
  });

  test('quality always runs, needs both AI Guard jobs and keeps the normal AI Guard for other commits', () => {
    const quality = job('quality');
    expect(quality).toContain('needs: [ai-guard-scan, ai-guard-baseline]');
    expect(quality).toMatch(/^ {4}if: always\(\)$/m);
    expect(quality).toContain("if: needs.ai-guard-scan.outputs.is_root != 'true'");
    expect(job('qa-practice')).toContain('needs: quality');
  });

  test('no pull_request_target trigger and read-only default permissions', () => {
    const triggers = WORKFLOW.slice(WORKFLOW.indexOf('\non:'), WORKFLOW.indexOf('\npermissions:'));
    expect(triggers).not.toContain('pull_request_target');
    expect(WORKFLOW).toMatch(/^permissions:\n {2}contents: read$/m);
  });
});

test.describe('CI workflow: approval label and QA Practice gating', () => {
  const script = stepScript('AI Guard approval label');
  const SHA = 'a'.repeat(40);
  const LABEL = { name: 'assertion-change-approved' };
  const merged = (over: Record<string, unknown> = {}) => ({ merged_at: '2026-12-21T00:00:00Z', base: { ref: 'main' }, merge_commit_sha: SHA, labels: [LABEL], ...over });

  /** Runs the approval step with a stand-in `gh` that prints `pulls` (or fails) and returns its output. */
  function approval(env: Record<string, string>, pulls: unknown[] | 'fail' = []): { status: number | null; approved: string } {
    const dir = mkdtempSync(join(tmpdir(), 'ci-approval-'));
    try {
      const gh = join(dir, 'gh');
      writeFileSync(gh, pulls === 'fail' ? '#!/bin/sh\nexit 1\n' : `#!/bin/sh\ncat <<'JSON'\n${JSON.stringify(pulls)}\nJSON\n`);
      chmodSync(gh, 0o755);
      const out = join(dir, 'output');
      writeFileSync(out, '');
      const r = spawnSync('bash', ['-e', '-c', script], {
        env: { PATH: `${dir}:${process.env.PATH ?? ''}`, GITHUB_OUTPUT: out, GITHUB_REPOSITORY: 'owner/repo', SHA, REF: 'refs/heads/main', PR_APPROVED: '0', ...env },
        encoding: 'utf8',
      });
      return { status: r.status, approved: /^approved=(.*)$/m.exec(readFileSync(out, 'utf8'))?.[1] ?? '' };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test('pull request: the label on the pull request decides', () => {
    expect(approval({ EVENT: 'pull_request', PR_APPROVED: '1' })).toEqual({ status: 0, approved: '1' });
    expect(approval({ EVENT: 'pull_request', PR_APPROVED: '0' })).toEqual({ status: 0, approved: '0' });
  });

  test('push to main: approved only by the labelled, merged pull request of this exact commit', () => {
    expect(approval({ EVENT: 'push' }, [merged()])).toEqual({ status: 0, approved: '1' });
    expect(approval({ EVENT: 'push' }, [])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'push' }, [merged({ labels: [] })])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'push' }, [merged({ merged_at: null })])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'push' }, [merged({ base: { ref: 'other' } })])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'push' }, [merged({ merge_commit_sha: 'b'.repeat(40) })])).toEqual({ status: 0, approved: '0' });
  });

  test('push elsewhere, manual runs and lookup failures are never approved', () => {
    expect(approval({ EVENT: 'push', REF: 'refs/heads/feature' }, [merged()])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'workflow_dispatch', PR_APPROVED: '1' }, [merged()])).toEqual({ status: 0, approved: '0' });
    expect(approval({ EVENT: 'push' }, 'fail').status).not.toBe(0);
  });

  test('ai-guard reads the approval step; the label is re-checked when it changes', () => {
    expect(job('quality')).toContain('AI_GUARD_APPROVED: ${{ steps.approval.outputs.approved }}');
    expect(WORKFLOW).toContain('types: [opened, synchronize, reopened, labeled, unlabeled]');
  });

  test('QA Practice runs whenever quality succeeded, also when the baseline job was skipped, unless the same files are already tested', () => {
    expect(job('qa-practice')).toMatch(/^ {4}if: always\(\) && needs\.quality\.result == 'success' && needs\.quality\.outputs\.smoke_tested != 'true'$/m);
  });
});

test.describe('CI workflow: smoke tests are skipped on main only for files that a green pull request tested', () => {
  const script = stepScript('Did a green pull request test the same files?');
  const REPO = 'owner/repo';
  const artifact = { expired: false, workflow_run: { id: 7 } };
  const run = (over: Record<string, unknown> = {}) => ({
    path: '.github/workflows/ci.yml', event: 'pull_request', conclusion: 'success',
    head_repository: { full_name: REPO }, repository: { full_name: REPO }, ...over,
  });

  /** Runs the step with a stand-in `gh` that answers both calls through the real jq filter, or fails. */
  function lookup(artifacts: unknown[] | 'fail', answer: unknown = 'fail'): { status: number | null; same: string; calls: string } {
    const dir = mkdtempSync(join(tmpdir(), 'ci-tested-'));
    try {
      writeFileSync(join(dir, 'artifacts.json'), JSON.stringify({ artifacts }));
      writeFileSync(join(dir, 'run.json'), JSON.stringify(answer));
      const gh = join(dir, 'gh');
      // Called as: gh api <path> --jq <filter>. An error prints its JSON body, as the real gh does.
      writeFileSync(gh, `#!/bin/sh
echo "$2" >> '${dir}/calls'
fail() { echo '{"message": "Not Found"}'; exit 1; }
case "$2" in
  repos/${REPO}/actions/artifacts\\?*) ${artifacts === 'fail' ? 'fail' : `jq -r "$4" '${dir}/artifacts.json'`} ;;
  repos/${REPO}/actions/runs/7) ${answer === 'fail' ? 'fail' : `jq -r "$4" '${dir}/run.json'`} ;;
  *) fail ;;
esac
`);
      chmodSync(gh, 0o755);
      const out = join(dir, 'output');
      writeFileSync(out, '');
      const r = spawnSync('bash', ['-e', '-c', script], {
        env: { PATH: `${dir}:${process.env.PATH ?? ''}`, GITHUB_OUTPUT: out, GITHUB_REPOSITORY: REPO }, encoding: 'utf8',
      });
      return { status: r.status, same: /^same=(.*)$/m.exec(readFileSync(out, 'utf8'))?.[1] ?? '', calls: readFileSync(join(dir, 'calls'), 'utf8') };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test('the same files in a green pull request: skipped', () => {
    const tree = spawnSync('git', ['rev-parse', 'HEAD^{tree}'], { encoding: 'utf8' }).stdout.trim();
    const result = lookup([artifact], run());
    expect(result).toMatchObject({ status: 0, same: 'true' });
    expect(result.calls).toContain(`name=tested-${tree}\n`);
  });

  test('no proof, an old proof or a run that does not count: not skipped', () => {
    expect(lookup([])).toMatchObject({ status: 0, same: 'false' });
    expect(lookup([{ ...artifact, expired: true }], run())).toMatchObject({ status: 0, same: 'false' });
    for (const over of [{ conclusion: 'failure' }, { conclusion: null }, { event: 'push' }, { path: '.github/workflows/other.yml' }, { head_repository: { full_name: 'fork/repo' } }]) {
      expect(lookup([artifact], run(over)), JSON.stringify(over)).toMatchObject({ status: 0, same: 'false' });
    }
  });

  test('GitHub does not answer: not skipped', () => {
    expect(lookup('fail')).toMatchObject({ status: 0, same: 'false' });
    expect(lookup([artifact], 'fail')).toMatchObject({ status: 0, same: 'false' });
  });

  test('only a push looks for a proof, and only green smoke tests of a pull request leave one for one day', () => {
    expect(job('quality')).toMatch(/id: tested\n {8}if: github\.event_name == 'push'\n/);
    const qa = job('qa-practice');
    expect(qa.indexOf('name: tested-')).toBeGreaterThan(qa.indexOf('--grep @smoke'));
    expect(qa).toMatch(/if: github\.event_name == 'pull_request'\n {8}with:\n {10}name: tested-\$\{\{ steps\.tree\.outputs\.sha \}\}\n(?: {10}.*\n)* {10}retention-days: 1\n/);
  });
});

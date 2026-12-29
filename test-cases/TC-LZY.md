# Lazy Loaded Elements — test cases

Module: `/ui-testing/lazy-load/` · Automated in `tests/01_ui-testing/04-tables-loading/06-lazy-load.spec.ts`
Source of expected values: QA Practice `LazyLoadWidget` (`async.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/04-tables-loading/lazy-load.data.ts`.

> **Clock.** The 1.2 s delay is a `setTimeout` on the installed and paused fake clock.

> **Not asserted here (see `docs/observations/OBS-07-async-timer-races.md`).** A second press while loading does not restart the delay: the first timer mounts the panel and resets the button while the second timer is still pending.

## TC-LZY-002 — A user sees the panel after loading
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/lazy-load/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- The panel shows only after loading.

**Steps**
1. Click "Mount lazy panel".
2. Move the clock 1200 ms.

**Expected result**
- After 1: the button says "Loading…"; there is no panel.
- After 2: the panel "Hydrated panel" shows.

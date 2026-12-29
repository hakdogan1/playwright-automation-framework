# Loader / Spinner — test cases

Module: `/ui-testing/loader/` · Automated in `tests/01_ui-testing/04-tables-loading/05-loader.spec.ts`
Source of expected values: QA Practice `LoaderWidget` (`extras.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/04-tables-loading/loader.data.ts`.

> **Clock.** The 1.6 s delay is a `setTimeout`; the fake clock is installed before the page loads and paused once it is ready, so only `runFor()` moves time.

> **Not asserted here (see `docs/observations/OBS-07-async-timer-races.md`).** "Force error" during loading does not cancel the pending timer: 1.6 s later the metrics appear next to the error (measured in all three engines).

## TC-LDR-002 — A user sees the numbers after loading
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/loader/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- The page says that it is loading, then shows the numbers.

**Steps**
1. Click "Load metrics".
2. Move the clock 1600 ms.

**Expected result**
- After 1: the button is off; "Fetching live ledger metrics…".
- After 2: MTTR 11m, Pass rate 99.4%, Coverage 86%; the loading text is gone; the button is on.

## TC-LDR-004 — A user sees an error when the service does not answer
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/loader/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- The error shows without numbers.

**Steps**
1. Click "Force error".

**Expected result**
- "Service unavailable · ledger_timeout"; no numbers.

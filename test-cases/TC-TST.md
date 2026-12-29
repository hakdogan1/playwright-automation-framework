# Toast Messages — test cases

Module: `/ui-testing/toasts/` · Automated in `tests/01_ui-testing/05-alerts-messages/05-toasts.spec.ts`
Source of expected values: QA Practice `ToastsWidget` (`overlays.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/05-alerts-messages/toasts.data.ts`.

> **Clock.** TC-TST-002 and 004 stop the clock. TC-TST-006 uses the real clock, because the closing animation needs it.

## TC-TST-002 — Every button shows its own message
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/toasts/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- Each button has its own title and text.

**Steps**
1. Click the success button.
2. Click the error button.

**Expected result**
- Each message shows its title and text.

## TC-TST-004 — An error message does not go away alone
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/toasts/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- An error stays until the user closes it.

**Steps**
1. Click the error button.
2. Move the clock 60 seconds forward.

**Expected result**
- The error still shows.

## TC-TST-006 — A user can close an error message
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/toasts/` is open; fresh browser context.

**Acceptance criteria**
- "Close" removes only its own message.

**Steps**
1. Click the error button two times.
2. Close the first error.
3. Close the other error.

**Expected result**
- Two errors, then one, then an empty list.

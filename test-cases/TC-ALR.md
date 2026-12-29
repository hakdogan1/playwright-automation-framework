# Alerts — test cases

Module: `/ui-testing/alerts/` · Automated in `tests/01_ui-testing/05-alerts-messages/01-alerts.spec.ts`
Source of expected values: QA Practice `AlertsWidget` (`overlays.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/05-alerts-messages/alerts.data.ts`.

> **Dialogs.** The page opens a native `window.confirm`. `AlertsPage.answerConfirm()` waits for the dialog event before clicking and answers it, so the page never blocks. The JavaScript Alerts module (TC-JSA) covers alert/confirm/prompt in depth; this module has one confirm only.

## TC-ALR-001 — A user can accept the message
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/alerts/` is open; fresh browser context.

**Acceptance criteria**
- The page shows the answer.

**Steps**
1. Click "Fire confirm".
2. Accept the message.

**Expected result**
- The message is "Approve the deployment?"; the page shows "accepted".

## TC-ALR-002 — A user can cancel the message
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/alerts/` is open; fresh browser context.

**Acceptance criteria**
- The page shows the answer.

**Steps**
1. Click "Fire confirm".
2. Cancel the message.

**Expected result**
- The message is "Approve the deployment?"; the page shows "dismissed".

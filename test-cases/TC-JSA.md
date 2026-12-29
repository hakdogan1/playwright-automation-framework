# JavaScript Alerts — test cases

Module: `/ui-testing/javascript-alerts/` · Automated in `tests/01_ui-testing/05-alerts-messages/02-javascript-alerts.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/05-alerts-messages/javascript-alerts.data.ts`).

## TC-JSA-002 — A user can close a simple alert
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/javascript-alerts/` is open; fresh browser context.

**Acceptance criteria**
- The alert shows its text.

**Steps**
1. Click "JS Alert".
2. Close the alert.

**Expected result**
- The text is "Deployment queued."; the result is "accepted".

## TC-JSA-003 — A user can accept or cancel a question
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/javascript-alerts/` is open; fresh browser context.

**Acceptance criteria**
- The page shows the answer.

**Steps**
1. Click "JS Confirm" and accept.
2. Click "JS Confirm" and cancel.

**Expected result**
- The text is "Approve production deploy?".
- The result is "accepted", then "dismissed".

## TC-JSA-004 — A user cannot send an empty text
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/javascript-alerts/` is open; fresh browser context.

**Acceptance criteria**
- A required text cannot be empty, so the page asks again.

**Steps**
1. Click "JS Prompt (Required)" and send an empty text.
2. Close the warning.
3. Enter "v1.2.0".

**Expected result**
- The warning is "A release tag is required."; the page asks again.
- The page shows "v1.2.0".

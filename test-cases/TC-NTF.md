# Notifications — test cases

Module: `/ui-testing/notifications/` · Automated in `tests/01_ui-testing/05-alerts-messages/04-notifications.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23 (`data/01_ui-testing/05-alerts-messages/notifications.data.ts`).

> **Clock.** The clock is installed and paused, so the times are exact.

## TC-NTF-002 — Every button shows its own message
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/notifications/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- Each button has its own message.

**Steps**
1. Click Success, Info, Warning and Error.

**Expected result**
- Four messages show, each with its own text.

## TC-NTF-003 — A message goes away after its time
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/notifications/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- Success and info stay 3200 ms, warning 4500 ms. One test for each.

**Steps**
1. Click the button.
2. Move the clock to 1 ms before the end.
3. Move the clock 1 ms more.

**Expected result**
- After 2 the message still shows; after 3 the list is empty.

## TC-NTF-004 — An error message does not go away alone
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/notifications/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- An error stays until the user closes it.

**Steps**
1. Click the "Error" button.
2. Move the clock 60 seconds forward.

**Expected result**
- The error still shows.

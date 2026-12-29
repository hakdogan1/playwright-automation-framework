# iFrames & Shadow DOM (12 scenarios) — test cases

Module: `/ui-testing/frames/` · Automated in `tests/01_ui-testing/07-tabs-frames/06-frames.spec.ts`
Source of expected values: QA Practice `iframe-shadow-scenarios.ts` and `scenario-widgets.tsx` at revision 9b88622.

## TC-FRS-001 — The page lists its 12 scenarios
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/frames/` is open; fresh browser context.

**Acceptance criteria**
- A user can find every scenario.

**Steps**
1. Open the page.

**Expected result**
- The list has 12 links.

## TC-FRS-002 — A click inside the frame reaches the page
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/frames/` is open; fresh browser context.

**Acceptance criteria**
- The page receives the message of the frame.

**Steps**
1. Open "Try it" of TC-FRAME-001.
2. Click "Send" inside the frame.

**Expected result**
- The frame shows "Message sent". The page shows "Parent received: Message sent".

## TC-FRS-003 — A form in a nested frame sends its message once
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/frames/` is open; fresh browser context.

**Acceptance criteria**
- One click sends one message.

**Steps**
1. Open "Try it" of TC-FRAME-002.
2. Type a message in the inner frame and click "Submit".

**Expected result**
- The page shows "Messages received: 1" and the message.

## TC-FRS-004 — A button in an open shadow root counts the click
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/frames/` is open; fresh browser context.

**Acceptance criteria**
- A control inside a shadow root works.

**Steps**
1. Open "Try it" of TC-SHADOW-006.
2. Click "Increment".

**Expected result**
- The counter shows "count: 1".

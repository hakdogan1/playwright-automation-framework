# Buttons — test cases

Module: `/ui-testing/buttons/` · Automated in `tests/01_ui-testing/03-buttons-mouse/01-buttons.spec.ts`

## TC-BTN-002 — A user can click a button
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/buttons/` is open; fresh browser context.

**Acceptance criteria**
- The page sees a click.

**Steps**
1. Click "Click Me".

**Expected result**
- The message is "Click detected."

## TC-BTN-006 — A tooltip shows while the mouse is on the button
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/buttons/` is open; fresh browser context, desktop pointer.

**Acceptance criteria**
- The tooltip shows only while the mouse is on the button.

**Steps**
1. Move the mouse to "Hover Over Me".
2. Move the mouse away.

**Expected result**
- After 1: the tooltip shows. After 2: it is hidden.

## TC-BTN-007 — A user cannot use a disabled button
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/buttons/` is open; fresh browser context.

**Acceptance criteria**
- The button is off for every user, also with a screen reader.

**Steps**
1. Look at "Disabled Button".

**Expected result**
- The button is disabled (`aria-disabled="true"`); the message is still "Choose a button to see its behavior."

## TC-BTN-009 — A button is off while it loads
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/buttons/` is open; fresh browser context.

**Acceptance criteria**
- A user cannot click again while the button loads.

**Steps**
1. Click "Click to Load".
2. Wait until loading ends.

**Expected result**
- After 1: the button is disabled and says "Loading…".
- After 2: it is enabled and says "Loaded"; the message is "Loading completed successfully."

# Slider Interaction Lab — test cases

Module: `/ui-testing/slider/` · Automated in `tests/01_ui-testing/01-inputs-selection/08-slider.spec.ts`
Source of expected values: QA Practice deployed revision 3d14d23.

## TC-SLD-005 — A user can move the slider with the arrow keys
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/slider/` is open; fresh browser context.

**Acceptance criteria**
- Each arrow key moves the slider by one.

**Steps**
1. Turn every planted bug off.
2. Focus the slider, press the right arrow 3 times and the left arrow once.

**Expected result**
- The value goes from 25 to 27; the submitted value is 27.

## TC-SLD-006 — With the bug "keyboard blocked" the arrow keys do nothing
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/slider/` is open; fresh browser context.

**Acceptance criteria**
- The planted bug stops the keyboard.

**Steps**
1. Turn only this bug on.
2. Focus the slider and press the right arrow.

**Expected result**
- The value stays 25; the event log shows "keyboard blocked".

## TC-SLD-007 — With the bug "drag stale" a mouse drag does not change the submitted value
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/slider/` is open; fresh browser context.

**Acceptance criteria**
- The planted bug keeps the old submitted value.

**Steps**
1. Turn only this bug on and set the value to 50.
2. Drag the slider from the middle to the right end.

**Expected result**
- The slider is at 100; the submitted value is the value after the mouse press (50; Firefox can move it by one on the press).

## TC-SLD-009 — A user can move the slider with the mouse
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/slider/` is open; fresh browser context.

**Acceptance criteria**
- A drag moves the slider and changes the submitted value.

**Steps**
1. Turn every planted bug off. Set the value to 50.
2. Drag the slider from the middle to the right end.

**Expected result**
- The slider and the submitted value are 100.

# Keyboard Keys — test cases

Module: `/ui-testing/keyboard-keys/` · Automated in `tests/01_ui-testing/01-inputs-selection/02-keyboard-keys.spec.ts`
Source of expected values: the Keyboard Keys page of QA Practice (2026-12-29). TC-KEY-001…009 have the same numbers as TC-KEYBOARD-001…009 on the page. TC-KEY-010 is the Caps Lock part of TC-KEYBOARD-002, TC-KEY-011 is the text part of TC-KEYBOARD-004.
Test data: `data/01_ui-testing/01-inputs-selection/keyboard-keys.data.ts`. TC-KEY-002 and TC-KEY-006 are data-driven: one test for each key or combination.

## TC-KEY-001 — User can type letters, numbers and special characters
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Key shows the last character, Code shows the key on the keyboard.

**Steps**
1. Press `a`, `1` and `@` in Keyboard Input.

**Expected result**
- Key shows each character and the field has `a1@`. Code is `KeyA`, `Digit1` and `Digit2` (US keyboard, the layout Playwright uses).

## TC-KEY-002 — The page shows when the user holds a modifier key
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Each modifier key is `Pressed` only while the user holds it.

**Steps**
1. Click Keyboard Input.
2. Hold and release the key: Ctrl, Shift, Alt or Meta.

**Expected result**
- The state of the key is `Pressed`, then `Released`.

## TC-KEY-003 — User can correct a text with the keyboard
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Arrow keys move the cursor. Backspace and Delete remove one letter.

**Steps**
1. Type `cart`.
2. Press ArrowLeft two times.
3. Press Backspace, then Delete.

**Expected result**
- The text is `ct`.

## TC-KEY-004 — The page shows the name of each special key
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Key and Code show the name of a key that types no character.

**Steps**
1. Press Enter, Space, Backspace, Delete, the arrow keys, Home, End, PageUp, PageDown, Escape and F2 one by one.

**Expected result**
- Key and Code show the name of the pressed key.
- Home and End are checked only by name: on a Mac they do not move the cursor in a text area.

## TC-KEY-005 — User can copy, cut and paste a text
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Select All, Copy, Cut and Paste work with the keyboard.

**Steps**
1. Type `hello`, select all and copy.
2. Cut the text.
3. Paste it again.

**Expected result**
- Last Shortcut shows `Select All`, `Copy`, `Cut` and `Paste`. The field is empty after Cut and has `hello` after Paste.

## TC-KEY-006 — The page shows the keys the user presses together
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Last Shortcut shows a key pressed with Ctrl, Shift, Alt or Meta.

**Steps**
1. Press Shift+ArrowLeft or Alt+ArrowUp.

**Expected result**
- Last Shortcut shows the same keys.

## TC-KEY-007 — User can move the focus with Tab
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Tab moves the focus forward, Shift+Tab moves it back.

**Steps**
1. Press Tab in Keyboard Input.
2. Press Shift+Tab.

**Expected result**
- The Reset button is active, then Keyboard Input. Focused Field shows the same.

## TC-KEY-008 — User cannot copy without a selected text
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- A copy without a selection is not a copy.

**Steps**
1. Type `hello` and select nothing.
2. Press the copy shortcut.

**Expected result**
- Last Shortcut shows `Ctrl+C` (`Meta+C` on a Mac), not `Copy`.

## TC-KEY-009 — User can reset the page
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Reset puts everything back to the start.

**Steps**
1. Type `hello` and select all.
2. Press a letter with Caps Lock on.
3. Click Reset.

**Expected result**
- The field is empty. Key, Code, Last Shortcut and Focused Field are `—`. Caps Lock is `Off`.

## TC-KEY-010 — The page shows if Caps Lock is on
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Caps Lock is `On` or `Off`. The test sends the key event itself, because Playwright cannot turn on the real Caps Lock in Chromium.

**Steps**
1. Press a letter with Caps Lock on.
2. Press a letter with Caps Lock off.

**Expected result**
- The state is `On`, then `Off`.

## TC-KEY-011 — Space adds a space and Enter adds a new line
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/keyboard-keys/` is open; fresh browser context.

**Acceptance criteria**
- Space and Enter change the text.

**Steps**
1. Type `one`, press Space and type `two`.
2. Press Enter and type `three`.

**Expected result**
- The text has two lines: `one two` and `three`.

# Dropdowns — test cases

Modules: `/ui-testing/select/` (native select) and `/ui-testing/searchable-select/` (custom combobox)
Automated in `tests/01_ui-testing/01-inputs-selection/03-select.spec.ts` and `05-searchable-select.spec.ts`

## TC-DDL-002 — User can select each tool
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** Single Select page is open.

**Acceptance criteria**
- Every option can be selected and the summary reflects it.

**Steps**
1. Select each option by its label.

**Expected result**
- Summary reads "Tool: <label>" for the selected option.

## TC-DDL-004 — User can search for a country and select it
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** Searchable Select page is open.

**Acceptance criteria**
- The list filters by substring; choosing an option fills the field and closes the list.

**Steps**
1. Type `ger`.
2. Click "Germany".

**Expected result**
- Exactly one option, Germany, is listed.
- "Selected: Germany", the field value is "Germany", the list is closed.

## TC-DDL-005 — A search with no match shows a message
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** Searchable Select page is open.

**Acceptance criteria**
- An unmatched query shows an empty state and selects nothing.

**Steps**
1. Type `zzz`.

**Expected result**
- "No matches." is shown, no options are listed, selection stays "—".

## TC-DDL-006 — User can select a country with only the keyboard
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** Searchable Select page is open.

**Acceptance criteria**
- The highlighted option moves with the arrow keys and Enter selects it.

**Steps**
1. Focus the field.
2. Press ArrowDown, then Enter.

**Expected result**
- The second option (Tunisia) is highlighted (`aria-selected="true"`) and then selected.
- The list closes.

# Date Picker — test cases

Module: `/ui-testing/date-picker/` · Automated in `tests/01_ui-testing/01-inputs-selection/09-date-picker.spec.ts`
Source of expected values: QA Practice `DatePickerWidget` (`forms.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/01-inputs-selection/date-picker.data.ts`. Time formatting: `lib/datetime-display.ts`.

> **Today.** Fixed with `page.clock.setFixedTime('2026-01-15T12:00:00Z')`, as for the Date Range Picker. `Date` only; timers and animation frames stay real.

> **Not asserted here (see `docs/observations/OBS-06-date-range-time-handling.md`).** The shared time parsing shows hour 00 as 09 (00:30 → "09:30") and an empty time as 09:00 in this module too (measured in all three engines).

## TC-DTP-002 — User can pick a day
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/date-picker/` is open; today = 15 January 2026; fresh browser context.

**Acceptance criteria**
- A pick sets the date and closes the calendar.

**Steps**
1. Open the calendar, pick 10.

**Expected result**
- "09:00 - 10/01/2026"; no cells; "Open calendar".

## TC-DTP-007 — Without a day the field stays empty
- **Type:** Negative
- **Priority:** P2
- **Preconditions:** `/ui-testing/date-picker/` is open; today = 15 January 2026; fresh browser context.

**Acceptance criteria**
- A time alone never creates a value.

**Steps**
1. Set 14:30.
2. Open and close the calendar without picking.

**Expected result**
- The combined field stays empty; no cells.

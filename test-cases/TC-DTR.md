# Date Range Picker — test cases

Module: `/ui-testing/date-range/` · Automated in `tests/01_ui-testing/01-inputs-selection/10-date-range.spec.ts`
Source of expected values: QA Practice `DateRangeWidget` (`extras.tsx`) and `lib/datetime-display.ts` at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/01-inputs-selection/date-range.data.ts`.

> **Today.** The calendar opens on the current month, so every test fixes the date with `page.clock.setFixedTime('2026-01-15T12:00:00Z')`. This fixes `Date` only; timers and animation frames stay real, so the calendar's open animation runs. Noon UTC is the same calendar day from UTC-11 to UTC+11.

> **Oracle.** Day cells have no accessible state (no `aria-pressed`/`aria-selected`), so the chip "HH:MM - DD/MM/YYYY → HH:MM - DD/MM/YYYY" is the oracle for the selection. The styling of selected cells is not asserted.

> **Not asserted here (see `docs/observations/OBS-06-date-range-time-handling.md`).** Measured in Chromium, Firefox and WebKit: hour 00 is shown as 09 (00:30 → "09:30"), an empty time is shown as 09:00, a same-day range with an end time before the start time is accepted, and the grid has no weekday headers or offset.

## TC-DTR-002 — User can pick a start day and an end day
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** Calendar open on January 2026.

**Acceptance criteria**
- The first pick sets the start, the second a later end.

**Steps**
1. Pick 10. 2. Pick 20.

**Expected result**
- After 1: "09:00 - 10/01/2026 → —". After 2: "09:00 - 10/01/2026 → 17:00 - 20/01/2026".

## TC-DTR-003 — The page swaps the days when the end is before the start
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Calendar open on January 2026.

**Acceptance criteria**
- The range is always ordered from the earlier to the later day.

**Steps**
1. Pick 20, then 10.

**Expected result**
- "09:00 - 10/01/2026 → 17:00 - 20/01/2026".

## TC-DTR-011 — Without days the range stays empty
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/date-range/` is open; fresh browser context.

**Acceptance criteria**
- Times alone do not make a range.

**Steps**
1. Set the times to 06:00 and 22:00.
2. Open and close the calendar without picking.

**Expected result**
- After each step the range is "— → —".

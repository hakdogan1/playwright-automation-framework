/** Expected values of /ui-testing/date-picker/. Source: QA Practice revision 3d14d23 (`DatePickerWidget`). */
export const DATE_PICKER = {
  defaultTime: '09:00',
  placeholder: 'HH:mm - DD/MM/YYYY (pick a calendar day)',
  open: { closed: 'Open calendar', open: 'Close' },
  /** Fixed "today": 15 January 2026 (noon UTC is the same day from UTC-11 to UTC+11). */
  today: '2026-01-15T12:00:00Z',
} as const;

export const pickDayLabel = (year: number, month: number) => `Pick day · ${year}-${String(month).padStart(2, '0')}`;

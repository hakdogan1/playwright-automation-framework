/** Expected values of /ui-testing/static-table/. Source: QA Practice revision 3d14d23. */

/** Static table: columns and the rows shown by the app (names, roles, statuses only). */
export const TABLE_COLUMNS = ['Name', 'Email', 'Role', 'Status', 'Action'] as const;
export const TABLE_ROWS = [
  { name: 'Hasan Akdoğan', role: 'QA Lead', status: 'Active' },
  { name: 'Mira Stone', role: 'Admin', status: 'Active' },
  { name: 'Alex Reed', role: 'Engineer', status: 'Invited' },
  { name: 'Yuki Tan', role: 'Manager', status: 'Suspended' },
] as const;

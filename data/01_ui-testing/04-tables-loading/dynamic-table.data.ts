/** Expected values of /ui-testing/dynamic-table/. Source: QA Practice revision 3d14d23. */

/** data.tsx — DynamicTableWidget rows (names, roles, statuses; e-mails are not asserted). */
export const DYNAMIC_USERS = [
  { id: 'usr-104', name: 'Hasan Akdoğan', role: 'QA Lead', status: 'Active' },
  { id: 'usr-211', name: 'Mira Stone', role: 'Admin', status: 'Active' },
  { id: 'usr-318', name: 'Alex Reed', role: 'Engineer', status: 'Invited' },
  { id: 'usr-427', name: 'Noor Khan', role: 'QA', status: 'Active' },
  { id: 'usr-532', name: 'Yuki Tan', role: 'Manager', status: 'Suspended' },
  { id: 'usr-633', name: 'Hugo Silva', role: 'QA', status: 'Active' },
  { id: 'usr-744', name: 'Ivy Chen', role: 'Engineer', status: 'Suspended' },
  { id: 'usr-855', name: 'Zara Koc', role: 'Ops', status: 'Active' },
] as const;
export const DYNAMIC_PAGE_SIZE = 4;

# Tables — test cases

Module: `/ui-testing/tables/` · Automated in `tests/01_ui-testing/04-tables-loading/02-tables.spec.ts`
Source of expected values: QA Practice `TablesWidget` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/04-tables-loading/dynamic-table.data.ts`.

> **Same component as Dynamic Table.** `TablesWidget` returns `<DynamicTableWidget />`. This page tests the search and the filter; TC-DTB tests editing, sorting and deleting, and TC-PAG tests the pages.

## TC-TBS-002 — A user can find a person with the filter and the search
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/tables/` is open; fresh browser context.

**Acceptance criteria**
- Filter and search work together.

**Steps**
1. Choose the status "Suspended".
2. Search "engineer".

**Expected result**
- Only Ivy Chen is in the table; "1 match".

## TC-TBS-003 — A search with no match shows a message
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/tables/` is open; fresh browser context.

**Acceptance criteria**
- The page says that nobody matches.

**Steps**
1. Search "zzz".

**Expected result**
- "0 matches"; "No rows match this filter."

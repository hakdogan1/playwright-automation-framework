# New Tab / Window — test cases

Module: `/ui-testing/new-tab/` · Automated in `tests/01_ui-testing/07-tabs-frames/03-new-tab.spec.ts`
Source of expected values: QA Practice `NewTabWidget` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Destination: `app/practice/new-tab/destination/page.tsx`.

> **Guard.** The new tab belongs to the same browser context, so the Production Guard (context level) covers its requests too.

> **Not asserted here (see `docs/observations/OBS-08-image-lab-and-new-tab.md`).** The destination's document title is the site default, not its own metadata title "New Tab destination".

## TC-NWT-002 — A user can open a page in a new tab
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/new-tab/` is open; fresh browser context.

**Acceptance criteria**
- The first tab stays open.

**Steps**
1. Click "Open destination".

**Expected result**
- The new tab shows "Destination"; the first tab is still open.

## TC-NWT-004 — A user can go back in the new tab
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/new-tab/` is open; fresh browser context.

**Acceptance criteria**
- The link in the new tab opens the first page.

**Steps**
1. Open the new tab.
2. Click "Back to module".

**Expected result**
- The new tab shows "New Tab / Window".

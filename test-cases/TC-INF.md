# Infinite Scroll — test cases

Module: `/ui-testing/infinite-scroll/` · Automated in `tests/01_ui-testing/04-tables-loading/07-infinite-scroll.spec.ts`
Source of expected values: QA Practice `InfiniteScrollWidget` (`async.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/04-tables-loading/infinite-scroll.data.ts`.

> **Scrolling.** `InfiniteScrollPage.scrollToGap(px)` sets the scroll position of the list box so that `px` pixels remain below the visible area, and resolves once the browser has dispatched the scroll event (it is delivered with the next rendering update; without this wait Firefox missed loads, measured 2026-11-24). The mouse wheel is not used because the mobile project is touch-based. The app loads when the remaining distance is at most 24 px; each load takes 350 ms on the paused fake clock.

> **"No load" oracle.** An extra load would add 12 more items (36, not 24).

## TC-INF-002 — A user gets 12 more items at the bottom of the list
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/infinite-scroll/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- Scrolling to the bottom loads the next items.

**Steps**
1. Scroll to the bottom.
2. Move the clock 350 ms.

**Expected result**
- 12 items become 24.

## TC-INF-003 — The list ends after 60 items
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/infinite-scroll/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- The list says that there are no more items.

**Steps**
1. Scroll to the bottom and move the clock 350 ms, four times.

**Expected result**
- 24, 36, 48, then 60 items; "End of stream".

## TC-INF-005 — Scrolling again while loading does not load twice
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/infinite-scroll/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- One loading adds only 12 items.

**Steps**
1. Scroll to the bottom.
2. Scroll up and back to the bottom while the list is loading.
3. Move the clock 350 ms.

**Expected result**
- 24 items, not 36.

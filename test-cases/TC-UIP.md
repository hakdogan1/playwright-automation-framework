# All UI pages — test cases

Module: `/ui-testing/` and all 46 pages `/ui-testing/<slug>/` · Automated in `tests/01_ui-testing/00_all-ui-test/00-all-pages.spec.ts`
Source of expected values: QA Practice `practice-modules.ts` at revision 024a9ee. Data: `data/01_ui-testing/00_all-ui-test/ui-pages.data.ts`.

> **Scope.** These tests check if a page is healthy. The test cases of each page check what the page does.

> **On purpose.** Image Handling Lab (`/ui-testing/broken-images/`) has two missing images. They are the only accepted exception.

## TC-UIP-001 — Every UI page opens and is healthy
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** Fresh browser context, light theme. Runs once for each of the 46 pages.

**Acceptance criteria**
- One run shows which pages have a problem, and every problem of a page.

**Steps**
1. Open the page.
2. Make the screen 375 pixels wide.
3. Press "Dark theme".

**Expected result**
- After 1: HTTP status 200 and the title of the page as the only level 1 heading.
- After 2: the page does not scroll sideways.
- After 3: the button is now "Light theme" and the background color is different.
- At the end: no error in the browser console, and every file of the site loaded.

## TC-UIP-002 — The overview has one card for every page
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/ui-testing/` is open.

**Acceptance criteria**
- No page is missing on the overview, and no new page is missing in the test data.

**Steps**
1. Read the cards.

**Expected result**
- One card for each of the 46 pages, with its title, and the two cards "iFrames & Shadow DOM guide" and "Online Shop". No other card.

## TC-UIP-003 — A card opens its page
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/ui-testing/` is open.

**Acceptance criteria**
- A user can go from the overview to a page.

**Steps**
1. Click the card "Checkboxes".

**Expected result**
- The address is `/ui-testing/checkbox/` and the title is "Checkboxes".

# Image Handling Lab — test cases

Module: `/ui-testing/broken-images/` · Automated in `tests/01_ui-testing/06-files-images/05-broken-images.spec.ts`
Source of expected values: QA Practice `ImageHandlingLabWidget` (`extras.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/06-files-images/broken-images.data.ts`.

> **Intentional lab bugs.** The four switches (missing fallback, wrong alt, infinite spinner, layout shift) are lab features, ON by default. As for the Slider lab (TC-SLD), each case checks that the defect reproduces when its switch is ON and that the intended behaviour holds when it is OFF.

> **Retry as precondition.** The initial status of a card is not a reliable oracle: an image that loads or fails before React hydrates never reports it (all five stayed "loading" in Chromium; some in Firefox and WebKit). Cases therefore press "Retry load", which mounts a new image element after hydration. When the working image already reported "loaded" (often in Firefox), Retry is disabled and there is nothing to retry; the page object then skips the click (the page load event and hydration have passed, so this check is race-free). This and "Reset images" leaving cards in "loading" are in `docs/observations/OBS-08-image-lab-and-new-tab.md`, not asserted.

> **Network.** The 404/403 cases request missing files on the app host (GET only; the Production Guard allows reads). The server answers 404 for both.

## TC-IMG-002 — A good picture shows
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context.

**Acceptance criteria**
- The good picture loads.

**Steps**
1. Turn every planted bug off.
2. Click "Retry load" on the working picture.

**Expected result**
- The status is "loaded"; the picture shows with its text.

## TC-IMG-003 — A broken picture shows a message
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context.

**Acceptance criteria**
- Each broken picture has its own message.

**Steps**
1. Turn every planted bug off.
2. Click "Retry load" on the broken, unauthorized and corrupted picture.

**Expected result**
- The status is "error"; each picture shows its own message.

## TC-IMG-005 — With the bug "missing fallback" a broken picture shows no message
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context.

**Acceptance criteria**
- The planted bug hides the message.

**Steps**
1. Turn only this bug on. Click "Retry load" on the broken picture.
2. Turn the bug off.

**Expected result**
- After 1: "error" and no message.
- After 2: the message shows.

## TC-IMG-006 — With the bug "wrong alt" a picture has a wrong text
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context.

**Acceptance criteria**
- The planted bug changes the alt text.

**Steps**
1. Turn only this bug on. Click "Retry load" on the broken picture.
2. Turn the bug off.

**Expected result**
- After 1: the alt text is "Decorative dashboard image".
- After 2: the alt text is right.

## TC-IMG-007 — With the bug "infinite spinner" the slow picture never loads
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context. Fake clock installed and paused.

**Acceptance criteria**
- The planted bug keeps the picture loading.

**Steps**
1. Leave the bug on and move the clock 10 seconds.
2. Turn the bug off and move the clock 1400 ms.

**Expected result**
- After 1: "loading".
- After 2: "loaded"; the picture shows.

## TC-IMG-008 — With the bug "layout shift" the page shows a warning
- **Type:** Edge
- **Priority:** P1
- **Preconditions:** `/ui-testing/broken-images/` is open; fresh browser context.

**Acceptance criteria**
- The planted bug can move the page.

**Steps**
1. Turn only this bug on.
2. Turn the bug off.

**Expected result**
- After 1: "Layout: risk of shift".
- After 2: "Layout: stable fallback box".

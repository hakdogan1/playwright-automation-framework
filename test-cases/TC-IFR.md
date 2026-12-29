# Iframes — test cases

Module: `/ui-testing/iframes/` · Automated in `tests/01_ui-testing/07-tabs-frames/04-iframes.spec.ts`
Source of expected values: QA Practice `IframesWidget` (`data.tsx`) at revision 3d14d23, the production build per `/release-info.json`; identical in the local build d856264. Data: `data/01_ui-testing/07-tabs-frames/iframes.data.ts`.

> **Frame sources.** Both frames are inline `srcdoc` documents (`about:srcdoc`, no `src`), so nothing is loaded from another origin and the Production Guard allowlist needs no frame host.

> **Not asserted here (see `docs/observations/OBS-05-iframes-messaging.md`).** Measured in Chromium, Firefox and WebKit: the parent counts a submit message from any window (no origin or source check), the "nested" support frame is a sibling of the site frame, and an empty message is counted.

## TC-IFR-004 — A user can send a message from a frame
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/ui-testing/iframes/` is open; fresh browser context.

**Acceptance criteria**
- A message from the frame reaches the page.

**Steps**
1. Type a message in the frame.
2. Click "Send message".

**Expected result**
- The counter on the page goes from 0 to 1.

## TC-IFR-006 — Enter does not send the message
- **Type:** Negative
- **Priority:** P1
- **Preconditions:** `/ui-testing/iframes/` is open; fresh browser context.

**Acceptance criteria**
- Only the button sends the message.

**Steps**
1. Type a message in the frame and press Enter.
2. Click "Send message".

**Expected result**
- After 1 the counter is 0; after 2 it is 1, not 2.

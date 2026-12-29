# Home — test cases

Module: `/` · Automated in `tests/00_home/home.spec.ts`
Source of expected values: QA Practice `product-home.tsx` at revision 9b88622.

## TC-HOM-001 — The home page shows its title and six cards
- **Type:** Smoke
- **Priority:** P1
- **Preconditions:** `/` is open; fresh browser context.

**Acceptance criteria**
- A user sees every area of the site.

**Steps**
1. Open the page.

**Expected result**
- The title is "What do you want to test?" and there are six cards.

## TC-HOM-002 — Each card opens its page
- **Type:** Functional
- **Priority:** P1
- **Preconditions:** `/` is open; fresh browser context.

**Acceptance criteria**
- A user can open each area from the home page. Runs once for each of the five cards of this site.

**Steps**
1. Click the card.

**Expected result**
- The address and the title belong to the area.

## TC-HOM-003 — The card "Test Mailbox" links to the mail site in a new tab
- **Type:** Functional
- **Priority:** P2
- **Preconditions:** `/` is open; fresh browser context.

**Acceptance criteria**
- The other site opens in a new tab.

**Steps**
1. Read the link of the card. Do not open it.

**Expected result**
- The link is `https://mail.hakdogan.com/` and it opens in a new tab.

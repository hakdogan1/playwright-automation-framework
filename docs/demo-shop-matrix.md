# Demo Shop — defect traceability matrix

Source of truth: QA Practice source (`src/data/demo-shop-bugs.ts`, `src/lib/demo-shop/`). The Demo Shop replaces the former
Bug Playground (later Bug Hunt); the Bug-IDs and TC-IDs stay the same. All **15** seeded defects are automated.

Each defect has:
- a **reproduction** test (`@bug-repro`) — PASS means the defect was reproduced,
- an **expected-behaviour** test (`@known-bug`, `test.fail()`) — an *expected failure* while the defect exists;
  if the defect is fixed the test passes and Playwright reports it red, so the catalog gets updated by a human,
- for #4, #7, #9 and #13 **control** tests (`@control`) proving that the non-defective path, or the Standard mode, works.

Results (×3 = Chromium, Firefox, WebKit): local run `evidence/runs/20261228T002202Z-c42ba3`, 2026-12-28, 105 of 105 as expected.
**Production is not verified yet:** the Demo Shop is not released. Results of the former shop are in the Git history of this file.

| Bug-ID | TC-ID | Defect | Area | Severity | Spec | Reproduction | Expected behaviour | Determinism |
|---|---|---|---|---|---|---|---|---|
| [BUG-BP-01](bug-reports/BUG-BP-01.md) | TC-BUG-001 | A double click adds the product two times | Product page | Medium | `cart.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-02](bug-reports/BUG-BP-02.md) | TC-BUG-002 | The search finds nothing when the name is written in small letters | Search | Low | `catalog.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-03](bug-reports/BUG-BP-03.md) | TC-BUG-003 | The total of the cart is not rounded to two decimals | Cart | High | `cart.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-04](bug-reports/BUG-BP-04.md) | TC-BUG-004 | The new profile name is not shown at the top of the shop | Account | Medium | `account.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-05](bug-reports/BUG-BP-05.md) | TC-BUG-005 | The number of products is wrong after a category change | Product list | Low | `catalog.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-06](bug-reports/BUG-BP-06.md) | TC-BUG-006 | The quantity in the cart can go below 1 | Cart | High | `cart.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-07](bug-reports/BUG-BP-07.md) | TC-BUG-007 | The profile accepts a name made of spaces | Account | Medium | `account.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-08](bug-reports/BUG-BP-08.md) | TC-BUG-008 | The shipping policy link does nothing | Footer | Low | `feedback.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-09](bug-reports/BUG-BP-09.md) | TC-BUG-009 | An empty promo code is accepted | Cart | Medium | `feedback.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-10](bug-reports/BUG-BP-10.md) | TC-BUG-010 | The newsletter is already selected | Account | Medium | `account.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-11](bug-reports/BUG-BP-11.md) | TC-BUG-011 | Compare does not compare products | Product page | Low | `feedback.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-12](bug-reports/BUG-BP-12.md) | TC-BUG-012 | The wishlist does not save the product | Product list | Low | `feedback.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-13](bug-reports/BUG-BP-13.md) | TC-BUG-013 | Sort does not change the order of the products | Product list | Medium | `catalog.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-14](bug-reports/BUG-BP-14.md) | TC-BUG-014 | The number on the Cart button is wrong after a quantity change | Header | Medium | `cart.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |
| [BUG-BP-15](bug-reports/BUG-BP-15.md) | TC-BUG-015 | The chat looks online, but nobody is there | Live chat | Low | `feedback.bugs.spec.ts` | PASS ×3 | expected-fail ×3 | Deterministic |

## Notes
- **Mode:** tests open the shop with `?mode=bug-hunt`; the Standard mode has no seeded defects.
- **Sign-in:** only the account page needs it. Tests set the shop's own demo-session flag (`vl-lab-demo-session`) — no credentials.
- **Timers:** #11 and #12 read a message that lives 3 s; those tests freeze timers with `page.clock`.
- **Severity** is the shop's own value; **priority** is left to a human.
- Bug reports are issue-ready Markdown; nothing is filed automatically.

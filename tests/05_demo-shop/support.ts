import type { tc } from '../../fixtures';
import { SEEDED_BUGS } from '../../data/05_demo-shop/demo-shop.data';

type Annotation = ReturnType<typeof tc>;

/**
 * Test details for a seeded defect. IDs are written literally in each spec
 * (`reproduce(tc('TC-BUG-001'), bug('BUG-BP-01'))`) so the static TC/Bug
 * validators can see them; this helper checks the pair against the catalog.
 * Both tests of a defect share the TC-ID and the Bug-ID:
 *   reproduce — passes while the defect exists (proves it is reproducible),
 *   expected  — asserts correct behaviour; declared with test.fail() because the
 *               defect is known. If the defect is fixed, the expected test passes,
 *               test.fail() turns it red, and a human updates the bug catalog.
 *   control   — keeps the oracle honest (the non-defective path, or the Standard mode, still works).
 */
function details(kind: '@bug-repro' | '@known-bug' | '@control', tcId: Annotation, bugId: Annotation) {
  const known = SEEDED_BUGS.find((b) => b.tcId === tcId.description && b.bugId === bugId.description);
  if (!known) throw new Error(`${tcId.description ?? '?'} / ${bugId.description ?? '?'} is not a seeded-bug pair in demo-shop.data.ts`);
  return { tag: ['@demo-shop', kind], annotation: [tcId, bugId] };
}

export const reproduce = (tcId: Annotation, bugId: Annotation) => details('@bug-repro', tcId, bugId);
export const expected = (tcId: Annotation, bugId: Annotation) => details('@known-bug', tcId, bugId);
export const control = (tcId: Annotation, bugId: Annotation) => details('@control', tcId, bugId);

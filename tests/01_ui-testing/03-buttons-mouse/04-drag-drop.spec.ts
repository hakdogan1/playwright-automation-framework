// https://qapractice.hakdogan.com/ui-testing/drag-drop/

import { test, expect, tc } from '../../../fixtures';
import { BOARD } from '../../../data/01_ui-testing/03-buttons-mouse/drag-drop.data';
import { logVerified } from '../../../utils/log';

// Open the Drag & Drop page before each test
test.beforeEach(async ({ dragDropPage }) => {
  await dragDropPage.goto();
});

// Positive: a user can move a card to another column
test('user can move a card to another column', { tag: '@smoke', annotation: tc('TC-DND-002') }, async ({ dragDropPage }) => {
  // Drag "Design test pyramid" from "todo" to "done"
  await dragDropPage.board.move('Design test pyramid', 'done');

  // Check that the card is now the last one in "done"
  await expect(dragDropPage.board.cards('todo')).toHaveCount(0);
  await expect(dragDropPage.board.cards('done')).toHaveText(['Lint config', 'Design test pyramid']);
  await logVerified('moved card', dragDropPage.board.card('Design test pyramid'));
});

// Negative: a user cannot drop a card outside the columns
test('user cannot drop a card outside the columns', { tag: '@negative', annotation: tc('TC-DND-005') }, async ({ dragDropPage }) => {
  // Drag "Lint config" to the page title
  await dragDropPage.board.card('Lint config').dragTo(dragDropPage.heading);

  // Check that every card is still in its column
  await expect(dragDropPage.board.cards('todo')).toHaveText([...BOARD.todo]);
  await expect(dragDropPage.board.cards('doing')).toHaveText([...BOARD.doing]);
  await expect(dragDropPage.board.cards('done')).toHaveText([...BOARD.done]);
  await logVerified('card in done', dragDropPage.board.cards('done'));
});

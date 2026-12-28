// https://qapractice.hakdogan.com/ui-testing/drag-drop/

import { test, expect, tc } from '../../../fixtures';
import { BOARD } from '../../../data/01_ui-testing/03-buttons-mouse/drag-drop.data';
import { logVerified } from '../../../utils/log';

// Open the Drag & Drop page before each test
test.beforeEach(async ({ dragDropPage }) => {
  await dragDropPage.goto();
});

// Positive: a new page shows every card in its column
test('the board starts with the expected cards per column', { tag: '@smoke', annotation: tc('TC-DND-001') }, async ({ dragDropPage }) => {
  // Check the cards in the three columns
  await expect(dragDropPage.board.cards('todo')).toHaveText([...BOARD.todo]);
  await expect(dragDropPage.board.cards('doing')).toHaveText([...BOARD.doing]);
  await expect(dragDropPage.board.cards('done')).toHaveText([...BOARD.done]);
  await logVerified('first card in "todo"', dragDropPage.board.cards('todo').first());
});

// Positive: a user can move a card to another column
test('dragging a card to another column moves it to the end', { tag: '@functional', annotation: tc('TC-DND-002') }, async ({ dragDropPage }) => {
  // Drag "Design test pyramid" from todo to done
  await dragDropPage.board.move('Design test pyramid', 'done');

  // Check that the card is the last one in "done"
  await expect(dragDropPage.board.cards('todo')).toHaveCount(0);
  await expect(dragDropPage.board.cards('done')).toHaveText(['Lint config', 'Design test pyramid']);
  await logVerified('last card in "done"', dragDropPage.board.cards('done').last());
});

// Positive: a user can move a card and bring it back
test('cards can be moved back and forth without duplication', { tag: '@functional', annotation: tc('TC-DND-003') }, async ({ dragDropPage }) => {
  // Drag "QA review" to done, then back to doing
  await dragDropPage.board.move('QA review', 'done');
  await expect(dragDropPage.board.cards('done')).toHaveText(['Lint config', 'QA review']);
  await dragDropPage.board.move('QA review', 'doing');

  // Check that the card is back in "doing" and there is only one of it
  await expect(dragDropPage.board.cards('doing')).toHaveText(['Perf budget', 'QA review']);
  await expect(dragDropPage.board.cards('done')).toHaveText(['Lint config']);
  await expect(dragDropPage.board.card('QA review')).toHaveCount(1);
  await logVerified('last card in "doing"', dragDropPage.board.cards('doing').last());
});

// Edge case: a card dropped on its own column goes to the end
test('dropping a card on its own column moves it to the end of that column', { tag: '@edge', annotation: tc('TC-DND-004') }, async ({ dragDropPage }) => {
  // Drag "QA review" onto the doing column
  await dragDropPage.board.move('QA review', 'doing');

  // Check the order of the cards
  await expect(dragDropPage.board.cards('doing')).toHaveText(['Perf budget', 'QA review']);
  await logVerified('last card in "doing"', dragDropPage.board.cards('doing').last());
});

// Negative: a card dropped outside the columns does not move
test('dropping outside any column changes nothing', { tag: '@negative', annotation: tc('TC-DND-005') }, async ({ dragDropPage }) => {
  // Drag "Lint config" onto the page heading
  await dragDropPage.board.card('Lint config').dragTo(dragDropPage.heading);

  // Check that every card is still in its column
  await expect(dragDropPage.board.cards('todo')).toHaveText([...BOARD.todo]);
  await expect(dragDropPage.board.cards('doing')).toHaveText([...BOARD.doing]);
  await expect(dragDropPage.board.cards('done')).toHaveText([...BOARD.done]);
  await logVerified('card in "done"', dragDropPage.board.cards('done'));
});

// Edge case: one column can have every card
test('every card can end up in one column', { tag: '@edge', annotation: tc('TC-DND-006') }, async ({ dragDropPage }) => {
  for (const title of ['Design test pyramid', 'QA review', 'Perf budget']) {
    // Drag every card to "done"
    await dragDropPage.board.move(title, 'done');
  }

  // Check that "done" has every card and the other columns are empty
  await expect(dragDropPage.board.cards('done')).toHaveText(['Lint config', 'Design test pyramid', 'QA review', 'Perf budget']);
  await expect(dragDropPage.board.cards('todo')).toHaveCount(0);
  await expect(dragDropPage.board.cards('doing')).toHaveCount(0);
  await logVerified('last card in "done"', dragDropPage.board.cards('done').last());
});

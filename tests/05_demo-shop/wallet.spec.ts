// https://qapractice.hakdogan.com/demo-shop/wallet/

import { test, expect, tc } from '../../fixtures';
import { logVerified } from '../../utils/log';

// Positive: a customer can add money
test('a customer can add money', { tag: '@functional', annotation: tc('TC-DSH-013') }, async ({ walletPage }) => {
  // Open the page. The wallet has $50.00
  await walletPage.goto({ mode: 'standard' });
  await expect(walletPage.balance).toHaveText('$50.00');

  // Add 25.50
  await walletPage.amount.fill('25.50');
  await walletPage.addMoney.click();

  // Check the balance and the history
  await expect(walletPage.balance).toHaveText('$75.50');
  await expect(walletPage.history).toHaveText('Money added+$25.50');
  await logVerified('balance', walletPage.balance);
});

// Negative: a customer cannot add zero
test('the amount zero gives an error', { tag: '@negative', annotation: tc('TC-DSH-014') }, async ({ walletPage }) => {
  // Open the page and add 0
  await walletPage.goto({ mode: 'standard' });
  await walletPage.amount.fill('0');
  await walletPage.addMoney.click();

  // Check the error. The balance is the same
  await expect(walletPage.error).toHaveText('Enter an amount above 0.');
  await expect(walletPage.balance).toHaveText('$50.00');
  await logVerified('error', walletPage.error);
});

// Edge case: the limit is $500.00 at a time
test('an amount above the limit gives an error', { tag: '@edge', annotation: tc('TC-DSH-015') }, async ({ walletPage }) => {
  // Open the page and add one cent more than the limit
  await walletPage.goto({ mode: 'standard' });
  await walletPage.amount.fill('500.01');
  await walletPage.addMoney.click();

  // Check the error. The balance is the same
  await expect(walletPage.error).toHaveText('You can add $500.00 at a time.');
  await expect(walletPage.balance).toHaveText('$50.00');
  await logVerified('error', walletPage.error);
});

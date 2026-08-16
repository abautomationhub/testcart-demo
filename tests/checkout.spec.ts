import { test, expect } from '@playwright/test';

test.describe('Checkout - Promo Code', () => {
  test('SAVE20 reduces total by 20 percent', async ({ page }) => {
    await page.goto('/checkout');
    await page.getByTestId('promo-input').fill('SAVE20');
    await page.getByTestId('promo-apply').click();
    await expect(page.getByTestId('order-total')).toHaveText('$80.00');
  });

  test('empty cart shows error', async ({ page }) => {
    await page.goto('/checkout');
    await page.getByTestId('checkout-button').click();
    await expect(page.getByTestId('error-message')).toContainText('Cart is empty');
  });
});

test.describe('Checkout - Payment', () => {
  test('valid card proceeds to confirmation', async ({ page }) => {
    await page.goto('/checkout');
    await page.getByTestId('card-number').fill('4111111111111111');
    await page.getByTestId('pay-button').click();
    await expect(page.getByTestId('confirmation-page')).toBeVisible();
  });
});

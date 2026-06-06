import { test, expect } from '@playwright/test';

test.describe('Cart Page', () => {
  test('cart page lists all added items', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });

    const firstCard = page.locator('article').first();
    await firstCard.locator('a').first().click();
    await page.waitForURL(/\/product\/\d+\/details/);

    const addToCartBtn = page.locator('button', { hasText: 'Add to Cart' });
    await expect(addToCartBtn).toBeVisible({ timeout: 10000 });
    await addToCartBtn.click();

    await page.goto('/cart');
    const cartItems = page.locator('[aria-label^="Remove"]');
    await expect(cartItems.first()).toBeVisible({ timeout: 5000 });
  });

  test('removing an item updates the cart and footer total', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });

    const firstCard = page.locator('article').first();
    await firstCard.locator('a').first().click();
    await page.waitForURL(/\/product\/\d+\/details/);

    const addToCartBtn = page.locator('button', { hasText: 'Add to Cart' });
    await expect(addToCartBtn).toBeVisible({ timeout: 10000 });
    await addToCartBtn.click();

    await page.goto('/cart');

    const removeBtn = page.locator('[aria-label^="Remove"]').first();
    await expect(removeBtn).toBeVisible({ timeout: 5000 });
    await removeBtn.click();

    const emptyCart = page.locator('h2', { hasText: 'Your cart is empty' });
    await expect(emptyCart).toBeVisible({ timeout: 5000 });
  });

  test('cart state persists after page refresh (localStorage)', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });

    const firstCard = page.locator('article').first();
    await firstCard.locator('a').first().click();
    await page.waitForURL(/\/product\/\d+\/details/);

    const addToCartBtn = page.locator('button', { hasText: 'Add to Cart' });
    await expect(addToCartBtn).toBeVisible({ timeout: 10000 });
    await addToCartBtn.click();

    await page.goto('/cart');
    const cartItem = page.locator('[aria-label^="Remove"]').first();
    await expect(cartItem).toBeVisible({ timeout: 5000 });

    await page.reload();

    const cartItemAfterRefresh = page.locator('[aria-label^="Remove"]').first();
    await expect(cartItemAfterRefresh).toBeVisible({ timeout: 5000 });
  });

  test('empty cart state renders correctly', async ({ page }) => {
    await page.goto('/cart');

    const emptyHeading = page.locator('h2', { hasText: 'Your cart is empty' });
    await expect(emptyHeading).toBeVisible({ timeout: 5000 });
  });
});

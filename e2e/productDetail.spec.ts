import { test, expect } from '@playwright/test';

test.describe('Product Detail Page', () => {
  test('navigating to /product/:id/details shows correct product info', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });

    const firstCard = page.locator('article').first();
    await firstCard.locator('a').first().click();

    await page.waitForURL(/\/product\/\d+\/details/);

    await expect(page.locator('h1')).toBeVisible({ timeout: 10000 });
    const title = await page.locator('h1').textContent();
    expect(title).toBeTruthy();
  });

  test('add to cart button adds item and updates cart badge', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('article', { timeout: 15000 });

    const firstCard = page.locator('article').first();
    await firstCard.locator('a').first().click();
    await page.waitForURL(/\/product\/\d+\/details/);

    const addToCartBtn = page.locator('button', { hasText: 'Add to Cart' });
    await expect(addToCartBtn).toBeVisible({ timeout: 10000 });
    await addToCartBtn.click();

    const cartBadge = page.locator('nav').locator('span.rounded-full');
    await expect(cartBadge).toBeVisible({ timeout: 5000 });
  });

  test('invalid product ID shows error state', async ({ page }) => {
    await page.goto('/product/99999999/details');

    const errorHeading = page.locator('h3', { hasText: 'Product not found' });
    await expect(errorHeading).toBeVisible({ timeout: 10000 });
  });
});

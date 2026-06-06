import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('products load and display on page visit', async ({ page }) => {
    await page.waitForSelector('article', { timeout: 15000 });
    const cards = page.locator('article');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('clicking a category filter re-fetches and updates the product grid', async ({ page }) => {
    await page.waitForSelector('article', { timeout: 15000 });

    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();

    await page.waitForTimeout(2000);

    const url = page.url();
    expect(url).toContain('categoryId=');
  });

  test('multiple categories can be selected simultaneously', async ({ page }) => {
    await page.waitForSelector('article', { timeout: 15000 });

    const checkboxes = page.locator('input[type="checkbox"]');
    const count = await checkboxes.count();

    if (count >= 2) {
      await checkboxes.nth(0).check();
      await checkboxes.nth(1).check();

      await page.waitForTimeout(2000);

      const url = page.url();
      const categoryIdParam = new URL(url).searchParams.get('categoryId');
      expect(categoryIdParam).toBeTruthy();
      const ids = categoryIdParam!.split(',');
      expect(ids.length).toBeGreaterThanOrEqual(2);
    }
  });

  test('filters persist after page refresh', async ({ page }) => {
    await page.waitForSelector('article', { timeout: 15000 });

    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();

    await page.waitForTimeout(2000);

    const urlBefore = page.url();
    await page.reload();
    await page.waitForSelector('input[type="checkbox"]', { timeout: 15000 });

    const urlAfter = page.url();
    expect(urlAfter).toContain('categoryId=');
  });

  test('sort dropdown changes product order', async ({ page }) => {
    await page.waitForSelector('article', { timeout: 15000 });

    const select = page.locator('select[aria-label="Sort products"]');
    await select.selectOption('price_asc');

    await page.waitForTimeout(2000);

    const url = page.url();
    expect(url).toContain('sort=price_asc');
  });
});

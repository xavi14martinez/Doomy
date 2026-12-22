import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures/test-fixtures';
import { addFirstProductToCart } from './helpers/shop.helpers';

/**
 * Runs the configured accessibility rules against the current page.
 */
async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
    .analyze();

  expect(results.violations).toEqual([]);
}

test('should not have accessibility violations on the product catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on the product detail page', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on the shopping cart', async ({ page }) => {
  await addFirstProductToCart(page);

  await expect(page.locator('.cart-item')).toHaveCount(1);

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on checkout', async ({ page }) => {
  await addFirstProductToCart(page);
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByRole('heading', { name: 'Finalizar compra' })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on the order history', async ({ page }) => {
  await page.goto('/orders');

  await expect(page.getByRole('heading', { name: 'Mis pedidos' })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on the profile page', async ({ page }) => {
  await page.goto('/profile');

  await expect(page.getByRole('heading', { name: 'Mi perfil' })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

test('should not have accessibility violations on settings', async ({ page }) => {
  await page.goto('/settings');

  await expect(page.getByRole('heading', { name: 'Configuración' })).toBeVisible();

  await expectNoAccessibilityViolations(page);
});

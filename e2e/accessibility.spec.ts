import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

import { expect, test } from './fixtures/test-fixtures';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];

/**
 * Runs the configured accessibility rules against the current page.
 */
async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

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

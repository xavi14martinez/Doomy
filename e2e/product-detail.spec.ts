import { expect, test } from './fixtures/test-fixtures';

test('should navigate to the product detail page and return to the catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await page.locator('.product-card').first().click();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.getByText('Test Brand')).toBeVisible();

  await page.getByRole('link', { name: /Volver al catálogo/ }).click();

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();
});

import { expect, test } from './fixtures/test-fixtures';

test('should persist cart quantities and allow removing products', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();

  await expect(page.locator('.cart-item')).toHaveCount(1);

  await page.getByRole('button', { name: 'Aumentar cantidad de Product 1' }).click();

  await expect(page.locator('.cart-item__quantity-value')).toHaveText('2');

  await page.reload();

  await expect(page.locator('.cart-item__quantity-value')).toHaveText('2');

  await page.getByRole('button', { name: 'Eliminar Product 1' }).click();

  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();
});

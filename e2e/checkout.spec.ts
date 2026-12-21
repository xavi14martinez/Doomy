import { expect, test } from './fixtures/test-fixtures';

test('should prevent checkout when required address fields are empty', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByRole('heading', { name: 'Finalizar compra' })).toBeVisible();

  await page.getByLabel('Nombre completo').clear();

  // Use the textbox role to avoid matching the shipping section landmark.
  await page.getByRole('textbox', { name: 'Dirección', exact: true }).clear();

  await expect(page.getByRole('button', { name: 'Confirmar pedido' })).toBeDisabled();
});

test('should complete checkout using the saved demo address', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByLabel('Nombre completo')).toHaveValue('Lucas Fernández Vidal');
  await expect(page.getByLabel('Ciudad')).toHaveValue('Barcelona');

  await page.getByRole('button', { name: 'Confirmar pedido' }).click();

  await expect(page.getByRole('heading', { name: '¡Gracias por tu pedido!' })).toBeVisible();
  await expect(page.getByText(/DMY-/)).toBeVisible();

  await page.goto('/cart');

  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();
});

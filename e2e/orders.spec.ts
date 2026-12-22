import { expect, test } from './fixtures/test-fixtures';

test('should complete a purchase, persist the order and download its invoice', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();
  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await page.getByRole('button', { name: 'Confirmar pedido' }).click();

  await expect(page.getByRole('heading', { name: '¡Gracias por tu pedido!' })).toBeVisible();

  const savedOrders = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('doomy-orders') ?? '[]');
  });

  expect(savedOrders).toHaveLength(1);

  await page.goto('/orders');

  await expect(page.getByRole('heading', { name: 'Mis pedidos' })).toBeVisible();
  await expect(page.locator('.order-card')).toHaveCount(1);

  await page.getByRole('link', { name: /Ver pedido/ }).click();

  await expect(page.getByRole('heading', { name: /Pedido DMY-/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Productos del pedido' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');

  await page.getByRole('button', { name: 'Descargar factura PDF' }).click();

  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
});

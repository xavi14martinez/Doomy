import { expect, test } from './fixtures/test-fixtures';
import { createOrder } from './fixtures/test-data';

async function seedOrders(page: import('@playwright/test').Page): Promise<void> {
  const orders = Array.from({ length: 8 }, (_, index) => createOrder(index + 1));

  await page.addInitScript((savedOrders) => {
    localStorage.setItem('doomy-orders', JSON.stringify(savedOrders));
  }, orders);
}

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

test('should search orders by product name', async ({ page }) => {
  await seedOrders(page);
  await page.goto('/orders');

  await page.getByRole('searchbox', { name: 'Buscar pedidos' }).fill('Order Product 3');

  await expect(page.locator('.order-card')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'DMY-E2E-03' })).toBeVisible();
});

test('should filter orders by status', async ({ page }) => {
  await seedOrders(page);
  await page.goto('/orders');

  await page.getByLabel('Estado').selectOption('shipped');

  await expect(page.locator('.order-card')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'DMY-E2E-02' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'DMY-E2E-05' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'DMY-E2E-08' })).toBeVisible();
});

test('should sort orders by total amount', async ({ page }) => {
  await seedOrders(page);
  await page.goto('/orders');

  await page.getByLabel('Ordenar por').selectOption('total-desc');

  await expect(page.locator('.order-card').first().getByRole('heading')).toHaveText('DMY-E2E-08');
});

test('should paginate order history', async ({ page }) => {
  await seedOrders(page);
  await page.goto('/orders');

  await expect(page.locator('.order-card')).toHaveCount(6);
  await expect(page.getByText('Página 1 de 2')).toBeVisible();

  await page
    .getByRole('navigation', { name: 'Paginación de pedidos' })
    .getByRole('button', { name: 'Siguiente' })
    .click();

  await expect(page.locator('.order-card')).toHaveCount(2);
  await expect(page.getByText('Página 2 de 2')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'DMY-E2E-02' })).toBeVisible();
});

test('should show an empty state when no orders match the filters', async ({ page }) => {
  await seedOrders(page);
  await page.goto('/orders');

  await page.getByRole('searchbox', { name: 'Buscar pedidos' }).fill('no existe');

  await expect(page.getByRole('heading', { name: 'No se han encontrado pedidos' })).toBeVisible();
  await expect(page.locator('.order-card')).toHaveCount(0);

  await page
    .locator('.orders-page__filtered-empty')
    .getByRole('button', { name: 'Limpiar filtros' })
    .click();

  await expect(page.locator('.order-card')).toHaveCount(6);
});

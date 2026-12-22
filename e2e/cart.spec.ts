import { expect, test } from './fixtures/test-fixtures';
import { productDetail } from './fixtures/test-data';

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

test('should not allow increasing the quantity beyond available stock', async ({ page }) => {
  await page.route('https://dummyjson.com/products/1', async (route) => {
    await route.fulfill({
      json: {
        ...productDetail,
        stock: 2,
      },
    });
  });

  await page.goto('/products/1');

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();

  const increaseButton = page.getByRole('button', {
    name: 'Aumentar cantidad de Product 1',
  });

  await increaseButton.click();

  await expect(page.locator('.cart-item__quantity-value')).toHaveText('2');
  await expect(increaseButton).toBeDisabled();

  const savedCart = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('techmarket-cart') ?? '[]');
  });

  expect(savedCart).toHaveLength(1);
  expect(savedCart[0].quantity).toBe(2);
});

test('should clear the entire cart and keep it empty after reloading', async ({ page }) => {
  await page.goto('/catalog');
  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.getByRole('link', { name: 'Ver carrito' }).click();

  await expect(page.locator('.cart-item')).toHaveCount(1);

  await page.getByRole('button', { name: 'Vaciar carrito' }).click();

  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();

  await page.reload();

  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();

  const savedCart = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('techmarket-cart') ?? '[]');
  });

  expect(savedCart).toEqual([]);
});

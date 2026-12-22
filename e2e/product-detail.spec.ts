import { expect, test } from './fixtures/test-fixtures';
import { productDetail } from './fixtures/test-data';

test('should navigate to the product detail page and return to the catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await page.locator('.product-card').first().click();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.getByText('Test Brand')).toBeVisible();

  await page.getByRole('link', { name: /Volver al catálogo/ }).click();

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();
});

test('should change the main product image using the gallery', async ({ page }) => {
  await page.goto('/products/1');

  const mainImage = page.locator('.product-gallery__image');

  await expect(mainImage).toBeVisible();
  await expect(mainImage).toHaveAttribute('src', productDetail.images[0]);

  await page.getByRole('button', { name: 'Mostrar imagen 2 de Product 1' }).click();

  await expect(mainImage).toHaveAttribute('src', productDetail.images[1]);
  await expect(page.getByRole('button', { name: 'Mostrar imagen 2 de Product 1' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('should display related products without recommending the current product', async ({
  page,
}) => {
  await page.goto('/products/1');

  await expect(page.getByRole('heading', { name: 'Product 2', exact: true })).toBeVisible();
  await expect(
    page.locator('.product-detail').getByRole('heading', { name: 'Product 1', exact: true }),
  ).toHaveCount(1);
});

test('should open the comparison, change the alternative product and restore focus when closing', async ({
  page,
}) => {
  await page.goto('/products/1');

  const compareButton = page.getByRole('button', { name: 'Comparar' });

  await compareButton.click();

  const dialog = page.getByRole('dialog');

  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'Comparar productos' })).toBeVisible();

  const closeButton = dialog.getByRole('button', { name: 'Cerrar comparador' });

  await expect(closeButton).toBeFocused();

  const productSelector = dialog.getByLabel('Seleccionar producto');

  await expect(productSelector).toBeVisible();
  await expect(productSelector.locator('option')).toHaveCount(2);

  await productSelector.selectOption('3');

  await expect(dialog.getByRole('heading', { name: 'Product 3', exact: true })).toBeVisible();

  await page.keyboard.press('Escape');

  await expect(dialog).not.toBeVisible();
  await expect(compareButton).toBeFocused();
});

test('should keep keyboard focus inside the comparison dialog', async ({ page }) => {
  await page.goto('/products/1');

  await page.getByRole('button', { name: 'Comparar' }).click();

  const dialog = page.getByRole('dialog');
  const closeButton = dialog.getByRole('button', { name: 'Cerrar comparador' });
  const productSelector = dialog.getByLabel('Seleccionar producto');

  await expect(closeButton).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(productSelector).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(closeButton).toBeFocused();
});

test('should prevent adding a product without stock to the cart', async ({ page }) => {
  await page.route('https://dummyjson.com/products/1', async (route) => {
    await route.fulfill({
      json: {
        ...productDetail,
        stock: 0,
        availabilityStatus: 'Out of Stock',
      },
    });
  });

  await page.goto('/products/1');

  await expect(page.getByLabel('Producto sin stock')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sin stock' })).toBeDisabled();

  await expect
    .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('techmarket-cart') ?? '[]')))
    .toEqual([]);
});

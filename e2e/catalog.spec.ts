import { expect, test } from './fixtures/test-fixtures';
import { PAGE_SIZE } from './fixtures/test-data';

test('should display the product catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();
  await expect(page.locator('.product-catalog-results__items > li')).toHaveCount(PAGE_SIZE);
  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.getByText('Página 1 de 2')).toBeVisible();
});

test('should search products', async ({ page }) => {
  await page.goto('/catalog');

  const searchInput = page.getByRole('searchbox', { name: 'Búsqueda' });
  await searchInput.fill('phone');

  await expect(page.getByRole('heading', { name: 'Phone Pro' })).toBeVisible();
  await expect(page.locator('.product-catalog-results__items > li')).toHaveCount(1);
});

test('should display an empty state when the search returns no products', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByRole('searchbox', { name: 'Búsqueda' }).fill('no-results');

  await expect(page.getByText('No hay resultados para tu búsqueda.')).toBeVisible();
  await expect(page.locator('.product-catalog-results__items > li')).toHaveCount(0);
});

test('should restore the catalogue when clearing the search', async ({ page }) => {
  await page.goto('/catalog');

  const searchInput = page.getByRole('searchbox', { name: 'Búsqueda' });
  await searchInput.fill('phone');

  await expect(page.getByRole('heading', { name: 'Phone Pro' })).toBeVisible();

  await searchInput.clear();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.locator('.product-catalog-results__items > li')).toHaveCount(PAGE_SIZE);
});

test('should filter products by category', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByLabel('Categoría').selectOption('smartphones');

  await expect(page.getByRole('heading', { name: 'Smartphone Product' })).toBeVisible();
  await expect(page.locator('.product-catalog-results__items > li')).toHaveCount(1);
});

test('should sort products by price', async ({ page }) => {
  await page.goto('/catalog');

  const sortingSelect = page.getByLabel('Ordenar por');
  await sortingSelect.selectOption('price-asc');

  await expect(sortingSelect).toHaveValue('price-asc');
  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
});

test('should navigate between catalogue pages', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByRole('button', { name: 'Siguiente' }).click();

  await expect(page.getByText('Página 2 de 2')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Product 13' })).toBeVisible();

  await page.getByRole('button', { name: 'Anterior' }).click();

  await expect(page.getByText('Página 1 de 2')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
});

test('should disable pagination buttons at the boundaries', async ({ page }) => {
  await page.goto('/catalog');

  const previousButton = page.getByRole('button', { name: 'Anterior' });
  const nextButton = page.getByRole('button', { name: 'Siguiente' });

  await expect(previousButton).toBeDisabled();
  await expect(nextButton).toBeEnabled();

  await nextButton.click();

  await expect(previousButton).toBeEnabled();
  await expect(nextButton).toBeDisabled();
});

test('should display an error when the products API fails', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('alert')).toHaveText(
    'No se pudieron cargar los productos. Inténtalo de nuevo más tarde.',
  );
});

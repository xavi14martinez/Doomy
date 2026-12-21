import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGE_SIZE = 12;

function createProduct(id: number) {
  return {
    id,
    title: `Product ${id}`,
    description: `Description for product ${id}`,
    category: 'smartphones',
    price: id * 10,
    stock: 100 - id,
    thumbnail: `https://example.com/product-${id}.jpg`,
  };
}

const allProducts = Array.from({ length: 20 }, (_, index) => createProduct(index + 1));

const productDetail = {
  ...createProduct(1),
  brand: 'Test Brand',
  sku: 'TEST-001',
  rating: 4.5,
  discountPercentage: 10,
  tags: ['smartphone', 'test'],
  images: ['https://example.com/product-1.jpg'],
  warrantyInformation: '2 years',
  shippingInformation: 'Free shipping',
  availabilityStatus: 'In Stock',
  returnPolicy: '30 days',
};

test.beforeEach(async ({ page }, testInfo) => {
  const shouldFailProductsRequest =
    testInfo.title === 'should display an error when the products API fails';

  // Clear test data only once per test, not on every navigation or reload.
  await page.addInitScript(() => {
    const cleanupKey = 'doomy-e2e-storage-cleaned';

    if (sessionStorage.getItem(cleanupKey) === 'true') {
      return;
    }

    localStorage.removeItem('techmarket-cart');
    localStorage.removeItem('doomy-orders');
    localStorage.removeItem('doomy-settings');

    sessionStorage.setItem(cleanupKey, 'true');
  });

  await page.route('https://dummyjson.com/**', async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    if (pathname === '/products/category-list') {
      await route.fulfill({
        json: ['smartphones', 'laptops'],
      });
      return;
    }

    if (pathname === '/products/search') {
      const query = url.searchParams.get('q');

      await route.fulfill({
        json: {
          products: query === 'no-results' ? [] : [{ ...createProduct(1), title: 'Phone Pro' }],
          total: query === 'no-results' ? 0 : 1,
          skip: 0,
          limit: 12,
        },
      });
      return;
    }

    if (pathname.startsWith('/products/category/')) {
      await route.fulfill({
        json: {
          products: [{ ...createProduct(1), title: 'Smartphone Product' }],
          total: 1,
          skip: 0,
          limit: 12,
        },
      });
      return;
    }

    if (pathname === '/products') {
      if (shouldFailProductsRequest) {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Internal Server Error' }),
        });
        return;
      }

      const skip = Number(url.searchParams.get('skip') ?? 0);
      const limit = Number(url.searchParams.get('limit') ?? 12);

      await route.fulfill({
        json: {
          products: allProducts.slice(skip, skip + limit),
          total: allProducts.length,
          skip,
          limit,
        },
      });
      return;
    }

    if (/^\/products\/\d+$/.test(pathname)) {
      await route.fulfill({ json: productDetail });
      return;
    }

    await route.fulfill({
      status: 404,
      json: { message: 'Not found' },
    });
  });
});

test('should display the Doomy landing page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Las cosas que te gustan/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explorar productos/ })).toBeVisible();
});

test('should display the product catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();
  await expect(page.locator('.product-list__items > li')).toHaveCount(PAGE_SIZE);
  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.getByText('Página 1 de 2')).toBeVisible();
});

test('should search products', async ({ page }) => {
  await page.goto('/catalog');

  const searchInput = page.getByRole('searchbox', {
    name: 'Búsqueda',
  });

  await searchInput.fill('phone');

  await expect(page.getByRole('heading', { name: 'Phone Pro' })).toBeVisible();
  await expect(page.locator('.product-list__items > li')).toHaveCount(1);
});

test('should display an empty state when the search returns no products', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByRole('searchbox', { name: 'Búsqueda' }).fill('no-results');

  await expect(page.getByText('No hay resultados para tu búsqueda.')).toBeVisible();
  await expect(page.locator('.product-list__items > li')).toHaveCount(0);
});

test('should restore the catalogue when clearing the search', async ({ page }) => {
  await page.goto('/catalog');

  const searchInput = page.getByRole('searchbox', {
    name: 'Búsqueda',
  });

  await searchInput.fill('phone');

  await expect(page.getByRole('heading', { name: 'Phone Pro' })).toBeVisible();

  await searchInput.clear();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.locator('.product-list__items > li')).toHaveCount(PAGE_SIZE);
});

test('should filter products by category', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByLabel('Categoría').selectOption('smartphones');

  await expect(page.getByRole('heading', { name: 'Smartphone Product' })).toBeVisible();
  await expect(page.locator('.product-list__items > li')).toHaveCount(1);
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

test('should navigate to the product detail page and return to the catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await page.locator('.product-card').first().click();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();
  await expect(page.getByText('Test Brand')).toBeVisible();

  await page.getByRole('link', { name: /Volver al catálogo/ }).click();

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();
});

test('should complete a purchase and persist the created order', async ({ page }) => {
  await page.goto('/catalog');

  await page.locator('.product-card').first().click();

  await page.getByRole('button', { name: 'Añadir al carrito' }).click();

  await expect(page.locator('.product-information__cart-feedback')).toContainText(
    'Product 1 se ha añadido al carrito',
  );

  await page.getByRole('link', { name: 'Ver carrito' }).click();

  await expect(page.getByRole('heading', { name: 'Carrito' })).toBeVisible();
  await expect(page.locator('.cart-item')).toHaveCount(1);

  await page.getByRole('link', { name: 'Finalizar compra' }).click();

  await expect(page.getByRole('heading', { name: 'Finalizar compra' })).toBeVisible();
  await expect(page.getByLabel('Nombre completo')).toHaveValue('Lucas Fernández Vidal');
  await expect(page.getByLabel('Ciudad')).toHaveValue('Barcelona');

  await page.getByRole('button', { name: 'Confirmar pedido' }).click();

  await expect(page.getByRole('heading', { name: '¡Gracias por tu pedido!' })).toBeVisible();
  await expect(page.getByText(/DMY-/)).toBeVisible();

  const savedOrders = await page.evaluate(() => {
    return JSON.parse(localStorage.getItem('doomy-orders') ?? '[]');
  });

  expect(savedOrders).toHaveLength(1);

  await page.goto('/cart');
  await expect(page.getByText('Tu carrito está vacío')).toBeVisible();

  await page.goto('/orders');

  await expect(page.getByRole('heading', { name: 'Mis pedidos' })).toBeVisible();
  await expect(page.locator('.order-card')).toHaveCount(1);
  await expect(page.getByText('Product 1')).toBeVisible();
});

test('should persist communication preferences after reloading settings', async ({ page }) => {
  await page.goto('/settings');

  const promotionalEmails = page.locator('#promotional-emails');

  await expect(promotionalEmails).not.toBeChecked();

  // Click the visible label because the native checkbox is visually hidden by the custom switch.
  await page.locator('label[for="promotional-emails"]').click();

  await expect(promotionalEmails).toBeChecked();

  await page.reload();

  await expect(page.locator('#promotional-emails')).toBeChecked();
});

test('should not have accessibility violations on the product catalogue', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible();

  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
    .analyze();

  expect(accessibilityScanResults.violations).toEqual([]);
});

test('should not have accessibility violations on the product detail page', async ({ page }) => {
  await page.goto('/catalog');

  await page.locator('.product-card').first().click();

  await expect(page.getByRole('heading', { name: 'Product 1', exact: true })).toBeVisible();

  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
    .analyze();

  expect(accessibilityScanResults.violations).toEqual([]);
});

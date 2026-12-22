import { test as base } from '@playwright/test';

import { allProducts, productDetail, createProduct } from './test-data';

/**
 * Applies the sorting parameters sent by ProductService to mock responses.
 */
function sortProducts<T extends { [key: string]: unknown }>(products: T[], url: URL): T[] {
  const sortBy = url.searchParams.get('sortBy');
  const order = url.searchParams.get('order');

  if (!sortBy || !order) {
    return products;
  }

  return [...products].sort((first, second) => {
    const firstValue = first[sortBy];
    const secondValue = second[sortBy];

    if (typeof firstValue === 'number' && typeof secondValue === 'number') {
      return order === 'desc' ? secondValue - firstValue : firstValue - secondValue;
    }

    const comparison = String(firstValue ?? '').localeCompare(String(secondValue ?? ''));

    return order === 'desc' ? -comparison : comparison;
  });
}

/**
 * Configures a deterministic browser environment for marketplace E2E tests.
 * External product requests are intercepted and answered with mock data.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    // Clear persistent test data once per test, including across page reloads.
    await page.addInitScript(() => {
      const cleanupKey = 'doomy-e2e-storage-cleaned';

      if (sessionStorage.getItem(cleanupKey) === 'true') {
        return;
      }

      localStorage.removeItem('techmarket-cart');
      localStorage.removeItem('doomy-orders');
      localStorage.removeItem('doomy-settings');
      localStorage.removeItem('doomy-profile');
      localStorage.removeItem('product-list-view-mode');

      sessionStorage.setItem(cleanupKey, 'true');
    });

    await page.route('https://dummyjson.com/**', async (route) => {
      const url = new URL(route.request().url());
      const pathname = url.pathname;

      if (pathname === '/products/category-list') {
        await route.fulfill({ json: ['smartphones', 'laptops'] });
        return;
      }

      if (pathname === '/products/search') {
        const query = url.searchParams.get('q');
        const products =
          query === 'no-results' ? [] : [{ ...createProduct(1), title: 'Phone Pro' }];

        await route.fulfill({
          json: {
            products: sortProducts(products, url),
            total: products.length,
            skip: 0,
            limit: 12,
          },
        });
        return;
      }

      if (pathname.startsWith('/products/category/')) {
        const products =
          url.searchParams.get('limit') === '0'
            ? [createProduct(1), createProduct(2), createProduct(3)]
            : [{ ...createProduct(1), title: 'Smartphone Product' }];

        await route.fulfill({
          json: {
            products: sortProducts(products, url),
            total: products.length,
            skip: 0,
            limit: Number(url.searchParams.get('limit') ?? 12),
          },
        });
        return;
      }

      if (pathname === '/products') {
        const shouldFailProductsRequest =
          new URL(page.url()).searchParams.get('e2eFailProducts') === '1';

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
        const products = sortProducts(allProducts, url);

        await route.fulfill({
          json: {
            products: products.slice(skip, skip + limit),
            total: products.length,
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

    await use(page);
  },
});

export { expect } from '@playwright/test';

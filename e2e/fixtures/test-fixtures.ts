import { test as base } from '@playwright/test';

import { allProducts, productDetail, createProduct } from './test-data';

/**
 * Configures a deterministic browser environment for marketplace E2E tests.
 * External product requests are intercepted and answered with mock data.
 */
export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const shouldFailProductsRequest =
      testInfo.title === 'should display an error when the products API fails';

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
            products,
            total: products.length,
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

    await use(page);
  },
});

export { expect } from '@playwright/test';

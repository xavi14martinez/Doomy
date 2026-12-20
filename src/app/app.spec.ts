import { routes } from './app.routes';

describe('Marketplace routes', () => {
  /**
   * Verifies that the root route loads the shared store layout.
   */
  it('should configure StoreLayout as the root route component', () => {
    const rootRoute = routes.find((route) => route.path === '');

    expect(rootRoute?.loadComponent).toBeDefined();
    expect(rootRoute?.children).toBeDefined();
  });

  /**
   * Verifies that the catalog is available at the root path.
   */
  it('should configure the catalog as the default child route', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const catalogRoute = rootRoute?.children?.find((route) => route.path === '');

    expect(catalogRoute?.loadComponent).toBeDefined();
  });

  /**
   * Verifies that product details are accessible through their identifiers.
   */
  it('should configure the product detail route', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const detailRoute = rootRoute?.children?.find((route) => route.path === 'products/:id');

    expect(detailRoute?.loadComponent).toBeDefined();
  });

  /**
   * Verifies that unknown URLs redirect to the catalog.
   */
  it('should redirect unknown routes to the root path', () => {
    const fallbackRoute = routes.find((route) => route.path === '**');

    expect(fallbackRoute?.redirectTo).toBe('');
  });
});

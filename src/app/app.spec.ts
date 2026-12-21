import { routes } from './app.routes';

describe('Marketplace routes', () => {
  it('should configure StoreLayout as the root route component', () => {
    const rootRoute = routes.find((route) => route.path === '');

    expect(rootRoute?.loadComponent).toBeDefined();
    expect(rootRoute?.children).toBeDefined();
  });

  it('should configure the home page as the default child route', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const homeRoute = rootRoute?.children?.find((route) => route.path === '');

    expect(homeRoute?.loadComponent).toBeDefined();
  });

  it('should configure the product catalogue at /catalog', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const catalogRoute = rootRoute?.children?.find((route) => route.path === 'catalog');

    expect(catalogRoute?.loadComponent).toBeDefined();
  });

  it('should configure the product detail route', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const detailRoute = rootRoute?.children?.find((route) => route.path === 'products/:id');

    expect(detailRoute?.loadComponent).toBeDefined();
  });

  it('should configure the shopping cart route', () => {
    const rootRoute = routes.find((route) => route.path === '');
    const cartRoute = rootRoute?.children?.find((route) => route.path === 'cart');

    expect(cartRoute?.loadComponent).toBeDefined();
  });

  it('should redirect unknown URLs to the home page', () => {
    const fallbackRoute = routes.find((route) => route.path === '**');

    expect(fallbackRoute?.redirectTo).toBe('');
  });
});

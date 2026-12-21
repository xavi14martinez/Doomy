import { Routes } from '@angular/router';

/**
 * Defines the public marketplace routes.
 * StoreLayout provides the shared interface for all public pages.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/store-layout/store-layout').then((module) => module.StoreLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/pages/home/home').then((module) => module.Home),
      },
      {
        path: 'catalog',
        loadComponent: () =>
          import('./features/products/pages/product-list/product-list').then(
            (module) => module.ProductList,
          ),
      },
      {
        path: 'products/:id',
        loadComponent: () =>
          import('./features/products/pages/product-detail/product-detail').then(
            (module) => module.ProductDetail,
          ),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./features/cart/pages/shopping-cart-page/shopping-cart-page').then(
            (module) => module.ShoppingCartPage,
          ),
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('./features/cart/pages/checkout-page/checkout-page').then(
            (module) => module.CheckoutPage,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/account/pages/profile-page/profile-page').then(
            (module) => module.ProfilePage,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/account/pages/settings-page/settings-page').then(
            (module) => module.SettingsPage,
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./features/orders/pages/orders-page/orders-page').then(
            (module) => module.OrdersPage,
          ),
      },
      {
        path: 'orders/:id',
        loadComponent: () =>
          import('./features/orders/pages/order-detail-page/order-detail-page').then(
            (module) => module.OrderDetailPage,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];

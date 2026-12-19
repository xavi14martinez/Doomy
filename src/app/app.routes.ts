import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/products/pages/product-list/product-list').then(
        (module) => module.ProductList,
      ),
    children: [
      {
        path: 'loader',
        loadComponent: () =>
          import('./shared/components/loader/loader').then((module) => module.Loader),
      },
    ],
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/pages/product-detail/product-detail').then(
        (module) => module.ProductDetail,
      ),
  },
];

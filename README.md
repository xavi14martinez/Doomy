# Product List

[![CI](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml/badge.svg)](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml)

A modern, responsive product catalogue application built with **Angular 22**, **TypeScript** and the [DummyJSON API](https://dummyjson.com/).

The project demonstrates modern Angular development practices, component-based architecture, reactive state management, automated testing and continuous deployment to Cloudflare Workers.

**Live demo:** [product-list-angular.javiermartinez.workers.dev](https://product-list-angular.javiermartinez.workers.dev)

## Features

### Product catalogue

- Browse products fetched from the DummyJSON API.
- Search products with a 400 ms debounce.
- Filter products by category.
- Sort products by multiple fields:
  - Price (ascending / descending).
  - Title (ascending / descending).
  - Rating (ascending / descending).
  - Stock (ascending / descending).
- Paginate product results.
- Display product information, prices, categories and stock availability.
- Loading, empty and error states.

### Product details

- Dedicated route for each product.
- Interactive product image gallery.
- Product information including brand, SKU, price and discount.
- Rating and stock information.
- Tags, shipping information, warranty and return policy.

## Technical highlights

- **Standalone components** following modern Angular architecture.
- **Angular Signals** and computed values for reactive state management.
- **httpResource** for declarative HTTP data fetching.
- **Lazy-loaded routes** to optimize the initial bundle size.
- **Reusable components** for pagination, product cards, filters and loading states.
- **Strict TypeScript** configuration.
- **Vitest** for unit testing.
- **ESLint** and **Prettier** for code quality and consistency.
- **GitHub Actions** for continuous integration.
- **Cloudflare Workers Static Assets** for deployment and hosting.

## Tech stack

| Technology         | Purpose                               |
| ------------------ | ------------------------------------- |
| Angular 22         | Frontend framework                    |
| TypeScript 6       | Application language                  |
| RxJS               | Reactive programming                  |
| Angular Signals    | Reactive state management             |
| DummyJSON          | Product API                           |
| Vitest             | Unit testing                          |
| ESLint             | Static analysis                       |
| Prettier           | Code formatting                       |
| GitHub Actions     | Continuous integration                |
| Wrangler           | Cloudflare development and deployment |
| Cloudflare Workers | Application hosting                   |

## Project structure

```text
src/
└── app/
    ├── features/
    │   └── products/
    │       ├── components/
    │       │   ├── product-card/
    │       │   └── product-filters/
    │       ├── pages/
    │       │   ├── product-list/
    │       │   └── product-detail/
    │       └── services/
    ├── shared/
    │   └── components/
    │       ├── loader/
    │       └── pagination/
    ├── models/
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts

public/
├── favicon.ico
└── ...

wrangler.jsonc
```

## Getting started

### Prerequisites

- Node.js 24+
- npm 11+

###

# Product List

[![CI](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml/badge.svg)](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml)

A modern, responsive product catalogue built with **Angular 22**, **TypeScript 6** and the [DummyJSON API](https://dummyjson.com/).

This project showcases modern Angular development, reactive state management, component-based architecture, automated testing, accessibility validation and continuous integration.

**Live demo:** https://product-list-angular.javiermartinez.workers.dev

**Repository:** https://github.com/xavi14martinez/Product-List-Angular

## Features

### Product catalogue

- Browse products fetched from the DummyJSON API.
- Search products with debounce.
- Filter products by category.
- Sort products by price, title, rating and stock, in ascending or descending order.
- Paginate product results.
- Display product images, prices, categories and stock availability.
- Handle loading, empty and error states.

### Product details

- Dedicated route for each product.
- Interactive product image gallery.
- Product information including brand, SKU, price and discount.
- Rating and stock information.
- Product tags, shipping information, warranty and return policy.

### Accessibility and user experience

- Semantic HTML and landmark elements.
- Accessible colour contrast.
- Automated accessibility checks using axe-core.
- Responsive layout for different screen sizes.
- Clear loading, empty and error feedback.

## Architecture and technical decisions

The application follows a feature-oriented structure, separating product-specific functionality from reusable shared components.

Key implementation decisions:

- **Standalone components:** modern Angular component architecture without NgModules.
- **Signals:** reactive state management and derived values using computed signals.
- **httpResource:** declarative HTTP data fetching integrated with Angular reactivity.
- **Lazy-loaded routes:** load product detail functionality on demand.
- **Reusable components:** shared pagination, product cards, filters and loading states.
- **Strict TypeScript:** stronger type safety and maintainability.
- **Separation of concerns:** UI components, data services and domain models have distinct responsibilities.

## Tech stack

| Technology         | Purpose                               |
| ------------------ | ------------------------------------- |
| Angular 22         | Frontend framework                    |
| TypeScript 6       | Application language                  |
| RxJS               | Reactive programming                  |
| Angular Signals    | Reactive state management             |
| DummyJSON          | External product API                  |
| Vitest             | Unit testing                          |
| Playwright         | End-to-end testing                    |
| axe-core           | Automated accessibility testing       |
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
    │       ├── models/
    │       ├── pages/
    │       │   ├── product-list/
    │       │   └── product-detail/
    │       └── services/
    ├── shared/
    │   └── components/
    │       ├── loader/
    │       └── pagination/
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts

e2e/
└── product-list.spec.ts

.github/
└── workflows/
    └── ci.yml

playwright.config.ts
wrangler.jsonc
```

## Getting started

### Prerequisites

- Node.js 24+
- npm 11+

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/xavi14martinez/Product-List-Angular.git
cd Product-List-Angular
npm ci
```

### Development server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

The development server automatically reloads when source files change.

## Quality checks and testing

### Linting

```bash
npm run lint
```

Automatically fix supported linting issues:

```bash
npm run lint:fix
```

### Formatting

Check formatting:

```bash
npm run format:check
```

Format the project:

```bash
npm run format
```

### Unit tests

Run tests in watch mode:

```bash
npm run test
```

Run tests once, without watch mode:

```bash
npm run test:ci
```

### End-to-end and accessibility tests

Install the Playwright browser binaries:

```bash
npx playwright install
```

Run the complete E2E suite:

```bash
npm run e2e
```

The Playwright suite validates the main user flows, including:

- Product catalogue rendering.
- Product search and empty states.
- Search reset.
- Category filtering.
- Product sorting.
- Pagination and boundary conditions.
- API error handling.
- Product detail navigation.
- Automated accessibility checks on catalogue and detail pages.

Accessibility tests use axe-core with WCAG 2.0 and 2.1 A/AA rules and best-practice checks.

## Production build

Generate an optimized production build:

```bash
npm run build
```

The generated application is available in:

```text
dist/product_list/browser/
```

## Cloudflare deployment

The application uses Cloudflare Workers Static Assets, configured through `wrangler.jsonc`.

### Local preview

```bash
npm run preview
```

### Deploy

Authenticate with Cloudflare:

```bash
npx wrangler login
```

Build and deploy:

```bash
npm run deploy
```

## Continuous integration

GitHub Actions automatically runs the quality pipeline on pushes and pull requests targeting `main`.

The workflow includes:

1. Repository checkout.
2. Node.js setup and dependency caching.
3. Dependency installation using `npm ci`.
4. Code formatting validation with Prettier.
5. ESLint validation.
6. Unit tests.
7. Production build.
8. Playwright browser installation.
9. End-to-end and accessibility tests.

The workflow is defined in `.github/workflows/ci.yml`.

## API

Product data is provided by [DummyJSON](https://dummyjson.com/docs/products/).

The frontend consumes the external API directly. This project does not implement its own backend API.

## Live demo

The application is deployed and available at:

**[Product List – Live Demo](https://product-list-angular.javiermartinez.workers.dev/)**

## Author

**Javier Martínez**

- **Portfolio:** [cv.javiermartinez.workers.dev](https://cv.javiermartinez.workers.dev/)
- **GitHub:** [github.com/xavi14martinez](https://github.com/xavi14martinez)
- **LinkedIn:** [linkedin.com/in/javiermartinezabril14](https://www.linkedin.com/in/javiermartinezabril14/)

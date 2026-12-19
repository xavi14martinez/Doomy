# Product List

[![CI](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml/badge.svg)](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml)

A modern, responsive product catalogue application built with **Angular 22**, **TypeScript 6** and the [DummyJSON API](https://dummyjson.com/).

The project demonstrates modern Angular development practices, component-based architecture, reactive state management, automated testing and continuous deployment to Cloudflare Workers.

**Live demo:** https://product-list-angular.javiermartinez.workers.dev

## Features

### Product catalogue

- Browse products fetched from the DummyJSON API.
- Search products with debounce.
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
- **Playwright** for end-to-end testing.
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
| DummyJSON          | External product API                  |
| Vitest             | Unit testing                          |
| Playwright         | End-to-end testing                    |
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

e2e/
└── product-list.spec.ts

public/
├── favicon.ico
└── ...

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

Clone the repository and install the dependencies:

```bash
git clone https://github.com/xavi14martinez/Product-List-Angular.git
cd Product-List-Angular
npm ci
```

### Development server

Start the local development server:

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

The application reloads automatically when source files change.

## Quality checks and testing

### Linting

Run ESLint:

```bash
npm run lint
```

Automatically fix supported linting issues:

```bash
npm run lint:fix
```

### Formatting

Check code formatting:

```bash
npm run format:check
```

Format the project:

```bash
npm run format
```

### Unit tests

Run unit tests:

```bash
npm run test
```

Run tests once, without watch mode:

```bash
npm run test:ci
```

### End-to-end tests

Install the Playwright browser binaries:

```bash
npx playwright install
```

Run the end-to-end test suite:

```bash
npm run e2e
```

Playwright starts the development server automatically and executes the tests against the application.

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

The application is configured to run on Cloudflare Workers using Static Assets and the `wrangler.jsonc` configuration file.

### Local preview

Build the application and start a local Cloudflare preview:

```bash
npm run preview
```

### Deploy

Authenticate with Cloudflare if you have not already done so:

```bash
npx wrangler login
```

Build and deploy the application:

```bash
npm run deploy
```

The project can also be connected to a GitHub repository through Cloudflare's Git integration to automate deployments when changes are pushed.

## Continuous integration

GitHub Actions runs the project's quality checks on repository updates.

The CI workflow includes:

- Dependency installation using `npm ci`.
- ESLint validation.
- Unit tests.
- Production build.

## API

Product data is provided by [DummyJSON](https://dummyjson.com/docs/products/).

The application consumes the external API directly; it does not implement its own backend API.

## License

This project is available under the terms of the repository's license.

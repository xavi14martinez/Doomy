# Doomy — Marketplace Demo

[![CI](https://github.com/xavi14martinez/Doomy/actions/workflows/ci.yml/badge.svg)](https://github.com/xavi14martinez/Doomy/actions/workflows/ci.yml)

**Todo lo que buscas. En un mismo lugar.**

Doomy is a modern, responsive marketplace demonstration built with **Angular 22**, **TypeScript 6** and the [DummyJSON API](https://dummyjson.com/).

It showcases a complete frontend shopping experience, including product discovery, search, filtering, shopping cart, checkout, customer profiles and order management. The project focuses on modern Angular architecture, reactive state management, accessibility and automated testing.

**Live demo:** [https://doomy.javiermartinez.workers.dev/](https://doomy.javiermartinez.workers.dev/)

**Repository:** [github.com/xavi14martinez/Doomy](https://github.com/xavi14martinez/Doomy)

## Features

### Home and product catalogue

- Dedicated landing page with navigation to the catalogue.
- Browse products fetched from the DummyJSON API.
- Search products with debounce.
- Filter products by category.
- Sort products by price, title, rating and stock.
- Ascending and descending sorting.
- Paginated product results.
- Switch between catalogue view modes.
- Loading, empty and error states.

### Product details

- Dedicated route for each product.
- Interactive product image gallery.
- Product information including brand, SKU, price and discount.
- Ratings, stock availability and product tags.
- Shipping, warranty and return information.
- Add products to the shopping cart.

### Shopping cart and checkout

- Add and remove products.
- Update product quantities.
- Calculate subtotals and order totals.
- Persistent cart contents using browser local storage.
- Checkout form with customer and shipping information.
- Pre-filled shipping details from the customer profile.
- Order confirmation and cart cleanup after checkout.

### Customer account

- Demonstration customer profile.
- Editable personal and shipping information.
- Persist profile changes locally.
- Account sidebar with customer information.
- Communication preferences for order updates and promotional emails.
- Persistent settings stored in the browser.

### Orders and invoices

- Order history.
- Order details, including products, shipping address and totals.
- Order status information.
- Persistent orders using browser local storage.
- Downloadable PDF order documents.

> Doomy is a frontend-only demonstration. Orders, purchases and payments are simulated. Generated PDF documents are for demonstration purposes and are not legally valid tax invoices. No real transactions are performed.

## Architecture

The application follows a feature-oriented structure. Each feature groups its pages, components, models and services, while shared UI components and application layouts remain reusable.

```text
src/
└── app/
    ├── features/
    │   ├── account/
    │   │   ├── components/
    │   │   ├── models/
    │   │   ├── pages/
    │   │   │   ├── profile-page/
    │   │   │   └── settings-page/
    │   │   └── services/
    │   ├── cart/
    │   │   ├── components/
    │   │   ├── models/
    │   │   ├── pages/
    │   │   │   ├── checkout-page/
    │   │   │   └── shopping-cart-page/
    │   │   └── services/
    │   ├── home/
    │   │   └── pages/
    │   ├── orders/
    │   │   ├── components/
    │   │   ├── models/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   └── utils/
    │   └── products/
    │       ├── components/
    │       ├── models/
    │       ├── pages/
    │       ├── services/
    │       └── utils/
    ├── layouts/
    │   ├── store-footer/
    │   ├── store-header/
    │   └── store-layout/
    ├── shared/
    │   └── components/
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts

e2e/
playwright.config.ts
```

## Technical decisions

- **Standalone components:** modern Angular architecture without NgModules.
- **Signals:** reactive state management and derived values with computed signals.
- **httpResource:** declarative HTTP data fetching integrated with Angular reactivity.
- **Lazy-loaded routes:** feature pages are loaded on demand.
- **Feature-oriented architecture:** clear separation of application domains.
- **Reusable components:** shared UI elements and feature-level components.
- **Local persistence:** browser local storage for cart, profile, settings and orders.
- **Strict TypeScript:** stronger type safety and maintainability.
- **Separation of concerns:** UI components, services and domain models have distinct responsibilities.

## Tech stack

| Technology           | Purpose                               |
| -------------------- | ------------------------------------- |
| Angular 22           | Frontend framework                    |
| TypeScript 6         | Application language                  |
| RxJS                 | Reactive programming                  |
| Angular Signals      | Reactive state management             |
| Angular httpResource | HTTP data fetching                    |
| DummyJSON            | External product API                  |
| jsPDF                | PDF document generation               |
| Vitest               | Unit testing                          |
| Playwright           | End-to-end testing                    |
| axe-core             | Automated accessibility testing       |
| ESLint               | Static analysis                       |
| Prettier             | Code formatting                       |
| GitHub Actions       | Continuous integration                |
| Wrangler             | Cloudflare development and deployment |
| Cloudflare Workers   | Application hosting                   |

## Getting started

### Prerequisites

- Node.js 24+
- npm 11+

### Installation

```bash
git clone https://github.com/xavi14martinez/Doomy.git
cd Doomy
npm ci
```

### Development server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

The development server automatically reloads when source files change.

## Quality checks and testing

### Formatting

Check formatting:

```bash
npm run format:check
```

Format the project:

```bash
npm run format
```

### Linting

```bash
npm run lint
```

Automatically fix supported linting issues:

```bash
npm run lint:fix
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

### End-to-end tests

Install the Playwright browser binaries:

```bash
npx playwright install
```

Run the complete E2E suite:

```bash
npm run e2e
```

The Playwright suite covers the main application flows, including:

- Product catalogue and navigation.
- Product search, filtering and sorting.
- Pagination.
- Product detail navigation.
- Shopping cart and checkout.
- Order creation and persistence.
- Customer profiles and communication preferences.
- Accessibility checks using axe-core.

### Production build

```bash
npm run build
```

The generated application is available in:

```text
dist/product_list/browser/
```

## Continuous integration

GitHub Actions runs the quality pipeline on pushes and pull requests targeting `main`.

The workflow includes:

1. Dependency installation with `npm ci`.
2. Formatting validation with Prettier.
3. ESLint validation.
4. Unit tests.
5. Production build.
6. Playwright browser installation and E2E tests.
7. SonarQube analysis.
8. Snyk dependency security analysis.

The workflow is defined in `.github/workflows/ci.yml`.

## API and data persistence

Product information is provided by [DummyJSON](https://dummyjson.com/docs/products/).

The frontend consumes the external API directly. There is no custom backend.

Customer profile information, communication preferences, shopping cart contents and orders are stored locally in the browser using `localStorage`.

Doomy does not implement real authentication, payment processing, order fulfilment or email delivery.

## Cloudflare deployment

The application uses Cloudflare Workers Static Assets, configured through `wrangler.jsonc`.

**Production URL:** [https://doomy.javiermartinez.workers.dev/](https://doomy.javiermartinez.workers.dev/)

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

## Author

**Javier Martínez**

- **Portfolio:** [cv.javiermartinez.workers.dev](https://cv.javiermartinez.workers.dev/)
- **GitHub:** [github.com/xavi14martinez](https://github.com/xavi14martinez)
- **LinkedIn:** [linkedin.com/in/javiermartinezabril14](https://www.linkedin.com/in/javiermartinezabril14/)

# Product List

[![CI](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml/badge.svg)](https://github.com/xavi14martinez/Product-List-Angular/actions/workflows/ci.yml)

A modern product catalogue application built with **Angular 22**, **TypeScript** and the [DummyJSON API](https://dummyjson.com/).

The project focuses on modern Angular development practices, maintainable architecture, reactive state management and automated code quality.

## Features

### Product catalogue

- Browse products retrieved from the DummyJSON API.
- Search products with a 400 ms debounce.
- Filter products by category.
- Navigate through paginated results.
- Display product prices, categories and stock availability.
- Loading, empty and error states.

### Product details

- Dedicated route for each product.
- Interactive image gallery.
- Product information including brand, SKU, price and discount.
- Rating and stock information.
- Tags, shipping information, warranty and return policy.

## Technical highlights

- **Standalone components** using modern Angular architecture.
- **Angular Signals** and computed values for reactive state management.
- **httpResource** for declarative HTTP data fetching.
- **Lazy-loaded routes** to reduce the initial application bundle.
- **Strict TypeScript** configuration.
- **Vitest** for unit testing.
- **ESLint** and **Prettier** for code quality and consistency.
- **GitHub Actions** for continuous integration.

## Tech stack

| Technology      | Purpose                |
| --------------- | ---------------------- |
| Angular 22      | Frontend framework     |
| TypeScript      | Application language   |
| RxJS            | Reactive programming   |
| Angular Signals | State management       |
| DummyJSON       | Product API            |
| Vitest          | Unit testing           |
| ESLint          | Static analysis        |
| Prettier        | Code formatting        |
| GitHub Actions  | Continuous integration |

## Project structure

```text
src/
└── app/
    ├── loader/
    ├── models/
    │   └── product.ts
    ├── product-detail/
    │   ├── product-detail.ts
    │   ├── product-detail.html
    │   ├── product-detail.css
    │   └── product-detail.spec.ts
    ├── product-list/
    │   ├── product-list.ts
    │   ├── product-list.html
    │   ├── product-list.css
    │   └── product-list.spec.ts
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts
```

## Getting started

### Prerequisites

- Node.js 24+
- npm 11+

### Installation

Clone the repository:

```bash
git clone https://github.com/xavi14martinez/Product-List-Angular.git
cd Product-List-Angular
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/` in your browser.

## Available scripts

| Command                | Description                        |
| ---------------------- | ---------------------------------- |
| `npm start`            | Start the development server       |
| `npm run build`        | Build the application              |
| `npm run watch`        | Build in watch mode                |
| `npm test`             | Run tests                          |
| `npm run test:ci`      | Run tests once, without watch mode |
| `npm run lint`         | Run ESLint                         |
| `npm run lint:fix`     | Automatically fix ESLint issues    |
| `npm run format`       | Format files with Prettier         |
| `npm run format:check` | Check code formatting              |

## Testing

Unit tests are implemented with Vitest.

Run the test suite:

```bash
npm run test:ci
```

The project includes tests for the main product catalogue and product detail functionality.

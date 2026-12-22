# Doomy

A frontend e-commerce demo built with **Angular 22**, **TypeScript 6** and **DummyJSON**. Doomy showcases a complete shopping experience, from product discovery to checkout and order management, with a focus on component architecture, accessibility and automated testing.

**Live demo:** https://doomy.javiermartinez.workers.dev/  
**Repository:** https://github.com/xavi14martinez/Doomy

## Features

- **Home and catalogue:** product browsing, search, category filters, sorting and pagination.
- **Product details:** image gallery, ratings, stock information and related products.
- **Product comparison:** compare products side by side, switch the alternative product and navigate the dialog using the keyboard, with focus management and restoration.
- **Shopping cart:** manage quantities, remove products and persist cart contents.
- **Checkout:** address validation and simulated purchase confirmation.
- **Customer account:** editable profile and communication preferences.
- **Order history:** search, filter, sort and paginate previous orders.
- **Invoices:** generate and download PDF order summaries.
- **Responsive interface:** grid and list catalogue views.

## Technology stack

| Area           | Technologies                          |
| -------------- | ------------------------------------- |
| Frontend       | Angular 22, TypeScript 6              |
| Reactivity     | Angular Signals, RxJS, `httpResource` |
| Data           | DummyJSON, browser local storage      |
| PDF generation | jsPDF                                 |
| Unit testing   | Vitest                                |
| E2E testing    | Playwright                            |
| Accessibility  | axe-core                              |
| Code quality   | ESLint, Prettier                      |
| CI/CD          | GitHub Actions                        |
| Deployment     | Cloudflare Workers, Wrangler          |

## Architecture

The application follows a feature-oriented structure:

- `features/`: domain-specific functionality, organised into pages, components, services, models and utilities.
- `layouts/`: shared application layouts and navigation.
- `shared/`: reusable components, models and services.

The application uses standalone Angular components, lazy-loaded routes, Signals for reactive state and services for shared business logic and data operations.

## Demo limitations

Doomy is a frontend demonstration, not a production e-commerce platform.

- Products are retrieved from the DummyJSON API.
- Cart contents, profile information, preferences and orders are stored in the browser's local storage.
- Checkout and purchases are simulated.
- There is no real authentication, payment processing, backend order fulfilment or email delivery.
- Generated PDF documents are demo order summaries, not legally valid invoices.

## Getting started

### Requirements

- Node.js 24 or later
- npm 11 or later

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

Open `http://localhost:4200/` in your browser.

## Quality checks and testing

### Formatting

```bash
npm run format
npm run format:check
```

### Linting

```bash
npm run lint
```

### Unit tests

```bash
npm run test:ci
```

### End-to-end tests

Install the Playwright browser if necessary:

```bash
npx playwright install chromium
```

Run the E2E suite:

```bash
npm run e2e
```

The automated test suite covers the main shopping flows, product comparison, order management, persistence and accessibility.

Accessibility checks use axe-core to validate the catalogue, product details, cart, checkout, order history, profile and settings.

## Production build

```bash
npm run build
```

The generated application is available in:

```text
dist/doomy/browser/
```

## Continuous integration

The GitHub Actions workflow is defined in `.github/workflows/ci.yml`.

It includes formatting checks, linting, unit tests, production builds, Playwright E2E tests and code/security analysis.

SonarQube and Snyk integrations require their corresponding repository secrets.

## Deployment

The application is configured for Cloudflare Workers using Wrangler.

Preview and deployment commands:

```bash
npx wrangler dev
npx wrangler deploy
```

Review `wrangler.jsonc` before deploying to configure the desired environment.

## Author

**Xavi Martinez**

- GitHub: https://github.com/xavi14martinez
- LinkedIn: https://linkedin.com/in/javiermartinezabril14/

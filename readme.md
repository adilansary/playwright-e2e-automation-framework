# Playwright E2E Automation Framework

A production-grade End-to-End test automation framework built with **Playwright** and **JavaScript**, targeting [SauceDemo](https://www.saucedemo.com) — a publicly available demo e-commerce application.

## Why SauceDemo?

| Reason | Detail |
|---|---|
| Public & stable | No authentication tokens required in CI; always accessible |
| Multiple user types | Enables locked-out, performance-glitch, and problem-user scenarios out of the box |
| Rich test surface | Login, product catalog, sorting, cart, and a three-step checkout flow |
| Clean selectors | HTML uses `data-test` attributes throughout — no brittle CSS classes |

---

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── playwright.yml          # GitHub Actions CI pipeline
├── src/
│   ├── fixtures/
│   │   └── index.js                # Extended Playwright fixtures (page objects wired to test lifecycle)
│   ├── pages/
│   │   ├── BasePage.js             # Shared page utilities (all pages extend this)
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   ├── CheckoutPage.js
│   │   └── components/
│   │       └── NavigationBar.js    # Reusable sidebar/nav component
│   ├── test-data/
│   │   ├── users.js                # User credentials (reads from .env with safe defaults)
│   │   └── products.js             # Product names, prices, sort expectations
│   └── utils/
│       ├── WaitHelper.js           # Network waits and retry logic
│       └── TestDataGenerator.js    # Faker-based dynamic test data
├── tests/
│   ├── auth/
│   │   ├── login.spec.js
│   │   └── logout.spec.js
│   ├── inventory/
│   │   ├── product-listing.spec.js
│   │   └── product-sorting.spec.js
│   ├── cart/
│   │   └── cart-management.spec.js
│   └── checkout/
│       └── checkout-flow.spec.js
├── .env.example                    # Environment variable template
├── .eslintrc.js
├── .prettierrc
├── package.json
└── playwright.config.js
```

---

## Architecture Decisions

### Page Object Model (POM)
Every page has a dedicated class in `src/pages/`. Each class holds locators as instance properties and exposes intent-level methods (e.g. `addProductToCart()`, not `click('.btn')`). Changing a selector never touches test code.

### Custom Fixtures (`src/fixtures/index.js`)
Playwright's `test.extend()` is used to inject page objects directly into test functions and `beforeEach` hooks. Two fixture layers exist:

- **Unauthenticated** — `loginPage` (raw page, no session)
- **Authenticated** — `authenticatedPage` (logs in once per test) and all page objects derived from it: `authenticatedInventoryPage`, `authenticatedCartPage`, `authenticatedCheckoutPage`, `authenticatedNavBar`

All authenticated fixtures share the same underlying browser tab, so actions in one fixture are immediately visible in another within the same test.

### Test Tagging
Tests carry `@smoke` and/or `@regression` tags in their title, which enables `--grep` filtering:

```bash
npx playwright test --grep @smoke      # critical path only
npx playwright test --grep @regression # full suite
```

---

## Setup

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Clone and install

```bash
git clone <repo-url>
cd WebappAutomationWithPlaywright
npm install
npx playwright install chromium      # or: npx playwright install (all browsers)
```

### 2. Configure environment

```bash
cp .env.example .env
# .env is pre-filled with SauceDemo's public credentials — no edits needed locally
```

---

## Running Tests

| Command | Description |
|---|---|
| `npm test` | All tests, all configured browsers |
| `npm run test:ci` | Chromium only (matches CI behaviour) |
| `npm run test:smoke` | Smoke suite (`@smoke` tag) |
| `npm run test:regression` | Full regression suite (`@regression` tag) |
| `npm run test:chromium` | Chromium project only |
| `npm run test:firefox` | Firefox project only |
| `npm run test:webkit` | WebKit project only |
| `npm run test:headed` | Headed mode (browser visible) |
| `npm run test:ui` | Playwright interactive UI mode |
| `npm run test:debug` | Debug mode (step through tests) |
| `npm run report` | Open last HTML report |

### Single file or grep

```bash
npx playwright test tests/auth/login.spec.js
npx playwright test --grep "locks out"
```

---

## Debugging Failed Tests

Failed tests automatically capture:

- **Screenshot** — saved to `test-results/`
- **Video** — saved to `test-results/`
- **Trace** — open with `npx playwright show-trace test-results/<trace>.zip`

HTML report (with inline screenshots and traces):

```bash
npm run report
```

---

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs automatically on every push and pull request to `main`, `master`, or `develop`.

### Pipeline steps

1. Checkout code
2. Set up Node.js 20 with npm cache
3. `npm ci` — reproducible install from lockfile
4. Install Chromium + system dependencies
5. Run full test suite on Chromium
6. Upload HTML report as artifact (retained 30 days)
7. Upload screenshots/traces as artifact (retained 7 days)

### Viewing reports in CI

After a workflow run, click **Artifacts** in the GitHub Actions summary to download `playwright-report`, then open `index.html` locally.

### Secrets / Variables

| Name | Type | Default |
|---|---|---|
| `BASE_URL` | Variable | `https://www.saucedemo.com` |
| `STANDARD_USER` | Variable | `standard_user` |
| `PASSWORD` | Secret | `secret_sauce` |

Override in **Settings → Secrets and variables → Actions** on GitHub.

---

## Code Quality

```bash
npm run lint          # ESLint check
npm run lint:fix      # ESLint auto-fix
npm run format        # Prettier format
npm run format:check  # Prettier check (used in CI)
```

---

## Extending the Framework

### Add a new page

1. Create `src/pages/MyPage.js` extending `BasePage`.
2. Expose locators as constructor properties and methods as named actions.
3. Register a fixture in `src/fixtures/index.js`:

```js
myPage: async ({ page }, use) => {
  await use(new MyPage(page));
},
```

### Add a new test suite

1. Create `tests/<feature>/my-feature.spec.js`.
2. Import `{ test, expect }` from `../../src/fixtures`.
3. Use fixtures directly — no setup boilerplate needed.

```js
const { test, expect } = require('../../src/fixtures');

test('does something useful @smoke', async ({ authenticatedInventoryPage }) => {
  // ...
});
```

### Add test data

Add constants to `src/test-data/` and import in tests. Dynamic data (names, addresses) comes from `TestDataGenerator` which uses `@faker-js/faker`.

---

## Test Coverage Summary

| Area | Tests | Tags |
|---|---|---|
| Login | 7 | smoke, regression |
| Logout | 3 | smoke, regression |
| Product listing | 8 | smoke, regression |
| Product sorting | 5 | regression |
| Cart management | 8 | smoke, regression |
| Checkout step 1 — shipping info | 5 | smoke, regression |
| Checkout step 2 — order overview | 4 | smoke, regression |
| Checkout step 3 — confirmation | 3 | smoke, regression |

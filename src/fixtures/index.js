const { test: base } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { NavigationBar } = require('../pages/components/NavigationBar');
const users = require('../test-data/users');

/**
 * Extended fixtures that wire page objects into the test lifecycle.
 *
 * Unauthenticated fixtures: loginPage
 * Authenticated fixtures: authenticatedPage + all page objects built on top of it.
 * All authenticated fixtures share the SAME browser page — mutations in one are
 * visible in another within the same test.
 */
const test = base.extend({
  // ── Unauthenticated ──────────────────────────────────────────────────────
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // ── Authenticated base ───────────────────────────────────────────────────
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await page.waitForURL('**/inventory.html');
    await use(page);
  },

  // ── Page objects built on authenticatedPage ──────────────────────────────
  authenticatedInventoryPage: async ({ authenticatedPage }, use) => {
    await use(new InventoryPage(authenticatedPage));
  },

  authenticatedCartPage: async ({ authenticatedPage }, use) => {
    await use(new CartPage(authenticatedPage));
  },

  authenticatedCheckoutPage: async ({ authenticatedPage }, use) => {
    await use(new CheckoutPage(authenticatedPage));
  },

  authenticatedNavBar: async ({ authenticatedPage }, use) => {
    await use(new NavigationBar(authenticatedPage));
  },
});

module.exports = { test, expect: base.expect };

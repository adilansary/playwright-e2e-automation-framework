const { test, expect } = require('../../src/fixtures');

test.describe('Logout', () => {
  test('logs out and redirects to login page @smoke @regression', async ({
    authenticatedInventoryPage,
    authenticatedPage,
  }) => {
    await authenticatedInventoryPage.logout();
    await expect(authenticatedPage).toHaveURL(/^https:\/\/www\.saucedemo\.com\/?$/);
    await expect(authenticatedPage.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('redirects to login when accessing protected route after logout @regression', async ({
    authenticatedInventoryPage,
    authenticatedPage,
  }) => {
    await authenticatedInventoryPage.logout();
    await authenticatedPage.goto('/inventory.html');
    await expect(authenticatedPage).toHaveURL(/^https:\/\/www\.saucedemo\.com\/?$/);
  });

  test('redirects to login when accessing cart after logout @regression', async ({
    authenticatedInventoryPage,
    authenticatedPage,
  }) => {
    await authenticatedInventoryPage.logout();
    await authenticatedPage.goto('/cart.html');
    await expect(authenticatedPage).toHaveURL(/^https:\/\/www\.saucedemo\.com\/?$/);
  });
});

const { test, expect } = require('../../src/fixtures');
const users = require('../../src/test-data/users');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('successful authentication', () => {
    test('redirects to inventory page with valid credentials @smoke @regression', async ({
      loginPage,
      authenticatedPage,
    }) => {
      // authenticatedPage already logs in via the fixture;
      // we just verify the resulting URL and page element here.
      await expect(authenticatedPage).toHaveURL(/inventory/);
    });

    test('displays the product list after login @smoke', async ({ authenticatedInventoryPage }) => {
      await expect(authenticatedInventoryPage.inventoryItems.first()).toBeVisible();
    });
  });

  test.describe('failed authentication', () => {
    test('shows error for locked-out user @regression', async ({ loginPage }) => {
      await loginPage.login(users.lockedOut.username, users.lockedOut.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('locked out');
    });

    test('shows error for invalid credentials @regression', async ({ loginPage }) => {
      await loginPage.login(users.invalid.username, users.invalid.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('do not match');
    });

    test('shows error when username is missing @regression', async ({ loginPage }) => {
      await loginPage.login('', users.standard.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('Username is required');
    });

    test('shows error when password is missing @regression', async ({ loginPage }) => {
      await loginPage.login(users.standard.username, '');
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('Password is required');
    });

    test('shows error when both fields are empty @regression', async ({ loginPage }) => {
      await loginPage.login('', '');
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('Username is required');
    });

    test('error message can be dismissed @regression', async ({ loginPage }) => {
      await loginPage.login(users.invalid.username, users.invalid.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await loginPage.dismissError();
      await expect(loginPage.errorMessage).not.toBeVisible();
    });
  });
});

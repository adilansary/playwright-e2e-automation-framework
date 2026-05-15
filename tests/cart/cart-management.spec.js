const { test, expect } = require('../../src/fixtures');
const products = require('../../src/test-data/products');

test.describe('Cart Management', () => {
  // Navigate to the cart with one item before each test in this suite.
  test.beforeEach(async ({ authenticatedInventoryPage, authenticatedCartPage }) => {
    await authenticatedInventoryPage.addProductToCart(products.backpack.name);
    await authenticatedInventoryPage.navigateToCart();
  });

  test('shows added product in the cart @smoke @regression', async ({ authenticatedCartPage }) => {
    expect(await authenticatedCartPage.isItemInCart(products.backpack.name)).toBe(true);
  });

  test('shows correct item count @regression', async ({ authenticatedCartPage }) => {
    expect(await authenticatedCartPage.getCartItemCount()).toBe(1);
  });

  test('shows correct price for the item @regression', async ({ authenticatedCartPage }) => {
    const prices = await authenticatedCartPage.getCartItemPrices();
    expect(prices[0]).toBe(products.backpack.price);
  });

  test('removes an item from the cart @regression', async ({ authenticatedCartPage }) => {
    await authenticatedCartPage.removeItem(products.backpack.name);
    expect(await authenticatedCartPage.getCartItemCount()).toBe(0);
  });

  test('navigates to checkout step 1 @smoke @regression', async ({
    authenticatedCartPage,
    authenticatedPage,
  }) => {
    await authenticatedCartPage.proceedToCheckout();
    await expect(authenticatedPage).toHaveURL(/checkout-step-one/);
  });

  test('continues shopping back to inventory @regression', async ({
    authenticatedCartPage,
    authenticatedPage,
  }) => {
    await authenticatedCartPage.continueShopping();
    await expect(authenticatedPage).toHaveURL(/inventory/);
  });

  test('cart persists after navigating away and returning @regression', async ({
    authenticatedCartPage,
    authenticatedPage,
  }) => {
    await authenticatedCartPage.continueShopping();
    await authenticatedPage.goto('/cart.html');
    expect(await authenticatedCartPage.getCartItemCount()).toBe(1);
  });

  test('multiple items can be added and appear in cart @regression', async ({
    authenticatedCartPage,
    authenticatedInventoryPage,
    authenticatedPage,
  }) => {
    await authenticatedCartPage.continueShopping();
    await authenticatedInventoryPage.addProductToCart(products.bikeLight.name);
    await authenticatedInventoryPage.navigateToCart();
    expect(await authenticatedCartPage.getCartItemCount()).toBe(2);
    expect(await authenticatedCartPage.isItemInCart(products.backpack.name)).toBe(true);
    expect(await authenticatedCartPage.isItemInCart(products.bikeLight.name)).toBe(true);
  });
});

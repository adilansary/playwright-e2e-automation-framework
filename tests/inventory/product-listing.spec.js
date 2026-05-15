const { test, expect } = require('../../src/fixtures');
const products = require('../../src/test-data/products');

test.describe('Product Listing', () => {
  test('displays all 6 products @smoke @regression', async ({ authenticatedInventoryPage }) => {
    const count = await authenticatedInventoryPage.getProductCount();
    expect(count).toBe(products.totalCount);
  });

  test('shows product names in the inventory @regression', async ({
    authenticatedInventoryPage,
  }) => {
    const names = await authenticatedInventoryPage.getProductNames();
    expect(names).toContain(products.backpack.name);
    expect(names).toContain(products.bikeLight.name);
    expect(names).toContain(products.fleeceJacket.name);
  });

  test('adds a single product to the cart @smoke @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(products.backpack.name);
    expect(await authenticatedInventoryPage.getCartBadgeCount()).toBe(1);
  });

  test('adds multiple products to the cart @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(products.backpack.name);
    await authenticatedInventoryPage.addProductToCart(products.bikeLight.name);
    expect(await authenticatedInventoryPage.getCartBadgeCount()).toBe(2);
  });

  test('button changes to "Remove" after adding product @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(products.backpack.name);
    const btnText = await authenticatedInventoryPage.getAddToCartButtonText(products.backpack.name);
    expect(btnText).toBe('Remove');
  });

  test('removes a product from the cart via inventory page @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(products.backpack.name);
    await authenticatedInventoryPage.removeProductFromCart(products.backpack.name);
    expect(await authenticatedInventoryPage.getCartBadgeCount()).toBe(0);
  });

  test('navigates to the cart page @smoke', async ({
    authenticatedInventoryPage,
    authenticatedPage,
  }) => {
    await authenticatedInventoryPage.navigateToCart();
    await expect(authenticatedPage).toHaveURL(/cart/);
  });

  test('cart badge is not visible when cart is empty @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await expect(authenticatedInventoryPage.cartBadge).not.toBeVisible();
  });
});

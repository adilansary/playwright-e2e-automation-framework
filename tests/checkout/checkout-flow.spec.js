const { test, expect } = require('../../src/fixtures');
const products = require('../../src/test-data/products');
const { TestDataGenerator } = require('../../src/utils/TestDataGenerator');

/** Shared helper: add item to cart and navigate to checkout step 1. */
async function navigateToCheckout(inventoryPage, cartPage) {
  await inventoryPage.addProductToCart(products.backpack.name);
  await inventoryPage.navigateToCart();
  await cartPage.proceedToCheckout();
}

test.describe('Checkout — Step 1: Shipping Information', () => {
  test.beforeEach(async ({ authenticatedInventoryPage, authenticatedCartPage }) => {
    await navigateToCheckout(authenticatedInventoryPage, authenticatedCartPage);
  });

  test('displays the shipping info form @smoke @regression', async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/checkout-step-one/);
    await expect(authenticatedPage.locator('[data-test="firstName"]')).toBeVisible();
  });

  test('shows validation error when first name is missing @regression', async ({
    authenticatedCheckoutPage,
  }) => {
    const info = TestDataGenerator.invalidShippingInfo().missingFirstName;
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await expect(authenticatedCheckoutPage.errorMessage).toBeVisible();
    await expect(authenticatedCheckoutPage.errorMessage).toContainText('First Name is required');
  });

  test('shows validation error when last name is missing @regression', async ({
    authenticatedCheckoutPage,
  }) => {
    const info = TestDataGenerator.invalidShippingInfo().missingLastName;
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await expect(authenticatedCheckoutPage.errorMessage).toBeVisible();
    await expect(authenticatedCheckoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('shows validation error when postal code is missing @regression', async ({
    authenticatedCheckoutPage,
  }) => {
    const info = TestDataGenerator.invalidShippingInfo().missingPostalCode;
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await expect(authenticatedCheckoutPage.errorMessage).toBeVisible();
    await expect(authenticatedCheckoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('proceeds to step 2 with valid shipping info @smoke @regression', async ({
    authenticatedCheckoutPage,
    authenticatedPage,
  }) => {
    const info = TestDataGenerator.generateShippingInfo();
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await expect(authenticatedPage).toHaveURL(/checkout-step-two/);
  });

  test('cancel returns to cart page @regression', async ({
    authenticatedCheckoutPage,
    authenticatedPage,
  }) => {
    await authenticatedCheckoutPage.cancel();
    await expect(authenticatedPage).toHaveURL(/cart/);
  });
});

test.describe('Checkout — Step 2: Order Overview', () => {
  test.beforeEach(async ({ authenticatedInventoryPage, authenticatedCartPage, authenticatedCheckoutPage }) => {
    await navigateToCheckout(authenticatedInventoryPage, authenticatedCartPage);
    const info = TestDataGenerator.generateShippingInfo();
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
  });

  test('displays the order summary @smoke @regression', async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/checkout-step-two/);
  });

  test('shows the correct item in the summary @regression', async ({
    authenticatedCheckoutPage,
  }) => {
    expect(await authenticatedCheckoutPage.getSummaryItemCount()).toBe(1);
  });

  test('subtotal matches the expected product price @regression', async ({
    authenticatedCheckoutPage,
  }) => {
    const subtotal = await authenticatedCheckoutPage.getSubtotal();
    expect(subtotal).toBe(products.backpack.price);
  });

  test('total equals subtotal plus tax @regression', async ({ authenticatedCheckoutPage }) => {
    const subtotal = await authenticatedCheckoutPage.getSubtotal();
    const tax = await authenticatedCheckoutPage.getTax();
    const total = await authenticatedCheckoutPage.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });
});

test.describe('Checkout — Step 3: Order Confirmation', () => {
  test('completes the full checkout flow end-to-end @smoke @regression', async ({
    authenticatedInventoryPage,
    authenticatedCartPage,
    authenticatedCheckoutPage,
    authenticatedPage,
  }) => {
    await navigateToCheckout(authenticatedInventoryPage, authenticatedCartPage);

    const info = TestDataGenerator.generateShippingInfo();
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await expect(authenticatedPage).toHaveURL(/checkout-step-two/);

    await authenticatedCheckoutPage.finish();
    await expect(authenticatedPage).toHaveURL(/checkout-complete/);
    await expect(authenticatedCheckoutPage.completeHeader).toContainText('Thank you');
  });

  test('"Back Home" button returns to inventory after order completion @regression', async ({
    authenticatedInventoryPage,
    authenticatedCartPage,
    authenticatedCheckoutPage,
    authenticatedPage,
  }) => {
    await navigateToCheckout(authenticatedInventoryPage, authenticatedCartPage);
    const info = TestDataGenerator.generateShippingInfo();
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await authenticatedCheckoutPage.finish();

    await authenticatedCheckoutPage.backToHome();
    await expect(authenticatedPage).toHaveURL(/inventory/);
  });

  test('cart is empty after completing an order @regression', async ({
    authenticatedInventoryPage,
    authenticatedCartPage,
    authenticatedCheckoutPage,
  }) => {
    await navigateToCheckout(authenticatedInventoryPage, authenticatedCartPage);
    const info = TestDataGenerator.generateShippingInfo();
    await authenticatedCheckoutPage.fillShippingInfo(info.firstName, info.lastName, info.postalCode);
    await authenticatedCheckoutPage.continue();
    await authenticatedCheckoutPage.finish();
    await authenticatedCheckoutPage.backToHome();

    expect(await authenticatedInventoryPage.getCartBadgeCount()).toBe(0);
  });
});

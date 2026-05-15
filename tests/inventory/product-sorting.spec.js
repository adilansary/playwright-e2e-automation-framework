const { test, expect } = require('../../src/fixtures');
const products = require('../../src/test-data/products');

test.describe('Product Sorting', () => {
  test('default sort order is A-Z @regression', async ({ authenticatedInventoryPage }) => {
    const names = await authenticatedInventoryPage.getProductNames();
    expect(names).toEqual([...names].sort());
  });

  test('sorts products Z-A @regression', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.sortProducts(products.sortOptions.nameZA);
    const names = await authenticatedInventoryPage.getProductNames();
    expect(names).toEqual(products.sortedZA);
  });

  test('sorts products by price low to high @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.sortProducts(products.sortOptions.priceLowHigh);
    const prices = await authenticatedInventoryPage.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorts products by price high to low @regression', async ({
    authenticatedInventoryPage,
  }) => {
    await authenticatedInventoryPage.sortProducts(products.sortOptions.priceHighLow);
    const prices = await authenticatedInventoryPage.getProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('sorts products A-Z explicitly @regression', async ({ authenticatedInventoryPage }) => {
    // Sort Z-A first, then switch back to A-Z to confirm it works bi-directionally.
    await authenticatedInventoryPage.sortProducts(products.sortOptions.nameZA);
    await authenticatedInventoryPage.sortProducts(products.sortOptions.nameAZ);
    const names = await authenticatedInventoryPage.getProductNames();
    expect(names).toEqual(products.sortedAZ);
  });
});

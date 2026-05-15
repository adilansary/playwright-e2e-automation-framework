const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.pageTitle = page.locator('.title');
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async getCartItemNames() {
    return this.cartItems.locator('.inventory_item_name').allTextContents();
  }

  async getCartItemPrices() {
    const priceTexts = await this.cartItems
      .locator('.inventory_item_price')
      .allTextContents();
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }

  async removeItem(itemName) {
    await this.cartItems
      .filter({ hasText: itemName })
      .locator('[data-test^="remove"]')
      .click();
  }

  async isItemInCart(itemName) {
    const names = await this.getCartItemNames();
    return names.includes(itemName);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };

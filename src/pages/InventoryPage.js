const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.pageTitle = page.locator('.title');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
    this.closeSidebarButton = page.locator('#react-burger-cross-btn');
    this.allItemsSidebarLink = page.locator('#inventory_sidebar_link');
  }

  async getProductCount() {
    return this.inventoryItems.count();
  }

  async getProductNames() {
    return this.inventoryItems.locator('.inventory_item_name').allTextContents();
  }

  async getProductPrices() {
    const priceTexts = await this.inventoryItems
      .locator('.inventory_item_price')
      .allTextContents();
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }

  async addProductToCart(productName) {
    await this.inventoryItems.filter({ hasText: productName }).locator('button').click();
  }

  async removeProductFromCart(productName) {
    await this.inventoryItems.filter({ hasText: productName }).locator('button').click();
  }

  async getCartBadgeCount() {
    const visible = await this.cartBadge.isVisible();
    if (!visible) return 0;
    return parseInt(await this.cartBadge.textContent(), 10);
  }

  async getAddToCartButtonText(productName) {
    return this.inventoryItems.filter({ hasText: productName }).locator('button').textContent();
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async clickProductByName(productName) {
    await this.inventoryItems
      .filter({ hasText: productName })
      .locator('.inventory_item_name')
      .click();
  }

  async openSidebarMenu() {
    await this.burgerMenuButton.click();
    await this.logoutLink.waitFor({ state: 'visible' });
  }

  async logout() {
    await this.openSidebarMenu();
    await this.logoutLink.click();
  }

  async resetAppState() {
    await this.openSidebarMenu();
    await this.resetAppStateLink.click();
    await this.closeSidebarButton.click();
  }
}

module.exports = { InventoryPage };

class NavigationBar {
  constructor(page) {
    this.page = page;
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
    this.sidebarMenuWrap = page.locator('.bm-menu-wrap');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.resetLink = page.locator('#reset_sidebar_link');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
  }

  async openMenu() {
    await this.burgerMenu.click();
    await this.sidebarMenuWrap.waitFor({ state: 'visible' });
  }

  async closeMenu() {
    await this.closeMenuButton.click();
    await this.sidebarMenuWrap.waitFor({ state: 'hidden' });
  }

  async getCartCount() {
    const visible = await this.cartBadge.isVisible();
    if (!visible) return 0;
    return parseInt(await this.cartBadge.textContent(), 10);
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async goToAllItems() {
    await this.openMenu();
    await this.allItemsLink.click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetLink.click();
    await this.closeMenu();
  }
}

module.exports = { NavigationBar };

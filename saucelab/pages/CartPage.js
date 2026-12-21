class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.items = page.locator('.cart_item');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async removeItem(name) {
    await this.items.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
  }

  async itemNames() {
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };

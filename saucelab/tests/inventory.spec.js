const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('../test-data/users');

test.describe('SauceDemo inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('sorts products from low to high price', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('lohi');

    const names = await inventoryPage.productNames();
    expect(names).toEqual([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
  });

  test('updates the cart when a product is added and removed', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addItem('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeItem('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('logs out from the navigation menu', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.logout();

    await expect(page.getByTestId('login-button')).toBeVisible();
  });
});

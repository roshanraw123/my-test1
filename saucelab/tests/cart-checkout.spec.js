const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutInformationPage } = require('../pages/CheckoutInformationPage');
const { CheckoutOverviewPage } = require('../pages/CheckoutOverviewPage');
const { CheckoutCompletePage } = require('../pages/CheckoutCompletePage');
const { users } = require('../test-data/users');

test.describe('SauceDemo cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addItem('Sauce Labs Backpack');
    await inventoryPage.openCart();
  });

  test('shows the selected item in the cart and allows removing it', async ({ page }) => {
    const cartPage = new CartPage(page);

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items.first()).toContainText('Sauce Labs Backpack');

    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(cartPage.items).toHaveCount(0);
  });

  test('requires checkout information', async ({ page }) => {
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);

    await cartPage.checkout();
    await informationPage.continue();

    await expect(informationPage.errorMessage).toContainText('First Name is required');
  });

  test('completes checkout and returns to products', async ({ page }) => {
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await cartPage.checkout();
    await informationPage.fillInformation({
      firstName: 'Alex',
      lastName: 'Tester',
      postalCode: '12345',
    });
    await informationPage.continue();

    await expect(overviewPage.title).toHaveText('Checkout: Overview');
    await expect(overviewPage.items).toHaveCount(1);
    await expect(overviewPage.itemTotal).toContainText('Item total: $29.99');
    await expect(overviewPage.total).toContainText('Total: $');

    await overviewPage.finish();

    await expect(completePage.title).toHaveText('Checkout: Complete!');
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
    await expect(completePage.completeText).toContainText('dispatched');

    await completePage.backToProducts();
    await expect(page.getByTestId('title')).toHaveText('Products');
  });
});

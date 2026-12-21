const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CitySelectionPage } = require('../pages/CitySelectionPage');
const { FamsHomePage } = require('../pages/FamsHomePage');
const { PermitNavigationPage } = require('../pages/PermitNavigationPage');
const { PermitContentPage } = require('../pages/PermitContentPage');
const { CurrentPermitHoldersPage } = require('../pages/CurrentPermitHoldersPage');
const { users } = require('../test-data/users');
const { permitMenuItems } = require('../test-data/permitMenuItems');

async function loginToAbilene(page) {
  const loginPage = new LoginPage(page);
  const citySelectionPage = new CitySelectionPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/ATB_CitySelection\.aspx/);
  await citySelectionPage.selectCity('Abilene');
  await expect(page).toHaveURL(/default\.aspx/);
}

test('opens the Current Permit Holders page for Abilene', async ({ page }) => {
  await loginToAbilene(page);

  const homePage = new FamsHomePage(page);
  const permitNavigationPage = new PermitNavigationPage(page);
  const currentPermitHoldersPage = new CurrentPermitHoldersPage(page);

  await expect(homePage.permitCategory).toBeVisible();
  await permitNavigationPage.openMenuItem('Current Permit Holders');

  await expect(currentPermitHoldersPage.heading).toBeVisible();
  await expect(currentPermitHoldersPage.selectedCity).toHaveText('ABILENE, TX');
});

test('loads every linked Permit menu page without submitting forms', async ({ page }) => {
  test.setTimeout(300000);
  await loginToAbilene(page);

  const permitNavigationPage = new PermitNavigationPage(page);
  const permitContentPage = new PermitContentPage(page);

  for (const menuItem of permitMenuItems) {
    await test.step(`Load ${menuItem}`, async () => {
      const frame = await permitNavigationPage.openMenuItem(menuItem);

      if (menuItem === 'New - NextGen') {
        await expect.poll(() => frame.url()).toContain('ATB_FAMSNextGen.aspx');
        return;
      }

      await expect(permitContentPage.body()).toHaveText(/\S/, { timeout: 15000 });
    });
  }
});

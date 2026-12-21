const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CitySelectionPage } = require('../pages/CitySelectionPage');
const { FamsHomePage } = require('../pages/FamsHomePage');
const { PermitSearchPage } = require('../pages/PermitSearchPage');
const { users } = require('../test-data/users');

test('logs in, selects Abilene, and opens the permit search page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const citySelectionPage = new CitySelectionPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/ATB_CitySelection\.aspx/);
  await expect(citySelectionPage.cityLink('Abilene')).toBeVisible();

  await citySelectionPage.selectCity('Abilene');

  const homePage = new FamsHomePage(page);
  const permitSearchPage = new PermitSearchPage(page);

  await expect(page).toHaveURL(/default\.aspx/);
  await expect(homePage.cityLogo).toBeVisible();
  await expect(permitSearchPage.body).toContainText('Search Criteria');
  await expect(permitSearchPage.body).toContainText('ABILENE, TX');
});

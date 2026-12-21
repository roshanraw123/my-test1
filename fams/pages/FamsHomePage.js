class FamsHomePage {
  constructor(page) {
    this.page = page;
    this.cityLogo = page.getByRole('link', { name: 'City of Abilene logo' });
    this.permitCategory = page.getByRole('link', { name: 'Permit', exact: true });
    this.mainFrame = page.frameLocator('iframe#frmMain');
  }
}

module.exports = { FamsHomePage };

class PermitNavigationPage {
  constructor(page) {
    this.page = page;
    this.category = page.getByRole('link', { name: 'Permit', exact: true });
    this.menu = this.category.locator('xpath=..').locator('.dropcontent');
  }

  async openMenuItem(name) {
    await this.category.hover();
    const menuItem = this.menu.getByRole('link', { name, exact: true });
    const frame = this.page.frame({ name: 'frmMain' });

    if (!frame) {
      throw new Error('The FAMS content frame "frmMain" was not found.');
    }

    const previousUrl = frame.url();
    await Promise.all([
      frame.waitForURL((url) => url.href !== previousUrl),
      menuItem.click(),
    ]);

    return frame;
  }
}

module.exports = { PermitNavigationPage };

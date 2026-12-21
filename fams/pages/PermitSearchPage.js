class PermitSearchPage {
  constructor(page) {
    this.content = page.frameLocator('iframe#frmMain');
    this.body = this.content.locator('body');
  }
}

module.exports = { PermitSearchPage };

class PermitContentPage {
  constructor(page) {
    this.page = page;
  }

  frame() {
    const frame = this.page.frame({ name: 'frmMain' });

    if (!frame) {
      throw new Error('The FAMS content frame "frmMain" was not found.');
    }

    return frame;
  }

  body() {
    return this.frame().locator('body');
  }
}

module.exports = { PermitContentPage };

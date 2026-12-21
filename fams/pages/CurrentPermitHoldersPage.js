class CurrentPermitHoldersPage {
  constructor(page) {
    this.content = page.frameLocator('iframe#frmMain');
    this.heading = this.content.getByRole('heading', { name: 'Current Permit Holders' });
    this.citySelect = this.content.getByRole('combobox', { name: 'Select City or State' });
    this.selectedCity = this.citySelect.locator('option:checked');
  }
}

module.exports = { CurrentPermitHoldersPage };

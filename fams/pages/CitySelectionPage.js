class CitySelectionPage {
  constructor(page) {
    this.page = page;
  }

  cityLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  async selectCity(name) {
    await this.cityLink(name).click();
  }
}

module.exports = { CitySelectionPage };

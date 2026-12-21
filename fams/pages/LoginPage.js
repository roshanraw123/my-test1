class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#txtUserName');
    this.passwordInput = page.locator('#txtPassword');
    this.loginButton = page.locator('#BtnLogin');
  }

  async goto() {
    await this.page.goto('ATB_LoginAll.aspx');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };


export class LoginePage {

    constructor(page){

        this.page=page;
        this.usernameInput= page.locator('#txtUserName');
        this.passwordInput=page.locator("#txtPassword");
        this.LogineButton=page.locator("#BtnLogin");
    }
 async goto(){
    await this.page.goto("http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx");
 
}

async Login(username , password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.LogineButton.click();
    
}


}

 import{test, expect} from "@playwright/test"
 
 
 test.only("Add Incident" , async ({page})=>{
 
 
 await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();


    await page.locator('//a[@href="Huntington Beach "]').click();

    //iframe

     const C1= page.frameLocator('#frmMain');

     await C1.locator('//input[@name="chkPermitNo"]').click();
     await C1.locator('#k_cmbPermitNo_Text').fill('46076');
     await C1.locator('#btnSearch1').click();

     await C1.locator('#btnOpenMenu').click();

       await Promise.all ([

        page.waitForEvent("popup"),
        await C1.locator("#lnkViewNoes").click(),

     ])

     await expect(page).toHaveTitle('Permit Notes');
     await page.waitForTimeout(4000);


 });
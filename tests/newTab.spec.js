
import {test, expect} from "@playwright/test"

test("New Tab ", async ({page})=>{


    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();

     await page.locator('//a[@href="Allen"]').click();

     
     await page.locator('//a[@aria-label="Bills"]').click();

         await page.getByRole("link" ,{name: "OP-CL Report [New Single Program]"}).click();

         const P1 =  page.frameLocator("#frmMain")

    const newPagePromise = page.waitForEvent('popup');

await P1.locator("#BtnSave").click();
const newPage = await newPagePromise;
await expect(newPage).toHaveURL("http://192.168.4.180/test.FAMS/Reports/ATB_Reports_CommanMonthly_OPCL.aspx?hdnReportType=2008");







});

import{test} from '@playwright/test'


test( 'Generate_Bill' , async ({page})=>{

    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();


    await page.locator('//a[@href="Bellaire"]').click();

    await page.locator ('//a[@aria-label="Bills"]').click();

    await page.locator ('//a[@aria-label="Bill Generation"]').click();

    const P1 = page.frameLocator('#frmMain');

    await P1.locator('//input[@name="txtToDT"]').first().fill('11/30/2026');

    await P1.locator('//input[@name="txtBillDT"]').first().fill('11/25/2026');


   const [BillObject] = await Promise.all([
    page.context().waitForEvent('page'),

    P1.locator('//input[@value="Preview Bills ITextSharp"]').click()
]);

// Wait for popup page to load
await BillObject.waitForLoadState('domcontentloaded');

// Print popup details
console.log("Popup URL:", BillObject.url());

console.log("Popup Title:", await BillObject.title());

// Verify popup heading
await BillObject.getByText(
    'Preview Bill for permit and non-permit holders.'
).waitFor({ state: 'visible' });

console.log("Preview Bill Popup opened successfully");


    

})
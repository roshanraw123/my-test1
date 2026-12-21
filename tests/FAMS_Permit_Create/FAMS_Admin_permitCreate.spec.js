import{test, expect} from "@playwright/test"


test("Fams Login" , async ({page})=>{

    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");
    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();

    await expect (page).toHaveURL("http://192.168.4.180/test.FAMS/ATB_CitySelection.aspx");

})

test ("open abilene city" , async ({page})=>{

    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");
    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();

    //open abilene city

    await page.locator('//a[@href="Abilene"]').click();
    await expect(page).toHaveURL("http://192.168.4.180/test.FAMS/default.aspx?CityUserids=1&CityId=92")
})

test.only("open NextGen" , async ({page})=>{

    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    //await page.getByRole('textbox' , {name: 'txtUserName'}).fill("ea");
    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();

    //open abilene city

    await page.locator('//a[@href="Prosper"]').click();

    //Open next Gen
    await page.locator('//a[@aria-label="Permit"]').click();
    //await page.getByRole ('button' , {name : 'New - NextGen'}).click();

    await page.locator ('//a[@aria-label="New - NextGen"] ').click();


    //create new permit using FAMS NextGen
    // Access FAMS main iframe
const P1 = page.frameLocator('#frmMain');

// Access inner iframe if required
const P2 = P1.frameLocator('#NextGenframe');



// Locate Permit Name textbox
await P2.locator('#txtName').fill('Check False Alarm Charge 2');

await P2.locator('#txtIssueDate').fill('2026-01-10');



await P2.locator ("#txtLocation").fill("1 t");

await P2.locator("#BtnSearch").click();

await P2.locator('//button[@aria-label="Select"]').click();

await P2.locator("#TxtAptSuite").fill("1006");

await P2.locator('#TxtZipCode').fill("12345-6765");
await P2.locator('#ddlPeperless').selectOption("No");
await P2.locator('#chkB').click();
await P2.locator('#ddlLocationType').selectOption('Residential');
//await P2.locator('#ddlLocationType').selectOption('Commercial');



await P2.locator('#ddlMaintainedBy').selectOption('Test');
await P2.locator('#ddlInstalledBy').selectOption('Test');


await P2.locator('#chkH').click();
await P2.locator('//input[@id="21362"]').fill("Contact1");
await P2.locator('//input[@id="21364"]').fill('565-478-7644');

await P2.locator('//input[@id="21376"]').fill("Contact2");
await P2.locator('//input[@id="21378"]').fill('565-478-7645');

//await P2.locator('//input[@id="21383"]').last().fill("Contact3");
//await P2.locator('//input[@id="21385"]').fill('565-478-7685');

//await P2.getByRole('radio', {name : 'Permit Holder',exact: true}).click();

await P2.getByRole('radio', {name : 'Non Permit Holder',exact: true}).click();

await P2.getByRole('button', {name: 'Generate Permit'}).click();

await page.waitForTimeout(10000);

})  
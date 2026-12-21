import{test, expect} from "@playwright/test"

test.only("create permit" , async ({page})=>{

    await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();


    await page.locator('//a[@href="Bellaire"]').click();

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
await P2.locator('#txtName').fill('plywright fire Permit 1');

await P2.locator('//input[@id="txtIssueDate"]').first().fill('2025-12-02')

await P2.locator ("#txtLocation").fill("1 t");

await P2.locator("#BtnSearch").click();

await P2.locator('//button[@aria-label="Select"]').click();

await P2.locator("#TxtAptSuite").fill("10012");

await P2.locator('#TxtZipCode').fill("12345-6765");
await P2.locator('#ddlPeperless').selectOption("No");

//Select fire Option
await P2.locator('#ddlPermit_Type').selectOption('Fire');
await P2.locator('#chkB').click();
await P2.locator('#ddlLocationType').selectOption('Residential');
await P2.locator('#chkH').click();
await P2.locator('//input[@id="21362"]').fill("Contact1");
await P2.locator('//input[@id="21364"]').fill('565-478-7644');

await P2.locator('//input[@id="21376"]').fill("Contact2");
await P2.locator('//input[@id="21378"]').fill('565-478-7645');

//await P2.locator('//input[@id="21383"]').last().fill("Contact3");
//await P2.locator('//input[@id="21385"]').fill('565-478-7685');

await P2.getByRole('radio', {name : 'Permit Holder',exact: true}).click();
await P2.getByRole('button', {name: 'Generate Permit'}).click();

await page.waitForTimeout(10000);

})  


test("Add Incident" , async ({page})=>{

 await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();


    await page.locator('//a[@href="Bellaire"]').click();

    //iframe

     const C1= page.frameLocator('#frmMain');

     await C1.locator('//input[@name="chkPermitNo"]').click();
     await C1.locator('#k_cmbPermitNo_Text').fill('1061');
     await C1.locator('#btnSearch1').click();

     await C1.locator('#btnOpenMenu').click();

// Add Incident opens in a separate browser window.
const incidentPagePromise = page.waitForEvent('popup');
await C1.locator('#lnkViewAddIncident').click();
const incidentPage = await incidentPagePromise;
await incidentPage.waitForLoadState();

const serviceNumber = incidentPage.getByRole('textbox').first();
//await expect(serviceNumber).toBeVisible();
await serviceNumber.fill('436666-10');


const IncidentDateTime = incidentPage.locator('//input[@id="txtIncDate"]').first();
//await expect(IncidentDateTime).toBeVisible();
await IncidentDateTime.fill('07/05/2026');

const IncidentTime = incidentPage.locator('//input[@name="txtIncTime"]').first();
//await expect(IncidentTime).toBeVisible();
await IncidentTime.fill('10:04:11');



const AlarmType = incidentPage.locator('//select[@name="cboAlarmTypeID"]').first();
//await expect(AlarmType).toBeVisible();
await AlarmType.selectOption('7');

const Disposition = incidentPage.locator('//select[@name="txtDisposition"]').first();
//await expect(Disposition).toBeVisible();
await Disposition.selectOption('FALSE');

const saveButton = incidentPage.getByRole('button', { name: 'Save' });
await saveButton.click();

});



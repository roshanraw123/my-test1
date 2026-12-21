import{test , expect} from "@playwright/test"

test ("Add Incident" , async ({page})=>{

 await page.goto('http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx');

    await page.locator("#txtUserName").fill("ea");

    await page.locator("#txtPassword").fill("exit");
    await page.getByRole ("button", {name : "login"}).click();


    await page.locator('//a[@href="Pacifica"]').click();

    //iframe

     const C1= page.frameLocator('#frmMain');

     await C1.locator('//input[@name="chkPermitNo"]').click();
     await C1.locator('#k_cmbPermitNo_Text').fill('4615');
     await C1.locator('#btnSearch1').click();

     await C1.locator('#btnOpenMenu').click();

// Add Incident opens in a separate browser window.
const incidentPagePromise = page.waitForEvent('popup');
await C1.locator('#lnkViewAddIncident').click();
const incidentPage = await incidentPagePromise;
await incidentPage.waitForLoadState();

const serviceNumber = incidentPage.getByRole('textbox').first();
//await expect(serviceNumber).toBeVisible();
await serviceNumber.fill('032026-8');

//await incidentPage.getByRole('textbox').fill('100-10-4');

const IncidentDateTime = incidentPage.locator('//input[@id="txtIncDate"]').first();
//await expect(IncidentDateTime).toBeVisible();
await IncidentDateTime.fill('03/18/2026');

const IncidentTime = incidentPage.locator('//input[@name="txtIncTime"]').first();
//await expect(IncidentTime).toBeVisible();
await IncidentTime.fill('10:11:11');

const AlarmType = incidentPage.locator('//select[@name="cboAlarmTypeID"]').first();
//await expect(AlarmType).toBeVisible();
//await AlarmType.selectOption('Burglary');
//await AlarmType.selectOption('Robbery');
//await AlarmType.selectOption('Robbery/Panic');
//await AlarmType.selectOption('Holdup');
await AlarmType.selectOption('Panic Hold Up');


const Disposition = incidentPage.locator('//select[@name="txtDisposition"]').first();
//await expect(Disposition).toBeVisible();
await Disposition.selectOption('FALSE');

const saveButton = incidentPage.getByRole('button', { name: 'Save' });
await saveButton.click();

});
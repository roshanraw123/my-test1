


import { test, expect } from "@playwright/test";
import testData from '../../TestData/testData.json' with { type: 'json' };

testData.forEach((data, index) => {

    test(`Login Scenario ${index + 1}`, async ({ page }) => {

        await page.goto("http://192.168.4.180/test.FAMS/ATB_LoginAll.aspx");

        // Enter Username
        
        await page.locator("#txtUserName").fill(data.username);

        // Enter Password
        await page.locator("#txtPassword").fill(data.password);

        // Click Login
        await page.getByRole("button", { name: "Login" }).click();

        if (data.username === "ea" && data.password === "exit") {

            // Positive test case
            await expect(page).toHaveURL(
                "http://192.168.4.180/test.FAMS/ATB_CitySelection.aspx"
            );

        } else {

            // Negative test case
            await expect(
                page.getByText("Remote Access Restricted !", { exact: true })
            ).toBeVisible();

        }

    });

});



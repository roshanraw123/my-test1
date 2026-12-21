import {test} from "@playwright/test"

import { LoginePage } from "../Pages1/LoginPage"

test("LOgin FAMS " , async ({page})=>{

    const LoginFAMS= new LoginePage(page);

await LoginFAMS.goto();

    await LoginFAMS.Login('ea', 'exit');

await page.locator("//a[contains(text(), 'Allen')] ").click();
})
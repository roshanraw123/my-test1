# FAMS Playwright project

This standalone suite uses page objects for login, city selection, the Abilene home page, and permit pages.

The flow logs in with the supplied FAMS account, selects Abilene, and checks that the permit search page loads with Abilene selected. Permit navigation checks open each linked item in the Permit menu and verify its content frame loads; they do not submit forms or make changes to FAMS records. The `New - NextGen` route currently returns a blank content frame, so its test verifies the route instead of page text.

One Permit menu entry, **Non Permit Holders - 1st,2nd Letter**, has no route configured in the application's menu and is not included in the navigation list.

Run from the repository root:

```powershell
npx playwright test --config=fams/playwright.config.js
```

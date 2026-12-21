# SauceDemo Playwright suite

This self-contained suite covers the SauceDemo login, inventory, cart, checkout information, checkout overview, and order-complete pages.

Run the suite from the repository root:

```powershell
npx playwright test --config=saucelab/playwright.config.js
```

The tests use SauceDemo's public `standard_user` and `locked_out_user` demo accounts with the published demo password. Page objects are in `pages/`, tests are in `tests/`, and demo user data is in `test-data/`.

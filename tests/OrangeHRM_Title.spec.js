// @ts-check

const { test, expect } = require('@playwright/test');

test('Validate OrangeHRM Title Tests', async ({ page }) => {

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

const title = await page.title();
await expect(page).toHaveTitle(/OrangeHRM/);

})
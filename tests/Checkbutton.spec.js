import{ test, expect } from '@playwright/test';

test('Checkbutton Test', async ({ page }) => {

await page.goto('https://demoqa.com/automation-practice-form');
page.locator('//input[@id="hobbies-checkbox-1"]').click();
await page.waitForTimeout(2000);
page.locator('//input[@id="hobbies-checkbox-2"]').check();
await page.waitForTimeout(3000);
page.locator('//input[@id="hobbies-checkbox-1"]').uncheck();
await page.waitForTimeout(4000);
});
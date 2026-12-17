import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1797497654514');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
  await page.getByRole('link', { name: 'Playwright: Fast and reliable' }).click();
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('button', { name: 'Node.js' }).click();
  await page.getByText('Node.jsPythonJava.NET').click();
});

//await page.locator('iframe[name="a-mf0iyomwg3y1"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="1"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="8"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="7"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="7"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="6"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().locator('[id="2"]').click();
  // await page.locator('iframe[name="c-mf0iyomwg3y1"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
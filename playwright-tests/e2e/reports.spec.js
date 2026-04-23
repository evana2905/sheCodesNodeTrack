const { test, expect } = require('@playwright/test');

test('TC9: View Reports (FR7, FR9)', async ({ page }) => {
  await page.goto('https://demo.openemr.io/openemr');

  await page.fill('#authUser', 'admin');
  await page.fill('#clearPass', 'pass');
  await page.click('#login-button');

  await page.click('text=Reports');
  await page.click('text=Appointments');

  await expect(page.locator('text=Appointments')).toBeVisible();
});
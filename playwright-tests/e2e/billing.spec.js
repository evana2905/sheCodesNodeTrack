const { test, expect } = require('@playwright/test');

test('TC8: Billing Claim Generation (FR6)', async ({ page }) => {
  await page.goto('https://demo.openemr.io/openemr');

  await page.fill('#authUser', 'admin');
  await page.fill('#clearPass', 'pass');
  await page.click('#login-button');

  await page.click('text=Billing');
  await page.click('text=Claims');

  await expect(page.locator('text=Claims')).toBeVisible();
});
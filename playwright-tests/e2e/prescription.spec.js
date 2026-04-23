const { test, expect } = require('@playwright/test');

test('TC7: Create Prescription (FR5)', async ({ page }) => {
  await page.goto('https://demo.openemr.io/openemr');

  await page.fill('#authUser', 'physician');
  await page.fill('#clearPass', 'pass');
  await page.click('#login-button');

  await page.click('text=Prescriptions');
  await page.fill('input[name=drug]', 'Paracetamol');
  await page.click('button:has-text("Save")');

  await expect(page.locator('text=Paracetamol')).toBeVisible();
});
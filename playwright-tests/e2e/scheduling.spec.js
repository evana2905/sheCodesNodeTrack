const { test, expect } = require('@playwright/test');

test.describe('Scheduling (FR3)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr');
    await page.fill('#authUser', 'physician');
    await page.fill('#clearPass', 'pass');
    await page.click('#login-button');
  });

  test('TC5: Schedule Appointment', async ({ page }) => {
    await page.click('text=Calendar');
    await page.click('text=New Appointment');

    await page.fill('input[name=patient]', 'John Doe');
    await page.click('button:has-text("Save")');

    await expect(page.locator('text=John Doe')).toBeVisible();
  });

  test('TC6: Search Appointment', async ({ page }) => {
    await page.fill('input[placeholder="Search"]', 'John Doe');

    await expect(page.locator('text=John Doe')).toBeVisible();
  });

});
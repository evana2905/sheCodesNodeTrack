const { test, expect } = require('@playwright/test');

test.describe('Patient Management (FR2, FR4)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr');
    await page.fill('#authUser', 'physician');
    await page.fill('#clearPass', 'pass');
    await page.click('#login-button');
  });

  test('TC3: Create New Patient', async ({ page }) => {
    await page.click('text=Patient/Client');
    await page.click('text=New/Search');

    await page.fill('input[name=first_name]', 'John');
    await page.fill('input[name=last_name]', 'Doe');

    await page.click('button:has-text("Create New Patient")');

    await expect(page.locator('text=John Doe')).toBeVisible();
  });

  test('TC4: Edit Patient Record', async ({ page }) => {
    await page.fill('input[placeholder="Search"]', 'John Doe');
    await page.click('text=John Doe');

    await page.fill('input[name=address]', 'New Address');
    await page.click('button:has-text("Save")');

    await expect(page.locator('text=New Address')).toBeVisible();
  });

});
const { test, expect } = require('@playwright/test');

test.describe('Authentication Tests (FR1, FR11)', () => {

  test('TC1: Valid Login (Admin)', async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr');

    await page.fill('#authUser', 'admin');
    await page.fill('#clearPass', 'pass');
    await page.click('#login-button');

    await expect(page.locator('text=Dashboard')).toBeVisible();
  });

  test('TC2: Invalid Login', async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr' );
    

    await page.fill('#authUser', 'admin');
    await page.fill('#clearPass', 'wrongpass');
    await page.click('#login-button');

    await expect(page.locator('text=Login failed')).toBeVisible();
  });

});
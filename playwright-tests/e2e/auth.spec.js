const { test, expect } = require('@playwright/test');
const { adminLogin, OPENEMR_URL } = require('./helpers');

test.describe('Authentication Tests', () => {
  test('TC1 - Valid Admin Login', async ({ page }) => {
    await adminLogin(page);
    await expect(page.locator('#mainBox')).toBeVisible();
  });

 test('TC2 - Invalid Login', async ({ page }) => {
  await page.goto(OPENEMR_URL);
  await page.fill('input[name="authUser"]', 'wrong');
  await page.fill('input[name="clearPass"]', 'wrong');
  await page.click('button[type="submit"], #login-button');
  
  // Wait for any text that indicates failure
  await page.waitForSelector('text=Invalid', { timeout: 5000 });
  const error = page.locator('text=Invalid');
  await expect(error).toBeVisible();
});
});
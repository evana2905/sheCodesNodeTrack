const { test, expect } = require('@playwright/test');
const { adminLogin } = require('./helpers');

test.describe('Reports Tests', () => {
  test('TC9 - Run Appointment Report', async ({ page }) => {
    await adminLogin(page);
    await page.click('#leftNav a[href*="reports"]');
    await page.click('a:has-text("Appointments")');
    const fromDate = new Date();
    fromDate.setMonth(fromDate.getMonth() - 1);
    await page.fill('#from_date', fromDate.toISOString().split('T')[0]);
    await page.fill('#to_date', new Date().toISOString().split('T')[0]);
    await page.click('#run_report');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
  });
});
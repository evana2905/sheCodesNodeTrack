const { test, expect } = require('@playwright/test');

test.describe('Patient Portal Tests', () => {
  const PORTAL_URL = 'https://demo.openemr.io/a/openemr/portal';

  test('TC10 - Patient Portal Login', async ({ page }) => {
    await page.goto(PORTAL_URL);
    await page.fill('#authUser, input[name="authUser"]', 'smith1');
    await page.fill('#clearPass, input[name="clearPass"]', 'smith');
    await page.click('#login-button, button[type="submit"]');
    await expect(page.locator('.portal-dashboard, .dashboard, text=Welcome')).toBeVisible({ timeout: 10000 });
  });

  test('TC11 - Secure Messaging (intentionally fails)', async ({ page }) => {
    await page.goto(PORTAL_URL);
    await page.fill('#authUser, input[name="authUser"]', 'smith1');
    await page.fill('#clearPass, input[name="clearPass"]', 'smith');
    await page.click('#login-button, button[type="submit"]');
    await page.click('a:has-text("Messages")');
    await page.click('#new_message');
    await page.fill('#message_body', 'Test message');
    await page.click('#send_button');
    const confirm = page.locator('.alert-success:has-text("Sent")');
    await expect(confirm).toBeVisible({ timeout: 5000 });
  });
});
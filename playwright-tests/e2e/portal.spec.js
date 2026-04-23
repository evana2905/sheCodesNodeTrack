const { test, expect } = require('@playwright/test');

test.describe('Patient Portal (FR8)', () => {

  test('TC10: Patient Portal Login', async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr/portal');

    await page.fill('#authUser', 'Phil1');
    await page.fill('#clearPass', 'pass');
    await page.click('#login-button');

    await expect(page.locator('text=Dashboard')).toBeVisible();
  });

  test('TC11: Secure Messaging', async ({ page }) => {
    await page.goto('https://demo.openemr.io/openemr/portal');

    await page.fill('#authUser', 'Phil1');
    await page.fill('#clearPass', 'pass');
    await page.click('#login-button');

    await page.click('text=Messages');
    await page.click('text=New Message');

    await page.fill('textarea', 'Test message');
    await page.click('button:has-text("Send")');

    await expect(page.locator('text=Test message')).toBeVisible();
  });

});
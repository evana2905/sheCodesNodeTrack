const { test, expect } = require('@playwright/test');

test('TC12: Language Change (FR10)', async ({ page }) => {
  await page.goto('https://demo.openemr.io/openemr');

  await page.selectOption('#languageChoice', 'Spanish');

  await page.fill('#authUser', 'admin');
  await page.fill('#clearPass', 'pass');
  await page.click('#login-button');

  await expect(page.locator('text=Tablero')).toBeVisible();
});
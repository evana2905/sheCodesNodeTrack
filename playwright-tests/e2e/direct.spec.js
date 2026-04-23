const { test, expect } = require('@playwright/test');

test('DIRECT - OpenEMR login page loads', async ({ page }) => {
  // HARDCODED URL - no config, no helpers
  await page.goto('https://demo.openemr.io/a/openemr/');
  
  // Wait for the login form
  await page.waitForSelector('input[name="authUser"]', { timeout: 10000 });
  
  // Take a screenshot to prove it worked
  await page.screenshot({ path: 'openemr-login.png' });
  
  // Check the title
  const title = await page.title();
  console.log('Page title:', title);
  expect(title).toContain('OpenEMR');
});
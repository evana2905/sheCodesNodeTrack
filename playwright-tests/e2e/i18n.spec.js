const { test, expect } = require('@playwright/test');
const { OPENEMR_URL } = require('./helpers');

test.describe('Internationalization Tests', () => {
  test('TC12 - Change Interface Language to Spanish', async ({ page }) => {
    await page.goto(OPENEMR_URL);
    
    // Correct locator syntax
    const languageSelect = page.locator('select[name="language"], #language_select, #language');
    await expect(languageSelect).toBeVisible({ timeout: 5000 });
    
    await languageSelect.selectOption('es');
    await page.fill('input[name="authUser"]', 'admin');
    await page.fill('input[name="clearPass"]', 'pass');
    await page.click('button[type="submit"], #login-button');
    
    // Verify Spanish UI text
    const spanishText = page.locator('text=Pacientes, text=Citas, text=Informes');
    await expect(spanishText).toBeVisible({ timeout: 10000 });
  });
});
const { test, expect } = require('@playwright/test');
const { adminLogin, createPatient } = require('./helpers');

test.describe('Billing Tests', () => {
  test('TC8 - Generate Billing Claim', async ({ page }) => {
    await adminLogin(page);
    const firstName = `Bill${Date.now()}`;
    await createPatient(page, firstName, 'BillingTest');

    await page.click('#leftNav a[href*="find_patient"]');
    await page.fill('#search_term', firstName);
    await page.click('#search_button');
    await page.click(`a:has-text("${firstName} BillingTest")`);

    await page.click('#leftNav a[href*="billing"]');
    await page.click('#create_claim, button:has-text("New Claim")');
    await page.fill('#date_of_service, input[name="dos_date"]', '2025-01-01');
    await page.selectOption('#cpt_code, select[name="cpt"]', '99213');
    await page.click('#submit_claim, button:has-text("Create")');
    await expect(page.locator('.alert-success')).toContainText('Claim created', { timeout: 10000 });
  });
});
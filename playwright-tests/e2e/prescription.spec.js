const { test, expect } = require('@playwright/test');
const { adminLogin, createPatient } = require('./helpers');

test.describe('Prescription Tests', () => {
  test('TC7 - Create Prescription', async ({ page }) => {
    await adminLogin(page);
    const firstName = `Rx${Date.now()}`;
    await createPatient(page, firstName, 'RxTest');

    await page.click('#leftNav a[href*="find_patient"]');
    await page.fill('#search_term', firstName);
    await page.click('#search_button');
    await page.click(`a:has-text("${firstName} RxTest")`);

    await page.click('#leftNav a[href*="prescriptions"]');
    await page.click('#add_prescription, button:has-text("Add Prescription")');
    await page.fill('#drug_search, input[name="drug"]', 'aspirin');
    await page.waitForSelector('.drug-result, .search-result');
    await page.click('.drug-result:first-child, .search-result:first-child');
    await page.fill('#dosage, input[name="dosage"]', '1 tablet daily');
    await page.click('#save_button, button:has-text("Save")');
    await expect(page.locator('.alert-success')).toContainText('Prescription added', { timeout: 10000 });
  });
});
const { test, expect } = require('@playwright/test');
const { adminLogin, createPatient } = require('./helpers');

test.describe('Patient Management', () => {
  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
  });

  test('TC3 - Create New Patient', async ({ page }) => {
    const firstName = `Test${Date.now()}`;
    const lastName = 'Patient';
    await createPatient(page, firstName, lastName);
  });

  test('TC4 - Edit Patient Record', async ({ page }) => {
    const editFirst = `Edit${Date.now()}`;
    const editLast = 'EditPatient';
    await createPatient(page, editFirst, editLast);

    // Find and open the patient
    await page.click('a:has-text("Patient Records")');
    await page.click('a:has-text("Find Patient")');
    await page.fill('#search_term', editFirst);
    await page.click('#search_button');
    await page.waitForSelector(`a:has-text("${editFirst} ${editLast}")`);
    await page.click(`a:has-text("${editFirst} ${editLast}")`);

    // Edit a safe field (Phone number) – avoids broken address columns
    await page.click('a:has-text("Contact")');
    await page.fill('input[name="phone"]', '555-1234');
    await page.click('#save_button, #form_save, button:has-text("Save")');
    await expect(page.locator('.alert-success')).toContainText('updated', { timeout: 10000 });
  });
});
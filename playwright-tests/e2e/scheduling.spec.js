const { test, expect } = require('@playwright/test');
const { adminLogin, createPatient } = require('./helpers');

test.describe('Scheduling Tests', () => {
  let patientName;

  test.beforeEach(async ({ page }) => {
    await adminLogin(page);
    try {
      const firstName = `Sched${Date.now()}`;
      const lastName = 'Test';
      patientName = `${firstName} ${lastName}`;
      await createPatient(page, firstName, lastName);
    } catch (error) {
      console.log('Patient creation failed, using fallback patient "Smith"');
      patientName = 'Smith'; // fallback to existing patient
    }
  });

  test('TC5 - Schedule Appointment', async ({ page }) => {
    await page.click('#leftNav a[href*="calendar"]');
    await page.click('#add_new_event_top');
    await page.waitForSelector('#form_pid');
    await page.fill('#form_pid', patientName);
    await page.click('#pid_autocomplete_results li');

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await page.fill('#form_date', tomorrow.toISOString().split('T')[0]);
    await page.selectOption('#form_hour', '10');
    await page.selectOption('#form_minute', '00');
    await page.click('#save_button');
    await expect(page.locator(`.event:has-text("${patientName}")`)).toBeVisible({ timeout: 10000 });
  });

  test('TC6 - Search Appointment (intentionally fails)', async ({ page }) => {
    await page.click('#leftNav a[href*="calendar"]');
    await page.fill('#search_term', 'NonExistentPatientXYZ');
    await page.click('#search_button');
    await expect(page.locator('.event:has-text("NonExistentPatientXYZ")')).toBeVisible({ timeout: 3000 });
  });
});
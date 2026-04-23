const { expect } = require('@playwright/test');

const OPENEMR_URL = 'https://demo.openemr.io/a/openemr/';

async function adminLogin(page) {
  await page.goto(OPENEMR_URL);
  await page.waitForSelector('input[name="authUser"]', { timeout: 15000 });
  await page.fill('input[name="authUser"]', 'admin');
  await page.fill('input[name="clearPass"]', 'pass');
  await page.click('button[type="submit"], #login-button');
  await expect(page.locator('#mainBox, .calendar_container')).toBeVisible({ timeout: 15000 });
}

async function createPatient(page, firstName, lastName) {
  // Click the "Patient" button (top navigation) – force click to bypass overlays
  const patientBtn = page.locator('button:has-text("Patient")');
  await patientBtn.waitFor({ state: 'visible', timeout: 15000 });
  await patientBtn.click({ force: true });
  
  // Wait for the dropdown and click "Add Patient"
  const addPatient = page.locator('button:has-text("Add Patient"), a:has-text("Add Patient")');
  await addPatient.waitFor({ state: 'visible', timeout: 5000 });
  await addPatient.click();

  // Rest of the form...
  await page.waitForSelector('input[name="form_fname"]', { timeout: 10000 });
  await page.fill('input[name="form_fname"]', firstName);
  await page.fill('input[name="form_lname"]', lastName);
  await page.fill('input[name="form_DOB"]', '1990-01-01');
  await page.selectOption('select[name="form_sex"]', 'Male');
  await page.click('#create, #create-btn, button:has-text("Create")');
  await expect(page.locator('.alert-success, .text-success')).toContainText('New Patient Added', { timeout: 10000 });
}


module.exports = { adminLogin, createPatient, OPENEMR_URL };
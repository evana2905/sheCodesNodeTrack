const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demo.openemr.io/openemr', { timeout: 60000 });
  console.log('authUser', !!await page.$('#authUser'));
  console.log('clearPass', !!await page.$('#clearPass'));
  await page.fill('#authUser','admin');
  await page.fill('#clearPass','pass');
  await page.click('#login-button');
  await page.waitForLoadState('networkidle', { timeout: 60000 });
  console.log('dashboard', !!await page.$('text=Dashboard'));
  console.log('calendar', !!await page.$('text=Calendar'));
  console.log('login failed', !!await page.$('text=Login failed'));
  await browser.close();
})();

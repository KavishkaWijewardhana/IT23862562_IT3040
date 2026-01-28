const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  console.log('=== Finding all buttons ===');
  const buttons = await page.$$('button');
  console.log('Total buttons:', buttons.length);
  
  for (let i = 0; i < buttons.length; i++) {
    const text = await buttons[i].textContent();
    const isVisible = await buttons[i].isVisible();
    console.log(`Button ${i + 1}: "${text?.trim()}" - Visible: ${isVisible}`);
  }
  
  // Type the input
  await page.fill('textarea[placeholder*="Singlish"]', 'Mage amma ada gedara enawa.');
  await page.waitForTimeout(3000);
  
  console.log('\n=== Buttons after typing ===');
  const buttons2 = await page.$$('button');
  for (let i = 0; i < buttons2.length; i++) {
    const text = await buttons2[i].textContent();
    const isVisible = await buttons2[i].isVisible();
    const isEnabled = await buttons2[i].isEnabled();
    console.log(`Button ${i + 1}: "${text?.trim()}" - Visible: ${isVisible}, Enabled: ${isEnabled}`);
  }
  
  await page.waitForTimeout(10000);
  await browser.close();
})();

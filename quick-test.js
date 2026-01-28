const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  const testInput = 'Mage amma ada gedara enawa.';
  const expectedOutput = 'මගේ අම්මා අද ගෙදර එනවා.';
  
  console.log('Input:', testInput);
  console.log('Expected:', expectedOutput);
  
  await page.fill('textarea[placeholder*="Singlish"]', testInput);
  await page.waitForTimeout(2000);
  
  // Try clicking the translate button
  const translateButton = await page.$('button:has-text("Translate")');
  if (translateButton) {
    console.log('Found translate button, clicking...');
    await translateButton.click();
    await page.waitForTimeout(3000);
  }
  
  const outputSelector = 'div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50';
  const rawOutput = await page.textContent(outputSelector);
  console.log('Raw output:', rawOutput);
  
  // Try cleaning
  const cleaned = rawOutput.replace(/[a-zA-Z]*wඅ/g, '').trim();
  console.log('Cleaned:', cleaned);
  
  console.log('Match:', cleaned === expectedOutput);
  
  await page.waitForTimeout(10000);
  await browser.close();
})();

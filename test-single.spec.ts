import { test } from '@playwright/test';
import { ConverterPage } from './tests/helpers/test-utils';

test('Debug single test', async ({ page }) => {
  const converterPage = new ConverterPage(page);
  
  await converterPage.navigate();
  console.log('Navigated to page');
  
  const inputText = 'mama yanawa';
  await converterPage.enterText(inputText);
  console.log('Entered text:', inputText);
  
  await page.waitForTimeout(3000);
  
  const rawOutput = await page.textContent('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');
  console.log('Raw output:', rawOutput);
  
  const cleanedOutput = await converterPage.getOutputText();
  console.log('Cleaned output:', cleanedOutput);
  
  console.log('Expected:', 'මම යනවා');
  
  // Take a screenshot
  await page.screenshot({ path: 'debug-screenshot.png', fullPage: true });
});

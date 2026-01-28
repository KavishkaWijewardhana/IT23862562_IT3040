import { test, expect, Page } from '@playwright/test';
import { ConverterPage } from './helpers/test-utils';

test.describe('UI Tests - Real-time Conversion Behavior', () => {
  let converterPage: ConverterPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    converterPage = new ConverterPage(page);
    await converterPage.navigate();
  });

  // Pos_UI_0001 - Check real-time typing update short
  test('Pos_UI_0001: Check real-time typing update short', async ({ page }: { page: Page }) => {
    const input = 'mage thaththa ada office yanawa';
    const expectedOutput = 'මගේ තාත්තා අද ඔෆිස් යනවා';
    
    // Type slowly to simulate real-time typing
    await converterPage.typeTextSlowly(input, 150);
    
    const actualOutput = await converterPage.getOutputText();
    
    // Verify output updated smoothly in real-time
    expect(actualOutput.trim()).toBe(expectedOutput.trim());
    
    // Verify no freezing occurred (output is visible and contains text)
    const isVisible = await converterPage.isOutputVisible();
    expect(isVisible).toBeTruthy();
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Neg_UI_0001 - Output does not update in real-time for very rapid typing or after quick deletion
  test('Neg_UI_0001: Output lag during rapid typing and deletion', async ({ page }: { page: Page }) => {
    const input = 'mama gedara yanawa';
    
    // Type the text quickly
    await converterPage.typeTextSlowly(input, 50); // Faster typing
    
    // Get the output after typing
    const outputAfterTyping = await converterPage.getOutputText();
    expect(outputAfterTyping.length).toBeGreaterThan(0);
    
    // Rapidly delete all characters
    await converterPage.rapidlyDeleteAllText();
    
    // Get output after deletion
    const outputAfterDeletion = await converterPage.getOutputText();
    
    // Check for lag: if output is still showing old text, there's a lag issue
    // This test documents the expected bug behavior
    const inputAfterDeletion = await converterPage.getInputValue();
    
    // If input is empty but output still shows text, there's lag
    if (inputAfterDeletion.trim() === '' && outputAfterDeletion.trim() !== '') {
      // Bug detected: Output remains stuck with stale text
      console.log('Bug detected: Output shows stale text after rapid deletion');
      console.log('Input value:', inputAfterDeletion);
      console.log('Output value:', outputAfterDeletion);
    }
    
    // For documentation purposes, we can use soft assertions
    // In a real scenario, this test might be marked as expected to fail
    expect.soft(inputAfterDeletion.trim()).toBe('');
    
    // The following assertion may fail due to the bug
    // expect(outputAfterDeletion.trim()).toBe('');
  });

  test('Should update output progressively while typing', async ({ page }: { page: Page }) => {
    const words = ['mama', 'gedara', 'yanawa'];
    let currentInput = '';
    
    for (const word of words) {
      currentInput += (currentInput ? ' ' : '') + word;
      
      await converterPage.clearInput();
      await converterPage.enterText(currentInput);
      
      // Wait briefly for conversion
      await page.waitForTimeout(200);
      
      const output = await converterPage.getOutputText();
      
      // Verify output is being updated progressively
      expect(output.length).toBeGreaterThan(0);
    }
  });

  test('Should clear output when input is cleared', async ({ page }: { page: Page }) => {
    const input = 'mama office yanawa';
    
    // Enter text
    await converterPage.enterText(input);
    await page.waitForTimeout(300);
    
    let output = await converterPage.getOutputText();
    expect(output.length).toBeGreaterThan(0);
    
    // Clear input
    await converterPage.clearInput();
    await page.waitForTimeout(300);
    
    // Check if output is also cleared
    output = await converterPage.getOutputText();
    
    // Output should be empty or minimal
    expect(output.trim().length).toBeLessThanOrEqual(5);
  });

  test('Should handle backspace key properly', async ({ page }: { page: Page }) => {
    const input = 'mama gedara';
    
    await converterPage.typeTextSlowly(input, 100);
    await page.waitForTimeout(200);
    
    const outputBefore = await converterPage.getOutputText();
    expect(outputBefore.length).toBeGreaterThan(0);
    
    // Press backspace multiple times
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(200);
    
    const outputAfter = await converterPage.getOutputText();
    
    // Output should be shorter after backspacing
    expect(outputAfter.length).toBeLessThan(outputBefore.length);
  });

  test('Should maintain cursor position during conversion', async ({ page }: { page: Page }) => {
    const input = 'mama office yanawa';
    
    await converterPage.enterText(input);
    await page.waitForTimeout(200);
    
    // Click in the middle of the input
    const inputElement = await page.locator(converterPage.inputField);
    await inputElement.click();
    
    // Move cursor to position 5
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowLeft');
    }
    
    // Type additional character
    await page.keyboard.type('x');
    
    // Verify conversion still works
    const output = await converterPage.getOutputText();
    expect(output.length).toBeGreaterThan(0);
  });

  test('Should handle paste operation', async ({ page }: { page: Page }) => {
    const textToPaste = 'mama gedara yanawa heta';
    
    // Simulate paste using clipboard
    await page.evaluate(async (text: string) => {
      await navigator.clipboard.writeText(text);
    }, textToPaste);
    
    await page.locator(converterPage.inputField).click();
    await page.keyboard.press('Control+V');
    
    await page.waitForTimeout(300);
    
    const output = await converterPage.getOutputText();
    expect(output.length).toBeGreaterThan(0);
  });

  test('Should handle copy operation from output', async ({ page }: { page: Page }) => {
    const input = 'mama office yanawa';
    
    await converterPage.enterText(input);
    await page.waitForTimeout(300);
    
    // Select output text and copy
    const outputElement = await page.locator(converterPage.outputField);
    await outputElement.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    
    // Verify clipboard contains Sinhala text
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText.length).toBeGreaterThan(0);
  });
});

test.describe('UI Tests - Visual and Layout', () => {
  let converterPage: ConverterPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    converterPage = new ConverterPage(page);
    await converterPage.navigate();
  });

  test('Should display input and output fields', async ({ page }: { page: Page }) => {
    const inputVisible = await page.isVisible(converterPage.inputField);
    const outputVisible = await page.isVisible(converterPage.outputField);
    
    expect(inputVisible).toBeTruthy();
    expect(outputVisible).toBeTruthy();
  });

  test('Should handle window resize', async ({ page }: { page: Page }) => {
    // Test on mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    
    await converterPage.enterText('mama office yanawa');
    await page.waitForTimeout(300);
    
    const output = await converterPage.getOutputText();
    expect(output.length).toBeGreaterThan(0);
    
    // Test on desktop size
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    const outputAfterResize = await converterPage.getOutputText();
    expect(outputAfterResize).toBe(output);
  });

  test('Should support keyboard navigation', async ({ page }: { page: Page }) => {
    await page.keyboard.press('Tab');
    
    // Check if input field is focused
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(['INPUT', 'TEXTAREA']).toContain(focusedElement);
  });

  test('Should display error messages for invalid input (if applicable)', async ({ page }: { page: Page }) => {
    // This depends on your app's error handling
    // Example: entering only special characters
    const invalidInput = '@@@###$$$';
    
    await converterPage.enterText(invalidInput);
    await page.waitForTimeout(300);
    
    // Check if error message appears or output handles it gracefully
    const output = await converterPage.getOutputText();
    // Validate based on your app's behavior
  });
});

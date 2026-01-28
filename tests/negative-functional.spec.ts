import { test, expect, Page } from '@playwright/test';
import { ConverterPage } from './helpers/test-utils';
import { negativeTestCases } from './data/negative-test-data';

test.describe('Negative Functional Tests - Singlish to Sinhala Converter', () => {
  let converterPage: ConverterPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    converterPage = new ConverterPage(page);
    await converterPage.navigate();
  });

  // Neg_Fun_0001 - Joined words without spaces short fail
  test('Neg_Fun_0001: Joined words without spaces short fail', async () => {
    const testCase = negativeTestCases[0];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // This test expects failure - output should NOT match expected
    // Verify that the output shows garbled/merged words
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0002 - Slang phrase medium fail
  test('Neg_Fun_0002: Slang phrase medium fail', async () => {
    const testCase = negativeTestCases[1];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify spacing issues in output
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0003 - Typo-heavy complex long fail
  test('Neg_Fun_0003: Typo-heavy complex long fail', async () => {
    const testCase = negativeTestCases[2];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify incorrect merges due to typos
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0004 - Extra multiple spaces medium fail
  test('Neg_Fun_0004: Extra multiple spaces medium fail', async () => {
    const testCase = negativeTestCases[3];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify multiple spaces not handled correctly
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0005 - Informal slang short fail
  test('Neg_Fun_0005: Informal slang short fail', async () => {
    const testCase = negativeTestCases[4];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify slang phrases not spaced properly
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0006 - Empty input handling fail
  test('Neg_Fun_0006: Empty input handling fail', async () => {
    const testCase = negativeTestCases[5];
    
    await converterPage.clearInput();
    const actualOutput = await converterPage.getOutputText();
    
    // Expected: empty output or error message
    // Actual: unexpected text may appear
    // For this test, we check if output is NOT empty when it should be
    const isEmpty = actualOutput.trim() === '';
    expect(isEmpty).toBeTruthy(); // This may fail if bug exists
  });

  // Neg_Fun_0007 - Heavy mixed English abbreviations fail
  test('Neg_Fun_0007: Heavy mixed English abbreviations fail', async () => {
    const testCase = negativeTestCases[6];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify abbreviations are garbled
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0008 - Heavy punctuation short fail
  test('Neg_Fun_0008: Heavy punctuation short fail', async () => {
    const testCase = negativeTestCases[7];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify punctuation causes formatting issues
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0009 - Units with numbers medium fail
  test('Neg_Fun_0009: Units with numbers medium fail', async () => {
    const testCase = negativeTestCases[8];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify units and numbers mixed incorrectly
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Neg_Fun_0010 - Slang + typo long fail
  test('Neg_Fun_0010: Slang + typo long fail', async () => {
    const testCase = negativeTestCases[9];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify major merging and wrong word breaks
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });
});

test.describe('Negative Tests - Error Handling & Edge Cases', () => {
  let converterPage: ConverterPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    converterPage = new ConverterPage(page);
    await converterPage.navigate();
  });

  test('Should handle extremely long input (>1000 characters)', async ({ page }: { page: Page }) => {
    const longInput = 'mama office yanawa. '.repeat(100); // ~2000 characters
    
    await converterPage.enterText(longInput);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify system doesn't crash and produces some output
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  test('Should handle special characters and symbols', async ({ page }: { page: Page }) => {
    const specialInput = 'mama @#$%^&* office yanawa!';
    
    await converterPage.enterText(specialInput);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify special characters are preserved or handled gracefully
    expect(actualOutput).toContain('@#$%^&*');
  });

  test('Should handle only spaces as input', async ({ page }: { page: Page }) => {
    const spacesOnly = '          ';
    
    await converterPage.enterText(spacesOnly);
    const actualOutput = await converterPage.getOutputText();
    
    // Output should be empty or show appropriate message
    expect(actualOutput.trim().length).toBe(0);
  });

  test('Should handle mixed RTL and LTR text', async ({ page }: { page: Page }) => {
    const mixedInput = 'mama office යනවා today';
    
    await converterPage.enterText(mixedInput);
    const actualOutput = await converterPage.getOutputText();
    
    // Verify output is produced
    expect(actualOutput.length).toBeGreaterThan(0);
  });
});

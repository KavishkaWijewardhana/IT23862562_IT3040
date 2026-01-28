import { test, expect, Page } from '@playwright/test';
import { ConverterPage, validateOutput } from './helpers/test-utils';
import { positiveTestCases } from './data/positive-test-data';

test.describe('Positive Functional Tests - Singlish to Sinhala Converter', () => {
  let converterPage: ConverterPage;

  test.beforeEach(async ({ page }: { page: Page }) => {
    converterPage = new ConverterPage(page);
    await converterPage.navigate();
  });

  // Pos_Fun_0001 - Basic everyday short phrase
  test('Pos_Fun_0001: Basic everyday short phrase', async () => {
    const testCase = positiveTestCases[0];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(validateOutput(actualOutput, testCase.expectedOutput)).toBeTruthy();
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0002 - Compound sentence with morning greeting
  test('Pos_Fun_0002: Compound sentence with morning greeting', async () => {
    const testCase = positiveTestCases[1];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0003 - Complex sentence with condition and future plan
  test('Pos_Fun_0003: Complex sentence with condition and future plan', async () => {
    const testCase = positiveTestCases[2];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0004 - Short polite question about well-being
  test('Pos_Fun_0004: Short polite question about well-being', async () => {
    const testCase = positiveTestCases[3];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0005 - Polite request with follow-up action
  test('Pos_Fun_0005: Polite request with follow-up action', async () => {
    const testCase = positiveTestCases[4];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0006 - Simple positive short statement
  test('Pos_Fun_0006: Simple positive short statement', async () => {
    const testCase = positiveTestCases[5];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0007 - Negative sentence with future denial
  test('Pos_Fun_0007: Negative sentence with future denial', async () => {
    const testCase = positiveTestCases[6];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0008 - Common short greeting
  test('Pos_Fun_0008: Common short greeting', async () => {
    const testCase = positiveTestCases[7];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0009 - Polite request question medium
  test('Pos_Fun_0009: Polite request question medium', async () => {
    const testCase = positiveTestCases[8];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0010 - Everyday feeling expression short
  test('Pos_Fun_0010: Everyday feeling expression short', async () => {
    const testCase = positiveTestCases[9];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0011 - Frequent collocation medium
  test('Pos_Fun_0011: Frequent collocation medium', async () => {
    const testCase = positiveTestCases[10];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0012 - Properly spaced future plan short
  test('Pos_Fun_0012: Properly spaced future plan short', async () => {
    const testCase = positiveTestCases[11];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0013 - Emphasis with repetition medium
  test('Pos_Fun_0013: Emphasis with repetition medium', async () => {
    const testCase = positiveTestCases[12];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0014 - Past tense short test
  test('Pos_Fun_0014: Past tense short test', async () => {
    const testCase = positiveTestCases[13];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0015 - Present tense daily activity medium
  test('Pos_Fun_0015: Present tense daily activity medium', async () => {
    const testCase = positiveTestCases[14];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0016 - Future tense invitation short
  test('Pos_Fun_0016: Future tense invitation short', async () => {
    const testCase = positiveTestCases[15];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0017 - Singular pronoun short
  test('Pos_Fun_0017: Singular pronoun short', async () => {
    const testCase = positiveTestCases[16];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0018 - Plural question medium
  test('Pos_Fun_0018: Plural question medium', async () => {
    const testCase = positiveTestCases[17];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0019 - Embedded brand name short
  test('Pos_Fun_0019: Embedded brand name short', async () => {
    const testCase = positiveTestCases[18];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0020 - Place name in sentence medium
  test('Pos_Fun_0020: Place name in sentence medium', async () => {
    const testCase = positiveTestCases[19];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0021 - Abbreviation preservation short
  test('Pos_Fun_0021: Abbreviation preservation short', async () => {
    const testCase = positiveTestCases[20];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0022 - Punctuation with question medium
  test('Pos_Fun_0022: Punctuation with question medium', async () => {
    const testCase = positiveTestCases[21];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0023 - Currency and date short
  test('Pos_Fun_0023: Currency and date short', async () => {
    const testCase = positiveTestCases[22];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });

  // Pos_Fun_0024 - Multi-line paragraph long input
  test('Pos_Fun_0024: Multi-line paragraph long input', async () => {
    const testCase = positiveTestCases[23];
    
    await converterPage.enterText(testCase.input);
    const actualOutput = await converterPage.getOutputText();
    
    expect(actualOutput.trim()).toBe(testCase.expectedOutput.trim());
  });
});

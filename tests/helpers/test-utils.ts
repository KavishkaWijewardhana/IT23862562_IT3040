/**
 * Test data types and interfaces for Singlish to Sinhala converter tests
 */

export interface TestCase {
  tcId: string;
  testName: string;
  inputLengthType: 'S' | 'M' | 'L';
  input: string;
  expectedOutput: string;
  category: string;
  subCategory: string;
  description: string;
}

export const InputLengthTypes = {
  SHORT: 'S',      // ≤30 characters
  MEDIUM: 'M',     // 31–299 characters
  LONG: 'L'        // ≥300 characters
} as const;

/**
 * Page Object Model for the converter application
 */
export class ConverterPage {
  constructor(public page: any) {}

  // Selectors based on swifttranslator.com
  inputField = 'textarea[placeholder*="Singlish"]';
  outputField = 'div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50';
  convertButton = 'button:has-text("Translate")';
  clearButton = 'button:has-text("Clear")';

  async navigate() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000); // Additional wait for app to initialize
  }

  async enterText(text: string) {
    // Clear first
    await this.page.fill(this.inputField, '');
    await this.page.waitForTimeout(500);
    
    // Type the text
    await this.page.fill(this.inputField, text);
    
    // Wait for translation to stabilize
    await this.page.waitForTimeout(3000);
    
    // Press Tab or click elsewhere to finalize the conversion
    await this.page.keyboard.press('Tab');
    await this.page.waitForTimeout(1000);
  }

  async typeTextSlowly(text: string, delayMs: number = 100) {
    await this.page.click(this.inputField);
    await this.page.fill(this.inputField, ''); // Clear first
    await this.page.type(this.inputField, text, { delay: delayMs });
  }

  async clearInput() {
    await this.page.fill(this.inputField, '');
    await this.page.waitForTimeout(300); // Wait for output to clear
  }

  async getOutputText(): Promise<string> {
    // Wait a bit for output to stabilize
    await this.page.waitForTimeout(500);
    
    // Get the text content
    const rawText = await this.page.textContent(this.outputField) || '';
    
    // Clean up real-time suggestion markers and normalize
    let cleaned = rawText
      .replace(/[a-zA-Z]+wඅ/g, '') // Remove suggestion markers like 'යණwඅ'
      .replace(/wඅ/g, '')           // Remove standalone markers
      .replace(/\s+/g, ' ')         // Normalize whitespace
      .trim();
    
    return cleaned;
  }

  async getInputValue(): Promise<string> {
    return await this.page.inputValue(this.inputField) || '';
  }

  async waitForOutputUpdate(expectedText: string, timeout: number = 5000) {
    await this.page.waitForFunction(
      ({ selector, expected }: { selector: string; expected: string }) => {
        const element = document.querySelector(selector);
        return element?.textContent?.trim() === expected.trim();
      },
      { selector: this.outputField, expected: expectedText },
      { timeout }
    );
  }

  async isOutputVisible(): Promise<boolean> {
    return await this.page.isVisible(this.outputField);
  }

  async clickConvertButton() {
    await this.page.click(this.convertButton);
  }

  async clickClearButton() {
    await this.page.click(this.clearButton);
  }

  async rapidlyDeleteAllText() {
    await this.page.click(this.inputField);
    
    // Select all and delete
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.press('Backspace');
  }
}

/**
 * Helper function to validate output
 */
export function validateOutput(actual: string, expected: string): boolean {
  return actual.trim() === expected.trim();
}

/**
 * Helper to get input length category
 */
export function getInputLengthCategory(input: string): 'S' | 'M' | 'L' {
  const length = input.length;
  if (length <= 30) return 'S';
  if (length <= 299) return 'M';
  return 'L';
}

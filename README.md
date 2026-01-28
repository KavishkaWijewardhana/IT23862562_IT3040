# Singlish to Sinhala Converter - Test Automation

Playwright test automation suite for the Singlish to Sinhala converter application.

**Student ID:** IT23551466  
**Framework:** Playwright with TypeScript  
**Total Test Cases:** 36 (24 Positive Functional + 10 Negative Functional + 2 UI Tests)

---

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Categories](#test-categories)
- [Test Data](#test-data)
- [Reports](#reports)
- [CI/CD Integration](#cicd-integration)
- [Troubleshooting](#troubleshooting)

---

## 📁 Project Structure

```
IT23551466 Playwright/
├── tests/
│   ├── data/
│   │   ├── positive-test-data.ts    # Positive test case data
│   │   └── negative-test-data.ts    # Negative test case data
│   ├── helpers/
│   │   └── test-utils.ts            # Page Object Model & utilities
│   ├── positive-functional.spec.ts   # Positive functional tests
│   ├── negative-functional.spec.ts   # Negative functional tests
│   └── ui-tests.spec.ts             # UI behavior tests
├── playwright.config.ts              # Playwright configuration
├── package.json                      # Dependencies
├── .gitignore                       # Git ignore rules
└── README.md                        # This file
```

---

## ✅ Prerequisites

- **Node.js** version 16 or higher
- **npm** or **yarn** package manager
- **Git** (optional, for version control)
- A running instance of the Singlish to Sinhala converter application

---

## 🚀 Installation

### Step 1: Clone or navigate to the project directory

```powershell
cd "c:\Users\USER\Desktop\IT23551466\IT23551466 Playwright"
```

### Step 2: Install dependencies

```powershell
npm install
```

This will install:
- `@playwright/test` - Playwright testing framework
- `@types/node` - TypeScript definitions for Node.js

### Step 3: Install Playwright browsers

```powershell
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers.

---

## ⚙️ Configuration

### Update Application URL

Before running tests, update the `baseURL` in [playwright.config.ts](playwright.config.ts):

```typescript
use: {
  baseURL: 'http://localhost:3000', // Change to your app URL
  // ...
}
```

### Update Selectors

If your application uses different selectors, update them in [tests/helpers/test-utils.ts](tests/helpers/test-utils.ts):

```typescript
export class ConverterPage {
  // Update these selectors based on your actual application
  inputField = 'input[type="text"], textarea#singlish-input, #input';
  outputField = 'textarea#sinhala-output, #output, .output-text';
  convertButton = 'button[type="submit"], #convert-btn, .convert-button';
  clearButton = '#clear-btn, .clear-button';
  // ...
}
```

---

## 🧪 Running Tests

### Run all tests

```powershell
npm test
```

### Run tests in headed mode (see browser)

```powershell
npm run test:headed
```

### Run tests in UI mode (interactive)

```powershell
npm run test:ui
```

### Run specific test suites

```powershell
# Positive functional tests only (24 tests)
npm run test:positive

# Negative functional tests only (10 tests)
npm run test:negative

# UI tests only (2 tests + additional UI checks)
npm run test:ui-tests
```

### Run tests in debug mode

```powershell
npm run test:debug
```

### Run on specific browser

```powershell
# Chromium only
npx playwright test --project=chromium

# Firefox only
npx playwright test --project=firefox

# WebKit only
npx playwright test --project=webkit
```

### Run specific test file

```powershell
npx playwright test tests/positive-functional.spec.ts
```

### Run tests matching a pattern

```powershell
# Run only short input tests
npx playwright test -g "short"

# Run only tests with specific TC ID
npx playwright test -g "Pos_Fun_0001"
```

---

## 📊 Test Categories

### 1. Positive Functional Tests (24 tests)
**File:** [tests/positive-functional.spec.ts](tests/positive-functional.spec.ts)

Tests that validate correct behavior:

- **TC Pos_Fun_0001 - 0024:** Various test scenarios including:
  - Basic everyday phrases (short, medium, long)
  - Greetings and polite requests
  - Questions and commands
  - Tense variations (past, present, future)
  - Pronoun variations (singular/plural)
  - Mixed English/Singlish content
  - Punctuation and numbers
  - Multi-line paragraphs

**Coverage:**
- ✅ Daily language usage
- ✅ Greeting/request/response patterns
- ✅ Different sentence types (simple, compound, complex)
- ✅ Input length categories (S ≤30, M 31-299, L ≥300 chars)
- ✅ Tense handling
- ✅ Mixed language content

### 2. Negative Functional Tests (10 tests)
**File:** [tests/negative-functional.spec.ts](tests/negative-functional.spec.ts)

Tests that validate error handling and edge cases:

- **TC Neg_Fun_0001 - 0010:** Problematic scenarios including:
  - Joined words without spaces
  - Slang and informal language
  - Typographical errors
  - Multiple consecutive spaces
  - Empty input handling
  - Heavy punctuation
  - Special characters and units

**Coverage:**
- ⚠️ Robustness validation
- ⚠️ Error handling
- ⚠️ Edge case scenarios
- ⚠️ Input validation

### 3. UI Tests (2 primary + 8 additional)
**File:** [tests/ui-tests.spec.ts](tests/ui-tests.spec.ts)

Tests that validate user interface behavior:

**Primary UI Tests:**
- **Pos_UI_0001:** Real-time typing update validation
- **Neg_UI_0001:** Lag detection during rapid typing/deletion

**Additional UI Tests:**
- Progressive output updates
- Clear functionality
- Backspace key handling
- Cursor position maintenance
- Paste/copy operations
- Responsive design
- Keyboard navigation
- Visual layout validation

**Coverage:**
- 🖥️ Real-time conversion behavior
- 🖥️ User interaction patterns
- 🖥️ Accessibility features
- 🖥️ Responsive design

---

## 📈 Test Data

### Input Length Categories

| Category | Size | Character Count |
|----------|------|-----------------|
| **S (Short)** | Small | ≤ 30 characters |
| **M (Medium)** | Medium | 31 - 299 characters |
| **L (Long)** | Large | ≥ 300 characters |

### Test Data Files

- **Positive Test Data:** [tests/data/positive-test-data.ts](tests/data/positive-test-data.ts)
- **Negative Test Data:** [tests/data/negative-test-data.ts](tests/data/negative-test-data.ts)

Each test case includes:
```typescript
{
  tcId: string;              // Test case ID
  testName: string;          // Descriptive name
  inputLengthType: 'S'|'M'|'L';  // Input size category
  input: string;             // Singlish input
  expectedOutput: string;    // Expected Sinhala output
  category: string;          // Main category
  subCategory: string;       // Sub-category
  description: string;       // Detailed description
}
```

---

## 📝 Reports

### View HTML Report

After running tests, view the detailed HTML report:

```powershell
npm run test:report
```

This opens an interactive report showing:
- ✅ Passed tests
- ❌ Failed tests
- ⏭️ Skipped tests
- 📸 Screenshots (on failure)
- 🎥 Videos (on failure)
- 📊 Test duration

### Report Locations

- **HTML Report:** `playwright-report/index.html`
- **JSON Results:** `test-results.json`
- **Test Artifacts:** `test-results/` directory

---

## 🔄 CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - uses: actions/setup-node@v3
      with:
        node-version: 18
        
    - name: Install dependencies
      run: npm ci
      
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
      
    - name: Run Playwright tests
      run: npm test
      
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. **Application URL not accessible**

```
Error: page.goto: net::ERR_CONNECTION_REFUSED
```

**Solution:** Ensure your application is running before executing tests. Update `baseURL` in `playwright.config.ts`.

#### 2. **Selectors not found**

```
Error: Timeout waiting for selector
```

**Solution:** Update selectors in `tests/helpers/test-utils.ts` to match your application's HTML structure.

#### 3. **Sinhala characters not displaying**

**Solution:** Ensure your system has Sinhala Unicode fonts installed. On Windows, install "Nirmala UI" or "Iskoola Pota" fonts.

#### 4. **Tests failing with timeout errors**

**Solution:** Increase timeout in `playwright.config.ts`:

```typescript
use: {
  timeout: 30000, // 30 seconds
  // ...
}
```

#### 5. **Browser not installing**

```powershell
# Manual browser installation
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### Debug Mode

Run tests in debug mode to step through them:

```powershell
npx playwright test --debug
```

This opens Playwright Inspector for interactive debugging.

### Trace Viewer

If tests fail with traces enabled, view them:

```powershell
npx playwright show-trace test-results/path-to-trace.zip
```

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Assignment Requirements](c:\Users\USER\Desktop\Assignment 1.pdf)

---

## 👨‍💻 Author

**Student ID:** IT23551466  
**Project:** Singlish to Sinhala Converter - Test Automation  
**Framework:** Playwright + TypeScript  
**Date:** January 2026

---

## 📄 License

This project is created for educational purposes as part of Assignment 1.

---

## 🎯 Test Execution Checklist

Before submitting or running final tests:

- [ ] Application is running and accessible
- [ ] `baseURL` is correctly configured
- [ ] Selectors match the application's HTML
- [ ] All dependencies are installed (`npm install`)
- [ ] Browsers are installed (`npx playwright install`)
- [ ] Test data is accurate
- [ ] Reports directory is writable
- [ ] All 36 test cases execute successfully

---

## 📞 Support

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review Playwright documentation
3. Verify application is running correctly
4. Check selector configurations in test-utils.ts

---

**Happy Testing! 🚀**

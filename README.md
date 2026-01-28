# Playwright Test Automation Project

**Student ID:** IT23551466  
**Student Name:** [Your Name]  
**Course:** Software Testing / Quality Assurance  
**Application Under Test:** Singlish to Sinhala Converter (https://www.swifttranslator.com/)

---

## About This Project

This project contains automated tests for a Singlish to Sinhala translation web application using Playwright framework with TypeScript.

### Test Coverage
- **24 Positive Functional Tests** - Testing correct translation scenarios
- **10 Negative Functional Tests** - Testing error handling and edge cases
- **2+ UI Tests** - Testing user interface behavior

---

## Getting Started

### Requirements
- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/kavindu-maduhansa/it23551466-playwright-automation.git
   cd it23551466-playwright-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install browsers**
   ```bash
   npx playwright install
   ```

---

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with browser visible
```bash
npm run test:headed
```

### Run specific test files
```bash
npx playwright test tests/positive-functional.spec.ts
npx playwright test tests/negative-functional.spec.ts
npx playwright test tests/ui-tests.spec.ts
```

### View test report
```bash
npx playwright show-report
```

---

## Project Structure

```
├── tests/
│   ├── data/
│   │   ├── positive-test-data.ts    # Test data for positive scenarios
│   │   └── negative-test-data.ts    # Test data for negative scenarios
│   ├── helpers/
│   │   └── test-utils.ts            # Helper functions and Page Object Model
│   ├── positive-functional.spec.ts  # 24 positive test cases
│   ├── negative-functional.spec.ts  # 10 negative test cases
│   └── ui-tests.spec.ts            # UI behavior tests
├── playwright.config.ts             # Test configuration
├── package.json                     # Project dependencies
└── README.md                       # This file
```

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

## Test Categories

### Positive Functional Tests (24 tests)
Tests correct translation behavior for various inputs:
- Basic everyday phrases
- Greetings and requests
- Different tenses (past, present, future)
- Questions and commands
- Mixed English/Singlish content

### Negative Functional Tests (10 tests)
Tests error handling and edge cases:
- Input without spaces
- Slang and typos
- Special characters
- Multiple spaces
- Long inputs

### UI Tests (10+ tests)
Tests user interface behavior:
- Real-time typing updates
- Clear and backspace functionality
- Copy/paste operations
- Responsive design

---

## Technologies Used

- **Playwright** - Modern test automation framework
- **TypeScript** - Programming language
- **Node.js** - Runtime environment
- **Page Object Model** - Design pattern for maintainable tests

---

## Assignment Information

This project was created as part of a software testing assignment to demonstrate:
- Test automation skills using Playwright
- TypeScript programming
- Test case design (positive, negative, UI)
- Page Object Model implementation
- Test reporting and documentation

---

## Author

**Student ID:** IT23551466  
**GitHub:** https://github.com/kavindu-maduhansa/it23551466-playwright-automation

---

## License

This project is created for educational purposes.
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


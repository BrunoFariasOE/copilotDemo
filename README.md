# Playwright Automation Framework

A modern test automation framework built with Playwright JavaScript and Page Object Models (POM) architecture.

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Page Object Models](#page-object-models)
- [Creating New Tests](#creating-new-tests)
- [Utilities & Fixtures](#utilities--fixtures)
- [Best Practices](#best-practices)

## 📁 Project Structure

```
.
├── .github/
│   └── copilot-instructions.md     # GitHub Copilot project instructions
├── tests/
│   └── example.spec.js              # Example test file
├── pages/
│   ├── BasePage.js                 # Base page object with common methods
│   ├── HomePage.js                 # Home page object
│   └── LoginPage.js                # Login page object
├── utils/
│   ├── testData.js                 # Test data and helper functions
│   └── logger.js                   # Logging utility
├── fixtures/
│   └── fixtures.js                 # Custom Playwright fixtures with POMs
├── playwright.config.js             # Playwright configuration
├── package.json                     # Project dependencies and scripts
├── .gitignore                       # Git ignore rules
├── .env.example                     # Example environment variables
└── README.md                        # This file
```

## 🚀 Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup

1. **Clone or navigate to the project:**

```bash
cd /path/to/project
```

2. **Install dependencies:**

```bash
npm install
```

3. **Setup environment variables:**

```bash
cp .env.example .env
```

Edit `.env` and update the configuration values as needed.

4. **Install Playwright browsers:**

```bash
npx playwright install
```

## ⚙️ Configuration

### Playwright Config (`playwright.config.js`)

The main configuration file includes:

- **Browser Projects**: Chromium, Firefox, WebKit
- **Mobile Testing**: Pixel 5 and iPhone 12 emulation
- **Base URL**: Configurable from `BASE_URL` environment variable
- **Reporting**: HTML, JSON, and JUnit XML reports
- **Screenshots & Videos**: Captured on test failure
- **Trace**: Enabled on first retry for debugging

**Key Configuration Options:**

```javascript
// Base URL
baseURL: process.env.BASE_URL || 'https://example.com'

// Retries (2 on CI, 0 locally)
retries: process.env.CI ? 2 : 0

// Screenshot on failure
screenshot: 'only-on-failure'

// Video on failure
video: 'retain-on-failure'
```

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode

```bash
npm run test:headed
```
Opens browser window and shows test execution in real-time.

### Run Tests in Debug Mode

```bash
npm run test:debug
```
Launches Playwright Inspector for step-by-step debugging.

### Run Tests with UI Mode

```bash
npm run test:ui
```
Interactive test runner with real-time execution feedback.

### Run Tests on Specific Browser

```bash
npm run test:chrome    # Chromium only
npm run test:firefox   # Firefox only
npm run test:webkit    # WebKit only
```

### View Test Report

```bash
npm run test:report
```

## 📄 Page Object Models

### BasePage

Base class for all page objects with common methods:

```javascript
import { BasePage } from './pages/BasePage.js';

export class BasePage {
  goto(path)              // Navigate to URL
  getTitle()              // Get page title
  waitForNavigation()     // Wait for page navigation
  waitForElement(selector) // Wait for element visibility
  click(selector)         // Click element
  fill(selector, text)    // Fill input
  getText(selector)       // Get element text
  isVisible(selector)     // Check element visibility
}
```

### Creating a New Page Object

1. **Create a new file** in the `pages/` directory:

```javascript
import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  // Define selectors
  get userGreeting() {
    return '.user-greeting';
  }

  get logoutButton() {
    return 'button[data-testid="logout"]';
  }

  // Define page-specific methods
  async verifyUserLoggedIn(username) {
    const greeting = await this.getText(this.userGreeting);
    return greeting.includes(username);
  }

  async logout() {
    await this.click(this.logoutButton);
    await this.waitForNavigation();
  }
}
```

2. **Add the fixture** to `fixtures/fixtures.js`:

```javascript
dashboardPage: async ({ page }, use) => {
  const dashboardPage = new DashboardPage(page);
  await use(dashboardPage);
},
```

## 🧩 Creating New Tests

### Example Test Structure

```javascript
import { test, expect } from '../fixtures/fixtures.js';
import { testData } from '../utils/testData.js';
import { Logger } from '../utils/logger.js';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
    Logger.info('Running setup');
  });

  test('should verify functionality', async ({ homePage }) => {
    // Arrange
    Logger.info('Test: Verify functionality');

    // Act
    await homePage.navigateToHome();

    // Assert
    const title = await homePage.getTitle();
    expect(title).toBeTruthy();
  });
});
```

### Test File Naming Convention

- Use `.spec.js` extension for test files
- Name should be descriptive: `auth.spec.js`, `dashboard.spec.js`
- Place all tests in the `tests/` directory

## 🛠️ Utilities & Fixtures

### Test Data Helper (`utils/testData.js`)

Provides reusable test data:

```javascript
import { testData, generateUniqueEmail } from '../utils/testData.js';

// Use predefined data
const user = testData.validUser;
const searchTerm = testData.searchTerms.general;

// Generate unique email
const newEmail = generateUniqueEmail(); // test+1234567890@example.com
```

### Logger Utility (`utils/logger.js`)

Log test execution:

```javascript
import { Logger } from '../utils/logger.js';

Logger.info('Test started');
Logger.warn('Potential issue');
Logger.error('Test failed');
Logger.debug('Debug information'); // Enable with DEBUG env var
```

### Custom Fixtures (`fixtures/fixtures.js`)

Pre-configured fixtures with Page Objects:

```javascript
import { test, expect } from '../fixtures/fixtures.js';

test('use pages without initialization', async ({ homePage, loginPage }) => {
  // Pages are already initialized and ready to use
  await homePage.navigateToHome();
});
```

## 📚 Best Practices

### General Guidelines

1. **Selector Strategy**
   - Prefer data attributes: `[data-testid="element"]`
   - Use semantic HTML elements
   - Avoid brittle XPath selectors when possible
   - Use stable IDs for critical elements

2. **Test Organization**
   - Group related tests with `test.describe()`
   - Use descriptive test names
   - Follow AAA pattern: Arrange, Act, Assert

3. **Page Objects**
   - Keep selectors encapsulated in page objects
   - Use getter methods for selectors
   - Add descriptive comments for complex logic
   - One page object per page/component

4. **Error Handling**
   - Use try-catch for expected failures
   - Validate assertions clearly
   - Log important actions for debugging

5. **Performance**
   - Minimize waits and timeouts
   - Reuse fixtures when possible
   - Run tests in parallel (configured by default)
   - Isolate tests to prevent dependencies

### Code Example

```javascript
test('should complete user flow', async ({ loginPage, dashboardPage }) => {
  // Setup
  await loginPage.navigateToLogin();

  // Execute
  await loginPage.login(testData.validUser.email, testData.validUser.password);

  // Verify
  const isLoggedIn = await dashboardPage.verifyUserLoggedIn(testData.validUser.email);
  expect(isLoggedIn).toBe(true);
});
```

## 🐛 Debugging

### Debug Mode

```bash
npm run test:debug
```

### Trace Viewer

Traces are automatically captured on first retry. View them:

```bash
npx playwright show-trace test-results/trace.zip
```

### Screenshots & Videos

- **Screenshots**: Saved in `test-results/` on failure
- **Videos**: Saved in `test-results/` on failure
- **HTML Report**: View with `npm run test:report`

## 📦 Essential Commands

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run with headed browser
npm run test:headed

# Run in debug mode
npm run test:debug

# Run with UI
npm run test:ui

# View test report
npm run test:report

# Install browsers
npx playwright install

# Run tests on specific browser
npm run test:chrome

# Run linter
npm run lint
```

## 🔗 Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)

## 📝 License

ISC

---

**Last Updated**: February 2026

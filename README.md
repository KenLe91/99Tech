# Playwright Automation Framework - DemoBlaze Login & Cart

A complete, production-ready Playwright automation framework using Page Object Model (POM) pattern for testing Login and Cart features of [DemoBlaze](https://www.demoblaze.com/).

## 🎯 Features

- ✅ **Page Object Model (POM)** - Clean separation of locators and actions
- ✅ **Cross-browser/platform support** - Chromium, Firefox, WebKit, Mobile, Tablet
- ✅ **Multiple test types** - UI, API, Regression, Performance
- ✅ **Comprehensive test coverage** - Functional, Negative, Edge Cases (24 test cases)
- ✅ **CI/CD Integration** - GitHub Actions, GitLab CI, Jenkins
- ✅ **Configurable parameters** - Environment-based configuration
- ✅ **Comprehensive reporting** - HTML, JSON, JUnit reports
- ✅ **Test case documentation** - CSV format for Excel/Google Sheets

## 📋 Table of Contents

- [Framework Structure](#-framework-structure-and-rationale)
- [Quick Start](#-quick-start)
- [Running Tests](#-running-tests)
- [Test Cases](#-test-cases)
- [Configuration](#-configuration)
- [CI/CD](#-cicd-integration)

---

## 🏗️ Framework Structure and Rationale

### Architecture Overview

This framework follows the **Page Object Model (POM)** pattern with strict separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Test Files                           │
│  (src/tests/ui/login/, src/tests/ui/cart/)            │
│  - High-level test scenarios                           │
│  - Business logic validation                           │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│              Page Object Classes                         │
│  (src/pages/LoginPage.ts, CartPage.ts)                  │
│  - High-level actions (login(), addToCart())            │
│  - Business logic methods                                │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│              Locator Classes                             │
│  (src/pages/locators/*.locators.ts)                     │
│  - All element selectors                                 │
│  - Locator objects (not strings)                         │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│              BasePage                                    │
│  (src/pages/BasePage.ts)                                 │
│  - Common methods with error handling                    │
│  - Wraps Playwright actions                             │
└──────────────────────────────────────────────────────────┘
```

### Directory Structure

```
.
├── src/
│   ├── pages/
│   │   ├── locators/              # ⭐ Locators separated from actions
│   │   │   ├── login.locators.ts
│   │   │   ├── cart.locators.ts
│   │   │   ├── home.locators.ts
│   │   │   └── product.locators.ts
│   │   ├── BasePage.ts            # Common methods with error handling
│   │   ├── LoginPage.ts           # Login actions using locators
│   │   ├── CartPage.ts            # Cart actions using locators
│   │   ├── HomePage.ts            # Homepage actions
│   │   └── ProductPage.ts         # Product page actions
│   │
│   ├── tests/
│   │   ├── ui/                    # UI test suites
│   │   │   ├── login/
│   │   │   │   ├── login-functional.spec.ts
│   │   │   │   ├── login-negative.spec.ts
│   │   │   │   └── login-edge-cases.spec.ts
│   │   │   └── cart/
│   │   │       ├── cart-functional.spec.ts
│   │   │       ├── cart-negative.spec.ts
│   │   │       └── cart-edge-cases.spec.ts
│   │   ├── regression/            # End-to-end regression tests
│   │   │   └── login-cart-regression.spec.ts
│   │   ├── api/                   # API tests (optional)
│   │   └── performance/           # Performance tests (optional)
│   │
│   ├── data/                      # Test data management
│   │   └── test-data.ts
│   │
│   ├── utils/                     # Utility functions
│   │   ├── api-client.ts
│   │   └── performance-utils.ts
│   │
│   └── config/                    # Configuration
│       └── environment.ts
│
├── .github/workflows/             # GitHub Actions CI/CD
├── .gitlab-ci.yml                 # GitLab CI configuration
├── jenkins/                       # Jenkins pipeline
├── playwright.config.ts           # Playwright configuration
├── Test_Cases_DemoBlaze_Login_Cart.csv  # Test case documentation
└── README.md                      # This file
```

### Design Rationale

#### 1. **Locators Separated from Actions**
- **Why:** Makes it easy to update selectors when UI changes
- **How:** All locators in `locators/` folder, page classes use them
- **Benefit:** Single source of truth for element selectors

#### 2. **BasePage with Error Handling**
- **Why:** Consistent error handling across all pages
- **How:** Wraps Playwright actions with try-catch and descriptive errors
- **Benefit:** Better debugging and error messages

#### 3. **Modular Test Organization**
- **Why:** Easy to find and maintain specific test types
- **How:** Tests organized by feature (login, cart) and type (functional, negative, edge)
- **Benefit:** Clear structure, easy to run specific test suites

#### 4. **Environment Configuration**
- **Why:** Support different environments (dev, staging, production)
- **How:** Centralized config in `src/config/environment.ts`
- **Benefit:** Easy to switch environments without code changes

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd 99Tech
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install Playwright browsers:**
```bash
npx playwright install
```

That's it! You're ready to run tests.

---

## 🧪 Running Tests

### Execute Demo Scripts - Step by Step

#### Option 1: Run All Tests
```bash
npm test
```
This runs all test suites across all configured browsers.

#### Option 2: Run Specific Test Suites

**Login Tests:**
```bash
npm run test:login
```
Runs all login-related tests (functional, negative, edge cases).

**Cart Tests:**
```bash
npm run test:cart
```
Runs all cart-related tests (functional, negative, edge cases).

**Regression Tests:**
```bash
npm run test:regression
```
Runs end-to-end regression test (complete user flow).

#### Option 3: Run Tests on Specific Browser

```bash
# Chrome/Chromium
npm run test:chromium

# Firefox
npm run test:firefox

# Safari/WebKit
npm run test:webkit
```

#### Option 4: Interactive Test Execution

**UI Mode (Recommended for Development):**
```bash
npm run test:ui
```
Opens Playwright UI where you can:
- See all tests
- Run tests individually
- Watch tests execute
- Debug step-by-step

**Headed Mode (See Browser):**
```bash
npm run test:headed
```
Runs tests with visible browser windows.

**Debug Mode:**
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

#### Option 5: Run Specific Test File

```bash
# Run only login functional tests
npx playwright test src/tests/ui/login/login-functional.spec.ts

# Run only cart functional tests
npx playwright test src/tests/ui/cart/cart-functional.spec.ts
```

### View Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

Reports are saved in:
- `playwright-report/` - Interactive HTML report
- `test-results/` - JSON and JUnit reports (for CI/CD)

---

## 📊 Test Cases

### Test Coverage Summary

**Total: 24 Test Cases**

| Category | Login | Cart | Other | Total |
|----------|-------|------|-------|-------|
| Functional | 2 | 5 | - | 7 |
| Negative | 6 | 3 | - | 9 |
| Edge Cases | 4 | 5 | - | 9 |
| Regression | - | - | 1 | 1 |
| **Total** | **12** | **13** | **1** | **24** |

### Test Case Documentation

Complete test case documentation is available in `Test_Cases_DemoBlaze_Login_Cart.csv`.

**Columns include:**
- Test Case ID
- Test Category
- Feature
- Test Scenario
- Test Description
- Preconditions
- Test Steps
- Expected Result
- Priority
- Test Type
- Status

**Import to Excel/Google Sheets:**
1. Open Excel or Google Sheets
2. File → Import → Upload `Test_Cases_DemoBlaze_Login_Cart.csv`
3. All test cases will be imported with proper formatting

---

## 🔧 Configuration

### Environment Setup

The framework supports multiple environments. Set the environment before running tests:

```bash
# Development (default)
export ENV=dev

# Staging
export ENV=staging

# Production
export ENV=production
```

Or create a `.env` file:
```
ENV=dev
```

**Environment Differences:**
- **dev:** Headless=false, workers=2, retries=0
- **staging:** Headless=true, workers=4, retries=1
- **production:** Headless=true, workers=4, retries=2

### Playwright Configuration

Key settings in `playwright.config.ts`:

- **Browsers:** Chromium, Firefox, WebKit, Mobile, Tablet
- **Workers:** Parallel execution (1-4 workers)
- **Timeouts:** Configurable per environment
- **Reporters:** HTML, JSON, JUnit
- **Screenshots/Videos:** Captured on failure

---

## 🔄 CI/CD Integration

### GitHub Actions

Tests automatically run on:
- Push to `main`, `master`, or `develop` branches
- Pull requests to these branches

**Workflow file:** `.github/workflows/playwright.yml`

**View results:** Go to Actions tab in GitHub repository

### GitLab CI

Configured in `.gitlab-ci.yml`

Runs tests in parallel across all browsers.

### Jenkins

Pipeline file: `jenkins/Jenkinsfile`

Includes:
- Test execution for all browsers
- Artifact archiving
- HTML report publishing

---

## 📝 Example Test Execution

### Example 1: Run Login Tests

```bash
# Run all login tests
npm run test:login

# Expected output:
# ✓ TC-LOGIN-001: Should successfully login with valid credentials
# ✓ TC-LOGIN-002: Should display login modal when clicking login link
# ✓ TC-LOGIN-NEG-001: Should fail login with invalid username
# ... (12 login tests total)
```

### Example 2: Run Cart Tests in UI Mode

```bash
# Open UI mode and select cart tests
npm run test:ui

# In the UI:
# 1. Select "cart" tests
# 2. Click "Run" button
# 3. Watch tests execute in real-time
```

### Example 3: Run Specific Test Case

```bash
# Run only TC-CART-001
npx playwright test -g "TC-CART-001"
```

---

## 🛠️ Framework Components

### Page Objects

**BasePage** (`src/pages/BasePage.ts`)
- Common methods: `clickElement()`, `fillInput()`, `waitForElement()`
- Error handling for all actions
- Supports Locator objects (not strings)

**LoginPage** (`src/pages/LoginPage.ts`)
- Actions: `login()`, `fillUsername()`, `fillPassword()`
- Uses `LoginLocators` for all element references

**CartPage** (`src/pages/CartPage.ts`)
- Actions: `addToCart()`, `deleteProduct()`, `verifyTotalPrice()`
- Uses `CartLocators` for all element references

### Locators

All locators are in `src/pages/locators/`:
- `login.locators.ts` - Login modal elements
- `cart.locators.ts` - Cart page elements
- `home.locators.ts` - Homepage elements
- `product.locators.ts` - Product page elements

### Test Data

Centralized in `src/data/test-data.ts`:
- Valid/invalid users
- Product data
- API endpoints

---

## 📦 Dependencies

```json
{
  "@playwright/test": "^1.40.0",
  "typescript": "^5.3.0",
  "dotenv": "^16.3.1"
}
```

---

## 🤝 Contributing

1. Follow the Page Object Model pattern
2. Keep locators separate from actions
3. Add test cases to CSV documentation
4. Update README if needed
5. Ensure all tests pass before committing

---

## 📄 License

ISC

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Test Case Documentation](./Test_Cases_DemoBlaze_Login_Cart.csv)

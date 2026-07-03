# xten-av-Repo
Registration page automation script
# XTEN-AV Registration Automation Framework

A professional automated regression testing suite built from scratch using **Playwright** and **JavaScript**, implementing the **Page Object Model (POM)** architectural design pattern. This framework validates the multi-step registration wizard on the XTEN-AV cloud platform, verifying both seamless user onboarding and strict input error validations.

## Key Framework Features
**Page Object Model (POM):** Clean structural separation of UI locators, component properties, and interaction methods from test logic for maximum maintainability.

**Race-Condition Resolution:** Fully optimized to run reliably in headless pipeline modes by dynamically monitoring DOM state modifications (such as option list lengths) rather than employing brittle hardcoded delays (`waitForTimeout`).

**Data-Driven Assertions:** Decoupled environmental datasets and user criteria into isolated JSON matrix structures for clean configuration.

---

## Repository Structure

```text
├── pageObjects/
│   └── xtenavPageObject/
│       └── RegistrationPage.js   # Encapsulated DOM element locators and form wrappers
├── tests/
│   └── xtenavAssignment/
│       └── registration.spec.js  # Functional test execution specifications
├── utils/
│   └── registerTestData.json     # Test data matrix layer (Name, Email, Password, etc.)
├── .gitignore                    # Explicit folder exclusions for workspace stability
├── package.json                  # Framework core dependencies & run automation scripts
└── playwright.config.js          # Playwright global runtime setup configurations
```

## Installation & Environment Setup

Follow these commands in your local workspace terminal to set up the runtime environment:

**Clone the Project Workspace:**
   ```bash
   git clone [https://github.com/meghagupta1294/xten-av-Repository.git](https://github.com/meghagupta1294/xten-av-Repository.git)
   cd xten-av-Repository
```
**Install Core Dependencies:**
   ```bash
  npm install
```
**Download Required Browser Binaries:**
  ```bash
  npx playwright install
```

## Test Execution Suites

You can execute your automated tests across multiple profiles depending on your workspace requirements:

**Headless Execution Mode**
```bash
npx playwright test
```

**Headed Mode (visual validation)**
```bash
npx playwright test --headed
```

**Run Specific Test Module**
```bash
npx playwright test tests/xtenavAssignment/registration.spec.js
```

**Step-by-Step Debugging Console**
```bash
npx playwright test --debug
```

<<<<<<< HEAD

=======
>>>>>>> 915c4c9d9bb4bcbba789bab2d986d834d707ba01

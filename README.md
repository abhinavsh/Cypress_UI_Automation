# 📖 Cypress UI Automation Framework

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Allure](https://img.shields.io/badge/Allure%20Reports-FF007F?style=for-the-badge&logo=allure&logoColor=white)
![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=mocha&logoColor=white)

This repository contains an automated **UI testing framework** for the **OrangeHRM application**, built with **Cypress** and **JavaScript**. It provides a structured, maintainable, and Page Object Model (POM)–driven approach to testing modules such as **Login, My Info, Tabs Navigation, and Dashboard validations**.


---

## ✨ Features

- ✅ **Cypress + JavaScript** with ES6 modules
- ✅ **Page Object Model (POM)** for reusable and maintainable code
- ✅ **Multi-Environment Support** using Cypress configuration
- ✅ **Reusable Custom Commands** (e.g., `cy.login()`)
- ✅ **Assertions for UI elements and navigation flows**
- ✅ **Mocha Test Runner with Chai Assertions**
- ✅ **HTML/Allure Reporting Support**

---

## 🛠️ Tech Stack

- **Test Runner**: Cypress (Mocha + Chai under the hood)
- **Language**: JavaScript (ES6)
- **Reports**: Cypress HTML reports / Allure (optional)
- **Runtime**: Node.js

---

## ⚙️ Getting Started

### 📌 Prerequisites

- Node.js (v16+ recommended)
- npm (comes with Node.js)

### 🔧 Installation & Setup

1. **Clone the Repository**

   ```bash
   git clone <your-repository-url>
   cd <your-repository-name>
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Verify Cypress Installation**

   ```bash
   npx cypress open
   ```

### 🧪 Running the Tests

- **Run All Tests**

  ```bash
  npx cypress run
  ```

- **Run Tests in Cypress UI**

  ```bash
  npx cypress open
  ```

- **Run a Specific Test File**

  ```bash
  npx cypress run --spec "cypress/e2e/login/myInfo.cy.js"
  ```

- **Run in Headed Mode (Chrome)**

  ```bash
  npx cypress run --headed --browser chrome
  ```

### 📊 Test Reports

#### Cypress Built-in Reports

By default, Cypress prints results in the terminal and generates screenshots/videos for failed tests.

#### Allure Reports (Optional)

1. Install Allure adapter:

   ```bash
   npm install --save-dev @shelex/cypress-allure-plugin
   ```

2. Add to `cypress.config.js`:

   ```javascript
   const { defineConfig } = require("cypress");
   module.exports = defineConfig({
     reporter: "allure-cypress",
     reporterOptions: {
       resultsDir: "allure-results"
     }
   });
   ```

3. Generate and Open Report:

   ```bash
   allure generate allure-results --clean
   allure open
   ```

### 📂 Project Structure

```
project-root/
│
├── cypress/
│   ├── e2e/
│   │   ├── login/
│   │   │   ├── login.cy.js          # Login tests
│   │   │   └── myInfo.cy.js         # My Info + Tabs tests
│   │   └── dashboard.cy.js          # Dashboard validations
│   │
│   ├── pages/
│   │   ├── BasePage.js              # Common wrapper methods
│   │   ├── LoginPage.js             # Login Page Object
│   │   └── My_info.js               # My Info Page Object
│   │
│   ├── fixtures/
│   │   └── user.json                # Test data (credentials, etc.)
│   │
│   ├── support/
│   │   ├── commands.js              # Custom Cypress commands
│   │   └── e2e.js                   # Support file
│
├── cypress.config.js                # Cypress configuration
├── package.json
└── README.md
```

### 💡 Testing Strategy & Framework Design

| Strategy | Implementation | Benefit |
| --- | --- | --- |
| POM | BasePage, LoginPage, MyInfoPage | Clean, reusable code |
| Custom Commands | `cy.login(username, password)` | Reduces duplication |
| Data-Driven Tests | `fixtures/user.json` for credentials | Easy to switch environments |
| Atomic Tests | Each `.cy.js` validates one module | Maintainability & isolation |
| Reporting | Cypress + Allure plugin | Debugging & CI/CD visibility |

### 🚀 Adding New Tests

1. Create a new `.cy.js` file inside `cypress/e2e/<module>/`.
2. If needed, create/update a Page Object under `cypress/pages/`.
3. Use custom commands (`cy.login`, `cy.navigateTo`) for reusability.
4. Run the test with:

   ```bash
   npx cypress run --spec "cypress/e2e/<module>/yourTest.cy.js"
   ```

**Example new test file:**

```javascript
// cypress/e2e/dashboard/dashboard.cy.js
import { DashboardPage } from "../../pages/DashboardPage";

describe('Dashboard Tests', () => {
  const dashboard = new DashboardPage();

  before(() => {
    cy.fixture('user').then((userData) => {
      cy.login(userData.username, userData.password);
    });
  });

  it('should display Dashboard widgets', () => {
    dashboard.verifyWidgets();
  });
});
```
### 💡 Notes:

- ✅ **cypress.config.js** This is the main configuration file for Cypress, defining global settings for the test environment, such as the base URL, viewport size, and command timeouts.

- ✅ **cypress/pages/BasePage.js** A base page object class that provides reusable methods for common actions like navigating to a URL or selecting DOM elements.
- ✅ **cypress/support/commands.js** Defines custom Cypress commands, such as the login command, to encapsulate reusable test actions.
- ✅ **cypress/e2e/login/login.cy.js** Contains end-to-end (E2E) test cases for the login feature of the OrangeHRM application, using the LoginPage page object.
- ✅ **cypress/e2e/time/Time.cy.js** Contains E2E test cases for the Time module, specifically testing navigation to the "My Timesheet" page and timesheet editing functionality.
- ✅ Cypress logs in only once per test run, stores cookies/session storage.
- ✅ For every new test, Cypress restores the session instead of logging in again. ⚡ Super fast.
- ✅ 

### 🚀 Flow of Execution: 

1. **Config** sets the base URL → all cy.visit() calls are relative.
2. **commands.js** defines reusable commands like cy.login().
3. **Page Objects (POM)** (LoginPage, TimePage, BasePage) hold the locators and actions for each page.
4. **Tests** (*.cy.js) use cy.login() + POM methods to perform actual scenarios.
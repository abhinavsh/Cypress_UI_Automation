// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// cypress/support/commands.js
import { LoginPage } from '../pages/LoginPage';

const loginPage = new LoginPage();

/**
 * Custom command to perform a UI login.
 * It uses the LoginPage page object.
 * @example cy.login('testuser', 'password123')
 */
Cypress.Commands.add('login', (username, password) => {
  loginPage.visit('auth/login');
  loginPage.login(username, password);
});

/**
🔑 What this does

Cypress.Commands.add() lets you create custom Cypress commands.

Instead of writing login steps in every test (visit → type username → type password → click login), you can just write:

cy.login('admin', 'password123');

Cypress will automatically:

1. Go to login page (visit('auth/login')).
2. Fill in credentials using your LoginPage POM.
3. Submit the form.

✅ Why use commands.js?

DRY principle (Don’t Repeat Yourself): avoids duplicating login code in every test.

Keeps tests clean & readable.

If login changes (e.g., 2FA, new selectors), you only update commands.js, not 50+ tests.

**/
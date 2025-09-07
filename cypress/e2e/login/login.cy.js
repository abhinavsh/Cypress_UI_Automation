// cypress/e2e/login/login.cy.js
import { LoginPage } from '../../pages/LoginPage';

const loginPage = new LoginPage();

describe('Login Feature', () => {
  // Load test data from a fixture file before each test
  beforeEach(() => {
    cy.fixture('user').as('userData');
  });

  it('should allow a user to log in successfully', () => {
    cy.get('@userData').then((userData) => {
      // Use the custom command for a clean test
      cy.login(userData.username, userData.password);
    });

    // Assert that the user is redirected to the dashboard
    cy.url().should('include', '/dashboard');
    // cy.get('.oxd-brand-banner > img').should('be.visible');
    // cy.contains('gal arraku').should('be.visible');
  });

  it('should show an error message with invalid credentials', () => {
    cy.get('@userData').then((userData) => {
      // Use the Page Object methods directly for more granular control
      loginPage.visit('/auth/login');
      loginPage.login(userData.username, userData.invalidPassword);
    });

    // Assert that the error message is displayed
    loginPage
      .getElement(loginPage.selectors.errorMessage)
      .should('be.visible')
      .and('contain', 'Invalid credentials');
  });
});
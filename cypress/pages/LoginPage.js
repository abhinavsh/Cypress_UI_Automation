// cypress/pages/LoginPage.js
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectors for elements on the login page
  selectors = {
    usernameInput: 'input[placeholder="Username"]',
    passwordInput: 'input[placeholder="Password"]',
    loginButton: 'button[type="submit"]',
    errorMessage: '.oxd-alert-content > .oxd-text',
  };

  // Enters the username into the username field.
  enterUsername(username) {
    this.getElement(this.selectors.usernameInput).type(username);
  }

  // Enters the password into the password field.
  enterPassword(password) {
    this.getElement(this.selectors.passwordInput).type(password);
  }

  // Clicks the login button.
  clickLogin() {
    this.getElement(this.selectors.loginButton).click();
  }

  // A complete login action combining other methods.
  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}
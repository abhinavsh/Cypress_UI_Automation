// cypress/pages/BasePage.js

export class BasePage {
  /**
   * Navigates to a specific path.
   * @param {string} path - The path to navigate to (e.g., '/login').
   */
  visit(path) {
    cy.visit(path);
  }

  /**
   * Gets a DOM element based on a selector.
   * @param {string} selector - The CSS selector for the element.
   * @returns A Cypress chainable object.
   */
  getElement(selector) {
    return cy.get(selector);
  }
}
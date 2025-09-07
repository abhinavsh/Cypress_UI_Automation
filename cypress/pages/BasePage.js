// cypress/pages/BasePage.js

/** This is a base class that all your page objects can extend.

Purpose:

visit(path) → navigates to a page.
getElement(selector) → provides a consistent way to fetch DOM elements.

Benefit: If Cypress API changes, you only update once here, not in every page object. **/

export class BasePage {
  /**
   * Navigates to a specific path.
   * @param {string} path - The path to navigate to (e.g., 'auth/login').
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
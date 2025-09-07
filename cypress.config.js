const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // The base URL for your application under test
    // This tells Cypress that every cy.visit('/something') will be appended to this baseUrl.
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/",

    // Default viewport size
    viewportWidth: 1280,
    viewportHeight: 720,

    // A setup function that runs once before all tests
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    
    // A shorter default command timeout
    defaultCommandTimeout: 5000,
  },
});

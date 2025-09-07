const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // The base URL for your application under test
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/",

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

// cypress/support/e2e.js
import 'cypress-mochawesome-reporter/register';

// Import custom commands (if any)
import './commands';

// Example global hook (optional)
beforeEach(() => {
    cy.log("Test Started..");
});
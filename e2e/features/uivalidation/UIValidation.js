import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am logged in to SauceDemo", () => {
    cy.visit("https://www.saucedemo.com/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
});

When("I sort products by {string}", (sortOption) => {
    cy.get('[data-test="product-sort-container"]')
      .should("be.visible")
      .select(sortOption)
});

Then("products should be displayed in descending alphabetical order", () => {
    cy.get('.inventory_item_name').then(($names) => {
        const names = [...$names].map(e1 => e1.innerText.trim());
        const sorted = [...names].sort().reverse();

        cy.log("Actual order: "+ JSON.stringify(names));
        cy.log("Expected order: "+ JSON.stringify(sorted));

        expect(names).to.deep.equal(sorted);
    });
});

Then("products should be displayed in descending price order", () => {
    cy.get('.inventory_item_price').then(($prices) => {
        const prices = [...$prices].map(e1 => 
    parseFloat(e1.innerText.replace("$", "").trim()));
        const sorted = [...prices].sort((a,b) => b-a);

        cy.log("Actual prices: " + JSON.stringify(prices));
        cy.log("Expected prices: " + JSON.stringify(sorted));
        expect(prices).to.deep.equal(sorted);
    });
});

Then("I logout from the application", () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').should("be.visible").click();
});

When("I add {string} and {string} to the cart", (item1, item2) => {
    cartItems = [item1, item2];
    cartItems.forEach((productName) => {
        cy.contains('.inventory_item_name', productName)
          .parents('.inventory_item')
          .find('button')
          .click(); 
    });
});

When("I navigate to the cart page", () => {
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
});

Then("I should see {int} items in the cart", (count) => {
    cy.get('.cart_item').should('have.length', count);
});

When("I remove {string} from the cart", (productName) => {
    cy.contains('.cart_item', productName)
      .find('button')
      .click()
    cartItems = cartItems.filter(item => item !== productName);
});

Then("I should see only {string} in the cart", (productName) => {
    cy.get('.cart_item').should('have.length', 1);
    cy.get('[data-test="inventory-item-name"]')
      .should('have.text', productName);
});

Given("I should see cart page", () => {
    cy.url().should('include', '/cart.html');
    cy.get(".title").should("have.text", "Your Cart");
})

Then("I proceed to checkout", () => {
    cy.get('[data-test="checkout"]')
      .should('be.visible')
      .click();
    cy.url().should('include', '/checkout-step-one.html');
});

When("I leave first name empty", () => {
    cy.get('[data-test="lastName"]').type("Patil");
    cy.get('[data-test="postalCode"]').type("411013");
    cy.get('[data-test="continue"]').click();
});

Then("I should see {string} error", (errorText) => {
    cy.get('[data-test="error"]').should('have.text', errorText)
});

When("I fill checkout details correctly", () => {
    cy.get('[data-test="firstName"]').type("Sonali");
    cy.get('[data-test="lastName"]').type("Patil");
    cy.get('[data-test="postalCode"]').type("411013");
    cy.get('[data-test="continue"]').click();
});

Then("I finish the checkout", () => {
    cy.get('[data-test="finish"]').click();
});

Then("I should see the order confirmation message {string}", (message) => {
    cy.get('.complete-header', { timeout: 10000})
      .should('be.visible')
      .and('have.text', message);
});
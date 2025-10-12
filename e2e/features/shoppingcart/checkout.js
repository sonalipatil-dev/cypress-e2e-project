import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the SauceDemo login page", () => {
    cy.visit("https://www.saucedemo.com/");
});

When("I login with {string} and {string}", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
});

Then("I should be logged in successfully", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
});

When("I add {string} to the cart", (product) => {
    cy.contains(".inventory_item", product)
      .find("button")
      .click();
});

When("I open the shopping cart",() => {
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
});

When("I click on Checkout", () => {
    cy.get('[data-test="checkout"]').click();
});

When("I enter checkout information", (dataTable) => {
    const data = dataTable.rowsHash();

    cy.get('[data-test="firstName"]').type(data["First Name"]);
    cy.get('[data-test="lastName"]').type(data["Last Name"]);
    cy.get('[data-test="postalCode"]').type(data["Zip/Postal Code"]);

    cy.get('[data-test="continue"]').click();
});

When("I continue to checkout overview", () => {
    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".title").should("have.text", "Checkout: Overview");
});

When("I finish the checkout", () => {
    cy.get('[data-test="finish"]').click();
});

Then("I should see the order confirmation message", () => {
    cy.url().should("include", "/checkout-complete.html");
    cy.get(".complete-header").should("have.text", "Thank you for your order!");
});
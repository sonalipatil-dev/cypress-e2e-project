import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am logged in to SauceDemo", () => {
    cy.visit("https://www.saucedemo.com/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should("include", "/inventory.html");
});

// Filter by price
When("I filter products by Price low to high", () => {
    cy.get('[data-test="product-sort-container"]', { timeout: 10000 })
    .should("be.visible")
    .select('Price (low to high)');
});

Then("the products should be sorted in ascending order of price", () => {
    let prices = [];
    cy.get(".inventory_item_price")
      .each(($el) => {
        prices.push(parseFloat($el.text().replace("$","")));
      })
      .then(() => {
        const sortedPrices = [...prices].sort((a,b) => a-b);
        expect(prices).to.deep.equal(sortedPrices);
      });
});

// Add to cart
When("I add {string} to the cart", (productName) => {
    cy.contains(".inventory_item", productName)
      .find("button")
      .click();
});

Then("the cart should show {int} item", (count) => {
    cy.get(".shopping_cart_badge").should("have.text", count.toString());
});

Given("I have added {string} to the cart", (productName) => {
  cy.contains(".inventory_item", productName)
    .find("button")
    .click();
  cy.get(".shopping_cart_badge").should("have.text", "1");
});

When("I remove {string} from the cart", (productName) => {
  cy.contains(".inventory_item", productName)
    .find("button")
    .click();
});

Then("the cart should be empty", () => {
  cy.get(".shopping_cart_badge").should("not.exist")
});
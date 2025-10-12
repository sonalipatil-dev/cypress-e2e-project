import { Given, When, Then, DataTable } from "@badeball/cypress-cucumber-preprocessor";

let addedProducts = [];
let sum = 0;

Given("I am logged in to SauceDemo", () => {
    cy.visit("https://www.saucedemo.com/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should("include", "/inventory.html");
});

When("I add multiple products to the cart",(dataTable) => {
    addedProducts = dataTable.rawTable.map(([productName]) => productName);
    
    addedProducts.forEach(([productName]) => {
        cy.contains(".inventory_item_name", productName)
          .parents(".inventory_item")
          .find("button")
          .click(); 
    });
});

When("I navigate to the cart page", () => {
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
});

Then("I should see all selected products in the cart", () => {
    cy.get(".cart_item").each(($el, index) => {
        cy.wrap($el)
          .find(".inventory_item_name")
          .should("have.text", addedProducts[index]);
    });
    
});

Then("the total price should equal the sum of all product prices", () => {
    sum = 0;
    cy.get(".cart_item").each(($el) => {
        cy.wrap($el)
          .find(".inventory_item_price")
          .invoke("text")
          .then((priceText) => {
               sum += parseFloat(priceText.replace("$", ""));
          });
    }).then(() =>{

        cy.get('[data-test="checkout"]').click();
        cy.get('[data-test="firstName"]').type("Sonali");
        cy.get('[data-test="lastName"]').type("Patil");
        cy.get('[data-test="postalCode"]').type("411013");
        cy.get('[data-test="continue"]').click();


        cy.get(".summary_subtotal_label").invoke("text").then((text) => {
            const total = parseFloat(text.replace("Item total: $", ""));
            expect(total).to.eq(sum);
        });
    });
});
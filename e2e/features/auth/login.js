import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";


let usersData;

before(() => {
    cy.fixture("users").then((data) => {
        usersData = data;
    });
});

Given("I open the SauceDemo login page", () => {
        cy.visit("https://www.saucedemo.com/");
});

When("I login as a valid user", () => {
    cy.get("#user-name").type(usersData.validUser.username);
    cy.get("#password").type(usersData.validUser.password);
    cy.get("#login-button").click();
});

When("I login as a locked user", () => {
    cy.get("#user-name").type(usersData.lockedUser.username);
    cy.get("#password").type(usersData.lockedUser.password);
    cy.get("#login-button").click();
});

When("I login as an invalid user", () => {
    cy.get("#user-name").type(usersData.invalidUser.username);
    cy.get("#password").type(usersData.invalidUser.password);
    cy.get("#login-button").click();
});

Then("I should see the products page", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("contain.text", "Products");
});

Then("I should see an error message {string}", (expectedMessage) => {
    cy.get("[data-test='error']").should("be.visible").and("have.text", expectedMessage)
});
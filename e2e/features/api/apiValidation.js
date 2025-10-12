import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

let apiResponse;


Given('I send a GET request to {string}', (endpoint) => {
    cy.request({
        method: 'GET',
        url: endpoint,
        failOnStatusCode: false
    }).then((response) => {
           cy.wrap(response).as('apiResponse');
           apiResponse = response;
           cy.log('Response:', JSON.stringify(response.body));
           
        });
    });

Then('the response status should be {int}', (status) => {
    expect(apiResponse.status).to.eq(status);
});

Then('the response should contain {string}', (text) => {
   const bodyString = typeof apiResponse.body === 'object'
     ? JSON.stringify(apiResponse.body)
     : apiResponse.body;
   expect(bodyString).to.include(text);
});
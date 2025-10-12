Feature: End-to-End Checkout flow

  Scenario: Complete checkout with valid details
    Given I open the SauceDemo login page
    When I login with "standard_user" and "secret_sauce"
    Then I should be logged in successfully

    When I add "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    And I click on Checkout

    When I enter checkout information
      | First Name       | Sonali |
      | Last Name        | Patil  |
      | Zip/Postal Code  | 411013 |
    And I continue to checkout overview
    And I finish the checkout
    Then I should see the order confirmation message
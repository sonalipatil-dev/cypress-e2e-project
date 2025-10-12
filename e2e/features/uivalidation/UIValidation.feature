Feature: SauceDemo UI Functionality

  Scenario: Verify product sorting by name and price
    Given I am logged in to SauceDemo
    When I sort products by "Name (Z to A)"
    Then products should be displayed in descending alphabetical order
    When I sort products by "Price (high to low)"
    Then products should be displayed in descending price order
    And I logout from the application

  Scenario: Verify removing an item from cart
    Given I am logged in to SauceDemo
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I navigate to the cart page
    Then I should see 2 items in the cart
    When I remove "Sauce Labs Backpack" from the cart
    Then I should see only "Sauce Labs Bike Light" in the cart

  Scenario: Checkout UI validation
    Given I am logged in to SauceDemo
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I navigate to the cart page
    Then I should see 2 items in the cart
    Then I proceed to checkout
    When I leave first name empty
    Then I should see "Error: First Name is required" error
    When I fill checkout details correctly
    Then I finish the checkout
    Then I should see the order confirmation message "Thank you for your order!"
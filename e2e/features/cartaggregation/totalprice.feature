Feature: Shopping Cart - Multiple Items

  Scenario: Add multiple items to cart and validate total price
    Given I am logged in to SauceDemo
    When I add multiple products to the cart
      | Sauce Labs Backpack    |
      | Sauce Labs Bike Light  |
      | Sauce Labs Bolt T-Shirt|
    And I navigate to the cart page
    Then I should see all selected products in the cart
    And the total price should equal the sum of all product prices
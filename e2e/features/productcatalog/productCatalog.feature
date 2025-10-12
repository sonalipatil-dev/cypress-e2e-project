Feature: Product Catalog

    Background:
        Given I am logged in to SauceDemo

    Scenario: Filter products by Price (Low to High)
        When I filter products by Price low to high
        Then the products should be sorted in ascending order of price

    Scenario: Add a product to cart
        When I add "Sauce Labs Backpack" to the cart
        Then the cart should show 1 item

    Scenario: Remove a product from cart
        Given I have added "Sauce Labs Backpack" to the cart
        When I remove "Sauce Labs Backpack" from the cart
        Then the cart should be empty
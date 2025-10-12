Feature: Authentication on SauceDemo
 
  Scenario: Successful login with valid credentials
    Given I open the SauceDemo login page
    When I login as a valid user
    Then I should see the products page
 
  Scenario: Login with locked out user
    Given I open the SauceDemo login page
    When I login as a locked user
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."
 
  Scenario: Login with invalid user
    Given I open the SauceDemo login page
    When I login as an invalid user
    Then I should see an error message "Epic sadface: Username and password do not match any user in this service"
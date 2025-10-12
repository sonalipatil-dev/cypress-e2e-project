Feature: ReqRes API Testing

  Scenario: Get user list
    Given I send a GET request to "https://reqres.in/api/users?page=2"
    Then the response status should be 200
    And the response should contain "total_pages"

  Scenario: Get single user
    Given I send a GET request to "https://reqres.in/api/users/2"
    Then the response status should be 200
    And the response should contain "fuchsia rose"
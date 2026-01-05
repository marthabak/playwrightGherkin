Feature: Forgot Password

Scenario: Happy path forgot password
    Given I am on the login page
    When I fill with registered email
    Then I should see submit button is active
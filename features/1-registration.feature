Feature: Registration

Scenario: Invalid registration displays error message
    Given I am on the registration page
    When I submit using different password confirm
    Then I should see submit button is inactive

Scenario: Valid registration
    Given I am on the registration page
    When I submit using valid values
    Then I should see the account verification
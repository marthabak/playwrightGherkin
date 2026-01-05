Feature: Order

Scenario: Happy path order
    Given I am on the homepage
    When I search and buy voucher
    Then I should see exact product on checkout page
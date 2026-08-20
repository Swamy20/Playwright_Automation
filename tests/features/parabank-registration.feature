Feature: ParaBank savings account

  Scenario: Register a customer and verify a newly opened savings account
    Given I navigate to the ParaBank application
    When I register a customer with the supplied details
    And I open a new Savings account
    Then the new account number is printed and captured
    When I navigate to Accounts Overview
    Then the Accounts Overview URL is correct
    And the visible account number matches the captured account number
    And I close the browser

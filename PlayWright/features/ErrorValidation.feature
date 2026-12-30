Feature: Ecomerce Validations
  @valdations
  Scenario Outline: Placing the Order
    Given a login to Ecomerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
        | username            | password    |
        | agarwal@example.com | Rahul@123   |
        | rahulshettyacademy  | Learning@830$3mK2 |
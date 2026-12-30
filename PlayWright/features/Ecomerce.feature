Feature: Ecomerce Validations
    @Regression
  Scenario: Placing the Order
    Given a login to Ecomerce application with "agarwal@example.com" and "Rahul@123"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is diplayed in the cart
    When Enter a valid details and place the Order
    Then Verify order present in the OrderHistory

    Scenario Outline: Placing the Order
    Given a login to Ecomerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
        | username            | password    |
        | agarwal@example.com | Rahul@123   |
        | rahulshettyacademy  | Learning@830$3mK2 |
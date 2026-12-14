Feature: Ecommerce Validation

Scenario: Placing thr Order
Given a login to Ecommerce application with "Raj1990@gmail.com" and "Raja@123456"
When Add "ADIDAS ORIGINAL" to Cart
Then Verify "ADIDAS ORIGINAL" is displayed in the cart
When Enter valid details and place the Order
Then Verify order in present in the Order
const base = require('@playwright/test')
const {request} = require('@playwright/test')
const loginpayload = {userEmail: "agarwal@example.com", userPassword: "Rahul@123"}
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}

exports.customtest = base.test.extend(
    {
        authenticatedPage: async ({ browser }, use) => {
            const context = await browser.newContext()
            const page = await context.newPage()
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
            await page.locator("input#userEmail").fill("agarwal@example.com")
            await page.locator("input#userPassword").fill("Rahul@123")
            await page.locator("input#login").click()
            await page.locator(".card-body b").first().waitFor()

            await use(page)

        },

        createOrder: async ({ }, use) => {
            //login API
            const apicontext = await request.newContext()
            const loginResponse = await apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
                {
                    data: loginpayload
                }
            )
            const loginResponseJson = await loginResponse.json()
            const token = loginResponseJson.token
            console.log(token)

            //Create Order API
            const order_Response = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers: {
                        'Authorization': token,
                        'Content-Type': 'application/json'
                    }
                })

            const order_ResponseJson = await order_Response.json()

            const API_OrderId = order_ResponseJson.orders[0]
            // console.log(API_OrderId);

            await use({token, API_OrderId});
        }
    }
)
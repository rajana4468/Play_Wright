const {test, request, expect} = require('@playwright/test')
const loginpayload = {userEmail: "agarwal@example.com", userPassword: "Rahul@123"}
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}
let token
let API_OrderId


test.beforeAll(async ()=>{

    //login API
    const apicontext = await request.newContext()
    const loginResponse = await apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginpayload
        }
    )
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json()
    token = loginResponseJson.token
    console.log(token)

    //Create Order API
    const order_Response = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data: orderPayload,
        headers:{
            'Authorization': token,
            'Content-Type' : 'application/json'
        }
    })

    const order_ResponseJson = await order_Response.json()

    API_OrderId = order_ResponseJson.orders[0]

})


test('API testing', async function({browser}){
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token)

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator(".btn-custom").nth(1).click()

    // const orderrow = await page.locator("tr").filter({hasText: ex_order})
    // await orderrow.getByRole('button', {name: 'View'}).click()
    await page.locator("tbody").waitFor()
    const rows = await page.locator("tbody tr")
    console.log(await rows.count())
    console.log(API_OrderId);
    for(let i=0; i< await rows.count(); i++){
        const ids = await rows.nth(i).locator("th").textContent()
        if (API_OrderId.includes(ids)){
            await rows.nth(i).locator("button").first().click()
            break
        }
    }
    // await expect(page.locator(".col-text")).toHaveText(ex_order)
    await page.pause()
})
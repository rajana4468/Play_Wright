const {test, expect} = require('@playwright/test')

const{customtest} = require("./Utils/fixtures.js")

customtest("fixturesDemo", async ({authenticatedPage, createOrder})=>{
    //login  to app/create order and verify if the order is created or not
    authenticatedPage.goto("https://rahulshettyacademy.com/client")
    
    await authenticatedPage.locator(".btn-custom").nth(1).click()
    await authenticatedPage.locator("tbody").waitFor()
    
    console.log(createOrder)
    await expect(authenticatedPage.getByText(createOrder.API_OrderId)).toBeVisible()
    console.log(createOrder.token)


})
const{test, expect} = require('@playwright/test')
const { PassThrough } = require('node:stream')
const { text } = require('node:stream/consumers')

const {POManager} = require('../pageObjects/POManager')

//JSON -> String -> JS object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')))

// const {CartPage} = require('../pageObjects/CartPage')

// const{LoginPage} = require('../pageObjects/LoginPage')
// const{DashBoardPage} = require('../pageObjects/DashBoardPage')

for(const data of dataset){

test(`E2E_Client Testing for ${data.productName}`, async function({browser}){
    const context = await browser.newContext()
    const page = await context.newPage()
    // const username = 'agarwal@example.com'
    // const passowrd = 'Rahul@123'
    // const productName = 'ZARA COAT 3'
    const poManager = new POManager(page)
    const loginPage = poManager.getLoginPage()
    await loginPage.goto()
    await loginPage.validLogin(data.username, data.password)
    
    const tit = await page.title()
    console.log(tit)

    const dashBoardPage = poManager.getDashBoardPage()
    await dashBoardPage.searchProduct(data.productName)
    await dashBoardPage.navigateToCart()

    // await page.locator("div li").first().waitFor()

    // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    // expect(bool).toBeTruthy()
    // await page.locator("text=Checkout").click()
    const cartpage = poManager.getCartPage(data.productName)
    await cartpage.MyCartPage()
    await cartpage.navigatetoCheckout()

    await page.locator("[placeholder='Select Country']").pressSequentially("Ind")
    const dropdown = page.locator(".ta-results")
    await dropdown.waitFor()
    const options_countt = await dropdown.locator("button").count()
    for(let i=0; i<options_countt; i++){
        const textt = await dropdown.locator("button").nth(i).textContent()
        // console.log(textt)
        if (textt === " India"){
            await dropdown.locator("button").nth(i).click()
            break
        }
    }
    // await page.pause()
    await expect(page.locator(".user__name [type='text']").first()).toHaveText("agarwal@example.com")
    await page.locator(".btnn").click()
//assess st here

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    const order_id = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(order_id)
    const orderId_tr = order_id.split("|")[1].trim()
    await page.locator(".btn-custom").nth(1).click()
    // const ex_order = "6aef0d9392a4341c4c093a2f"
    const orderrow = await page.locator("tr").filter({hasText: orderId_tr})
    await orderrow.getByRole('button', {name: 'View'}).click()
    // const rows = await page.locator("tbody tr")
    // console.log(await rows.count())
    // for(let i=0; i< await rows.count(); i++){
    //     const ids = await rows.nth(i).locator("th").textContent()
    //     if (ids === order_id){
    //         await rows.nth(i).locator("button").first().click()
    //         break
    //     }
    // }

    // await expect(page.locator(".col-text")).toHaveText(ex_order)
    // await page.pause()

})
}

test("iphone purchase", async function({browser}){
    const context = await browser.newContext()
    const page = await context.newPage()
    const poManager = new POManager(page)
    const loginPage = poManager.getLoginPage()
    await loginPage.goto()
    await loginPage.validLogin("agarwal@example.com", "Rahul@123")

    const dashBoardPage = poManager.getDashBoardPage()
    await dashBoardPage.searchProduct("ADIDAS ORIGINAL")
    await dashBoardPage.navigateToCart()
    

})
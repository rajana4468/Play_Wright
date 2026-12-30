const{expect} = require('@playwright/test')
const { Given, When, Then } = require('@cucumber/cucumber')
const playwright = require('@playwright/test')

const {POManager} = require('../../pageObjects/POManager')

Given('a login to Ecomerce application with {string} and {string}',{timeout: 100*1000}, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
    
    const loginPage = this.poManager.getLoginPage()
    await loginPage.goto()
    await loginPage.validLogin(username, password)
});

    When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    // const tit = await page.title()
    // console.log(tit)

    const dashBoardPage = this.poManager.getDashBoardPage()
    await dashBoardPage.searchProduct(productName)
    await dashBoardPage.navigateToCart()

    });


    Then('Verify {string} is diplayed in the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    const cartpage = this.poManager.getCartPage(productName)
    await cartpage.MyCartPage()
    await cartpage.navigatetoCheckout()
    });


    When('Enter a valid details and place the Order', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.page.locator("[placeholder='Select Country']").pressSequentially("Ind")
    const dropdown = this.page.locator(".ta-results")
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
    await expect(this.page.locator(".user__name [type='text']").first()).toHaveText("agarwal@example.com")
    await this.page.locator(".btnn").click()

    await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    this.order_id = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(this.order_id)
    });


    Then('Verify order present in the OrderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderId_tr = this.order_id.split("|")[1].trim()
    await this.page.locator(".btn-custom").nth(1).click()
    // const ex_order = "6aef0d9392a4341c4c093a2f"
    const orderrow = await this.page.locator("tr").filter({hasText: orderId_tr})
    await orderrow.getByRole('button', {name: 'View'}).click()
    });





Given('a login to Ecomerce2 application with {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await this.page.locator('input#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator("[type='submit']").click();
});

Then('Verify error message is displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
  console.log(await this.page.locator("[style*='block']").textContent())
  await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});
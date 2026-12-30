const { expect } = require('@playwright/test');

class CartPage{
    constructor(page, productName){
        this.page = page
        this.assert_proName = page.locator(`h3:has-text("${productName}")`)
        this.checkOut = page.locator("text=Checkout")
    }

    async MyCartPage(){
        await expect(this.assert_proName).toBeVisible()
    }

    async navigatetoCheckout(){
        await this.checkOut.click()
    }
}


module.exports = {CartPage}
class DashBoardPage{
    constructor(page){
        this.page = page
        this.products = page.locator(".card-body")
        this.productsText = page.locator(".card-body b")
        this.cart = page.locator("[routerlink='/dashboard/cart']")
    }

    async searchProduct(productName){
        const titles = this.productsText.allTextContents()
        console.log(titles)
        const countt = await this.products.count()
        console.log(countt)
        for(let i=0; i<countt; i++){
            if(await this.products.nth(i).locator("b").textContent() === productName){
                await this.products.nth(i).locator("text= Add To Cart").click()
                break
            }
        }

        }

    async navigateToCart(){
        await this.cart.click()
        await this.page.locator("div li").first().waitFor()
    }
}

module.exports = {DashBoardPage}
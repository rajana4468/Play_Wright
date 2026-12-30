const {LoginPage} = require('./LoginPage')
const {DashBoardPage} = require('./DashBoardPage')
const {CartPage} = require('./CartPage')

class POManager{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page)
        this.dashBoardPage = new DashBoardPage(this.page)
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashBoardPage(){
        return this.dashBoardPage;
    }

    getCartPage(productname){
        this.cartpage = new CartPage(this.page, productname)
        return this.cartpage;
    }
}

module.exports = {POManager}
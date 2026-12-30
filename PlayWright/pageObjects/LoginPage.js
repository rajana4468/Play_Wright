class LoginPage{
    constructor(page){
        this.page = page   // to use this variable al over the class 
        this.signInbutton = page.locator("input#login");
        this.userName = page.locator("input#userEmail")
        this.password = page.locator("input#userPassword")
    }
    async validLogin(username, password){
        await this.userName.type(username)
        await this.password.type(password)
        await this.signInbutton.click()
        await this.page.locator(".card-body b").first().waitFor()
    }

    async goto(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }


}

module.exports = {LoginPage}
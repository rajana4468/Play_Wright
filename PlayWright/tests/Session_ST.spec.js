const {test, expect} = require('@playwright/test')
let webcontext

test.beforeAll(async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("#password").fill("Learning@830$3mK2")
    await page.locator("#terms").check()
    await page.locator("#signInBtn").click()
    await page.locator(".row").nth(1).waitFor()

    await context.storageState({path: "sess_st.json"})
    webcontext = await browser.newContext({storageState: "sess_st.json"})
    await context.close()
})

test("session_store", async function(){
    const page = await webcontext.newPage()
    await page.goto("https://rahulshettyacademy.com/angularpractice/shop")
    await page.getByRole('link', {name: "Home"}).nth(0).click()
    await expect(page.locator("[align='center']")).toHaveText("Protractor Tutorial")
    const tit = await page.title()
    console.log(tit)
})

test("second_test", async function(){
    const page = await webcontext.newPage()
    await page.goto("https://rahulshettyacademy.com/angularpractice/shop")
    const textt = await page.locator("app-card a").nth(1).textContent()
    console.log(textt)
})
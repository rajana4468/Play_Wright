const {test} = require('@playwright/test')
let webcontext

test.beforeAll(async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.apbocw.com/")
    await page.locator("#open-loginOffcanvas-modal").click()
    await page.locator("#offcanvas-primary-field").fill("8374838276")
    await page.locator("#offcanvas-continue-btn").click()
    await page.locator("#offcanvas-login-password").fill("Rajana@14353")
    await page.locator("#offcanvas-login-submit-btn").click()
    await page.locator(".common-module-scss-module__TGc3ta__section_heading").nth(1).waitFor({ state: 'visible' })

    await context.storageState({path: 'state.json'})
    webcontext = await browser.newContext({storageState: 'state.json'})
    // await context.close();
})

test('course completion1', async function(){
    // const webcontext = await browser.newContext({storageState: 'state.json'})
    const page = await webcontext.newPage()
    await page.goto("https://www.apbocw.com/v3/myaccount")

    await page.locator(".common-module-scss-module__TGc3ta__section_heading").nth(1).waitFor({ state: 'visible' })
    await page.locator("[style='-webkit-line-clamp: 2;']").nth(0).click()
    await page.screenshot({path: 'homepage.png'})
    await page.waitForLoadState('domcontentloaded');
    const tit = await page.title()
    console.log(tit)
    // await page.pause()
})


// test('course completion2', async function(){
//     // const webcontext = await browser.newContext({storageState: 'state.json'})
//     const page = await webcontext.newPage()
//     await page.goto("https://www.apbocw.com/v3/myaccount")

//     await page.locator(".common-module-scss-module__TGc3ta__section_heading").nth(1).waitFor({ state: 'visible' })
//     await page.locator("[style='-webkit-line-clamp: 2;']").nth(1).click()
//     await page.waitForLoadState('domcontentloaded');
//     const tit = await page.title()
//     console.log(tit)
//     // await page.pause()
// })
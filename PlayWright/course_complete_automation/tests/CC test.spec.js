const {test} = require('@playwright/test')

test('course completion', async function({browser}){
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.apbocw.com/")
    await page.locator("#open-loginOffcanvas-modal").click()
    await page.locator("#offcanvas-primary-field").fill("8374838276")
    await page.locator("#offcanvas-continue-btn").click()
    await page.locator("#offcanvas-login-password").fill("Rajana@14353")
    await page.locator("#offcanvas-login-submit-btn").click()
    await page.locator(".common-module-scss-module__TGc3ta__section_heading").nth(1).waitFor({ state: 'visible' })
    await page.locator("[style='-webkit-line-clamp: 2;']").nth(0).click()
    await page.waitForLoadState('domcontentloaded');

    for(let i=0; i<25; i++){

        await page.waitForTimeout(2000)

        await page.getByRole('button', {name: 'Mark Complete & Next'}).click()

        await page.waitForTimeout(3000)
        await page.waitForLoadState('domcontentloaded');

    }
    await page.pause()
})
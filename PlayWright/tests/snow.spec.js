const {test} = require('@playwright/test')
let webcontext

test.beforeAll(async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://dev429868.service-now.com/login.do")
    await page.locator("#user_name").fill("Admin")
    await page.locator("#user_password").fill("Jz^%wg5EEk8T")
    await page.locator("#sysverb_login").click()

    await context.storageState({path: 'snow_st.js'})
    webcontext = await browser.newContext({storageState: 'snow_st.js'})
    await context.close()
})

test('snow_login', async function(){
    const page = await webcontext.newPage()
    await page.goto("https://dev429868.service-now.com")
    const tit = await page.title()
    console.log(tit)
    
    await page.goto("https://dev429868.service-now.com/incident_list.do?sysparm_clear_stack=true")
    await page.pause()
})
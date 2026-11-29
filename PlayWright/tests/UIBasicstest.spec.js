const {test, expect} = require('@playwright/test');
const { request } = require('node:http');
// const { compressBrotli } = require('node:zlib/iter');

test.only('First Playwright test', async function({browser})
{
    //Playwright code;

    const context = await browser.newContext();
    const page = await context.newPage();
    
    page.on('request', request=> console.log(request.url()));
    page.on('response', response=> console.log(response.url(), response.status()))

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator('input#username').fill("rahulshettyacademy");
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator("[type='submit']").click();
    const textt = await page.locator(".card-body a").nth(2).textContent()
    const textt1 = await page.locator(".card-body a").first().textContent() 
    console.log(textt)
    console.log(textt1)
    await page.pause()
});

test('page playwright', async function({page})
{
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test("Child windows handle", async function({browser}){
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const doc_link = page.locator(".blinkingText").nth(0)

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        doc_link.click()
    ])

    const textt5 = await newPage.locator(".red").textContent()
    const text_arr = textt5.split("@")
    const domain = text_arr[1].split(" ")[0]
    console.log(domain)
    await page.locator("input#username").fill(domain)
    await page.pause()
    const op = await page.locator("input#username").inputValue()
    console.log(op);

})
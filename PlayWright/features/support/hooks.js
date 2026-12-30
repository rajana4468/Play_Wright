const { Before, After, AfterStep, Status } = require('@cucumber/cucumber')
const playwright = require('@playwright/test')

const {POManager} = require('../../pageObjects/POManager')

Before(async function () {

    this.browser = await playwright.chromium.launch({
        headless: false
    })
    this.context = await this.browser.newContext()
    this.page = await this.context.newPage()
    this.poManager = new POManager(this.page)
})


After(function(){
    console.log("This is the last to execute")
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'screenshot1.png'})
  }
})
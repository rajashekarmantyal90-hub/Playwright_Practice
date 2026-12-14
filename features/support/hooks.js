const { Before } = require("@cucumber/cucumber");

Before(async function ()
{
const browser=await chromium.launch({headless: false});
    const context=await browser.newContext();
    const page= await context.newPage();

    this.poManager = new POManager(page);
});
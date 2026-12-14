const base = require('@playwright/test');
const {APiUtils}=require('./APiUtils.js');
const {request}=require('@playwright/test');

const loginPayLoad = {userEmail:"Raj1990@gmail.com",userPassword:"Raja@123456"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"67a8dde5c0d3e6622a297cc8"}]};


exports.customtest=base.test.extend({
    authenticatedPage: async({browser},use)=> {
        const context=await browser.newContext();
        const page=await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill('Raj1990@gmail.com');
        await page.locator("#userPassword").fill("Raja@123456");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        //use(page)-page know each function so it will store all values in authenticatedPage
        await use(page);
        await context.close();
},

    createorder:async({},use)=>
    {
        const apiContext = await request.newContext();
        const apiUtils = new APiUtils(apiContext,loginPayLoad);
        const  response =  await apiUtils.createOrder(orderPayLoad);
        await  use(response);

    },

    testDataForOrder : {
        productName : 'ADIDAS ORIGINAL'
    }

});

// module.exports = { custometest };
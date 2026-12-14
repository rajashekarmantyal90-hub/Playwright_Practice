const{expect}=require('@playwright/test');
const{customtest}=require('../utils/fixtures.js');

customtest('Fixture demo',async({authenticatedPage,createorder,testDataForOrder})=>{

    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='myord.ers']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createorder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);

});
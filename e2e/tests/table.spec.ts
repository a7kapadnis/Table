import{expect,test} from '@playwright/test';
 /* test('To verify table contents',async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com");
    const table=page.locator('[name="BookTable"]');
    await expect(table).toBeVisible();
    const row=table.locator('tr');
    const rowcount=await row.count();
    console.log("Row count is:",rowcount);
    const tabledata=table.locator('tbody tr').filter({has:page.locator('td')});
    const data=await tabledata.count();
    console.log("Table data: \n",data);
    const alldata=await table.locator('td').allTextContents();
    //console.log("All data:\n ",alldata);
    const rowdata=await table.locator('tr').allTextContents();
    console.log("All row data: ",rowdata);
    //console.log(await expect(row).toHaveCount(2));
}); */

test('@table To verify table functionality',async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com');
    const table= page.locator('[name="BookTable"]');
    console.log(await expect(table).toBeVisible(),"Table is visible");

    const row= table.locator('tbody tr');
    const rowcount=await row.count();
    console.log("row count is :",rowcount);

    const tabledata=await table.locator('td').allTextContents();
    console.log("Table data: ",tabledata);    

    const particularRow= await table.locator('tr').nth(6).allInnerTexts();
    console.log("5th row contents: ",particularRow);

});

    test('@table2 To verify table cell data',async({page})=>
    {
    await page.goto('https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com');
    const table= page.locator('[id="productTable"]');
      await page.locator('#productTable').scrollIntoViewIfNeeded();
    await expect(table).toBeVisible();
    await page.screenshot({path:'test-result/b.png',clip:{x:100,y:500,height:1000,width:1000}});
    console.log(await expect(table).toBeVisible(),"Table is visible");
  
    const cell=table.locator('tr').nth(1).locator('td').nth(3).locator('input[type="checkbox"]');
    await cell.check();
    console.log("Check box selected",await cell.isChecked());

    const retrievedata=table.locator('tr').nth(4).locator('td').nth(1);
    await expect(retrievedata).toHaveText('Smartwatch');
    console.log(await retrievedata.innerText());
    });


    test('@table3 To verify table contents',async({page})=>
    {
        await page.goto("https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com");
        const table= page.locator('[id="taskTable"]');

        //const tabledata= await table.locator('td').allTextContents();
        //console.log(tabledata);
        await table.scrollIntoViewIfNeeded();

        const row=table.locator('tr');
        console.log("Row count:" ,await row.count());

        const particularRow=await table.locator('tr').nth(3).allTextContents();
        console.log("3rd row: ",particularRow);

        await page.locator('.submit-btn').screenshot({path:'test-result/a.png'});


    });














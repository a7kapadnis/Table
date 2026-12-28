import { Page,Locator } from "@playwright/test";
export class basePage
{
    readonly page:Page;
    constructor(page:Page)
    {
        this.page=page;
    }
    async click(locator:Locator):Promise<void>
    {
        await locator.click();
    }
    async fill(locator:Locator,value:string):Promise<void>
    {
       await locator.fill(value);
    }
    async selectOption(locator:Locator,value:string):Promise<void>
    {
        await locator.selectOption(value);
    }
    async navigate(baseURL:string)
    {
        await this.page.goto(baseURL);
    }
    async check(locator:Locator):Promise<void>
    {
        await locator.check();
    }
    async uncheck(locator:Locator):Promise<void>
    {
        await locator.uncheck();
    }
    async radioButton(locator:Locator):Promise<void>
    {
        locator.check();
    }
    async scroll(locator:Locator):Promise<void>
    {
        locator.scrollIntoViewIfNeeded();
    }
}
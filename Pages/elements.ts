import{Page,Locator,Expect} from '@playwright/test';
import{basePage} from './basePage';
export class elements extends basePage{
    constructor(page:Page)
    {
        super(page);
    }
    async elements():Promise<void>
    {
        await this.page.getByRole('heading',{name:'Elements'}).click();
    }
    async textBox():Promise<void>
    {
        await this.page.getByRole('link',{name:'Text Box'}).click();
    }
    async checkBox():Promise<void>
    {
        await this.page.getByRole('link',{name:'Check Box'}).click();
    }
    async radioButton(locator: Locator): Promise<void> {
        await this.page.getByRole('link',{name:'Radio Button'}).click();
    }
    async webTables():Promise<void>
    {
        await this.page.getByRole('link',{name:'Web Tables'}).click();
    }
    async buttons():Promise<void>
    {
        await this.page.getByRole('link',{name:'Buttons'});
    }
    async links():Promise<void>
    {
        await this.page.getByRole('link',{name:'Links'}).click();
    }
    async brokenLinks():Promise<void>
    {
        await this.page.getByRole('link',{name:'Broken Links -Images'}).click();
    }
    async uploadDownload():Promise<void>
    {
        await this.page.getByRole('link',{name:'Upload and Download'}).click();
    }
    async dynamicProperties():Promise<void>
    {
        await this.page.getByRole('link',{name:'Dynamic Properties'}).click();
    }
    

}
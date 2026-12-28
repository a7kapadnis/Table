import{test as base,expect} from '@playwright/test';
import { elements } from '../Pages/elements';
type MyFixture={elementObject : elements};
export const test=base.extend<MyFixture>({elementObject:async({page},use)=>
{
    const elementObject=new elements(page);
    await page.goto('https://demoqa.com/');
    await page.getByRole('heading',{name:'Elements'}).click();
    await use(elementObject);
}});
export{expect} from '@playwright/test';
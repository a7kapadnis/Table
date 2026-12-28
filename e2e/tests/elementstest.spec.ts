import{test,expect} from '../../Fixture/element.fixture';
import { elements } from '../../Pages/elements';
test('@test1 Verify elements of page',async({page,elementObject})=>
{
    await elementObject.textBox();
    
    await page.getByRole('textbox',{name:'Full Name'}).fill('Archana MK');
    await page.getByPlaceholder('name@example.com').fill('abcd@gmail.com');
    await page.getByPlaceholder('Current Address').fill('xyz apartment, britishlane,london');
    await page.locator('#permanentAddress').fill('as same current address');
    await page.locator('#submit').click();
    await page.pause();
})
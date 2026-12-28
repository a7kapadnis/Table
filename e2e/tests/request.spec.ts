import{test,expect, request} from '@playwright/test';
test('@testapi To verify api response submethods ',async({request})=>
{
    const response= await request.get('');
    console.log(response.body());
    response.headers();
    response.timing();
});
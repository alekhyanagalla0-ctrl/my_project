import{expect,test} from '@playwright/test'
import logindata from '../../testData/leads.json'
import { login } from '../../page/login'
import { lead } from '../../page/lead'
test('leads',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(logindata.firstname)
    await page.locator('//input[@name="lastname"]').fill(logindata.lastname)
    // await page.locator('//input[@name="company_name"]').fill(logindata.company_name)
    await page.locator('//input[@title="Save [Alt+S]"]').click()
    await expect(page.locator('//span[@class="dvHeaderText"]'))
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})
test('leads JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.user)
    await page.locator('//input[@name="user_password"]').fill(logindata.pass)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(data.firstname)
    await page.locator('//input[@name="lastname"]').fill(data.lastname)
    await page.locator('//input[@name="company_name"]').fill(data.company_name)
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]'))
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
})
test('leadpom',async ({page}) => {
    let sign =new login(page)
    await sign.launch('/')
    await sign.operations(logindata.username,logindata.password)
})
test.only('leadpom',async ({page}) => {
    let sign =new lead(page)
    await sign.launch('/')
    await sign.operations(logindata.firstname,logindata.lastname,logindata.company_name)
})
    

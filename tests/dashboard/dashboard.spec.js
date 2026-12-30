import{test} from '@playwright/test'
import dashboardata from '../../testData/leads.json'
test('dashboard',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Dashboard'}).click()
    await page.locator('//img[@src="themes/images/btnL3Add-Faded.gif"]').click()
    await page.locator('//select[@name="dashordlists"]').first().selectOption({value:'leadsource'})
    await page.locator('//img[@src="cache/images/-2082672713_pipeline_en_us_-4937135902001-01-012100-01-01.png"]')
})
test.only('dashboard JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('dashboarddata.user')
    await page.locator('//input[@name="user_password"]').fill(dashboardata.password)
    await page.getByRole('button',{name:'Login'}).click()
    // await page.getByRole('link',{name:'Dashboard'}).click()
    // await page.locator('//img[@src="themes/images/btnL3Add-Faded.gif"]').click()
    await page.locator('//select[@name="dashordlists"]').first().selectOption({value:'leadsource'})
    await page.locator('//img[@src="cache/images/-2082672713_pipeline_en_us_-4937135902001-01-012100-01-01.png"]')
})
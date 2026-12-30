import{test} from '@playwright/test'
import emaildata from '../../testData/leads.json'
test('email',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Email'}).click()
    await page.locator('//img[@src="themes/images/btnL3Add-Faded.gif"]').click()
    await page.locator('//input[@type="text"]').first().fill('asdfgh')
    await page.locator('//select[@name="search_field"]').selectOption({value:'subject'})
    await page.locator('//input[@type="checkbox"]').check()

})
test.only('email JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(emaildata.user)
    await page.locator('//input[@name="user_password"]').fill(emaildata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Email'}).click()
    await page.locator('//img[@src="themes/images/btnL3Add-Faded.gif"]').click()
    await page.locator('//input[@type="text"]').first().fill('asdfgh')
    await page.locator('//select[@name="search_field"]').selectOption({value:'subject'})
    await page.locator('//input[@type="checkbox"]').check()

})
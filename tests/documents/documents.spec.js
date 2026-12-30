import{test} from '@playwright/test'
import documentdata from '../../testData/leads.json'
test('documents',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(documentdata.username)
    await page.locator('//input[@name="user_password"]').fill(documentdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.getByRole('img',{name:'Create Document...'}).click()
    await page.locator('//input[@type="text"]').first().fill('sdfghjkk')
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@type="radio"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await page.locator('//span[@class="dvHeaderText"]')
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})
test.only('documents JSON',async ({page}) => {

    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.getByRole('img',{name:'Create Document...'}).click()
    await page.locator('//input[@type="text"]').first().fill('sdfghjkk')
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@type="radio"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await page.locator('//span[@class="dvHeaderText"]')
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})
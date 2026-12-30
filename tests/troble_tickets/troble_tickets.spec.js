import{test} from '@playwright/test'
test('troble_tickets',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Trouble Tickets'}).click()
    await page.getByRole('img',{name:'Create Ticket...'}).click()
    await page.locator('//textarea[@name="ticket_title"]').fill('gkjgkfkf')
    await page.locator('//input[@type="radio"]').first().check()
    await page.locator('//select[@name="assigned_user_id"]').selectOption({value:'1'})
    await page.locator('//select[@name="ticketpriorities"]').selectOption({value:'Low'})
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await page.locator('//span[@class="dvHeaderText"]')
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').click()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]')

})
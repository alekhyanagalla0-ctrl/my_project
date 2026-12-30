import {test} from '../../fixtires/loginFixture.js'
import { organization } from '../../page/organization'
import organizationdata from '../../testData/organization.json'
// import orgdata from '../../testData/organization.json'
// import { login } from '../../fixtires/loginFixture'
test('organization',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.getByRole('img',{name:'Create Organization...'}).click()
    await page.locator('//input[@name="accountname"]').fill('Hello')
    await page.locator('//input[@style="width:74%;"]').fill('https://www.youtube.com/')
    await page.locator('//input[@name="tickersymbol"]').fill('abc')
    await page.locator('//select[@name="industry"]').selectOption({value:'Biotechnology'})
    await page.locator('//select[@name="accounttype"]').selectOption({value:'Customer'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@type="radio"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await (page.locator('//span[@class="dvHeaderText"]'))
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})
test('organization',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(contactsdata.user)
    await page.locator('//input[@name="user_password"]').fill(contactsdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.getByRole('img',{name:'Create Organization...'}).click()
    await page.locator('//input[@name="accountname"]').fill('Hello')
    await page.locator('//input[@style="width:74%;"]').fill('https://www.youtube.com/')
    await page.locator('//input[@name="tickersymbol"]').fill('abc')
    await page.locator('//select[@name="industry"]').selectOption({value:'Biotechnology'})
    await page.locator('//select[@name="accounttype"]').selectOption({value:'Customer'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@type="radio"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await (page.locator('//span[@class="dvHeaderText"]'))
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})

test('organization pom',async ({loginFixture}) => {
    let login = new organization(loginFixture)
    await login.operations(organizationdata.OrganizationName,organizationdata.Website,organizationdata.TickerSymbol,organizationdata.Employees,organizationdata.OtherEmail)
})






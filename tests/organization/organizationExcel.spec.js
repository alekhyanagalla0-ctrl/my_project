import{test} from '@playwright/test'
import excel from 'exceljs'
import path from 'node:path'

test('Create multiple organization using ',async ({page}) => {
    test.setTimeout(120000)
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.locator('//input[@id="submitButton"]').click()

    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../../testData/CRM.xlsx'));
    let sheet =book.getWorksheet('Organisation')

    let Organization =[]
    for (let row =2; row<=sheet.rowCount; row++)
    {
        let  OrganizationName =sheet.getRow(row).getCell(1).value
        let  Website=sheet.getRow(row).getCell(2).value
        Organization.push({
            OrganizationName,
             Website,
        })
    }
    console.log(Organization);
    

    for (let Org of Organization){

        console.log('Creating Organization:',Org.OrganizationName)
        await page.getByRole('link',{name:'Organizations',exact:true}).first().click()
        await page.getByRole('img',{name:'Create Organization...'}).click()
        await page.locator('//input[@name="accountname"]').fill(Org.OrganizationName)
        await page.locator('//input[@name="website"]').fill(Org.Website)
        await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    }
})
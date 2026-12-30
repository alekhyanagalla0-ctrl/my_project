import{test} from '@playwright/test'
import excel from 'exceljs'
import path from 'node:path'
test('Create multiple leads using ',async ({page}) => {
    test.setTimeout(14000)
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.locator('//input[@id="submitButton"]').click()

    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../../testData/CRM.xlsx'));
    let sheet =book.getWorksheet('Sheet1')

    let leads=[]
    for (let row =2; row <=sheet.rowCount; row++)
    {
        let firstname=sheet.getRow(row).getCell(1).value
        let lastname=sheet.getRow(row).getCell(2).value
        let company=sheet.getRow(row).getCell(3).value
        leads.push({
            firstname,
            lastname,
            company
        })
    }
    for (let lead of leads){
        console.log('Creating Lead:',lead.firstname)
        await page.getByRole('link',{name:'Leads'}).first().click()
        await page.locator('img[src="themes/softed/images/btnL3Add.gif"]').first().click()
        await page.waitForTimeout(1000)
        await page.locator('//input[@name="firstname"]').fill(String(lead.firstname))
        await page.locator('//input[@name="lastname"]').fill(String(lead.lastname))
        await page.locator('//input[@name="company"]').fill(String(lead.company))
        await page.locator('//input[@title="Save [Alt+S]"]').click()
    }
})

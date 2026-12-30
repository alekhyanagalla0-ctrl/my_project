export class organization{
    
    #organization
    #createorganization
    #organizationname
    #website
    #tickersymbol
    #employees
    #otheremail
    #save
    constructor(page){
        this.page=page
        this.#organization=page.getByRole('link',{name:'Organizations'})
        this.#createorganization=page.locator('//img[@alt="Create Organization..."]')
        this.#organizationname=page.locator('//input[@name="accountname"]')
        this.#website=page.locator('//input[@name="website"]')
        this.#tickersymbol=page.locator('//input[@id="tickersymbol"]')
        this.#employees=page.locator('//input[@name="employees"]')
        this.#otheremail=page.locator('//input[@id="email2"]')
        this.#save=page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operations(OrganizationName,website,tickersymbol,employees,otheremail){
        await this.#organization.click()
        await this.#createorganization.click()
        await this.#organizationname.fill(OrganizationName)
        await this.#website.fill(website)
        await this.#tickersymbol.fill(tickersymbol)
        await this.#otheremail.fill(otheremail)
        await this.#save.click()
    }
}
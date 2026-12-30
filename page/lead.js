export class lead{
    #firstname
    #lastname
    #company_name
    constructor(page){
        this.page=page
        this.#firstname=page.locator('//input[@name="firstname"]')
        this.#lastname=page.locator('//input[@name="lastname"]')
        this.#company_name=page.locator('//input[@name="company_name"]')
        

    }
    async launch(url){
        await this.page.goto(url)
    }
    async operations(firstname,lastname,company_name){
        await this.#firstname.fill(firstname)
        await this.#lastname.fill(lastname)
        await this.#company_name.fill(company_name)
    }
}
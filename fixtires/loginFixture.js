
import { test as base } from '@playwright/test'
import { login } from  '../page/login'
import loginData from '../testData/login.json'

export let test = base.extend({
    loginFixture: async ({ page }, use) => {
        let signin = await new login(page)
        await signin.launch('/')
        await signin.operations( loginData.username, loginData.password)
        await use(signin)
    }
})
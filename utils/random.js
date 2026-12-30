
export function random(){
    return Math.floor(Math.random()*1000)
}
export function dropdown(a,b){
    return a.selectOption(b)
}
export async function window(page,a){
    return await Promise.all([
        page.waitForEvent('popup'),
        a.click()
    ])
}
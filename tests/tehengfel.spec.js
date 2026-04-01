import { expect, test } from '@playwright/test';

const url='https://szit.hu/m/tehengfel/';

test.describe('hengfel tesztelése', () => {
    test('van-e title', async ({page})=>{
        await page.goto(url);
        await expect(page).toHaveTitle('Henger');
    })
    test('30,35-re 12252.21 az elvárt', async ({page})=>{
        await page.goto(url);
        await page.locator('#radius').fill('30');
        await page.locator('#height').fill('35');
        await page.locator('text=Számít').click();
        const resultInput=page.locator('#surface');
        await expect(resultInput).toHaveValue('12252.21');
        
    })
    test('Fejléc van e (h1)', async ({page})=>{
        await page.goto(url);
        const h1element=page.locator('h1');
        await expect(h1element).toContainText('Henger felszíne');
    })
})


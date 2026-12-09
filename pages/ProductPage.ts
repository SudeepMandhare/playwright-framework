import { errors, expect, Page } from "@playwright/test";
import { ProductLocators } from "../locators/ProductLocators";

export class ProductPage
{
    private locators : ProductLocators;
    constructor(private page : Page)
    {
        this.locators = new ProductLocators(page)
    }

    async validateAllProductDisplayed()
    {
        await expect (this.locators.productNames()).toHaveCount(6);
        await expect (this.locators.productDescription()).toHaveCount(6);
        await expect (this.locators.productPrices()).toHaveCount(6);
        await expect (this.locators.addToCartButton()).toHaveCount(6);

    }
    async logout()
    {
        await this.locators.openMenuButton().click()
        await this.locators.logoutButton().click()
    }

    async about()
    {
       await this.locators.openMenuButton().click()
        await this.locators.aboutLink().click()
        await expect(this.page)
        .toHaveURL('https://saucelabs.com/');
    }

    // async validateAllProductDisplayed()
    // {
    //     // const names = await this.page.locator(productLocators.productNames).allTextContents()
    //     // const description = await this.page.locator(productLocators.productDescription).allTextContents()
    //     // const productPrices = await this.page.locator(productLocators.productPrices).allTextContents()
    //     // const addToCartButtons = await this.page.getByRole('button', {name : 'Add to cart'}).count()

    //     // console.log("Product Names:", names.length);
    //     // console.log("Descriptions:", description.length);
    //     // console.log("Product Prices:", productPrices.length);
    //     // console.log("Add to Cart Buttons:", addToCartButtons);

    //      await expect (this.locators.p)

    //     if(names.length===0)
        
    //         throw new Error ('Product not Found')

        

    //     if(names.length!== description.length|| 
    //         names.length !== productPrices.length || 
    //         names.length !== addToCartButtons)
        
    //         throw new Error('Product Mismatch')
        
    //}
    
    async addToCart()
    {
        await this.locators.addToCartButton().first().click()

    }
}

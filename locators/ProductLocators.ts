import { Page } from "@playwright/test";

export class ProductLocators {
    constructor(private page: Page)
    {}
    
    // aboutLink : "about_sidebar_link",
    // requestDemoButton : "button:has-text('REQUEST A DEMO')",
    // tryItFreeButton : "button:has-text('Start Free')",
    // settingIcon: '[id="react-burger-menu-btn"]',
    // logoutLink: '[id="logout_sidebar_link"]',
    // productNames: '.inventory_item_name',
    // productDescription: '.inventory_item_desc',
    // productPrices: '.inventory_item_price',
    // addToCartButton :'.btn btn_primary btn_small btn_inventory '

    //css locators

    productNames = ()=>
        this.page.locator('.inventory_item_name ');

    productDescription= ()=>
        this.page.locator('inventory_item_desc');

    productPrices=() =>
        this.page.locator('inventory_item_price');

    //In built Locators

    addToCartButton= ()=>
        this.page.getByRole('button', {name : 'Add to cart'})

    openMenuButton = ()=>
        
        this.page.getByRole('button', {name : 'Open Menu'})

    aboutLink = ()=>
        this.page.getByRole('link', {name : 'About'})

    requestDemoLink =()=>
        this.page.getByRole('link', {name : 'Request a Demo'})

    tryItFree =() =>
        this.page.getByRole('link', {name : 'Start Free'})

    logoutButton = () =>
    this.page.getByRole('button', { name: 'Logout' });

};

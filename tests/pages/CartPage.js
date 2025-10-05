class CartPage {
    constructor(page) {
        this.page = page;
        
        // Locators
        this.cartItems = page.locator('.cartSection');
        this.productTitles = page.locator('.cartSection h3');
        this.productPrices = page.locator('.cartSection .prodTotal');
        this.removeButtons = page.locator('.cartSection .btn-danger');
        this.checkoutButton = page.locator('.totalRow button');
        this.continueShoppingButton = page.locator('button[routerlink="/dashboard/"]');
        this.emptyCartMessage = page.locator('.ng-star-inserted');
    }

    async waitForCartToLoad() {
        await this.page.waitForLoadState('networkidle');
        // Wait a bit for cart items to render
        await this.page.waitForTimeout(1000);
    }

    async getCartItems() {
        await this.waitForCartToLoad();
        const items = [];
        const count = await this.cartItems.count();
        
        for (let i = 0; i < count; i++) {
            const item = this.cartItems.nth(i);
            const title = await item.locator('h3').textContent();
            const price = await item.locator('.prodTotal').textContent();
            
            items.push({
                title: title.trim(),
                price: price.trim()
            });
        }
        
        return items;
    }

    async isProductInCart(productName) {
        const items = await this.getCartItems();
        return items.some(item => 
            item.title.toLowerCase().includes(productName.toLowerCase())
        );
    }

    async removeProductFromCart(productName) {
        await this.waitForCartToLoad();
        const count = await this.cartItems.count();
        
        for (let i = 0; i < count; i++) {
            const item = this.cartItems.nth(i);
            const title = await item.locator('h3').textContent();
            
            if (title.toLowerCase().includes(productName.toLowerCase())) {
                await item.locator('.btn-danger').click();
                await this.page.waitForTimeout(1000); // Wait for removal animation
                return true;
            }
        }
        
        return false;
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
        await this.page.waitForURL('**/order');
        await this.page.waitForLoadState('networkidle');
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
        await this.page.waitForURL('**/dashboard/dash');
        await this.page.waitForLoadState('networkidle');
    }

    async isCartEmpty() {
        await this.waitForCartToLoad();
        const count = await this.cartItems.count();
        return count === 0;
    }
}

module.exports = { CartPage };
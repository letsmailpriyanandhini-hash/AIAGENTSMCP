class ProductsPage {
    constructor(page) {
        this.page = page;
        
        // Locators
        this.productsGrid = page.locator('.card-body');
        this.productCards = page.locator('.card-body');
        this.addToCartButtons = page.locator('.card-body button:last-of-type');
        this.cartIcon = page.locator('[routerlink*="cart"]');
        this.cartCount = page.locator('.fa-shopping-cart + label');
        this.toastMessage = page.locator('#toast-container');
        this.loadingSpinner = page.locator('.ngx-spinner-overlay');
        
        // Product specific
        this.productTitles = page.locator('.card-body h5 b');
    }

    async waitForProductsToLoad() {
        await this.page.waitForLoadState('networkidle');
        await this.productsGrid.first().waitFor({ state: 'visible' });
        
        // Wait for loading spinner to disappear if present
        try {
            await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 });
        } catch {
            // Spinner might not appear, continue
        }
    }

    async getAllProducts() {
        await this.waitForProductsToLoad();
        const products = await this.productTitles.allTextContents();
        return products;
    }

    async addProductToCart(productName) {
        await this.waitForProductsToLoad();
        
        // Find the product card that contains the product name
        const productCards = this.productCards;
        const count = await productCards.count();
        
        for (let i = 0; i < count; i++) {
            const card = productCards.nth(i);
            const title = await card.locator('h5 b').textContent();
            
            if (title.toLowerCase().includes(productName.toLowerCase())) {
                // Click the "Add To Cart" button for this product
                await card.locator('button:last-of-type').click();
                
                // Wait for success toast message
                await this.toastMessage.waitFor({ state: 'visible' });
                
                // Wait for toast to disappear
                await this.toastMessage.waitFor({ state: 'hidden' });
                
                return true;
            }
        }
        
        throw new Error(`Product "${productName}" not found`);
    }

    async getCartCount() {
        try {
            const countText = await this.cartCount.textContent();
            return parseInt(countText) || 0;
        } catch {
            return 0;
        }
    }

    async goToCart() {
        await this.cartIcon.click();
        await this.page.waitForURL('**/cart');
        await this.page.waitForLoadState('networkidle');
    }

    async getToastMessage() {
        await this.toastMessage.waitFor({ state: 'visible', timeout: 10000 });
        return await this.toastMessage.textContent();
    }
}

module.exports = { ProductsPage };
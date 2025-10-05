const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { ProductsPage } = require('./pages/ProductsPage');
const { CartPage } = require('./pages/CartPage');

// Test data
const testData = {
    email: 'letsmailpriyanandhini@gmail.com',
    password: 'Priya@1998',
    productName: 'IPHONE'
};

test.describe('Rahul Shetty Academy E-commerce Tests', () => {
    let loginPage;
    let productsPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        // Initialize page objects
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
    });

    test('Login with letsmailpriyanandhini and add IPHONE to cart', async ({ page }) => {
        // Step 1: Navigate to login page
        await loginPage.goto();
        
        // Step 2: Perform login
        await loginPage.login(testData.email, testData.password);
        
        // Step 3: Verify login was successful
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
        console.log('✅ Login successful');
        
        // Step 4: Wait for products to load and verify we're on dashboard
        await productsPage.waitForProductsToLoad();
        
        // Step 5: Get all available products (for debugging)
        const allProducts = await productsPage.getAllProducts();
        console.log('📦 Available products:', allProducts);
        
        // Step 6: Add iPhone to cart
        await productsPage.addProductToCart(testData.productName);
        console.log('🛒 iPhone added to cart');
        
        // Step 7: Verify product was added (check cart count)
        const cartCount = await productsPage.getCartCount();
        expect(cartCount).toBeGreaterThan(0);
        console.log(`🔢 Cart count: ${cartCount}`);
        
        // Step 8: Navigate to cart and verify iPhone is there
        await productsPage.goToCart();
        
        // Step 9: Verify iPhone is in the cart
        const isIphoneInCart = await cartPage.isProductInCart(testData.productName);
        expect(isIphoneInCart).toBeTruthy();
        console.log('✅ iPhone verified in cart');
        
        // Step 10: Get cart items for verification
        const cartItems = await cartPage.getCartItems();
        console.log('🛒 Cart items:', cartItems);
        
        // Additional verification - ensure at least one item contains "IPHONE"
        const iphoneItem = cartItems.find(item => 
            item.title.toLowerCase().includes('iphone')
        );
        expect(iphoneItem).toBeDefined();
        console.log('✅ Test completed successfully!');
    });

    test('Login and browse all products', async ({ page }) => {
        // Step 1: Navigate to login page
        await loginPage.goto();
        
        // Step 2: Perform login
        await loginPage.login(testData.email, testData.password);
        
        // Step 3: Verify login was successful
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
        
        // Step 4: Get all products
        const allProducts = await productsPage.getAllProducts();
        
        // Step 5: Verify we have products
        expect(allProducts.length).toBeGreaterThan(0);
        
        console.log('📦 All available products:');
        allProducts.forEach((product, index) => {
            console.log(`${index + 1}. ${product}`);
        });
        
        // Step 6: Verify specific products exist
        const productNames = allProducts.map(p => p.toLowerCase());
        expect(productNames.some(name => name.includes('iphone'))).toBeTruthy();
        
        console.log('✅ Product browsing test completed successfully!');
    });

    test('Full shopping flow - Login, Add product, Verify cart, Remove product', async ({ page }) => {
        // Step 1: Login
        await loginPage.goto();
        await loginPage.login(testData.email, testData.password);
        expect(await loginPage.isLoginSuccessful()).toBeTruthy();
        
        // Step 2: Add iPhone to cart
        await productsPage.waitForProductsToLoad();
        await productsPage.addProductToCart(testData.productName);
        
        // Step 3: Verify cart count increased
        const cartCount = await productsPage.getCartCount();
        expect(cartCount).toBe(1);
        
        // Step 4: Go to cart and verify item
        await productsPage.goToCart();
        expect(await cartPage.isProductInCart(testData.productName)).toBeTruthy();
        
        // Step 5: Remove item from cart
        await cartPage.removeProductFromCart(testData.productName);
        
        // Step 6: Verify cart is empty or item is removed
        expect(await cartPage.isProductInCart(testData.productName)).toBeFalsy();
        
        console.log('✅ Full shopping flow test completed successfully!');
    });

    test('Invalid login test', async ({ page }) => {
        await loginPage.goto();
        
        // Try login with invalid credentials
        await loginPage.login('invalid@email.com', 'wrongpassword');
        
        // Should show error message and stay on login page
        await expect(page).toHaveURL(/.*login.*/);
        
        // Try to get error message (might timeout if no error shows)
        try {
            const errorMessage = await loginPage.getErrorMessage();
            console.log('Error message:', errorMessage);
        } catch (error) {
            console.log('No error message displayed or different error handling');
        }
        
        console.log('✅ Invalid login test completed');
    });
});
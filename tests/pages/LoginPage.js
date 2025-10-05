class LoginPage {
    constructor(page) {
        this.page = page;
        
        // Locators
        this.emailInput = page.locator('#userEmail');
        this.passwordInput = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
        this.registerLink = page.locator('.text-reset');
        this.errorMessage = page.locator('#toast-container');
        
        // URL
        this.url = 'https://rahulshettyacademy.com/client/#/auth/login';
    }

    async goto() {
        await this.page.goto(this.url);
        await this.page.waitForLoadState('networkidle');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        
        // Wait for navigation after login
        await this.page.waitForURL('**/dashboard/dash');
        await this.page.waitForLoadState('networkidle');
    }

    async isLoginSuccessful() {
        // Check if we're redirected to dashboard
        return this.page.url().includes('/dashboard/dash');
    }

    async getErrorMessage() {
        await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
        return await this.errorMessage.textContent();
    }
}

module.exports = { LoginPage };
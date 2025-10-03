const { test, expect } = require('@playwright/test');

test.describe('Google Search Tests', () => {
  test('should search for Playwright', async ({ page }) => {
    // Navigate to Google
    await page.goto('https://google.com');
    
    // Accept cookies if present (common on Google)
    try {
      await page.getByRole('button', { name: /accept|agree/i }).click({ timeout: 3000 });
    } catch {
      // Cookie banner not present, continue
    }
    
    // Search for Playwright
    await page.fill('[name="q"]', 'Playwright testing');
    await page.press('[name="q"]', 'Enter');
    
    // Wait for results and verify
    await expect(page).toHaveURL(/google\.com\/search/);
    await expect(page.locator('#search')).toBeVisible();
  });

  test('should navigate to different pages', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Verify page title
    await expect(page).toHaveTitle(/Example Domain/);
    
    // Verify main heading
    await expect(page.locator('h1')).toContainText('Example Domain');
  });
});
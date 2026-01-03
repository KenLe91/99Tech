import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { CartPage } from '../../pages/CartPage';
import { testData } from '../../data/test-data';

test.describe('Login and Cart - Regression Tests', () => {
  test('TC-REG-001: Complete user flow - Login, Add to Cart, Verify Cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Login
    await homePage.goto();
    await homePage.clickLoginLink();
    const validUser = testData.validUsers[0];
    await loginPage.login(validUser.username, validUser.password);
    
    // Wait for modal to close and verify welcome message
    await loginPage.waitForModalToClose();
    await homePage.waitForWelcomeMessage(validUser.username);

    // Step 2: Verify login
    const welcomeMessage = await homePage.getWelcomeMessage();
    expect(welcomeMessage).toContain(`Welcome ${validUser.username}`);
    const isLoggedIn = await homePage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();

    // Step 3: Add product to cart
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);

    // Step 4: Verify cart
    await cartPage.goto();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });
});



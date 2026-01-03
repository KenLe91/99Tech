import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { CartPage } from '../../../pages/CartPage';
import { LoginPage } from '../../../pages/LoginPage';
import { testData } from '../../../data/test-data';

test.describe('Cart - Functional Tests', () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
  });

  test('TC-CART-001: Should add product to cart', async ({ page }) => {
    // Add product to cart
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    
    // Handle add to cart alert
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Product added');
      await dialog.accept();
    });
    
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
    // Navigate to cart
    await cartPage.goto();
    
    // Verify product is in cart
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('TC-CART-002: Should display cart page correctly', async () => {
    await cartPage.goto();
    
    // Verify cart elements are visible
    const isPlaceOrderVisible = await cartPage.isPlaceOrderButtonVisible();
    expect(isPlaceOrderVisible).toBeTruthy();
  });

  test('TC-CART-003: Should display product details in cart', async ({ page }) => {
    // Add product
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    
    const productName = await page.locator('.name').textContent();
    
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
    // Go to cart
    await cartPage.goto();
    
    // Verify product name
    const cartProductName = await cartPage.getProductName(0);
    expect(cartProductName).toContain(productName || '');
  });

  test('TC-CART-004: Should calculate total price correctly', async ({ page }) => {
    // Add first product
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
    // Go back and add second product
    await homePage.goto();
    await homePage.clickProductByIndex(1);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
    // Go to cart and verify total
    await cartPage.goto();
    const isTotalCorrect = await cartPage.verifyTotalPrice();
    expect(isTotalCorrect).toBeTruthy();
  });

  test('TC-CART-005: Should navigate to cart from homepage', async () => {
    await homePage.clickCartLink();
    await cartPage.page.waitForURL('**/cart.html**');
    
    const currentUrl = cartPage.page.url();
    expect(currentUrl).toContain('cart.html');
  });
});


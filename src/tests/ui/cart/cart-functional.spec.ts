import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { CartPage } from '../../../pages/CartPage';
import { ProductPage } from '../../../pages/ProductPage';
import { LoginPage } from '../../../pages/LoginPage';
import { testData } from '../../../data/test-data';

test.describe('Cart - Functional Tests', () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let productPage: ProductPage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    productPage = new ProductPage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
  });

  test('TC-CART-001: Should add product to cart', async ({ page }) => {
    // Add product to cart
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    
    // Add to cart using ProductPage method
    await productPage.addToCart();
    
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
    
    // Get product name using ProductPage method
    const productName = await productPage.getProductTitle();
    
    // Add to cart using ProductPage method
    await productPage.addToCart();
    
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
    await productPage.addToCart();
    
    // Go back and add second product
    await homePage.goto();
    await homePage.clickProductByIndex(1);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    await productPage.addToCart();
    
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


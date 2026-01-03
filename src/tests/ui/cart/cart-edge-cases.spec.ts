import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { CartPage } from '../../../pages/CartPage';
import { ProductPage } from '../../../pages/ProductPage';

test.describe('Cart - Edge Cases', () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    productPage = new ProductPage(page);
    await homePage.goto();
  });

  test('TC-CART-EDGE-001: Should handle adding multiple products', async ({ page }) => {
    // Add multiple products
    for (let i = 0; i < 3; i++) {
      await homePage.goto();
      await homePage.clickProductByIndex(i);
      await page.waitForURL('**/prod.html*', { timeout: 10000 });
      
      // Add to cart using ProductPage method
      await productPage.addToCart();
      await page.waitForTimeout(5000);
    }
    
    // Verify all products in cart
    await cartPage.goto();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(3);
  });

  test('TC-CART-EDGE-002: Should handle deleting all products', async ({ page }) => {
    // Add products first
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    await productPage.addToCart();
    
    // Delete all
    await cartPage.goto();
    await cartPage.deleteAllProducts();
    
    const isCartEmpty = await cartPage.isCartEmpty();
    expect(isCartEmpty).toBeTruthy();
  });

  test('TC-CART-EDGE-003: Should maintain cart state after page refresh', async ({ page }) => {
    // Add product
    await homePage.clickProductByIndex(0);
    await page.waitForURL('**/prod.html*', { timeout: 10000 });
    
    // Get product name using ProductPage method
    const productName = await productPage.getProductTitle();
    
    // Add to cart using ProductPage method
    await productPage.addToCart();
    
    // Go to cart
    await cartPage.goto();
    const itemCountBefore = await cartPage.getCartItemCount();
    
    // Refresh page
    await page.reload();
    await page.waitForTimeout(1000);
    
    // Verify cart still has items
    await page.waitForTimeout(10000);
    const itemCountAfter = await cartPage.getCartItemCount();
    expect(itemCountAfter).toBe(itemCountBefore);
  });

  test('TC-CART-EDGE-004: Should handle rapid add/delete operations', async ({ page }) => {
    // Rapidly add and delete
    for (let i = 0; i < 2; i++) {
      await homePage.goto();
      await homePage.clickProductByIndex(0);
      await page.waitForURL('**/prod.html*', { timeout: 10000 });
      
      // Add to cart using ProductPage method
      await productPage.addToCart();
      await page.waitForTimeout(500);
      
      await cartPage.goto();
      await cartPage.deleteProduct(0);
      await page.waitForTimeout(500);
    }
    
    const isCartEmpty = await cartPage.isCartEmpty();
    expect(isCartEmpty).toBeTruthy();
  });

  test('TC-CART-EDGE-005: Should verify total price with multiple items', async ({ page }) => {
    // Add multiple products
    const productsToAdd = 3;
    for (let i = 0; i < productsToAdd; i++) {
      await homePage.goto();
      await homePage.clickProductByIndex(i);
      await page.waitForURL('**/prod.html*', { timeout: 10000 });
      
      // Add to cart using ProductPage method
      await productPage.addToCart();
      await page.waitForTimeout(1000);
    }
    
    // Verify total
    await cartPage.goto();
    const isTotalCorrect = await cartPage.verifyTotalPrice();
    expect(isTotalCorrect).toBeTruthy();
  });
});



import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { CartPage } from '../../../pages/CartPage';

test.describe('Cart - Edge Cases', () => {
  let homePage: HomePage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    await homePage.goto();
  });

  test('TC-CART-EDGE-001: Should handle adding multiple products', async ({ page }) => {
    // Add multiple products
    for (let i = 0; i < 3; i++) {

      await homePage.goto();
      await homePage.clickProductByIndex(i);
      await page.waitForURL('**/prod.html*', { timeout: 10000 });
      
      page.once('dialog', async (dialog) => await dialog.accept());
      await page.click('.btn-success:has-text("Add to cart")');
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
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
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
    const productName = await page.locator('.name').textContent();
    
    page.once('dialog', async (dialog) => await dialog.accept());
    await page.click('.btn-success:has-text("Add to cart")');
    await page.waitForTimeout(1000);
    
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
      page.once('dialog', async (dialog) => await dialog.accept());
      await page.click('.btn-success:has-text("Add to cart")');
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
      page.once('dialog', async (dialog) => await dialog.accept());
      await page.click('.btn-success:has-text("Add to cart")');
      await page.waitForTimeout(1000);
    }
    
    // Verify total
    await cartPage.goto();
    const isTotalCorrect = await cartPage.verifyTotalPrice();
    expect(isTotalCorrect).toBeTruthy();
  });
});



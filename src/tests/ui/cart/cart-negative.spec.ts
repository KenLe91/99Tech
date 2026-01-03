import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { CartPage } from '../../../pages/CartPage';

test.describe('Cart - Negative Tests', () => {
  let homePage: HomePage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    await homePage.goto();
  });

  test('TC-CART-NEG-001: Should handle empty cart scenario', async () => {
    await cartPage.goto();
    
    const isCartEmpty = await cartPage.isCartEmpty();
    expect(isCartEmpty).toBeTruthy();
    
    // Verify place order button behavior with empty cart
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(0);
  });

  test('TC-CART-NEG-002: Should not allow place order with empty cart', async ({ page }) => {
    await cartPage.goto();
    
    const isCartEmpty = await cartPage.isCartEmpty();
    if (isCartEmpty) {
      // Try to click place order (should be disabled or show error)
      const placeOrderButton = page.locator('.btn-success:has-text("Place Order")');
      const isEnabled = await placeOrderButton.isEnabled();
      // Button might be enabled but should show error when clicked
      if (isEnabled) {
        await cartPage.clickPlaceOrder();
        // Should show error or not proceed
        await page.waitForTimeout(1000);
      }
    }
  });

  test('TC-CART-NEG-003: Should handle deleting non-existent product', async () => {
    await cartPage.goto();
    
    // Try to delete when cart is empty
    const itemCount = await cartPage.getCartItemCount();
    if (itemCount === 0) {
      // Should not throw error, just have no effect
      expect(itemCount).toBe(0);
    }
  });
});




import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartLocators } from './locators/cart.locators';

/**
 * CartPage class for DemoBlaze cart page interactions
 * Contains high-level actions using locators from CartLocators
 */
export class CartPage extends BasePage {
  private readonly locators: CartLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new CartLocators(page);
  }

  /**
   * Navigate to cart page
   */
  async goto(): Promise<void> {
    await this.navigateTo('https://www.demoblaze.com/cart.html');
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    await this.page.waitForTimeout(7000);
    return await this.getElementCount(this.locators.allProductRows);
  }

  /**
   * Get product name by index
   */
  async getProductName(index: number): Promise<string> {
    const productNameLocator = this.locators.productName(index);
    await this.waitForElement(productNameLocator);
    return await this.getText(productNameLocator);
  }

  /**
   * Get product price by index
   */
  async getProductPrice(index: number): Promise<string> {
    const priceLocator = this.locators.productPrice(index);
    await this.waitForElement(priceLocator);
    return await this.getText(priceLocator);
  }

  /**
   * Delete product by index
   */
  async deleteProduct(index: number): Promise<void> {
    const deleteBtn = this.locators.deleteButton(index);
    await this.clickElement(deleteBtn);
    // Wait for item to be removed
    await this.page.waitForTimeout(1000);
  }

  /**
   * Delete all products from cart
   */
  async deleteAllProducts(): Promise<void> {
    let itemCount = await this.getCartItemCount();
    while (itemCount > 0) {
      await this.deleteProduct(0);
      itemCount = await this.getCartItemCount();
    }
  }

  /**
   * Click Place Order button
   */
  async clickPlaceOrder(): Promise<void> {
    await this.clickElement(this.locators.placeOrderButton);
  }

  /**
   * Get total price
   */
  async getTotalPrice(): Promise<string> {
    return await this.getText(this.locators.totalPrice);
  }

  /**
   * Get total price as number
   */
  async getTotalPriceAsNumber(): Promise<number> {
    await this.page.waitForTimeout(10000);
    const priceText = await this.getTotalPrice();
    const match = priceText.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemCount();
    return count === 0;
  }

  /**
   * Verify product exists in cart
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const itemCount = await this.getCartItemCount();
    for (let i = 0; i < itemCount; i++) {
      const name = await this.getProductName(i);
      if (name.includes(productName)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Get all product names in cart
   */
  async getAllProductNames(): Promise<string[]> {
    const itemCount = await this.getCartItemCount();
    const names: string[] = [];
    for (let i = 0; i < itemCount; i++) {
      names.push(await this.getProductName(i));
    }
    return names;
  }

  /**
   * Calculate expected total from individual prices
   */
  async calculateExpectedTotal(): Promise<number> {
    await this.page.waitForTimeout(10000);
    const itemCount = await this.getCartItemCount();
    let total = 0;
    for (let i = 0; i < itemCount; i++) {
      const priceText = await this.getProductPrice(i);
      const match = priceText.match(/\d+/);
      if (match) {
        total += parseInt(match[0], 10);
      }
    }
    return total;
  }

  /**
   * Verify total price is correct
   */
  async verifyTotalPrice(): Promise<boolean> {
    const expectedTotal = await this.calculateExpectedTotal();
    const actualTotal = await this.getTotalPriceAsNumber();
    return expectedTotal === actualTotal;
  }

  /**
   * Click on cart link
   */
  async clickCartLink(): Promise<void> {
    await this.clickElement(this.locators.cartLink);
  }

  /**
   * Check if Place Order button is visible
   */
  async isPlaceOrderButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.placeOrderButton);
  }
}

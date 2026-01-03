import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductLocators } from './locators/product.locators';

/**
 * ProductPage class for DemoBlaze product detail page interactions
 * Contains high-level actions using locators from ProductLocators
 */
export class ProductPage extends BasePage {
  private readonly locators: ProductLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new ProductLocators(page);
  }

  /**
   * Get product title
   */
  async getProductTitle(): Promise<string> {
    return await this.getText(this.locators.productTitle);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.locators.productPrice);
  }

  /**
   * Get product description
   */
  async getProductDescription(): Promise<string> {
    return await this.getText(this.locators.productDescription);
  }

  /**
   * Click Add to Cart button
   */
  async clickAddToCart(): Promise<void> {
    await this.clickElement(this.locators.addToCartButton);
  }

  /**
   * Add product to cart and handle alert
   */
  async addToCart(): Promise<void> {
    // Set up alert handler before clicking
    this.page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Product added');
      await dialog.accept();
    });
    await this.clickAddToCart();
    // Wait a bit for alert to appear
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click Home link
   */
  async clickHomeLink(): Promise<void> {
    await this.clickElement(this.locators.homeLink);
  }
}

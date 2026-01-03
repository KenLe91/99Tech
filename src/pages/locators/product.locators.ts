import { Page, Locator } from '@playwright/test';

/**
 * Product page locators
 * Contains all locators for the product detail page
 */
export class ProductLocators {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Product details
  get productTitle(): Locator {
    return this.page.locator('.name');
  }

  get productPrice(): Locator {
    return this.page.locator('.price-container');
  }

  get productDescription(): Locator {
    return this.page.locator('#more-information');
  }

  // Buttons
  get addToCartButton(): Locator {
    return this.page.locator('.btn-success');
  }

  get addToCartButtonByRole(): Locator {
    return this.page.getByRole('button', { name: 'Add to cart' });
  }

  // Navigation
  get homeLink(): Locator {
    return this.page.locator('.nav-link[href="index.html"]');
  }
}




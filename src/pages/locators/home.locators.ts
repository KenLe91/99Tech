import { Page, Locator } from '@playwright/test';

/**
 * Home page locators
 * Contains all locators for the homepage
 */
export class HomeLocators {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigation links
  get loginLink(): Locator {
    return this.page.locator('#login2');
  }

  get signUpLink(): Locator {
    return this.page.locator('#signin2');
  }

  get cartLink(): Locator {
    return this.page.locator('#cartur');
  }

  get homeLink(): Locator {
    return this.page.locator('.nav-link[href="index.html"]');
  }

  // User info
  get welcomeUser(): Locator {
    return this.page.locator('#nameofuser');
  }

  get logoutLink(): Locator {
    return this.page.locator('#logout2');
  }

  // Product elements
  get productCards(): Locator {
    return this.page.locator('.hrefch');
  }

  get productTitles(): Locator {
    return this.page.locator('.card-title');
  }

  // Dynamic product locators
  productCard(index: number): Locator {
    return this.productCards.nth(index);
  }

  productTitle(index: number): Locator {
    return this.productTitles.nth(index);
  }

  // Alternative using getBy methods
  getByProductName(productName: string): Locator {
    return this.page.getByText(productName).first();
  }
}




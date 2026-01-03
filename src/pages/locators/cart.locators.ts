import { Page, Locator } from '@playwright/test';

/**
 * Cart page locators
 * Contains all locators for the cart page
 */
export class CartLocators {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Main cart elements
  get cartTable(): Locator {
    return this.page.locator('#tbodyid');
  }

  get totalPrice(): Locator {
    return this.page.locator('#totalp');
  }

  // Navigation
  get cartLink(): Locator {
    return this.page.locator('#cartur');
  }

  // Buttons
  get placeOrderButton(): Locator {
    return this.page.getByRole('button', { name: 'Place Order' });
  }

  // tbody
  get cartTableBody(): Locator{
    return this.page.locator('#tbodyid')
  }
  // Product row locators (dynamic)
  productRow(index: number): Locator {
    return this.cartTable.locator('tr').nth(index);
  }

  productName(index: number): Locator {
    return this.productRow(index).locator('td:nth-child(2)');
  }

  productPrice(index: number): Locator {
    return this.productRow(index).locator('td:nth-child(3)');
  }

  deleteButton(index: number): Locator {
    return this.productRow(index).getByRole('link', { name: 'Delete' });
  }

  // Alternative using getBy methods
  deleteButtonByText(index: number): Locator {
    return this.productRow(index).getByText('Delete');
  }

  // Get all product rows
  get allProductRows(): Locator {
    return this.cartTable.locator('tr.success');
  }
}




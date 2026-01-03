import { Page, Locator } from '@playwright/test';

/**
 * Login page locators
 * Contains all locators for the login modal
 */
export class LoginLocators {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Modal locators
  get modal(): Locator {
    return this.page.locator('#logInModal');
  }

  get modalTitle(): Locator {
    return this.page.locator('#logInModalLabel');
  }

  // Input fields
  get usernameInput(): Locator {
    return this.page.locator('#loginusername');
  }

  get passwordInput(): Locator {
    return this.page.locator('#loginpassword');
  }

  // Buttons
  get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Log in' });
  }

  get closeButton(): Locator {
    return this.page.locator('button[data-dismiss="modal"]').filter({ hasText: 'Close' });
  }

  // Alternative locators using getBy methods
  get loginButtonByText(): Locator {
    return this.page.getByText('Log in');
  }

  get closeButtonByRole(): Locator {
    return this.page.getByRole('button', { name: 'Close' });
  }
}


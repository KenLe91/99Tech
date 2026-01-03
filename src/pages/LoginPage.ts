import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginLocators } from './locators/login.locators';

/**
 * LoginPage class for DemoBlaze login modal interactions
 * Contains high-level actions using locators from LoginLocators
 */
export class LoginPage extends BasePage {
  private readonly locators: LoginLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new LoginLocators(page);
  }

  /**
   * Wait for login modal to be visible
   */
  async waitForModal(): Promise<void> {
    await this.waitForElement(this.locators.modalTitle);
  }

  /**
   * Fill username
   */
  async fillUsername(username: string): Promise<void> {
    await this.fillInput(this.locators.usernameInput, username);
  }

  /**
   * Fill password
   */
  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.locators.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.locators.loginButton);
  }

  /**
   * Click close button
   */
  async clickCloseButton(): Promise<void> {
    await this.clickElement(this.locators.closeButton);
  }

  /**
   * Perform complete login action
   */
  async login(username: string, password: string): Promise<void> {
    await this.waitForModal();
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Perform login and wait for welcome message to appear
   * @param username - Username to login with
   * @param password - Password to login with
   * @param homePage - HomePage instance to verify welcome message
   */
  async loginAndVerify(username: string, password: string, homePage: any): Promise<void> {
    await this.login(username, password);
    // Wait for modal to close
    await this.waitForModalToClose();
    // Wait for welcome message to appear
    await homePage.waitForWelcomeMessage(username);
  }

  /**
   * Wait for login modal to close
   */
  async waitForModalToClose(): Promise<void> {
    await this.locators.modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }

  /**
   * Check if modal is visible
   */
  async isModalVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.modalTitle);
  }

  /**
   * Check if modal is closed
   */
  async isModalClosed(): Promise<boolean> {
    try {
      await this.locators.modal.waitFor({ state: 'hidden', timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get username input value
   */
  async getUsernameValue(): Promise<string> {
    return await this.getAttribute(this.locators.usernameInput, 'value') || '';
  }

  /**
   * Get password input value (should be empty for security)
   */
  async getPasswordValue(): Promise<string> {
    return await this.getAttribute(this.locators.passwordInput, 'value') || '';
  }

  /**
   * Clear username field
   */
  async clearUsername(): Promise<void> {
    await this.clearAndFill(this.locators.usernameInput, '');
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.clearAndFill(this.locators.passwordInput, '');
  }

  /**
   * Verify login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.locators.loginButton.isEnabled();
  }

  /**
   * Handle login alert (success or error)
   */
  async handleLoginAlert(): Promise<string> {
    return await this.acceptAlert();
  }

  /**
   * Handle login alert if present
   * Returns alert message or null if no alert appears
   */
  async handleLoginAlertIfPresent(): Promise<string | null> {
    return await this.acceptAlertIfPresent();
  }

  // Dialog message checking methods are available from BasePage:
  // - getDialogMessage()
  // - checkDialogMessageContains(expectedText)
  // - verifyDialogMessage(expectedText)
  // - waitForDialogAndAccept(expectedText?)
  // - waitForDialogAndDismiss(expectedText?)
}

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomeLocators } from './locators/home.locators';

/**
 * HomePage class for DemoBlaze homepage interactions
 * Contains high-level actions using locators from HomeLocators
 */
export class HomePage extends BasePage {
  private readonly locators: HomeLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new HomeLocators(page);
  }

  /**
   * Navigate to DemoBlaze homepage
   */
  async goto(): Promise<void> {
    await this.navigateTo('https://www.demoblaze.com/');
  }

  /**
   * Click on Login link
   */
  async clickLoginLink(): Promise<void> {
    await this.clickElement(this.locators.loginLink);
  }

  /**
   * Click on Sign Up link
   */
  async clickSignUpLink(): Promise<void> {
    await this.clickElement(this.locators.signUpLink);
  }

  /**
   * Click on Cart link
   */
  async clickCartLink(): Promise<void> {
    await this.clickElement(this.locators.cartLink);
  }

  /**
   * Click on Logout link
   */
  async clickLogoutLink(): Promise<void> {
    await this.clickElement(this.locators.logoutLink);
  }

  /**
   * Check if user is logged in
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.isElementVisible(this.locators.welcomeUser);
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    if (await this.isUserLoggedIn()) {
      return await this.getText(this.locators.welcomeUser);
    }
    return '';
  }

  /**
   * Verify welcome message contains username
   * @param username - Username to verify in welcome message
   * @returns Boolean indicating if welcome message contains the username
   */
  async verifyWelcomeMessage(username: string): Promise<boolean> {
    await this.page.waitForTimeout(1000); // Wait for welcome message to appear
    const welcomeMessage = await this.getWelcomeMessage();
    const expectedMessage = `Welcome ${username}`;
    return welcomeMessage.includes(expectedMessage);
  }

  /**
   * Wait for welcome message to appear with username
   * @param username - Username to wait for in welcome message
   * @param timeout - Maximum time to wait in milliseconds
   */
  async waitForWelcomeMessage(username: string, timeout: number = 30000): Promise<void> {
    const expectedText = `Welcome ${username}`;
    await this.locators.welcomeUser.waitFor({ 
      state: 'visible', 
      timeout 
    });
    // Verify the text contains the expected message
    const welcomeText = await this.getText(this.locators.welcomeUser);
    if (!welcomeText.includes(expectedText)) {
      throw new Error(`Welcome message does not contain "${expectedText}". Actual: "${welcomeText}"`);
    }
  }

  /**
   * Click on a product by index
   */
  async clickProductByIndex(index: number): Promise<void> {
    const product = this.locators.productCard(index);
    await this.waitForElement(product);
    await this.clickElement(product);
  }

  /**
   * Click on a product by name
   */
  async clickProductByName(productName: string): Promise<void> {
    const product = this.locators.getByProductName(productName);
    await this.waitForElement(product);
    await this.clickElement(product);
  }

  /**
   * Click on Home link
   */
  async clickHomeLink(): Promise<void> {
    await this.clickElement(this.locators.homeLink);
  }

  /**
   * Check if login link is visible
   */
  async isLoginLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.loginLink);
  }
}

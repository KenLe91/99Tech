import { Page, Locator } from '@playwright/test';

/**
 * BasePage class containing common methods with error handling
 * Wraps Playwright actions with comprehensive error handling and logging
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Wait for element to be visible, clickable, and active
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Locator object
   * @throws Error if element is not ready within timeout
   */
  async waitForElement(locator: Locator, timeout: number = 30000): Promise<Locator> {
    try {
      // Wait for element to be visible
      await locator.waitFor({ state: 'visible', timeout });
      
      // Wait for element to be attached and stable
      await locator.waitFor({ state: 'attached', timeout });
      
      // Check if element is enabled (active)
      const isEnabled = await locator.isEnabled();
      if (!isEnabled) {
        throw new Error('Element is not enabled (active)');
      }
      
      // Scroll element into view to ensure it's clickable
      await locator.scrollIntoViewIfNeeded();
      
      // Wait a bit for any animations or transitions
      await this.page.waitForTimeout(100);
      
      // Verify element is still visible after scroll
      await locator.waitFor({ state: 'visible', timeout: 1000 });
      
      return locator;
    } catch (error) {
      throw new Error(`Element not ready (visible, clickable, active) within ${timeout}ms: ${error}`);
    }
  }

  /**
   * Click on element after waiting for it to be ready
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   * @throws Error if click fails
   */
  async clickElement(locator: Locator, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.click();
    } catch (error) {
      throw new Error(`Failed to click element: ${error}`);
    }
  }

  /**
   * Fill input field with text
   * @param locator - Locator object
   * @param text - Text to fill
   * @param timeout - Maximum time to wait in milliseconds
   * @throws Error if fill fails
   */
  async fillInput(locator: Locator, text: string, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.fill(text);
    } catch (error) {
      throw new Error(`Failed to fill input with text "${text}": ${error}`);
    }
  }

  /**
   * Clear and fill input field
   * @param locator - Locator object
   * @param text - Text to fill
   * @param timeout - Maximum time to wait in milliseconds
   * @throws Error if clear/fill fails
   */
  async clearAndFill(locator: Locator, text: string, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.clear();
      await locator.fill(text);
    } catch (error) {
      throw new Error(`Failed to clear and fill input with text "${text}": ${error}`);
    }
  }

  /**
   * Get text content of element
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Text content as string
   * @throws Error if element not found
   */
  async getText(locator: Locator, timeout: number = 30000): Promise<string> {
    try {
      await this.waitForElement(locator, timeout);
      return await locator.textContent() || '';
    } catch (error) {
      throw new Error(`Failed to get text from element: ${error}`);
    }
  }

  /**
   * Check if element is visible
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Boolean indicating visibility
   */
  async isElementVisible(locator: Locator, timeout: number = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait and get attribute of element
   * @param locator - Locator object
   * @param attribute - Attribute name to retrieve
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Attribute value or null
   */
  async getAttribute(locator: Locator, attribute: string, timeout: number = 30000): Promise<string | null> {
    try {
      await this.waitForElement(locator, timeout);
      return await locator.getAttribute(attribute);
    } catch (error) {
      throw new Error(`Failed to get attribute "${attribute}": ${error}`);
    }
  }

  /**
   * Navigate to URL with error handling
   * Waits for #nava element to appear after navigation
   * @param url - URL to navigate to
   * @throws Error if navigation fails
   */
  async navigateTo(url: string): Promise<void> {
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await this.page.locator('#nava').waitFor({ state: 'visible', timeout: 30000 });
    } catch (error) {
      throw new Error(`Failed to navigate to ${url}: ${error}`);
    }
  }

  /**
   * Wait for URL to change
   * @param url - URL pattern to wait for
   * @param timeout - Maximum time to wait in milliseconds
   * @throws Error if URL doesn't change within timeout
   */
  async waitForURL(url: string | RegExp, timeout: number = 30000): Promise<void> {
    try {
      await this.page.waitForURL(url, { timeout });
    } catch (error) {
      throw new Error(`URL did not change to ${url} within ${timeout}ms: ${error}`);
    }
  }

  /**
   * Scroll to element
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   */
  async scrollToElement(locator: Locator, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.scrollIntoViewIfNeeded();
    } catch (error) {
      throw new Error(`Failed to scroll to element: ${error}`);
    }
  }

  /**
   * Wait for element to disappear
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   */
  async waitForElementToDisappear(locator: Locator, timeout: number = 30000): Promise<void> {
    try {
      await locator.waitFor({ state: 'hidden', timeout });
    } catch (error) {
      throw new Error(`Element did not disappear within ${timeout}ms: ${error}`);
    }
  }

  /**
   * Hover over element
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   */
  async hoverElement(locator: Locator, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.hover();
    } catch (error) {
      throw new Error(`Failed to hover over element: ${error}`);
    }
  }

  /**
   * Check if checkbox/radio is checked
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Boolean indicating checked state
   */
  async isChecked(locator: Locator, timeout: number = 30000): Promise<boolean> {
    try {
      await this.waitForElement(locator, timeout);
      return await locator.isChecked();
    } catch (error) {
      throw new Error(`Failed to check if element is checked: ${error}`);
    }
  }

  /**
   * Check checkbox/radio
   * @param locator - Locator object
   * @param timeout - Maximum time to wait in milliseconds
   */
  async checkElement(locator: Locator, timeout: number = 30000): Promise<void> {
    try {
      await this.waitForElement(locator, timeout);
      await locator.check();
    } catch (error) {
      throw new Error(`Failed to check element: ${error}`);
    }
  }

  /**
   * Get count of elements matching locator
   * @param locator - Locator object
   * @returns Number of elements
   */
  async getElementCount(locator: Locator): Promise<number> {
    try {
      return await locator.count();
    } catch (error) {
      throw new Error(`Failed to get element count: ${error}`);
    }
  }

  /**
   * Wait for alert and accept it
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Alert message
   * @throws Error if alert doesn't appear
   */
  async acceptAlert(timeout: number = 7000): Promise<string> {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Alert did not appear within ${timeout}ms`));
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
  }

  /**
   * Wait for alert and accept it, or return null if no alert appears
   * Useful when HTML5 validation might prevent form submission
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Alert message or null if no alert appears
   */
  async acceptAlertIfPresent(timeout: number = 7000): Promise<string | null> {
    return new Promise((resolve) => {
      const timeoutId = setTimeout(() => {
        resolve(null); // No alert appeared, return null instead of throwing
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
  }

  /**
   * Wait for alert and dismiss it
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Alert message
   * @throws Error if alert doesn't appear
   */
  async dismissAlert(timeout: number = 5000): Promise<string> {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Alert did not appear within ${timeout}ms`));
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        await dialog.dismiss();
        resolve(message);
      });
    });
  }

  /**
   * Wait for dialog and get the message without accepting/dismissing
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Dialog message
   * @throws Error if dialog doesn't appear
   */
  async getDialogMessage(timeout: number = 5000): Promise<string> {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Dialog did not appear within ${timeout}ms`));
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        // Don't accept or dismiss - just get the message
        resolve(message);
      });
    });
  }

  /**
   * Check if dialog message contains expected text
   * @param expectedText - Text to check for in dialog message
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Boolean indicating if message contains expected text
   */
  async checkDialogMessageContains(expectedText: string, timeout: number = 5000): Promise<boolean> {
    try {
      const message = await this.getDialogMessage(timeout);
      return message.includes(expectedText);
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify dialog message matches expected text exactly
   * @param expectedText - Expected dialog message
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Boolean indicating if message matches exactly
   */
  async verifyDialogMessage(expectedText: string, timeout: number = 5000): Promise<boolean> {
    try {
      const message = await this.getDialogMessage(timeout);
      return message === expectedText;
    } catch (error) {
      return false;
    }
  }

  /**
   * Wait for dialog, check message, and accept it
   * @param expectedText - Expected text in dialog message (optional)
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Dialog message
   * @throws Error if dialog doesn't appear or message doesn't match (if expectedText provided)
   */
  async waitForDialogAndAccept(expectedText?: string, timeout: number = 5000): Promise<string> {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Dialog did not appear within ${timeout}ms`));
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        
        if (expectedText && !message.includes(expectedText)) {
          await dialog.dismiss();
          reject(new Error(`Dialog message does not contain expected text. Expected: "${expectedText}", Actual: "${message}"`));
          return;
        }
        
        await dialog.accept();
        resolve(message);
      });
    });
  }

  /**
   * Wait for dialog, check message, and dismiss it
   * @param expectedText - Expected text in dialog message (optional)
   * @param timeout - Maximum time to wait in milliseconds
   * @returns Dialog message
   * @throws Error if dialog doesn't appear or message doesn't match (if expectedText provided)
   */
  async waitForDialogAndDismiss(expectedText?: string, timeout: number = 5000): Promise<string> {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Dialog did not appear within ${timeout}ms`));
      }, timeout);

      this.page.once('dialog', async (dialog) => {
        clearTimeout(timeoutId);
        const message = dialog.message();
        
        if (expectedText && !message.includes(expectedText)) {
          await dialog.dismiss();
          reject(new Error(`Dialog message does not contain expected text. Expected: "${expectedText}", Actual: "${message}"`));
          return;
        }
        
        await dialog.dismiss();
        resolve(message);
      });
    });
  }
}

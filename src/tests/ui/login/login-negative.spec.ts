import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { LoginPage } from '../../../pages/LoginPage';
import { testData } from '../../../data/test-data';

test.describe('Login - Negative Tests', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
  });

  test('TC-LOGIN-NEG-001: Should fail login with invalid username', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const invalidUser = testData.invalidUsers[0];
    await loginPage.login(invalidUser.username, invalidUser.password);
    
    const alertMessage = await loginPage.handleLoginAlert();
    const lowerMessage = alertMessage.toLowerCase();
    expect(
      lowerMessage.includes('wrong password') || 
      lowerMessage.includes('user does not exist')
    ).toBeTruthy();
  });

  test('TC-LOGIN-NEG-002: Should fail login with invalid password', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const invalidUser = testData.invalidUsers[1];
    await loginPage.login(invalidUser.username, invalidUser.password);
    
    const alertMessage = await loginPage.handleLoginAlert();
    expect(alertMessage.toLowerCase()).toContain('wrong password');
  });

  test('TC-LOGIN-NEG-003: Should fail login with empty username', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[0];
    await loginPage.fillPassword(edgeCaseUser.password);
    await loginPage.clickLoginButton();
    
    // Check for alert message
    const alertMessage = await loginPage.handleLoginAlertIfPresent();
    if (alertMessage) {
      const lowerMessage = alertMessage.toLowerCase();
      expect(
        lowerMessage.includes('Please fill out Username and Password') ||
        lowerMessage.includes('fill')
      ).toBeTruthy();
    } else {
      // If no alert, verify modal is still open (form didn't submit)
      const isModalStillOpen = await loginPage.isModalVisible();
      expect(isModalStillOpen).toBeTruthy();
    }
  });

  test('TC-LOGIN-NEG-004: Should fail login with empty password', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[1];
    await loginPage.fillUsername(edgeCaseUser.username);
    await loginPage.clickLoginButton();
    
    // Check for alert message
    const alertMessage = await loginPage.handleLoginAlertIfPresent();
    if (alertMessage) {
      const lowerMessage = alertMessage.toLowerCase();
      expect(
        lowerMessage.includes('Please fill out Username and Password') ||
        lowerMessage.includes('fill')
      ).toBeTruthy();
    } else {
      // If no alert, verify modal is still open (form didn't submit)
      const isModalStillOpen = await loginPage.isModalVisible();
      expect(isModalStillOpen).toBeTruthy();
    }
  });

  test('TC-LOGIN-NEG-005: Should fail login with both fields empty', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    await loginPage.clickLoginButton();
    
    // Check for alert message
    const alertMessage = await loginPage.handleLoginAlertIfPresent();
    if (alertMessage) {
      const lowerMessage = alertMessage.toLowerCase();
      expect(
        lowerMessage.includes('Please fill out Username and Password') ||
        lowerMessage.includes('fill')
      ).toBeTruthy();
    } else {
      // If no alert, verify modal is still open (form didn't submit)
      const isModalStillOpen = await loginPage.isModalVisible();
      expect(isModalStillOpen).toBeTruthy();
    }
  });

  test('TC-LOGIN-NEG-006: Should fail login with non-existent user', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const invalidUser = testData.invalidUsers[2];
    await loginPage.login(invalidUser.username, invalidUser.password);
    
    const alertMessage = await loginPage.handleLoginAlert();
    const lowerMessage = alertMessage.toLowerCase();
    expect(
      lowerMessage.includes('user does not exist') || 
      lowerMessage.includes('wrong password')
    ).toBeTruthy();
  });
});


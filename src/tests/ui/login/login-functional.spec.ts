import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { LoginPage } from '../../../pages/LoginPage';
import { testData } from '../../../data/test-data';

test.describe('Login - Functional Tests', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
  });

  test('TC-LOGIN-001: Should successfully login with valid credentials', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const validUser = testData.validUsers[0];
    await loginPage.login(validUser.username, validUser.password);
    
    // Wait for modal to close and verify welcome message appears
    await loginPage.waitForModalToClose();
    await homePage.waitForWelcomeMessage(validUser.username);
    
    // Verify welcome message contains username
    const welcomeMessage = await homePage.getWelcomeMessage();
    expect(welcomeMessage).toContain(`Welcome ${validUser.username}`);
    
    // Verify user is logged in
    const isLoggedIn = await homePage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test('TC-LOGIN-002: Should display login modal when clicking login link', async () => {
    await homePage.clickLoginLink();
    const isModalVisible = await loginPage.isModalVisible();
    expect(isModalVisible).toBeTruthy();
  });
});



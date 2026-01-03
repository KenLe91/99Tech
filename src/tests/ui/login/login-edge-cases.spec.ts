import { test, expect } from '@playwright/test';
import { HomePage } from '../../../pages/HomePage';
import { LoginPage } from '../../../pages/LoginPage';
import { testData } from '../../../data/test-data';

test.describe('Login - Edge Cases', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
  });

  test('TC-LOGIN-EDGE-001: Should handle very long username', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[3];
    await loginPage.fillUsername(edgeCaseUser.username);
    await loginPage.fillPassword(edgeCaseUser.password);
    await loginPage.clickLoginButton();
    
    // Should either accept or show appropriate error
    const alertMessage = await loginPage.handleLoginAlert();
    expect(alertMessage).toBeTruthy();
  });

  test('TC-LOGIN-EDGE-002: Should handle very long password', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[4];
    await loginPage.fillUsername(edgeCaseUser.username);
    await loginPage.fillPassword(edgeCaseUser.password);
    await loginPage.clickLoginButton();
    
    const alertMessage = await loginPage.handleLoginAlert();
    expect(alertMessage).toBeTruthy();
  });

  test('TC-LOGIN-EDGE-003: Should handle special characters in username', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[5];
    await loginPage.fillUsername(edgeCaseUser.username);
    await loginPage.fillPassword(edgeCaseUser.password);
    await loginPage.clickLoginButton();
    
    const alertMessage = await loginPage.handleLoginAlert();
    expect(alertMessage).toBeTruthy();
  });

  test('TC-LOGIN-EDGE-004: Should handle special characters in password', async ({ page }) => {
    await homePage.clickLoginLink();
    await loginPage.waitForModal();
    
    const edgeCaseUser = testData.edgeCaseUsers[6];
    await loginPage.fillUsername(edgeCaseUser.username);
    await loginPage.fillPassword(edgeCaseUser.password);
    await loginPage.clickLoginButton();
    
    const alertMessage = await loginPage.handleLoginAlert();
    expect(alertMessage).toBeTruthy();
  });
});




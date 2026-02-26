import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { TodoMVCPage } from '../pages/TodoMVCPage.js';
import { Logger } from '../utils/logger.js';

/**
 * Define custom fixtures with Page Objects
 */
export const test = base.extend({
  /**
   * HomePage fixture
   */
  homePage: async ({ page }, use) => {
    Logger.info('Initializing HomePage');
    const homePage = new HomePage(page);
    await use(homePage);
  },

  /**
   * LoginPage fixture
   */
  loginPage: async ({ page }, use) => {
    Logger.info('Initializing LoginPage');
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * TodoMVCPage fixture
   */
  todoPage: async ({ page }, use) => {
    Logger.info('Initializing TodoMVCPage');
    const todoPage = new TodoMVCPage(page);
    await use(todoPage);
  },

  /**
   * Authenticated user fixture
   */
  authenticatedPage: async ({ page, loginPage }, use) => {
    Logger.info('Setting up authenticated session');
    await loginPage.navigateToLogin();
    // Perform login
    // await loginPage.login('test@example.com', 'Test@1234');
    await use(page);
  },
});

export { expect };

import { BasePage } from './BasePage.js';

/**
 * LoginPage
 * Page Object Model for the Login page
 */
export class LoginPage extends BasePage {
  // Selectors
  get emailInput() {
    return 'input[type="email"]';
  }

  get passwordInput() {
    return 'input[type="password"]';
  }

  get loginButton() {
    return 'button:has-text("Login")';
  }

  get errorMessage() {
    return '[role="alert"]';
  }

  get rememberMeCheckbox() {
    return 'input[type="checkbox"]';
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.goto('/login');
  }

  /**
   * Login with credentials
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded() {
    await this.waitForElement(this.loginButton);
  }

  /**
   * Get error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    return this.getText(this.errorMessage);
  }

  /**
   * Check if error message is visible
   * @returns {Promise<boolean>}
   */
  async isErrorMessageVisible() {
    return this.isVisible(this.errorMessage);
  }
}

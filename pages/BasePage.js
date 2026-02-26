/**
 * BasePage
 * Base Page Object containing common elements and methods
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   * @param {string} path - URL path to navigate to
   */
  async goto(path = '/') {
    await this.page.goto(path);
  }

  /**
   * Get page title
   * @returns {Promise<string>}
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  /**
   * Wait for element to be visible
   * @param {string} selector
   */
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }

  /**
   * Click on element
   * @param {string} selector
   */
  async click(selector) {
    await this.page.click(selector);
  }

  /**
   * Fill input field
   * @param {string} selector
   * @param {string} text
   */
  async fill(selector, text) {
    await this.page.fill(selector, text);
  }

  /**
   * Get text from element
   * @param {string} selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    return this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   * @param {string} selector
   * @returns {Promise<boolean>}
   */
  async isVisible(selector) {
    return this.page.isVisible(selector);
  }
}

import { BasePage } from './BasePage.js';

/**
 * HomePage
 * Page Object Model for the Home page
 */
export class HomePage extends BasePage {
  // Selectors
  get logo() {
    return 'a[href="/"]';
  }

  get searchInput() {
    return 'input[placeholder="Search"]';
  }

  get searchButton() {
    return 'button[type="submit"]';
  }

  get navigationMenu() {
    return 'nav[class="navbar"]';
  }

  /**
   * Navigate to home page
   */
  async navigateToHome() {
    await this.goto('/');
  }

  /**
   * Search for a term
   * @param {string} searchTerm
   */
  async search(searchTerm) {
    await this.fill(this.searchInput, searchTerm);
    await this.click(this.searchButton);
    await this.waitForNavigation();
  }

  /**
   * Verify home page is loaded
   */
  async verifyHomePageLoaded() {
    await this.waitForElement(this.logo);
  }
}

import { BasePage } from './BasePage.js';

/**
 * TodoMVCPage
 * Page Object Model for TodoMVC React application
 */
export class TodoMVCPage extends BasePage {
  // Selectors
  get newTodoInput() {
    return '.new-todo';
  }

  get todoList() {
    return '.todo-list';
  }

  get todoItems() {
    return '.todo-list li';
  }

  get destroyButton() {
    return '.destroy';
  }

  get toggleCheckbox() {
    return '.toggle';
  }

  get todoLabel() {
    return 'label';
  }

  get editInput() {
    return '.edit';
  }

  get filterLinks() {
    return '.filters a';
  }

  get allFilterLink() {
    return '.filters a[href="#/"]';
  }

  get activeFilterLink() {
    return '.filters a[href="#/active"]';
  }

  get completedFilterLink() {
    return '.filters a[href="#/completed"]';
  }

  get clearCompletedButton() {
    return 'button.clear-completed';
  }

  get todoCount() {
    return '.todo-count';
  }

  get toggleAll() {
    return '.toggle-all';
  }

  /**
   * Navigate to TodoMVC home page
   */
  async navigateToTodoMVC() {
    await this.goto('/');
  }

  /**
   * Add a new todo
   * @param {string} todoText
   */
  async addTodo(todoText) {
    await this.fill(this.newTodoInput, todoText);
    await this.page.press(this.newTodoInput, 'Enter');
  }

  /**
   * Get all todo items as array
   * @returns {Promise<Array>}
   */
  async getTodoItems() {
    return this.page.locator(this.todoItems).all();
  }

  /**
   * Get todo count
   * @returns {Promise<number>}
   */
  async getTodoCount() {
    const items = await this.getTodoItems();
    return items.length;
  }

  /**
   * Get todo text by index
   * @param {number} index
   * @returns {Promise<string>}
   */
  async getTodoText(index) {
    const items = await this.getTodoItems();
    if (index >= items.length) return null;
    return items[index].locator(this.todoLabel).textContent();
  }

  /**
   * Complete a todo by index
   * @param {number} index
   */
  async completeTodo(index) {
    const items = await this.getTodoItems();
    if (index >= items.length) return;
    await items[index].locator(this.toggleCheckbox).click();
  }

  /**
   * Delete a todo by index
   * @param {number} index
   */
  async deleteTodo(index) {
    const items = await this.getTodoItems();
    if (index >= items.length) return;
    // Hover to reveal the destroy button
    await items[index].hover();
    await items[index].locator(this.destroyButton).click();
  }

  /**
   * Edit a todo by index
   * @param {number} index
   * @param {string} newText
   */
  async editTodo(index, newText) {
    const items = await this.getTodoItems();
    if (index >= items.length) return;

    // Double-click to enter edit mode
    const label = items[index].locator(this.todoLabel);
    await label.dblclick();

    // Fill the new text
    const input = items[index].locator(this.editInput);
    await input.fill('');
    await input.type(newText);
    await input.press('Enter');
  }

  /**
   * Filter todos by status
   * @param {string} status - 'all', 'active', or 'completed'
   */
  async filterTodos(status) {
    let filterLink;
    if (status === 'all') {
      filterLink = this.allFilterLink;
    } else if (status === 'active') {
      filterLink = this.activeFilterLink;
    } else if (status === 'completed') {
      filterLink = this.completedFilterLink;
    }
    await this.click(filterLink);
  }

  /**
   * Check if todo is completed by index
   * @param {number} index
   * @returns {Promise<boolean>}
   */
  async isTodoCompleted(index) {
    const items = await this.getTodoItems();
    if (index >= items.length) return false;
    return items[index].locator('input.toggle').isChecked();
  }

  /**
   * Clear completed todos
   */
  async clearCompleted() {
    await this.click(this.clearCompletedButton);
  }

  /**
   * Get remaining active todo count
   * @returns {Promise<string>}
   */
  async getRemainingCount() {
    return this.getText(this.todoCount);
  }

  /**
   * Toggle all todos
   */
  async toggleAll() {
    await this.page.locator(this.toggleAll).click();
  }

  /**
   * Check if todo list is visible
   * @returns {Promise<boolean>}
   */
  async isTodoListVisible() {
    return this.isVisible(this.todoList);
  }

  /**
   * Get count of completed todos
   * @returns {Promise<number>}
   */
  async getCompletedCount() {
    return this.page.locator('.todo-list li.completed').count();
  }

  /**
   * Get count of active (incomplete) todos
   * @returns {Promise<number>}
   */
  async getActiveCount() {
    return this.page.locator('.todo-list li:not(.completed)').count();
  }

  /**
   * Verify todo list is empty
   * @returns {Promise<boolean>}
   */
  async isTodoListEmpty() {
    const count = await this.getTodoCount();
    return count === 0;
  }
}

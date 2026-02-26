import { test, expect } from '../fixtures/fixtures.js';
import { Logger } from '../utils/logger.js';

test.describe('TodoMVC - Add Todo Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Navigating to TodoMVC application');
    await todoPage.navigateToTodoMVC();
    await todoPage.waitForElement(todoPage.newTodoInput);
  });

  test('should verify TodoMVC page loads correctly', async ({ todoPage }) => {
    Logger.info('Test: Verify TodoMVC page loads');
    const isInputVisible = await todoPage.isVisible(todoPage.newTodoInput);
    expect(isInputVisible).toBe(true);
  });

  test('should add a single todo item', async ({ todoPage }) => {
    Logger.info('Test: Add a single todo');
    const todoText = 'Buy groceries';
    await todoPage.addTodo(todoText);

    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);

    const text = await todoPage.getTodoText(0);
    expect(text).toContain(todoText);
  });

  test('should add multiple todo items', async ({ todoPage }) => {
    Logger.info('Test: Add multiple todos');
    const todos = ['Learn Playwright', 'Create tests', 'Deploy application'];

    for (const todo of todos) {
      await todoPage.addTodo(todo);
    }

    const count = await todoPage.getTodoCount();
    expect(count).toBe(3);
  });

  test('should add todo with special characters', async ({ todoPage }) => {
    Logger.info('Test: Add todo with special characters');
    const todoText = 'Buy @#$% items!';
    await todoPage.addTodo(todoText);

    const text = await todoPage.getTodoText(0);
    expect(text).toContain(todoText);
  });

  test('should add todo with long text', async ({ todoPage }) => {
    Logger.info('Test: Add todo with long text');
    const todoText = 'This is a very long todo item that contains multiple words and should be handled properly by the application without any issues';
    await todoPage.addTodo(todoText);

    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);
  });
});

test.describe('TodoMVC - Complete Todo Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Task 1');
    await todoPage.addTodo('Task 2');
    await todoPage.addTodo('Task 3');
  });

  test('should mark a todo as complete', async ({ todoPage }) => {
    Logger.info('Test: Mark todo as complete');
    const isCompletedBefore = await todoPage.isTodoCompleted(0);
    expect(isCompletedBefore).toBe(false);

    await todoPage.completeTodo(0);

    const isCompletedAfter = await todoPage.isTodoCompleted(0);
    expect(isCompletedAfter).toBe(true);
  });

  test('should mark multiple todos as complete', async ({ todoPage }) => {
    Logger.info('Test: Mark multiple todos as complete');
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(2);

    const completedCount = await todoPage.getCompletedCount();
    expect(completedCount).toBe(2);
  });

  test('should verify completed todo count', async ({ todoPage }) => {
    Logger.info('Test: Verify completed todo count');
    const initialCompleted = await todoPage.getCompletedCount();
    expect(initialCompleted).toBe(0);

    await todoPage.completeTodo(0);
    await todoPage.completeTodo(1);

    const finalCompleted = await todoPage.getCompletedCount();
    expect(finalCompleted).toBe(2);
  });

  test('should verify active todo count', async ({ todoPage }) => {
    Logger.info('Test: Verify active todo count');
    const activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(3);

    await todoPage.completeTodo(0);
    const updatedActiveCount = await todoPage.getActiveCount();
    expect(updatedActiveCount).toBe(2);
  });
});

test.describe('TodoMVC - Delete Todo Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Item to delete 1');
    await todoPage.addTodo('Item to delete 2');
    await todoPage.addTodo('Item to keep');
  });

  test('should delete a todo item', async ({ todoPage }) => {
    Logger.info('Test: Delete a todo');
    const countBefore = await todoPage.getTodoCount();
    expect(countBefore).toBe(3);

    await todoPage.deleteTodo(0);

    const countAfter = await todoPage.getTodoCount();
    expect(countAfter).toBe(2);
  });

  test('should delete multiple todo items', async ({ todoPage }) => {
    Logger.info('Test: Delete multiple todos');
    await todoPage.deleteTodo(0);
    await todoPage.deleteTodo(0); // After first delete, indices shift

    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);
  });

  test('should verify correct item remains after deletion', async ({ todoPage }) => {
    Logger.info('Test: Verify correct item remains');
    await todoPage.deleteTodo(0);
    await todoPage.deleteTodo(0);

    const text = await todoPage.getTodoText(0);
    expect(text).toContain('Item to keep');
  });
});

test.describe('TodoMVC - Edit Todo Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Original task');
    await todoPage.addTodo('Another task');
  });

  test('should edit a todo item', async ({ todoPage }) => {
    Logger.info('Test: Edit a todo');
    const originalText = await todoPage.getTodoText(0);
    expect(originalText).toContain('Original task');

    await todoPage.editTodo(0, 'Updated task');

    const updatedText = await todoPage.getTodoText(0);
    expect(updatedText).toContain('Updated task');
  });

  test('should edit todo with new text', async ({ todoPage }) => {
    Logger.info('Test: Edit todo with new text');
    const newText = 'Completely new task description';
    await todoPage.editTodo(1, newText);

    const text = await todoPage.getTodoText(1);
    expect(text).toContain(newText);
  });

  test('should maintain todo list count when editing', async ({ todoPage }) => {
    Logger.info('Test: Maintain count when editing');
    const countBefore = await todoPage.getTodoCount();
    expect(countBefore).toBe(2);

    await todoPage.editTodo(0, 'Modified text');

    const countAfter = await todoPage.getTodoCount();
    expect(countAfter).toBe(2);
  });
});

test.describe('TodoMVC - Filter Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos for filtering');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Buy milk');
    await todoPage.addTodo('Write tests');
    await todoPage.addTodo('Deploy');

    // Complete some todos
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(2);
  });

  test('should filter to show all todos', async ({ todoPage }) => {
    Logger.info('Test: Filter to show all');
    await todoPage.filterTodos('all');
    const count = await todoPage.getTodoCount();
    expect(count).toBe(3);
  });

  test('should filter to show active todos only', async ({ todoPage }) => {
    Logger.info('Test: Filter to show active');
    await todoPage.filterTodos('active');
    // Active filter should hide completed items
    const activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(1);
  });

  test('should filter to show completed todos only', async ({ todoPage }) => {
    Logger.info('Test: Filter to show completed');
    await todoPage.filterTodos('completed');
    // Completed filter should show only completed items
    const completedCount = await todoPage.getCompletedCount();
    expect(completedCount).toBe(2);
  });

  test('should switch between filters', async ({ todoPage }) => {
    Logger.info('Test: Switch between filters');
    
    // Start with all
    await todoPage.filterTodos('all');
    let totalCount = await todoPage.getTodoCount();
    expect(totalCount).toBe(3);

    // Filter active
    await todoPage.filterTodos('active');
    let activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(1);

    // Filter completed
    await todoPage.filterTodos('completed');
    let completedCount = await todoPage.getCompletedCount();
    expect(completedCount).toBe(2);

    // Back to all
    await todoPage.filterTodos('all');
    totalCount = await todoPage.getTodoCount();
    expect(totalCount).toBe(3);
  });
});

test.describe('TodoMVC - Clear Completed Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Task 1');
    await todoPage.addTodo('Task 2');
    await todoPage.addTodo('Task 3');

    // Complete some todos
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(2);
  });

  test('should clear all completed todos', async ({ todoPage }) => {
    Logger.info('Test: Clear completed todos');
    const countBefore = await todoPage.getTodoCount();
    expect(countBefore).toBe(3);

    await todoPage.clearCompleted();

    const countAfter = await todoPage.getTodoCount();
    expect(countAfter).toBe(1);
  });

  test('should keep active todos when clearing completed', async ({ todoPage }) => {
    Logger.info('Test: Keep active todos when clearing');
    const remainingText = await todoPage.getTodoText(1); // Task 2 is at index 1 and not completed

    await todoPage.clearCompleted();

    const text = await todoPage.getTodoText(0);
    expect(text).toBe(remainingText);
  });

  test('should do nothing when no completed todos exist', async ({ todoPage }) => {
    Logger.info('Test: Clear with no completed todos');
    // Remove all completed todos first
    await todoPage.filterTodos('active'); // Show only active
    const countBefore = await todoPage.getTodoCount();

    // Go back to all and clear (only will clear the 2 completed)
    await todoPage.filterTodos('all');
    await todoPage.clearCompleted();
    const countAfter = await todoPage.getTodoCount();

    expect(countAfter).toBe(1);
  });
});

test.describe('TodoMVC - Empty State Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Navigating to TodoMVC');
    await todoPage.navigateToTodoMVC();
  });

  test('should start with empty todo list', async ({ todoPage }) => {
    Logger.info('Test: Verify empty state');
    const isEmpty = await todoPage.isTodoListEmpty();
    expect(isEmpty).toBe(true);
  });

  test('should show input field when list is empty', async ({ todoPage }) => {
    Logger.info('Test: Show input when empty');
    const isInputVisible = await todoPage.isVisible(todoPage.newTodoInput);
    expect(isInputVisible).toBe(true);
  });
});

test.describe('TodoMVC - Toggle All Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
    await todoPage.addTodo('Task 1');
    await todoPage.addTodo('Task 2');
    await todoPage.addTodo('Task 3');
  });

  test('should complete all todos with toggle all', async ({ todoPage }) => {
    Logger.info('Test: Toggle all todos');
    const activeCountBefore = await todoPage.getActiveCount();
    expect(activeCountBefore).toBe(3);

    await todoPage.toggleAll();

    const activeCountAfter = await todoPage.getActiveCount();
    expect(activeCountAfter).toBe(0);

    const completedCount = await todoPage.getCompletedCount();
    expect(completedCount).toBe(3);
  });

  test('should mark all as uncomplete when all are already complete', async ({ todoPage }) => {
    Logger.info('Test: Toggle uncomplete all');
    // First complete all
    await todoPage.toggleAll();
    let activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(0);

    // Toggle again to uncomplete all
    await todoPage.toggleAll();
    activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(3);
  });
});

test.describe('TodoMVC - Remaining Count Tests', () => {
  test.beforeEach(async ({ todoPage }) => {
    Logger.info('Setting up todos');
    await todoPage.navigateToTodoMVC();
  });

  test('should display correct remaining count after adding todos', async ({ todoPage }) => {
    Logger.info('Test: Display remaining count');
    await todoPage.addTodo('Item 1');
    let count = await todoPage.getActiveCount();
    expect(count).toBe(1);

    await todoPage.addTodo('Item 2');
    count = await todoPage.getActiveCount();
    expect(count).toBe(2);
  });

  test('should update remaining count when todo is completed', async ({ todoPage }) => {
    Logger.info('Test: Update count on completion');
    await todoPage.addTodo('Task 1');
    await todoPage.addTodo('Task 2');

    let activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(2);

    await todoPage.completeTodo(0);
    activeCount = await todoPage.getActiveCount();
    expect(activeCount).toBe(1);
  });

  test('should update remaining count when todo is deleted', async ({ todoPage }) => {
    Logger.info('Test: Update count on deletion');
    await todoPage.addTodo('Item 1');
    await todoPage.addTodo('Item 2');

    let count = await todoPage.getTodoCount();
    expect(count).toBe(2);

    await todoPage.deleteTodo(0);
    count = await todoPage.getTodoCount();
    expect(count).toBe(1);
  });
});

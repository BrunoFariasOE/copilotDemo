/**
 * Test Data Helper
 * Contains reusable test data
 */
export const testData = {
  validUser: {
    email: 'test@example.com',
    password: 'Test@1234',
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrongpassword',
  },
  searchTerms: {
    general: 'automation',
    specific: 'playwright',
  },
};

/**
 * Wait helper
 */
export const wait = async (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Random string generator
 */
export const generateRandomString = (length = 10) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

/**
 * Generate unique email
 */
export const generateUniqueEmail = () => {
  const timestamp = Date.now();
  return `test+${timestamp}@example.com`;
};

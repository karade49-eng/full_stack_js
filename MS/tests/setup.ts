// Common test setup for the application

// Set environment variables for testing
process.env.NODE_ENV = "test";
process.env.PORT = "5001";

// Set a default timeout for test cases
jest.setTimeout(10000);

// Run before each test
beforeEach(() => {
  jest.clearAllMocks();
});

// Run after all tests
afterAll(() => {
  jest.restoreAllMocks();
});
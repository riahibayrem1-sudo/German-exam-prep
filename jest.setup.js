const { TextEncoder, TextDecoder } = require('util');

// Polyfill for TextEncoder and TextDecoder for Jest environment
// This is often needed when running tests in Node.js environments that don't have these globals
// or when libraries used in the project rely on them.
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}

// Mocking the fs module globally for tests that need it
// This ensures that file system operations are mocked consistently across tests
// and prevents actual file system interactions during testing.
jest.mock('fs', () => ({
  ...jest.requireActual('fs'), // Import and retain default behavior
  existsSync: jest.fn(),
  readdirSync: jest.fn(),
  readFileSync: jest.fn(),
}));


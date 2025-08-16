/** @type {import("jest").Config} */
const config = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testPathIgnorePatterns: [
    "<rootDir>/node_modules/",
    "<rootDir>/.next/",
    "<rootDir>/tests/e2e/", // Assuming e2e tests are separate
  ],
  transform: {
    "^.+\.(ts|tsx|js|jsx)$": "ts-jest",
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  // Default transformIgnorePatterns to ignore node_modules
  transformIgnorePatterns: [
    "/node_modules/",
  ],
};

module.exports = config;



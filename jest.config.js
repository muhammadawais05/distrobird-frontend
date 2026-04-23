module.exports = {
  testEnvironment: "node",
  globals: {
    NODE_ENV: "test"
  },
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest"
  },
  moduleFileExtensions: ["js", "jsx"],
  transformIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/.next/", "<rootDir>/_next/", "<rootDir>/static/"],
  testMatch: ["**/*.spec.(js|jsx)"],
  setupFiles: ["./jest.setup.js"],
  testPathIgnorePatterns: ["./.next/", "./node_modules/"],
  verbose: true,
  collectCoverage: true,
  collectCoverageFrom: [
    "actions/**/*.(js|jsx)",
    "pages/**/*.(js|jsx)",
    "components/**/*.(js|jsx)",
    "lib/**/*.(js|jsx)",
    "reducers/**/*.(js|jsx)",
    "containers/**/*.(js|jsx)",
    "selectors/**/*.(js|jsx)"
  ]
};

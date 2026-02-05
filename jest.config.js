module.exports = {
    testEnvironment: 'jsdom',
    moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
    transform: {
      '^.+\\.(ts|tsx)$': 'ts-jest',
      '^.+\\.(js|jsx)$': 'babel-jest',
    },
    testMatch: ['**/*.test.{ts,tsx,js,jsx}'],
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  };
  
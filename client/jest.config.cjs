/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/jest.setup.ts'],
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest',
  },
  moduleNameMapper: {
    '\\.module\\.css$': 'identity-obj-proxy',
    '\\.css$': 'identity-obj-proxy',
    '^.+/api/llm(\\.ts)?$': '<rootDir>/src/__mocks__/api/llm.ts',
  },
  transformIgnorePatterns: ['/node_modules/(?!(@mui|@emotion)/)'],
  testMatch: ['**/__tests__/**/*.test.(ts|tsx)'],
};

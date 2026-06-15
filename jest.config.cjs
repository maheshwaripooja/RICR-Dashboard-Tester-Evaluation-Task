module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  // This tells Jest to use ts-jest to transform TS files
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      useESM: true,
    }],
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  testPathIgnorePatterns: ['<rootDir>/e2e/'],
};
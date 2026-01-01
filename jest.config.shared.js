module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts',
    '!src/**/__tests__/**',
    '!src/**/__mocks__/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'json', 'html'],
  coverageThresholds: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  moduleNameMapper: {
    '^@habit-tracking/shared$': '<rootDir>/../../packages/shared/src',
    '^@habit-tracking/shared/(.*)$': '<rootDir>/../../packages/shared/src/$1',
    '^@habit-tracking/lib-supabase$': '<rootDir>/../../packages/lib/supabase/src',
    '^@habit-tracking/lib-supabase/(.*)$':
      '<rootDir>/../../packages/lib/supabase/src/$1',
    '^@habit-tracking/lib-payments$': '<rootDir>/../../packages/lib/payments/src',
    '^@habit-tracking/lib-payments/(.*)$':
      '<rootDir>/../../packages/lib/payments/src/$1',
  },
};


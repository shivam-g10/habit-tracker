import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'build/',
        '**/*.config.{ts,js}',
        '**/*.d.ts',
        '**/__tests__/**',
        '**/__mocks__/**',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
  resolve: {
    alias: {
      '@habit-tracking/shared': path.resolve(__dirname, './packages/shared/src'),
      '@habit-tracking/lib-supabase': path.resolve(
        __dirname,
        './packages/lib/supabase/src'
      ),
      '@habit-tracking/lib-payments': path.resolve(
        __dirname,
        './packages/lib/payments/src'
      ),
    },
  },
});


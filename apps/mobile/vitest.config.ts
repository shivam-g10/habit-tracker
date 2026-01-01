import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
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
        'src-tauri/',
        '**/*.config.{ts,js}',
        '**/*.d.ts',
        '**/__tests__/**',
        '**/__mocks__/**',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@habit-tracking/shared': path.resolve(__dirname, '../../packages/shared/src'),
      '@habit-tracking/lib-supabase': path.resolve(__dirname, '../../packages/lib/supabase/src'),
      '@habit-tracking/lib-payments': path.resolve(__dirname, '../../packages/lib/payments/src'),
    },
  },
});


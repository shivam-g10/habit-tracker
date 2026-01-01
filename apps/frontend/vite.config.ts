import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@habit-tracking/shared': path.resolve(__dirname, '../../packages/shared/src'),
      '@habit-tracking/lib-supabase': path.resolve(__dirname, '../../packages/lib/supabase/src'),
      '@habit-tracking/lib-payments': path.resolve(__dirname, '../../packages/lib/payments/src'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});


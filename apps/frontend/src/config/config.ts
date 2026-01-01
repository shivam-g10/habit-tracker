import { AppEnvironment, PaymentMode } from '@habit-tracking/shared/enums/config.enum.js';

export const config = {
  app: {
    name: import.meta.env.VITE_APP_NAME || 'Habit Tracker',
    env: (import.meta.env.MODE || import.meta.env.NODE_ENV) as AppEnvironment,
  },
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || '',
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  },
  payments: {
    apiKey: import.meta.env.VITE_DODO_PAYMENTS_API_KEY || '',
    mode: (import.meta.env.VITE_DODO_PAYMENTS_MODE || 'sandbox') as PaymentMode,
  },
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  },
} as const;

// Validate required environment variables
if (!config.supabase.url) {
  throw new Error('VITE_SUPABASE_URL is required');
}

if (!config.supabase.anonKey) {
  throw new Error('VITE_SUPABASE_ANON_KEY is required');
}


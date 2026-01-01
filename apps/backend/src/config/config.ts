import { AppEnvironment, PaymentMode } from '@habit-tracking/shared/enums/config.enum.js';

export const config = {
  app: {
    name: process.env.APP_NAME || 'Habit Tracker API',
    env: (process.env.NODE_ENV || 'development') as AppEnvironment,
    port: parseInt(process.env.PORT || '3001', 10),
  },
  supabase: {
    url: process.env.SUPABASE_URL || '',
    anonKey: process.env.SUPABASE_ANON_KEY || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  },
  payments: {
    apiKey: process.env.DODO_PAYMENTS_API_KEY || '',
    secretKey: process.env.DODO_PAYMENTS_SECRET_KEY || '',
    webhookSecret: process.env.DODO_PAYMENTS_WEBHOOK_SECRET || '',
    mode: (process.env.DODO_PAYMENTS_MODE || 'sandbox') as PaymentMode,
  },
} as const;

// Validate required environment variables
if (!config.supabase.url) {
  throw new Error('SUPABASE_URL is required');
}

if (!config.supabase.serviceRoleKey) {
  throw new Error('SUPABASE_SERVICE_ROLE_KEY is required');
}


import { createSupabaseClient } from '@habit-tracking/lib-supabase';
import { config } from '../config/config.js';

export const supabase = createSupabaseClient(
  config.supabase.url,
  config.supabase.anonKey
);


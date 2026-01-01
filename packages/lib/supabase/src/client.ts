import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types/database.types.js';

export const createSupabaseClient = (
  url: string,
  anonKey: string
): SupabaseClient<Database> => {
  return createClient<Database>(url, anonKey);
};

export const createSupabaseServiceClient = (
  url: string,
  serviceRoleKey: string
): SupabaseClient<Database> => {
  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};


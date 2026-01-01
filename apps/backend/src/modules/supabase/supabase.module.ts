import { Module, Global } from '@nestjs/common';
import { createSupabaseServiceClient } from '@habit-tracking/lib-supabase';
import { config } from '../../config/config.js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@habit-tracking/lib-supabase';

const supabaseProvider = {
  provide: 'SUPABASE_CLIENT',
  useFactory: (): SupabaseClient<Database> => {
    if (!config.supabase.serviceRoleKey) {
      throw new Error('SUPABASE_SERVICE_ROLE_KEY is required');
    }
    return createSupabaseServiceClient(
      config.supabase.url,
      config.supabase.serviceRoleKey
    );
  },
};

@Global()
@Module({
  providers: [supabaseProvider],
  exports: [supabaseProvider],
})
export class SupabaseModule {}


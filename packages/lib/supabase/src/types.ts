// Supabase-specific types
// Database types will be generated from Supabase schema

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  serviceRoleKey?: string;
}

// Placeholder for generated database types
// This will be replaced by: supabase gen types typescript
export type Database = {
  public: {
    Tables: Record<string, any>;
    Views: Record<string, any>;
    Functions: Record<string, any>;
    Enums: Record<string, any>;
  };
};


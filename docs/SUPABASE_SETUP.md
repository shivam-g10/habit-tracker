# Supabase Setup Guide

## Overview

This project uses Supabase for:
- PostgreSQL database
- Authentication
- Real-time subscriptions
- Storage
- Edge Functions (optional)

## Initial Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and API keys

2. **Configure Environment Variables**
   - Add to `.env`:
     ```
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key
     SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
     ```

3. **Generate TypeScript Types**
   ```bash
   pnpm supabase:types
   ```

## Local Development (Optional)

1. **Install Supabase CLI**:
   ```bash
   npm install -g supabase
   ```

2. **Initialize Supabase**:
   ```bash
   supabase init
   ```

3. **Start Local Supabase**:
   ```bash
   pnpm supabase:start
   ```

4. **Generate Types from Local**:
   ```bash
   pnpm supabase:types
   ```

## Database Schema Management

1. **Create Migrations**:
   ```bash
   supabase migration new migration_name
   ```

2. **Apply Migrations**:
   ```bash
   supabase db push
   ```

3. **Reset Database** (local only):
   ```bash
   supabase db reset
   ```

## Authentication Setup

1. **Enable Auth Providers** in Supabase Dashboard
2. **Configure Email Templates**
3. **Set up OAuth Providers** (if needed)
4. **Configure Redirect URLs**

## Row Level Security (RLS)

- Enable RLS on all tables
- Create policies for data access
- Test policies thoroughly
- Document policies in code comments

## Storage Setup

1. **Create Storage Buckets** in Supabase Dashboard
2. **Configure Bucket Policies**
3. **Set up CORS** if needed

## Realtime Subscriptions

1. **Enable Realtime** on tables
2. **Use Supabase client** for subscriptions
3. **Example**:
   ```typescript
   supabase
     .channel('habits')
     .on('postgres_changes', { event: '*', schema: 'public', table: 'habits' }, (payload) => {
       console.log('Change received!', payload);
     })
     .subscribe();
   ```

## Type Generation

Types are auto-generated from your Supabase schema:

```bash
# From remote project
pnpm supabase:types

# From local (if using Supabase CLI)
supabase gen types typescript --local > packages/lib/supabase/src/types/database.types.ts
```

## Best Practices

- Use service role key only on backend
- Never expose service role key in frontend
- Use RLS policies for data security
- Generate types after schema changes
- Test migrations locally first
- Backup database before major changes

## Troubleshooting

- **Connection Issues**: Check environment variables
- **Type Errors**: Regenerate types after schema changes
- **RLS Issues**: Verify policies in Supabase Dashboard
- **Migration Errors**: Check migration files for syntax errors


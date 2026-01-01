import { Injectable } from '@nestjs/common';
import { BaseSupabaseRepository } from '@habit-tracking/lib-supabase';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@habit-tracking/lib-supabase';
import type { IUserRepository, User, CreateUserData } from '../interfaces/user.repository.interface.js';

@Injectable()
export class UserRepository
  extends BaseSupabaseRepository<User>
  implements IUserRepository
{
  constructor(client: SupabaseClient<Database>) {
    super(client, 'users');
  }

  async findByEmail(email: string): Promise<User | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      throw error;
    }

    return data as User | null;
  }
}


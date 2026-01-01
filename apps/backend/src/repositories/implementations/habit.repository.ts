import { Injectable } from '@nestjs/common';
import { BaseSupabaseRepository } from '@habit-tracking/lib-supabase';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@habit-tracking/lib-supabase';
import type { IHabitRepository, Habit, CreateHabitData } from '../interfaces/habit.repository.interface.js';

@Injectable()
export class HabitRepository
  extends BaseSupabaseRepository<Habit>
  implements IHabitRepository
{
  constructor(client: SupabaseClient<Database>) {
    super(client, 'habits');
  }

  async findByUserId(userId: string | number): Promise<Habit[]> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('userId', userId);

    if (error) {
      throw error;
    }

    return (data as Habit[]) || [];
  }
}


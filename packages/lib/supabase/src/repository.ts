import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types/database.types.js';

export interface ISupabaseRepository<T> {
  findById(id: string | number): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T>;
  update(id: string | number, data: Partial<T>): Promise<T>;
  delete(id: string | number): Promise<void>;
}

export abstract class BaseSupabaseRepository<T extends { id: string | number }>
  implements ISupabaseRepository<T>
{
  constructor(
    protected client: SupabaseClient<Database>,
    protected tableName: string
  ) {}

  async findById(id: string | number): Promise<T | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw error;
    }

    return data as T | null;
  }

  async findAll(): Promise<T[]> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*');

    if (error) {
      throw error;
    }

    return (data as T[]) || [];
  }

  async create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T> {
    const { data: created, error } = await this.client
      .from(this.tableName)
      .insert(data as any)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return created as T;
  }

  async update(id: string | number, data: Partial<T>): Promise<T> {
    const { data: updated, error } = await this.client
      .from(this.tableName)
      .update(data as any)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return updated as T;
  }

  async delete(id: string | number): Promise<void> {
    const { error } = await this.client
      .from(this.tableName)
      .delete()
      .eq('id', id);

    if (error) {
      throw error;
    }
  }
}


import type { BaseEntity } from '@habit-tracking/shared/types/index.js';

export interface IHabitRepository {
  findById(id: string | number): Promise<Habit | null>;
  findByUserId(userId: string | number): Promise<Habit[]>;
  create(data: CreateHabitData): Promise<Habit>;
  update(id: string | number, data: Partial<Habit>): Promise<Habit>;
  delete(id: string | number): Promise<void>;
}

export interface Habit extends BaseEntity {
  userId: string | number;
  name: string;
  description?: string;
}

export interface CreateHabitData {
  userId: string | number;
  name: string;
  description?: string;
}


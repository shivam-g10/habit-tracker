import type { BaseEntity } from '@habit-tracking/shared/types/index.js';

export interface IUserRepository {
  findById(id: string | number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserData): Promise<User>;
  update(id: string | number, data: Partial<User>): Promise<User>;
  delete(id: string | number): Promise<void>;
}

export interface User extends BaseEntity {
  email: string;
  name?: string;
}

export interface CreateUserData {
  email: string;
  name?: string;
}


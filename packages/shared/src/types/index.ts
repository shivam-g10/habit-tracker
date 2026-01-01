// Shared TypeScript types and interfaces
// This file will be populated as the project grows

export type ID = string | number;

export interface BaseEntity {
  id: ID;
  createdAt: Date;
  updatedAt: Date;
}


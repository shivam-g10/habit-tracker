// Repository pattern for Dodo Payments

import { PaymentStatus } from './enums.js';

export interface IPaymentRepository {
  createPayment(data: CreatePaymentData): Promise<Payment>;
  getPayment(id: string): Promise<Payment | null>;
  updatePayment(id: string, data: Partial<Payment>): Promise<Payment>;
  cancelPayment(id: string): Promise<void>;
}

export interface CreatePaymentData {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  description?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export abstract class BasePaymentRepository implements IPaymentRepository {
  abstract createPayment(data: CreatePaymentData): Promise<Payment>;
  abstract getPayment(id: string): Promise<Payment | null>;
  abstract updatePayment(id: string, data: Partial<Payment>): Promise<Payment>;
  abstract cancelPayment(id: string): Promise<void>;
}


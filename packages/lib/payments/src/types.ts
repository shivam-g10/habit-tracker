// Dodo Payments-specific types

export interface PaymentRequest {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface PaymentResponse {
  id: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface WebhookEvent {
  type: string;
  data: Record<string, any>;
  timestamp: string;
}


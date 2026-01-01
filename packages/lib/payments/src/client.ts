// Dodo Payments client factory
// This will be implemented when Dodo Payments SDK is integrated

export interface DodoPaymentsConfig {
  apiKey: string;
  secretKey: string;
  mode: 'sandbox' | 'production';
  webhookSecret?: string;
}

export const createDodoPaymentsClient = (config: DodoPaymentsConfig) => {
  // TODO: Initialize Dodo Payments SDK when available
  // Placeholder implementation
  return {
    config,
    // Add Dodo Payments client methods here
  };
};


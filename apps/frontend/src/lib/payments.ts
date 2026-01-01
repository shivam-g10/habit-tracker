import { createDodoPaymentsClient } from '@habit-tracking/lib-payments';
import { config } from '../config/config.js';

export const paymentsClient = createDodoPaymentsClient({
  apiKey: config.payments.apiKey,
  secretKey: '', // Should be stored securely, not in frontend
  mode: config.payments.mode,
});


# Dodo Payments Setup Guide

## Overview

This project uses Dodo Payments for payment processing. The integration is abstracted through the `@habit-tracking/lib-payments` package.

## Initial Setup

1. **Create a Dodo Payments Account**
   - Sign up at [dodopayments.com](https://dodopayments.com)
   - Complete account verification
   - Access your dashboard

2. **Get API Credentials**
   - Navigate to API Settings in dashboard
   - Generate API keys
   - Copy API key and secret key

3. **Configure Environment Variables**
   - Add to `.env`:
     ```
     VITE_DODO_PAYMENTS_API_KEY=your-api-key
     DODO_PAYMENTS_SECRET_KEY=your-secret-key
     DODO_PAYMENTS_WEBHOOK_SECRET=your-webhook-secret
     DODO_PAYMENTS_MODE=sandbox
     ```

## Sandbox vs Production

- **Sandbox Mode**: Use for testing
  - Set `DODO_PAYMENTS_MODE=sandbox`
  - Use sandbox API keys
  - Test payment flows without real charges

- **Production Mode**: Use for live payments
  - Set `DODO_PAYMENTS_MODE=production`
  - Use production API keys
  - Ensure webhook endpoints are configured

## Payment Flow

1. **Create Payment**: Frontend/Backend creates payment request
2. **Process Payment**: Dodo Payments processes the payment
3. **Webhook Notification**: Backend receives webhook with payment status
4. **Update Status**: Backend updates payment status in database

## Webhook Setup

1. **Configure Webhook Endpoint** in Dodo Payments Dashboard:
   ```
   https://your-api.com/api/payments/webhook
   ```

2. **Verify Webhook Signature**:
   - Dodo Payments signs webhooks
   - Verify signature using `DODO_PAYMENTS_WEBHOOK_SECRET`
   - Reject unsigned or invalid webhooks

3. **Handle Webhook Events**:
   - Payment completed
   - Payment failed
   - Payment refunded
   - Subscription events (if applicable)

## Testing

### Sandbox Testing

1. Use test card numbers provided by Dodo Payments
2. Test various scenarios:
   - Successful payment
   - Failed payment
   - Refund
   - Subscription (if applicable)

### Test Cards

Refer to Dodo Payments documentation for test card numbers.

## Security Best Practices

- **Never expose secret keys** in frontend code
- **Always verify webhook signatures**
- **Use HTTPS** for webhook endpoints
- **Store API keys** securely (environment variables)
- **Rotate keys** periodically
- **Monitor** payment logs for suspicious activity

## Integration Points

### Frontend
- Payment form UI
- Payment status display
- Uses `@habit-tracking/lib-payments` package

### Backend
- Payment processing
- Webhook handling
- Payment status management
- Uses `@habit-tracking/lib-payments` package

## Error Handling

- Handle payment failures gracefully
- Show user-friendly error messages
- Log errors for debugging
- Retry failed payments when appropriate

## Production Deployment Checklist

- [ ] Switch to production API keys
- [ ] Update `DODO_PAYMENTS_MODE` to `production`
- [ ] Configure production webhook endpoint
- [ ] Test webhook signature verification
- [ ] Set up monitoring and alerts
- [ ] Review security settings
- [ ] Test payment flow end-to-end

## Troubleshooting

- **API Errors**: Check API key configuration
- **Webhook Issues**: Verify webhook endpoint and signature
- **Payment Failures**: Check Dodo Payments dashboard for details
- **Connection Issues**: Verify network and firewall settings

## Support

- Dodo Payments Documentation: [docs.dodopayments.com](https://docs.dodopayments.com)
- Dodo Payments Support: Contact through dashboard


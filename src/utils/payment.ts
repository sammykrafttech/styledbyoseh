import { siteConfig } from '../config/siteConfig';

export interface PaystackCheckoutPayload {
  bookingReference: string;
  email: string;
  amountKobo: number;
  currency: 'NGN';
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
}

export interface PaymentGatewayStatus {
  enabled: boolean;
  provider: 'paystack';
  statusLabel: string;
  note: string;
}

/**
 * Future Paystack integration interface.
 * Intentionally inactive until a verified Paystack public key, confirmed
 * service pricing, and backend verification endpoint are configured.
 */
export function getPaymentGatewayStatus(): PaymentGatewayStatus {
  return {
    enabled: siteConfig.payments.enabled && siteConfig.payments.publicKeyConfigured,
    provider: siteConfig.payments.provider,
    statusLabel: siteConfig.payments.statusLabel,
    note: siteConfig.payments.note,
  };
}

export async function initializePaystackDeposit(
  _payload: PaystackCheckoutPayload
): Promise<{ status: 'disabled'; message: string }> {
  return {
    status: 'disabled',
    message:
      'Online payment via Paystack is not enabled yet. Please submit your booking request and finalize directly on WhatsApp.',
  };
}

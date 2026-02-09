import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2026-01-28.clover',
  typescript: true,
});

// Price IDs for different services
export const PRICE_IDS = {
  EMAIL_DIAGNOSTIC: process.env.STRIPE_PRICE_EMAIL_DIAGNOSTIC || '',
  VIDEO_30: process.env.STRIPE_PRICE_VIDEO_30 || '',
  VIDEO_60: process.env.STRIPE_PRICE_VIDEO_60 || '',
  RETAINER: process.env.STRIPE_PRICE_RETAINER || '',
};

export type ServiceType = 'intro' | 'email' | 'video' | 'retainer';

export function getPriceIdForService(service: ServiceType): string | null {
  switch (service) {
    case 'email':
      return PRICE_IDS.EMAIL_DIAGNOSTIC;
    case 'video':
      return PRICE_IDS.VIDEO_30; // Default to 30-minute session
    case 'retainer':
      return PRICE_IDS.RETAINER;
    default:
      return null;
  }
}

export function isSubscriptionService(service: ServiceType): boolean {
  return service === 'retainer';
}

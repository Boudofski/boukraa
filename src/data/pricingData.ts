import { Locale, ServiceId } from '../types';

export interface PricingTier {
  sessionsPerWeek: 2 | 3 | 4;
  perSessionDh: number;
  monthlyDh: number;
}

/**
 * Official BOUKRAA pricing strategy (MAD / DH).
 * Monthly prices calculated using 4.33 weeks/month, rounded to the nearest 10 DH.
 */
export const servicePricing: Record<ServiceId, PricingTier[]> = {
  strength_conditioning: [
    { sessionsPerWeek: 2, perSessionDh: 100, monthlyDh: 870 },
    { sessionsPerWeek: 3, perSessionDh: 90, monthlyDh: 1170 },
    { sessionsPerWeek: 4, perSessionDh: 80, monthlyDh: 1390 },
  ],
  reathletisation: [
    { sessionsPerWeek: 2, perSessionDh: 160, monthlyDh: 1390 },
    { sessionsPerWeek: 3, perSessionDh: 145, monthlyDh: 1880 },
    { sessionsPerWeek: 4, perSessionDh: 130, monthlyDh: 2250 },
  ],
  private_coaching: [
    { sessionsPerWeek: 2, perSessionDh: 320, monthlyDh: 2770 },
    { sessionsPerWeek: 3, perSessionDh: 290, monthlyDh: 3770 },
    { sessionsPerWeek: 4, perSessionDh: 260, monthlyDh: 4500 },
  ],
};

export function formatPrice(amount: number, locale: Locale): string {
  if (locale === 'fr') {
    const formatted = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
    return `${formatted} DH`;
  }
  if (locale === 'ar') {
    const formatted = amount.toLocaleString('en-US');
    return `${formatted} درهم`;
  }
  return `${amount.toLocaleString('en-US')} DH`;
}

export function getTierForService(
  serviceId: ServiceId,
  sessionsPerWeek: number
): PricingTier | undefined {
  return servicePricing[serviceId]?.find((t) => t.sessionsPerWeek === sessionsPerWeek);
}

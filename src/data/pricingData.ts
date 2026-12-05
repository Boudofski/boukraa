import { Locale, ServiceId } from '../types';

export interface PricingTier {
  sessionsPerWeek: 2 | 3 | 4;
  monthlyDh: number;
}

/**
 * Official BOUKRAA monthly pricing (MAD / DH).
 */
export const servicePricing: Record<ServiceId, PricingTier[]> = {
  strength_conditioning: [
    { sessionsPerWeek: 2, monthlyDh: 870 },
    { sessionsPerWeek: 3, monthlyDh: 1170 },
    { sessionsPerWeek: 4, monthlyDh: 1390 },
  ],
  reathletisation: [
    { sessionsPerWeek: 2, monthlyDh: 1390 },
    { sessionsPerWeek: 3, monthlyDh: 1880 },
    { sessionsPerWeek: 4, monthlyDh: 2250 },
  ],
  private_coaching: [
    { sessionsPerWeek: 2, monthlyDh: 2770 },
    { sessionsPerWeek: 3, monthlyDh: 3770 },
    { sessionsPerWeek: 4, monthlyDh: 4500 },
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

export function formatSessionsPerWeek(sessions: 2 | 3 | 4, locale: Locale): string {
  if (locale === 'fr') {
    return `${sessions} séances/sem.`;
  }
  if (locale === 'ar') {
    return sessions === 2 ? 'حصتان / أسبوع' : `${sessions} حصص / أسبوع`;
  }
  return `${sessions} sessions/week`;
}

export function getTierForService(
  serviceId: ServiceId,
  sessionsPerWeek: number
): PricingTier | undefined {
  return servicePricing[serviceId]?.find((t) => t.sessionsPerWeek === sessionsPerWeek);
}

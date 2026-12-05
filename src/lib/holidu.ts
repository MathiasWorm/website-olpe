/**
 * Links zum Holidu-Inserat. Die Parameter `checkin`, `checkout` (YYYY-MM-DD)
 * und `adults` werden von der Holidu-Detailseite übernommen (getestet 12/2026).
 * `locale` steuert die Sprache der Holidu-Seite (de-DE bzw. en-GB).
 */
import { intlLocale, type Lang } from '../i18n';

export const HOLIDU_LISTING_URL = 'https://www.holidu.de/d/70095759';

export interface BookingParams {
  checkin?: string;
  checkout?: string;
  adults?: number;
  lang?: Lang;
}

export function holiduUrl(params: BookingParams = {}): string {
  const url = new URL(HOLIDU_LISTING_URL);
  url.searchParams.set('locale', intlLocale[params.lang ?? 'de']);
  url.searchParams.set('currency', 'EUR');
  if (params.checkin) url.searchParams.set('checkin', params.checkin);
  if (params.checkout) url.searchParams.set('checkout', params.checkout);
  url.searchParams.set('adults', String(params.adults ?? 2));
  return url.toString();
}

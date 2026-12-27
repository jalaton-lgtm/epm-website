import type { Lang } from './i18n';

/** "6 November 2026" or "6. marraskuuta 2026". Post dates are midnight UTC,
    so the zone is fixed and the day cannot shift on the build machine. */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fi' ? 'fi-FI' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

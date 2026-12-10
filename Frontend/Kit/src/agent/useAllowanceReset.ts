import { tagOf, useLanguage } from '../i18n';

/**
 * When the day's builds and changes are counted from nothing again, as a time
 * of day in the page's language: midnight UTC, which is some other hour here.
 */
export function useAllowanceReset(): string {
  const language = useLanguage();

  const reset = new Date();
  reset.setUTCHours(24, 0, 0, 0);

  return reset.toLocaleTimeString(tagOf(language), { hour: '2-digit', minute: '2-digit' });
}

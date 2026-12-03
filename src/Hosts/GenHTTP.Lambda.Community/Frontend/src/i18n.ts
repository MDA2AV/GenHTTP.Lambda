import { defineSite, localeLoaders, useCatalog } from '@genhttp-lambda/kit/i18n';

import type { Messages } from './locales/en';

/* The catalog of the site: the kit's words and the front page's, in one. */

const site = defineSite(
  localeLoaders(
    import.meta.glob<{ messages: Messages }>('./locales/*/index.ts'),
    (module) => module.messages,
  ),
);

/** The words of the site, in the language of the page. */
export function useT(): Messages {
  return useCatalog(site);
}

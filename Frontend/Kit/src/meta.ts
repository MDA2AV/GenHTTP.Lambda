import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { useBrand } from './brand';
import { useLanguage } from './i18n';
import { LANGUAGES, hreflangsOf, inLanguage, tagOf, withoutLanguage, type Language } from './i18n/languages';

export interface PageMeta {
  /** The page's own name, without the installation's - that is appended here, as it presents itself (see brand.ts). */
  title: string;
  description?: string;
  /** False for pages that are nobody's business but their owner's, or not there at all. */
  index?: boolean;
  /** False for a page a search engine lists in one language only, which names no translations. */
  translated?: boolean;
}

/**
 * The path of a public page, without the language it is shown in, as the
 * table of its bundle names it: "/docs", or a template such as "/source/:key".
 */
export type PagePath = string;

/** The names and descriptions of a page, by language, as a bundle's pages.json holds them. */
export interface PageEntry {
  text: Record<Language, PageMeta>;
}

/**
 * The table of pages of this bundle - the one the server reads from the
 * build as well (see Web/SitePagesTable.cs) - which a bundle names as it starts.
 */
let pages: Record<string, PageEntry> = {};

/** Names the table of pages of this bundle. */
export function definePages(table: Record<string, PageEntry | object>): void {
  pages = table as Record<string, PageEntry>;
}

/** How a search result and a link preview name each locale, as Open Graph spells them. */
export const OG_LOCALES: Record<Language, string> = {
  id: 'id_ID',
  de: 'de_DE',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
  it: 'it_IT',
  nl: 'nl_NL',
  pl: 'pl_PL',
  pt: 'pt_BR',
  'pt-pt': 'pt_PT',
  tr: 'tr_TR',
  ja: 'ja_JP',
  ko: 'ko_KR',
};

/**
 * The name and description of a public page, in a language.
 *
 * The table is the one the server reads from the build, writes into the index
 * page before sending it and lists in the sitemap - so a crawler that runs no
 * script and a link preview in a chat both see the page they asked for, in
 * the language they asked for it in.
 */
export function pageMeta(path: PagePath, language: Language): PageMeta {
  const entry = pages[path];

  if (entry === undefined) {
    throw new Error(`The table of pages of this bundle has no ${path}.`);
  }

  return entry.text[language];
}

/** Names a public page, in the language it is being shown in. */
export function usePublicPage(path: PagePath): void {
  usePageMeta(pageMeta(path, useLanguage()));
}

/**
 * Names the page the visitor is on.
 *
 * Every route is answered with the same index page, so without this the whole
 * site is one title and one description to a tab bar and to a crawler that
 * renders. Pages that should never turn up in a search - an editor behind its
 * key, the admin views, a path that does not exist - say so here as well.
 *
 * The server writes the canonical address and the addresses of the page in
 * every other language for the page that was loaded; they follow the visitor
 * from there.
 */
export function usePageMeta({ title, description, index = true, translated = true }: PageMeta): void {
  const { pathname } = useLocation();
  const language = useLanguage();
  const site = useBrand().name;

  useEffect(() => {
    const full = `${title} - ${site}`;

    document.title = full;
    document.documentElement.lang = tagOf(language);

    set('name', 'description', description);
    set('property', 'og:title', full);
    set('property', 'og:description', description);
    set('property', 'og:locale', OG_LOCALES[language]);
    set('name', 'twitter:title', full);
    set('name', 'twitter:description', description);
    set('name', 'robots', index ? undefined : 'noindex');

    // the server only writes these when it knows its public address, and
    // then for the page that was loaded - a page not to be indexed has none
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (canonical === null) {
      return;
    }

    const origin = new URL(canonical.href).origin;
    const address = `${origin}${pathname}`;

    canonical.href = address;
    set('property', 'og:url', index ? address : undefined);

    alternates(index && translated ? origin : null, withoutLanguage(pathname));
  }, [title, description, index, translated, pathname, language, site]);
}

/**
 * The same page in every language, and the address without one for whoever
 * matches none of them - or none of that, for a page that is not indexed.
 */
function alternates(origin: string | null, path: string) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove());

  if (origin === null) {
    return;
  }

  const links: [string, string][] = [
    ...LANGUAGES.flatMap((language) =>
      hreflangsOf(language).map((hreflang): [string, string] => [hreflang, inLanguage(language, path)]),
    ),
    ['x-default', path],
  ];

  for (const [hreflang, href] of links) {
    const link = document.createElement('link');

    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = `${origin}${href}`;

    document.head.appendChild(link);
  }
}

/** Sets a meta tag, creating it if needed; no value removes it. */
function set(attribute: 'name' | 'property', key: string, value: string | undefined): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (value === undefined) {
    tag?.remove();
    return;
  }

  if (tag === null) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.content = value;
}

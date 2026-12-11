import type { ReactNode } from 'react';

import { OPERATOR } from '../contact';
import { useT } from '../i18n';

/** A link inside the running text of a legal page. */
export const LEGAL_LINK = 'link';

interface Props {
  title: string;
  /** What a translation says about the English version being the one that applies; nothing in English. */
  binding: ((english: (text: string) => ReactNode) => ReactNode) | null;
  /** Where the English version is. */
  english: string;
  intro: ReactNode;
  children: ReactNode;
}

/**
 * The frame of the terms and the privacy policy: one narrow column to be read
 * from the top, with the note that a translation is only a translation.
 */
export function LegalPage({ title, binding, english, intro, children }: Props) {
  return (
    // a measure of about seventy characters, under the bar's name rather than in the middle of the window
    <div className="mx-auto w-full max-w-5xl px-5 pb-8 pt-12 sm:px-10 sm:pt-16">
      <div className="max-w-[44rem]">
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-display sm:text-4xl">{title}</h1>

        {binding && (
          <p className="mt-5 border-l-2 border-accent-500 pl-4 text-sm text-grey-700 dark:border-accent-400 dark:text-grey-400">
            {binding((text) => (
              // a link to the other language, which has to leave this one
              <a className={LEGAL_LINK} href={english} hrefLang="en" lang="en">
                {text}
              </a>
            ))}
          </p>
        )}

        <p className="mt-4 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{intro}</p>

        {children}
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2.5 space-y-3 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{children}</div>
    </section>
  );
}

/**
 * Who runs this site and where, as the privacy policy and the legal notice
 * both give it - with whatever else belongs under it, like a mailbox.
 */
export function OperatorAddress({ children }: { children?: ReactNode }) {
  const country = useT().common.operatorCountry;

  return (
    <address className="not-italic">
      {OPERATOR.name}
      <br />
      {OPERATOR.street}
      <br />
      {OPERATOR.city}
      <br />
      {country}
      {children && (
        <>
          <br />
          {children}
        </>
      )}
    </address>
  );
}

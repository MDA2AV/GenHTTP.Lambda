import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { Reveal } from '@genhttp-lambda/kit/components/Reveal';
import { sentences, useLanguage } from '@genhttp-lambda/kit/i18n';
import { Link } from '@genhttp-lambda/kit/i18n/links';
import { REPOSITORY } from '@genhttp-lambda/kit/installation';
import { usePublicPage } from '@genhttp-lambda/kit/meta';

import { Screen } from '../components/Screen';
import { Stats } from '../components/Stats';
import { CONTACT_MAIL } from '../contact';
import { useT } from '../i18n';
import type { Messages } from '../locales/en';

type Said = Messages['platform'];

type Key = keyof Said['features'];

/** The picture each feature's section shows; the domain is drawn rather than shot. */
const SCREENS: Partial<Record<Key, Omit<ScreenOf, 'alt'>>> = {
  build: { name: 'app', single: true, width: 1800, height: 1140, address: 'kestrel-courts.genhttp.run' },
  change: { name: 'change', width: 1800, height: 1050, address: 'genhttp.dev/build?app=kestrel-courts' },
  drafts: { name: 'draft', single: true, width: 1800, height: 1140, address: 'genhttp.dev/features/3fa9c1…/' },
  history: { name: 'history', width: 1800, height: 1050, address: 'genhttp.dev/editor/••••••/history' },
  about: { name: 'about', width: 1800, height: 1050, address: 'genhttp.dev/editor/••••••/docs' },
  records: { name: 'records', width: 1800, height: 1050, address: 'genhttp.dev/editor/••••••/database' },
  keys: { name: 'keys', width: 1422, height: 375, address: 'genhttp.dev/editor/••••••/secrets' },
  analytics: { name: 'analytics', width: 1800, height: 1050, address: 'genhttp.dev/editor/••••••/analytics' },
  code: { name: 'code', width: 1800, height: 1050, address: 'genhttp.dev/editor/••••••/code' },
  publish: { name: 'source', width: 1800, height: 1050, address: 'genhttp.dev/en/source/kestrel-courts' },
};

interface ScreenOf {
  name: string;
  single?: boolean;
  width: number;
  height: number;
  address: string;
  alt: string;
}

/**
 * The three parts of the page, and the features in each, in the order they
 * are read. The first of what is behind an app leads it on its own, the rest
 * are read in pairs - analytics beside the records and the keys beside the
 * domain, so that the two of a pair are about as tall.
 */
const GROUPS: { id: string; features: Key[]; lead?: Key }[] = [
  { id: 'make', features: ['build', 'change'] },
  { id: 'behind', lead: 'drafts', features: ['history', 'about', 'records', 'analytics', 'keys', 'domain'] },
  { id: 'yours', features: ['code', 'publish'] },
];

/** Every feature in the order of the page, which numbers them. */
const ORDER: Key[] = GROUPS.flatMap((group) => [...(group.lead ? [group.lead] : []), ...group.features]);

/** A feature's number on the page: 01, 02 … */
const numberOf = (key: Key) => String(ORDER.indexOf(key) + 1).padStart(2, '0');

/**
 * The front page of genhttp.dev - an AI app builder with free hosting, for
 * both groups - told as what every app gets: building and changing it
 * briefly, since /build and /ship say that at length, and then what keeps an
 * app useful once people use it - each in a section of its own, with a
 * screenshot of the real editor. It was the features page (/platform) until
 * the owner made it the front page, and /platform leads here now.
 *
 * Every picture shows one example app, so the page reads as one app's story
 * rather than as a catalogue: a tennis club's court booking - the first one
 * being asked for on /build and the agent answering that it is online, so a
 * visitor sees how building one feels before anything else. They are
 * screenshots of the real editor and workspace, taken on an installation run
 * for them; the app, its records, its visitors and its history were made up
 * for it.
 *
 * Laid out as a book is: an open first page, a line of contents, three
 * chapters whose features are read in pairs - the first of the second on its
 * own, since drafts are what the rest is built around - and a quiet last
 * page. Every feature is in the markup as it is sent, none behind a tab.
 */
export function Landing() {
  usePublicPage('/');

  const said = useT().platform;
  const language = useLanguage();
  const location = useLocation();

  // a link from another page may name a section; it is there once laid out
  useEffect(() => {
    const id = location.hash.slice(1);

    if (!id) {
      return;
    }

    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 80);

    return () => window.clearTimeout(timer);
  }, [location]);

  // anchors, so they lead somewhere without a script - and scroll smoothly where one runs
  const jump = (id: string) => (event: React.MouseEvent) => {
    const target = document.getElementById(id);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }
  };

  const titles: Record<string, { title: string; text: string }> = {
    make: { title: said.makeTitle, text: said.makeText },
    behind: { title: said.behindTitle, text: said.behindText },
    yours: { title: said.yoursTitle, text: said.yoursText },
  };

  return (
    <div className="w-full">
      {/* ------------------------------------------------------------- the hero */}

      <section className="mx-auto max-w-5xl px-5 pt-12 sm:px-10 sm:pt-16">
        <div className="max-w-3xl">
          {/* what the page is found by leads the heading, in the words people search for */}
          <h1 className="rise text-4xl font-semibold leading-[1.06] tracking-display sm:text-5xl">
            <span className="mb-4 block font-sans text-xs font-semibold leading-normal tracking-wide text-accent-600 dark:text-accent-400">
              {said.eyebrow}
            </span>
            {sentences(language, said.title, said.titleAccent)}
          </h1>

          <p className="rise mt-6 max-w-2xl text-base leading-relaxed text-grey-700 sm:text-lg dark:text-grey-400" style={{ animationDelay: '80ms' }}>
            {said.intro}
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-3" style={{ animationDelay: '140ms' }}>
            <Link to="/build" className="btn-primary !px-5 !py-2.5">
              {said.build} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/ship" className="btn-secondary !px-5 !py-2.5">
              {said.ownAgent}
            </Link>
            <span className="text-sm text-grey-700 dark:text-grey-400">{said.free}</span>
          </div>
        </div>

        {/* how it starts: the app asked for on /build, and the agent's answer that it is online */}
        <Reveal className="mt-12">
          <Screen
            name="build"
            width={1800}
            height={1050}
            alt={said.heroAlt}
            address="genhttp.dev/build?app=kestrel-courts"
            zoom={said.zoom}
            close={said.close}
          />
          <p className="mt-3 text-xs leading-relaxed text-grey-700 dark:text-grey-400">{said.example}</p>
        </Reveal>

        {/* live snapshot of this instance: how many apps run on one server and how little it takes */}
        <Stats said={said.stats} />

        {/* every feature, at a glance: a line of contents rather than a row of buttons */}
        <nav aria-label={said.contents} className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-y border-grey-200 py-4 text-sm dark:border-ink-800">
          <span className="mr-1 font-mono text-xs uppercase text-grey-700 dark:text-grey-400">{said.contents}</span>
          {ORDER.map((key) => (
            <a key={key} href={`#${key}`} onClick={jump(key)} className="underline-offset-4 hover:underline">
              <span className="mr-1 font-mono text-xs text-accent-600 dark:text-accent-400">{numberOf(key)}</span>
              {said.features[key].name}
            </a>
          ))}
        </nav>
      </section>

      {/* ------------------------------------------------------------- the chapters */}

      {GROUPS.map((group, index) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="mx-auto max-w-5xl scroll-mt-20 px-5 sm:px-10">
          {/* the line under the contents opens the first chapter; the others open with one of their own */}
          <div className={`py-14 ${index > 0 ? 'border-t border-grey-200 dark:border-ink-800' : ''}`}>
            <Reveal className="max-w-2xl">
              <h2 id={`${group.id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {titles[group.id].title}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{titles[group.id].text}</p>
            </Reveal>

            {group.lead && <Spotlight id={group.lead} said={said} />}

            <div className={`grid gap-x-10 lg:grid-cols-2 ${group.lead ? 'mt-12' : 'mt-10'}`}>
              {group.features.map((key) => (
                <Feature key={key} id={key} said={said} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ----------------------------------------------------------------- close */}

      <section className="mx-auto max-w-5xl px-5 sm:px-10">
        <Reveal className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-grey-200 pt-14 dark:border-ink-800">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {sentences(language, said.closeTitle, said.closeAccent)}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">
              {said.openSource(
                (text) => (
                  <Link to="/self-hosting" className="link">
                    {text}
                  </Link>
                ),
                (text) => (
                  <a href={REPOSITORY} target="_blank" rel="noreferrer" className="link">
                    {text}
                  </a>
                ),
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link to="/build" className="btn-primary !px-5 !py-2.5">
              {said.closeBuild} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/ship" className="btn-secondary !px-5 !py-2.5">
              {said.closeShip}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/** What a feature says about itself: its number and name, its heading, what it does and three points. */
function Words({ id, said, large = false }: { id: Key; said: Said; large?: boolean }) {
  const feature = said.features[id];

  return (
    <div>
      <p className="font-mono text-xs text-accent-600 dark:text-accent-400">
        {numberOf(id)} · {feature.name}
      </p>
      <h3 id={`${id}-title`} className={`mt-3 font-semibold tracking-tight ${large ? 'text-xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
        {feature.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{feature.text}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-grey-700 dark:text-grey-400">
        {feature.points.map((point) => (
          <li key={point} className="flex gap-2">
            <span aria-hidden="true">—</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {id === 'domain' && (
        <p className="mt-4">
          <a href={`mailto:${CONTACT_MAIL}?subject=${encodeURIComponent(said.domainSubject)}`} className="link text-sm font-semibold">
            {said.domainAsk} <span aria-hidden="true">→</span>
          </a>
        </p>
      )}
    </div>
  );
}

/** A feature's picture: a screenshot of the editor, or the domain drawn. */
function Picture({ id, said }: { id: Key; said: Said }) {
  const screen = SCREENS[id];
  const feature = said.features[id];

  if (!screen) {
    return <OwnDomain alt={feature.alt} tier={said.domainOwn} />;
  }

  return (
    <Screen
      {...screen}
      alt={feature.alt}
      zoom={said.zoom}
      close={said.close}
      badge={
        id === 'drafts' ? (
          <span className="shrink-0 rounded-md bg-accent-500/10 px-2 py-0.5 text-xs font-semibold text-accent-700 dark:bg-accent-400/15 dark:text-accent-400">
            {said.draftBadge}
          </span>
        ) : undefined
      }
    />
  );
}

/**
 * One feature of a pair: its words above its picture. The two of a pair share
 * their rows (a subgrid), so their pictures start level however long the
 * words beside them are - and a short picture stays under its words rather
 * than being pushed down to the other's foot. The space after a feature is
 * left out on the last row, which the chapter's own space follows.
 */
function Feature({ id, said }: { id: Key; said: Said }) {
  return (
    <Reveal className="row-span-2 grid min-w-0 grid-rows-subgrid pb-14 last:pb-0 lg:[&:nth-last-child(2)]:pb-0">
      {/* min-w-0: an address in a frame is no reason for a column to be wider than the screen */}
      <article id={id} aria-labelledby={`${id}-title`} className="row-span-2 grid min-w-0 scroll-mt-24 grid-rows-subgrid">
        <div className="pb-6">
          <Words id={id} said={said} />
        </div>
        <div className="min-w-0">
          <Picture id={id} said={said} />
        </div>
      </article>
    </Reveal>
  );
}

/** The feature a chapter is built around, across its width: the words beside a larger picture. */
function Spotlight({ id, said }: { id: Key; said: Said }) {
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-12 grid scroll-mt-24 items-center gap-8 border-b border-grey-200 pb-12 lg:grid-cols-12 lg:gap-10 dark:border-ink-800"
    >
      <Reveal className="min-w-0 lg:col-span-5">
        <Words id={id} said={said} large />
      </Reveal>
      <Reveal delay={120} className="min-w-0 lg:col-span-7">
        <Picture id={id} said={said} />
      </Reveal>
    </article>
  );
}

/**
 * The domain, drawn rather than shot: what changes is the address in the
 * bar, which a screenshot of the editor would not show - the app's address
 * here above, the club's own below, the same page in both.
 */
function OwnDomain({ alt, tier }: { alt: string; tier: string }) {
  return (
    <figure className="studio-object overflow-hidden rounded-xl bg-white dark:bg-ink-900" role="img" aria-label={alt}>
      <div aria-hidden="true" className="space-y-3 p-6 sm:p-8">
        <Bar muted>kestrel-courts.genhttp.run</Bar>
        <div className="flex justify-center text-logo-500 dark:text-logo-400">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 4v16M6 14l6 6 6-6" />
          </svg>
        </div>
        <Bar tier={tier}>book.kestrellane.club</Bar>

        {/* the same page at both: the club's booking, in a few strokes */}
        <div className="!mt-6 overflow-hidden rounded-lg border border-grey-200 dark:border-ink-800">
          <div className="flex items-center gap-2 bg-[#1f5c45] px-3 py-2 text-[11px] font-semibold text-white">
            <span className="h-3 w-3 rounded-full bg-[#d9e85a]" />
            Kestrel Lane Tennis Club
          </div>
          <div className="grid grid-cols-4 gap-1.5 bg-white p-3 dark:bg-ink-900">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={`h-4 rounded-sm ${[1, 2, 5, 7, 8, 11].includes(i) ? 'bg-[#f7e3d9] dark:bg-[#5a3a2e]' : 'border border-dashed border-grey-300 dark:border-ink-700'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

function Bar({ children, muted, tier }: { children: ReactNode; muted?: boolean; tier?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-lg px-3.5 py-2.5 font-mono text-[13px] sm:text-sm ${
        muted
          ? 'border border-grey-200 text-grey-700 dark:border-ink-800 dark:text-grey-400'
          : 'border-l-2 border-logo-500 bg-grey-100 font-semibold text-grey-900 dark:border-logo-400 dark:bg-ink-850 dark:text-grey-100'
      }`}
    >
      {/* the address is what the picture is about: the tier goes under it on a phone rather than cut it short */}
      <span className={`mr-auto min-w-0 break-all ${muted ? 'line-through decoration-grey-400/70' : ''}`}>{children}</span>
      {tier && (
        <span className="shrink-0 rounded-md bg-logo-500/10 px-2 py-0.5 font-sans text-xs font-semibold text-logo-700 dark:bg-logo-400/15 dark:text-logo-400">{tier}</span>
      )}
    </div>
  );
}

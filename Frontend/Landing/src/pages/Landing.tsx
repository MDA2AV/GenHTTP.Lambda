import { isOwn, useBrand } from '@genhttp-lambda/kit/brand';
import { IconGitHub } from '@genhttp-lambda/kit/components/Icons';
import { sentences, useLanguage } from '@genhttp-lambda/kit/i18n';
import { Link } from '@genhttp-lambda/kit/i18n/links';
import { REPOSITORY } from '@genhttp-lambda/kit/installation';
import { usePublicPage } from '@genhttp-lambda/kit/meta';
import { useProfile } from '@genhttp-lambda/kit/profile';

import { useT } from '../i18n';
import { EnterpriseLanding } from './EnterpriseLanding';
import { Heading, useBuildOffered } from './parts';

/** What whoever runs an installation reads: its configuration, its operations, every route. */
const REFERENCE = `${REPOSITORY}/blob/main/docs/reference.md`;

/**
 * The front page of an installation somebody runs for themselves - or, where
 * an organization runs it for its people, the page its colleagues are
 * addressed on (see EnterpriseLanding): they come to have their tools built,
 * not to run the platform. The menu is the same on both.
 */
export function Landing() {
  usePublicPage('/');

  return useProfile() === 'enterprise' ? <EnterpriseLanding /> : <OperatorLanding />;
}

/**
 * The front page for whoever runs the installation, or is deciding to.
 *
 * Nothing on it is selling: whoever opens it has the platform already, or is
 * deciding whether to run it. So it says what it does in a screen, leads to
 * the two ways to build - the workspace (/build), where there is an agent
 * behind it, and one's own agent over MCP (/ship) - and then what every app
 * gets, how it runs and where to look next.
 */
function OperatorLanding() {
  const said = useT().landing;
  const language = useLanguage();
  const brand = useBrand();
  const available = useBuildOffered();

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-10">
      <section className="pb-14 pt-12 sm:pt-16">
        <div className="max-w-3xl">
          {/* what this installation is: the platform's edition, or the name its operator gave it */}
          <p className="rise text-xs font-semibold tracking-wide text-accent-600 dark:text-accent-400">
            {isOwn(brand) ? brand.name : said.eyebrow}
          </p>

          <h1 className="rise mt-4 text-4xl font-semibold leading-[1.06] tracking-display sm:text-5xl" style={{ animationDelay: '40ms' }}>
            {sentences(language, said.headline, said.headlineAccent)}
          </h1>

          <p className="rise mt-6 text-base leading-relaxed text-grey-700 sm:text-lg dark:text-grey-400" style={{ animationDelay: '80ms' }}>
            {said.intro}
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-3" style={{ animationDelay: '140ms' }}>
            {available !== false && (
              <Link to="/build" className="btn-primary !px-5 !py-2.5">
                {said.describe} <span aria-hidden="true">→</span>
              </Link>
            )}

            <Link to="/ship" className={`${available !== false ? 'btn-secondary' : 'btn-primary'} !px-5 !py-2.5`}>
              {said.connect}
            </Link>

            <Link to="/editor/create" className="text-sm font-medium text-grey-700 underline underline-offset-4 hover:text-grey-900 dark:text-grey-400 dark:hover:text-grey-100">
              {said.write}
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- what every app gets */}
      <section className="border-t border-grey-200 py-12 dark:border-ink-800">
        <Heading>{said.featuresTitle}</Heading>

        <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {said.features.map((feature) => (
            <li key={feature.title}>
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-grey-700 dark:text-grey-400">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------- how it runs: a sheet to read, as a spec is */}
      <section className="studio-object rounded-xl bg-white p-6 sm:p-8 dark:bg-ink-900">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-grey-200 pb-4 dark:border-ink-800">
          <h2 className="text-xl font-semibold tracking-tight">{said.runsTitle}</h2>
          <a href={REPOSITORY} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 text-xs">
            <IconGitHub className="h-3.5 w-3.5" />
            {said.repository}
          </a>
        </div>

        <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {said.runs.map((fact) => (
            <div key={fact.title}>
              <dt className="text-sm font-semibold">{fact.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-grey-700 dark:text-grey-400">{fact.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ------------------------------------------------------- where to look next */}
      <section className="pt-14">
        <Heading>{said.aroundTitle}</Heading>

        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
          <Place to="/editor/create" {...said.around.demos} />
          <Place to="/showcase" {...said.around.showcase} />
          <Place to="/api/v1/scalar/" {...said.around.api} />
          <Place to="/source" {...said.around.sources} />
          <Place to="/admin" {...said.around.admin} />
          <Place href={REFERENCE} {...said.around.reference} />
        </ul>
      </section>
    </div>
  );
}

type PlaceProps = { title: string; text: string } & ({ to: string; href?: never } | { href: string; to?: never });

/** A page of this installation to look at next, or - with href - one elsewhere: a line of a directory. */
function Place(props: PlaceProps) {
  const { title, text } = props;

  const inside = (
    <>
      <span className="min-w-0">
        <span className="block text-sm font-semibold underline-offset-4 group-hover:underline">{title}</span>
        <span className="mt-0.5 block text-sm leading-relaxed text-grey-700 dark:text-grey-400">{text}</span>
      </span>
      <span aria-hidden="true" className="shrink-0 text-sm text-accent-600 transition-transform group-hover:translate-x-0.5 dark:text-accent-400">
        {props.href !== undefined ? '↗' : '→'}
      </span>
    </>
  );

  const look = 'group flex h-full items-start justify-between gap-4 border-b border-grey-200 py-4 dark:border-ink-800';

  return (
    <li>
      {props.href !== undefined ? (
        <a href={props.href} target="_blank" rel="noreferrer" className={look}>
          {inside}
        </a>
      ) : (
        <Link to={props.to} className={look}>
          {inside}
        </Link>
      )}
    </li>
  );
}

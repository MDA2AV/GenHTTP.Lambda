import type { ReactNode } from 'react';

import { useCopy } from '@genhttp-lambda/kit/ui/copy';
import { IconCheck, IconCopy, IconGitHub, IconLayers } from '@genhttp-lambda/kit/components/Icons';
import { Reveal } from '@genhttp-lambda/kit/components/Reveal';
import { sentences, useLanguage } from '@genhttp-lambda/kit/i18n';
import { Link } from '@genhttp-lambda/kit/i18n/links';
import { REPOSITORY } from '@genhttp-lambda/kit/installation';
import { usePublicPage } from '@genhttp-lambda/kit/meta';
import { useLifetimes } from '@genhttp-lambda/kit/site';

import { useT } from '../i18n';

/** The command the README starts the community edition with. */
const RUN = 'docker run -d -p 8080:8080 -v lambda-data:/data -e LAMBDA_ADMIN_TOKEN=secure-password genhttp/lambda';

const README = `${REPOSITORY}#running-it`;

const DOCKER_HUB = 'https://hub.docker.com/r/genhttp/lambda';

/**
 * genhttp.dev and the community edition side by side, so whoever reads the
 * site learns that the platform can be run elsewhere and what that changes.
 *
 * Neither is sold over the other - decided by the owner: the two are drawn
 * alike, in the same order, with the same weight of button, and every row of
 * the comparison says a fact of each. What suits somebody is theirs to tell.
 */
export function SelfHosting() {
  usePublicPage('/self-hosting');

  const t = useT();
  const said = t.selfHosting;
  const language = useLanguage();

  const { offlineDays } = useLifetimes();
  const [copied, copy] = useCopy(RUN);

  const github = (text: string) => (
    <a href={REPOSITORY} target="_blank" rel="noreferrer" className="link">
      {text}
    </a>
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-10">
      {/* ------------------------------------------------------------- the hero */}

      <section className="pb-12 pt-12 sm:pt-16">
        <div className="max-w-3xl">
          <p className="rise text-xs font-semibold tracking-wide text-accent-600 dark:text-accent-400">{said.eyebrow}</p>

          <h1 className="rise mt-4 text-4xl font-semibold leading-[1.06] tracking-display sm:text-5xl" style={{ animationDelay: '40ms' }}>
            {sentences(language, said.title, said.titleAccent)}
          </h1>

          <p className="rise mt-6 text-base leading-relaxed text-grey-700 sm:text-lg dark:text-grey-400" style={{ animationDelay: '80ms' }}>
            {said.intro}
          </p>
        </div>

        {/* ---------------------------------------------------------- the two */}

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <Edition
              {...said.cloud}
              action={
                <Link to="/build" className="btn-primary !px-5 !py-2.5">
                  {said.cloud.action} <span aria-hidden="true">→</span>
                </Link>
              }
            />
          </Reveal>
          <Reveal delay={100} className="h-full">
            <Edition
              {...said.community}
              action={
                <a href={README} target="_blank" rel="noreferrer" className="btn-primary !px-5 !py-2.5">
                  {said.community.action} <span aria-hidden="true">→</span>
                </a>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- the same in both */}

      <section className="border-t border-grey-200 py-14 dark:border-ink-800" aria-labelledby="same">
        <Reveal>
          <h2 id="same" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {said.sameTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.sameText}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {said.same.map((thing) => (
              <li key={thing} className="flex gap-2">
                <span aria-hidden="true" className="text-accent-600 dark:text-accent-400">
                  —
                </span>
                <span>{thing}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------ what differs */}

      <section className="border-t border-grey-200 py-14 dark:border-ink-800" aria-labelledby="differ">
        <Reveal>
          <h2 id="differ" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {said.differTitle}
          </h2>

          {/* a table where there is room for three columns, and a list per question where there is not */}
          <table className="mt-6 hidden w-full border-collapse text-left text-sm md:table">
            <thead>
              <tr className="border-b border-grey-300 dark:border-ink-700">
                <th scope="col" className="w-[24%] py-3 pr-6 font-medium text-grey-700 dark:text-grey-400">
                  <span className="sr-only">{said.aspect}</span>
                </th>
                {[said.cloud, said.community].map((edition) => (
                  <th key={edition.name} scope="col" className="w-[38%] py-3 pr-6 align-bottom">
                    <span className="block font-mono text-xs uppercase text-grey-700 dark:text-grey-400">{edition.kicker}</span>
                    <span className="mt-0.5 block text-base font-semibold">{edition.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {said.rows(offlineDays).map(([aspect, cloud, community]) => (
                <tr key={aspect} className="border-b border-grey-200 align-top last:border-b-0 dark:border-ink-800">
                  <th scope="row" className="py-3.5 pr-6 font-medium">
                    {aspect}
                  </th>
                  <td className="py-3.5 pr-6 leading-relaxed text-grey-700 dark:text-grey-400">{cloud}</td>
                  <td className="py-3.5 pr-6 leading-relaxed text-grey-700 dark:text-grey-400">{community}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="mt-6 divide-y divide-grey-200 border-t border-grey-200 md:hidden dark:divide-ink-800 dark:border-ink-800">
            {said.rows(offlineDays).map(([aspect, cloud, community]) => (
              <div key={aspect} className="py-4">
                <dt className="text-sm font-semibold">{aspect}</dt>
                <dd className="mt-2 grid grid-cols-2 gap-4 text-sm leading-relaxed text-grey-700 dark:text-grey-400">
                  <span>
                    <span className="block font-mono text-[11px] uppercase text-grey-900 dark:text-grey-200">{said.cloud.name}</span>
                    {cloud}
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase text-grey-900 dark:text-grey-200">{said.community.name}</span>
                    {community}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ---------------------------------- moving between, which one suits, getting started */}

      <section className="space-y-12 border-t border-grey-200 py-14 dark:border-ink-800">
        <Reveal className="max-w-3xl">
          <h2 id="move" className="text-xl font-semibold tracking-tight sm:text-2xl">
            {said.moveTitle}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.move}</p>
        </Reveal>

        <Reveal>
          <h2 id="pick" className="text-xl font-semibold tracking-tight sm:text-2xl">
            {said.pickTitle}
          </h2>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            {[said.pickCloud, said.pickCommunity].map((pick) => (
              <div key={pick.title} className="border-t-2 border-accent-500 pt-5 dark:border-accent-400">
                <h3 className="text-base font-semibold">{pick.title}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-grey-700 dark:text-grey-400">
                  {pick.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="border-t border-grey-200 pt-10 dark:border-ink-800">
          <h2 id="start" className="text-xl font-semibold tracking-tight sm:text-2xl">
            {said.startTitle}
          </h2>

          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">{said.startCloud.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.startCloud.text}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link to="/build" className="link font-semibold">
                  {said.cloud.action} <span aria-hidden="true">→</span>
                </Link>
                <Link to="/ship" className="link font-semibold">
                  {said.connect} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-semibold">{said.startCommunity.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.startCommunity.text}</p>

              <div className="code-block mt-4">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pl-4 pr-1.5">
                  <span className="truncate font-mono text-xs text-espresso-muted">{t.connect.terminal}</span>
                  <button
                    type="button"
                    onClick={copy}
                    className="my-1 flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-espresso-fg transition-colors hover:bg-white/10"
                  >
                    {copied ? <IconCheck className="h-4 w-4 text-emerald-400" /> : <IconCopy />}
                    {copied ? t.common.copied : t.common.copy}
                  </button>
                </div>
                {/* a command wraps rather than running off the side of a phone */}
                <pre className="whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-relaxed">{RUN}</pre>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a href={README} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 font-semibold">
                  <IconGitHub className="h-4 w-4" />
                  {said.readme}
                </a>
                <a href={DOCKER_HUB} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 font-semibold">
                  <IconLayers className="h-4 w-4" />
                  {said.dockerHub}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* -------------------------------------------------------------- the code */}

      <section className="border-t border-grey-200 pt-10 dark:border-ink-800" aria-labelledby="source">
        <Reveal className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="source" className="text-lg font-semibold">
              {said.sourceTitle}
            </h2>
            <p className="mt-1 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.source(github)}</p>
          </div>
          <a href={REPOSITORY} target="_blank" rel="noreferrer" className="btn-secondary shrink-0">
            <IconGitHub />
            MDA2AV/GenHTTP.Lambda
          </a>
        </Reveal>
      </section>
    </div>
  );
}

interface EditionProps {
  kicker: string;
  name: string;
  summary: string;
  points: string[];
  action: ReactNode;
}

/** One edition, drawn exactly like the other: an object of the same size, the same button. */
function Edition({ kicker, name, summary, points, action }: EditionProps) {
  return (
    <div className="studio-object flex h-full flex-col justify-between gap-6 rounded-xl bg-white p-6 sm:p-7 dark:bg-ink-900">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-600 dark:text-accent-400">{kicker}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{name}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{summary}</p>
        <ul className="mt-5 space-y-2 text-sm text-grey-700 dark:text-grey-400">
          {points.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true">—</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>{action}</div>
    </div>
  );
}

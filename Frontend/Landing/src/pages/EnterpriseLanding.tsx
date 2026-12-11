import { isOwn, useBrand } from '@genhttp-lambda/kit/brand';
import { Questions } from '@genhttp-lambda/kit/components/Questions';
import { sentences, useLanguage } from '@genhttp-lambda/kit/i18n';
import { Link } from '@genhttp-lambda/kit/i18n/links';

import { useT } from '../i18n';
import { Heading, useBuildOffered } from './parts';

/**
 * The front page of an installation an organization runs for its people, for
 * the colleagues who come to have their tools built - most of whom do not
 * write code. It says what they can have built for their work and how that
 * goes, leads to the box on /build - or, for whoever works with an agent of
 * their own, to /ship - and answers what they ask first. Nothing about
 * running the platform, nor a link to its project: that is the operators'.
 */
export function EnterpriseLanding() {
  const said = useT().enterpriseLanding;
  const language = useLanguage();
  const brand = useBrand();
  const available = useBuildOffered();

  const showcase = (text: string) => (
    <Link to="/showcase" className="link">
      {text}
    </Link>
  );

  const describe = (
    <Link to="/build" className="btn-primary !px-5 !py-2.5">
      {said.describe} <span aria-hidden="true">→</span>
    </Link>
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-10">
      <section className="pb-14 pt-12 sm:pt-16">
        <div className="max-w-3xl">
          {/* whose it is: the name its operator gave it, or what it is for */}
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
            {available !== false && describe}

            <Link to="/ship" className={`${available !== false ? 'btn-secondary' : 'btn-primary'} !px-5 !py-2.5`}>
              {said.own}
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- what people build here */}
      <section className="border-t border-grey-200 py-12 dark:border-ink-800">
        <Heading>{said.examplesTitle}</Heading>

        <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {said.examples.map((example) => (
            <li key={example.title}>
              <h3 className="text-base font-semibold">{example.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-grey-700 dark:text-grey-400">{example.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------- how it works: the questions' own line follows */}
      <section className="border-t border-grey-200 pt-12 dark:border-ink-800">
        <Heading>{said.stepsTitle}</Heading>

        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {said.steps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true" className="font-mono text-xs font-semibold tabular-nums text-accent-600 dark:text-accent-400">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-grey-700 dark:text-grey-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------------------- what people ask first */}
      <div className="max-w-3xl">
        <Questions title={said.questionsTitle} questions={said.questions(showcase)} />

        {available !== false && <div className="mt-12">{describe}</div>}
      </div>
    </div>
  );
}

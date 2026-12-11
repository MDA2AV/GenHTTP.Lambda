import type { ReactNode } from 'react';

import { useT } from '../i18n';
import { Link } from '../i18n/links';
import { useCopy } from '../ui/copy';
import { ConnectAgent } from './ConnectAgent';
import { IconCheck, IconCopy } from './Icons';

/**
 * /ship: how to connect an agent of one's own and have it publish an app here
 * - a guide in three steps and nothing else, the same on every installation,
 * with the words its site gives it. One column to read down, as a guide is.
 *
 * The first step is the one place the address of the MCP endpoint is set out
 * for every agent people have (ConnectAgent); the second says what to say to
 * the agent, each line copied with a press; the third what comes back. What
 * the site adds - why it is worth it, the questions people ask - follows.
 */
export interface GuideWords {
  eyebrow: string;
  title: string;
  intro: string;
  /** Short facts under the introduction, a line each. */
  facts?: string[];
  stepsTitle: string;
  step: (n: number) => string;
  steps: { title: string; body: string }[];
  /** Above what to say to the agent, in the second step. */
  sayLike: string;
  asks: string[];
  /** The way to the workspace, for whoever has no agent of their own. */
  noAgent: string;
}

export function AgentGuide({ words, origin, children }: { words: GuideWords; origin: string; children?: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 sm:px-10">
      <section className="pb-12 pt-12 sm:pt-16">
        <h1 className="rise text-4xl font-semibold leading-[1.06] tracking-display sm:text-5xl">
          <span className="mb-4 block font-sans text-xs font-semibold leading-normal tracking-wide text-accent-600 dark:text-accent-400">
            {words.eyebrow}
          </span>
          {words.title}
        </h1>

        <p className="rise mt-6 text-base leading-relaxed text-grey-700 sm:text-lg dark:text-grey-400" style={{ animationDelay: '80ms' }}>
          {words.intro}
        </p>

        {words.facts && (
          <ul className="rise mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium" style={{ animationDelay: '140ms' }}>
            {words.facts.map((fact) => (
              <li key={fact}>
                <span aria-hidden="true">— </span>
                {fact}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="border-t border-grey-200 py-12 dark:border-ink-800" aria-labelledby="steps">
        <h2 id="steps" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {words.stepsTitle}
        </h2>

        <ol className="mt-10 space-y-12">
          {words.steps.map((step, index) => (
            <li key={step.title} className="grid gap-x-4 gap-y-2 sm:grid-cols-[3rem_1fr]">
              <span aria-hidden="true" className="pt-1 font-mono text-sm font-semibold tabular-nums text-accent-600 dark:text-accent-400">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="min-w-0">
                <p className="sr-only">{words.step(index + 1)}</p>
                <h3 className="text-lg font-semibold sm:text-xl">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{step.body}</p>

                {index === 0 && (
                  <div className="mt-5">
                    <ConnectAgent origin={origin} />
                  </div>
                )}

                {index === 1 && (
                  <div className="mt-5">
                    <p className="text-sm font-medium">{words.sayLike}</p>
                    <div className="mt-3 grid gap-2.5">
                      {words.asks.map((ask) => (
                        <SayThis key={ask} text={ask} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="pb-8">
        {children}

        <p className="mt-12 text-center text-sm">
          <Link to="/build" className="link font-semibold">
            {words.noAgent} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </div>
  );
}

/** Something to say to the agent, which copies itself when pressed. */
function SayThis({ text }: { text: string }) {
  const [copied, copy] = useCopy(text);
  const t = useT();

  return (
    <button type="button" onClick={copy} className="btn-primary w-full !justify-between !px-4 !py-3 text-left !font-medium">
      <span className="flex-1">{text}</span>
      <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium opacity-90">
        {copied ? <IconCheck className="h-4 w-4" /> : <IconCopy />}
        <span className="hidden sm:inline">{copied ? t.common.copied : t.common.copy}</span>
      </span>
    </button>
  );
}

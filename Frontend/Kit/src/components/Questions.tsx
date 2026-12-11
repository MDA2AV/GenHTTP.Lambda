import type { ReactNode } from 'react';

/**
 * Questions people ask before they start, folded away under a heading: there
 * for whoever wants to know first and for a search engine, which reads them
 * in the page as it is sent, without pushing the page's own business down.
 * Hairlines between them and a plus that turns into a cross as one opens -
 * a list to run an eye down, not a stack of boxes.
 */
export function Questions({ title, questions, id = 'questions' }: { title: string; questions: [string, ReactNode][]; id?: string }) {
  return (
    <section className="mt-16 border-t border-grey-200 pt-12 dark:border-ink-800" aria-labelledby={id}>
      <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>

      <div className="mt-5 divide-y divide-grey-200 border-y border-grey-200 dark:divide-ink-800 dark:border-ink-800">
        {questions.map(([question, answer]) => (
          <details key={question} className="group">
            <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
              {question}
              <span aria-hidden="true" className="shrink-0 font-mono text-base leading-none text-grey-500 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="-mt-1.5 pb-5 pr-6 text-sm leading-relaxed text-grey-700 dark:text-grey-400">{answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';

/** The cards whose numbers count the same thing, under the name of the figure they count. */
export function Group({ title, hint, badge, children }: { title: string; hint: string; badge?: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="flex flex-wrap items-center gap-x-2 text-base font-semibold tracking-tight">
        {title}
        {badge && <Badge>{badge}</Badge>}
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">{hint}</p>
      <div className="mt-3 grid gap-6 lg:grid-cols-2">{children}</div>
    </section>
  );
}

/** A word beside a heading that says what its numbers count besides the usual. */
export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-sm bg-slate-100 px-1 text-[11px] font-normal tracking-normal text-slate-500 dark:bg-ink-800 dark:text-slate-400">{children}</span>;
}

/** A card of a group. */
export function Card({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="surface flex min-w-0 flex-col p-4">
      <h3 className="text-sm font-medium">{title}</h3>
      {hint && <p className="mt-0.5 text-xs text-slate-500">{hint}</p>}
      <div className="mt-3 flex-1">{children}</div>
    </section>
  );
}

import type { ReactNode } from 'react';

/** Something the owner should know or do, in a line, a sentence and what to do about it. */
export function Notice({ tone, title, text, children }: { tone: 'warn' | 'bad' | 'ready'; title: string; text?: string; children?: ReactNode }) {
  const look = {
    warn: 'border-amber-500/40 bg-amber-500/5',
    bad: 'border-red-500/40 bg-red-500/5',
    ready: 'border-accent-500/40 bg-accent-500/5',
  }[tone];

  return (
    <div className={`border px-4 py-3 ${look}`}>
      <p className="text-sm font-semibold">{title}</p>
      {text && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{text}</p>}
      {children && <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

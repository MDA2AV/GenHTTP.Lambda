import { useEffect, useRef, useState } from 'react';

import type { LambdaSummary } from '../api';
import { IconDots, IconExternal } from '../components/Icons';
import { useT } from '../i18n';
import { useCopy } from '../ui/copy';

/** The app's name, what it is, whether it is online, and the way out to it and to its editor. */
export function AppHeader({
  name,
  about,
  summary,
  address,
  editorLink,
  onForget,
}: {
  name: string;
  about: string | null;
  summary: LambdaSummary | null;
  address: string | null;
  editorLink: string;
  onForget: () => void;
}) {
  const t = useT();
  const said = t.workspace;
  const [menu, setMenu] = useState(false);
  const [copied, copy] = useCopy(editorLink);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;

    const onPointer = (event: PointerEvent) => {
      if (!holder.current?.contains(event.target as Node)) setMenu(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenu(false);

    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  const lambda = summary?.lambda;
  const state = !lambda ? null : lambda.blocked ? 'blocked' : lambda.deployedAt ? 'online' : 'offline';

  return (
    <header className="shrink-0 border-b border-grey-200 px-4 py-3 dark:border-ink-800 sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-[17px] font-semibold">{name}</h1>
            {state && (
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-px text-[11px] font-semibold ${
                  state === 'online'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : state === 'blocked'
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                      : 'bg-slate-400/15 text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${state === 'online' ? 'bg-emerald-500' : state === 'blocked' ? 'bg-red-500' : 'bg-slate-400'}`} />
                {state === 'online' ? said.online : state === 'blocked' ? said.blocked : said.offline}
              </span>
            )}
          </div>
          {about && <p className="mt-0.5 truncate text-sm text-grey-700 dark:text-grey-400">{about}</p>}
        </div>

        {address && state === 'online' && (
          <a href={address} target="_blank" rel="noreferrer" className="btn-primary shrink-0 !px-3.5 !py-1.5 text-[13px]">
            <IconExternal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{said.openApp}</span>
          </a>
        )}

        <div ref={holder} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenu((was) => !was)}
            aria-expanded={menu}
            aria-label={said.more}
            title={said.more}
            className="btn-ghost !px-2 !py-1.5"
          >
            <IconDots className="h-4 w-4" />
          </button>

          {menu && (
            <div className="absolute right-0 top-full z-30 mt-1 w-60 rounded-xl border border-grey-200 bg-white py-1.5 shadow-lg shadow-grey-900/5 dark:border-ink-800 dark:bg-ink-900 dark:shadow-black/30">
              {address && (
                <a href={address} target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-ink-850">
                  {said.openApp}
                </a>
              )}
              <a href={editorLink} target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-ink-850">
                {said.openEditor}
              </a>
              <button
                type="button"
                onClick={copy}
                className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-ink-850"
              >
                {copied ? t.common.copied : said.copyEditor}
              </button>
              <div className="my-1 border-t border-slate-200 dark:border-ink-800" />
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  onForget();
                }}
                className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                {said.forget}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

import { IconCheck, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useEditorT } from '../../i18n';

/**
 * What analytics are, before they are on: what is counted, and what is not -
 * the second as important as the first, since it is about the owner's
 * visitors.
 */
export function Off({ window, above, demo, busy, onSwitch }: { window: number; above: string | null; demo: boolean; busy: boolean; onSwitch: () => void }) {
  const said = useEditorT().analytics;

  return (
    <div className="surface relative overflow-hidden p-6 sm:p-8">
      <Preview />

      <div className="relative max-w-xl">
        <h2 className="text-xl font-semibold tracking-tight">{said.offTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{said.offText}</p>

        <ul className="mt-5 space-y-2 text-sm">
          {[said.offPrivate, said.offAddresses, said.offKept(window, above)].map((line) => (
            <li key={line} className="flex items-start gap-2">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        {demo ? (
          <p className="mt-6 text-sm text-slate-500">{said.demo}</p>
        ) : (
          <button type="button" onClick={onSwitch} disabled={busy} className="btn-primary mt-6">
            {busy && <IconSpinner />}
            {said.switchOn}
          </button>
        )}
      </div>
    </div>
  );
}

/** A quiet picture of what is to come, behind the words: a week of columns. */
function Preview() {
  const heights = [34, 52, 41, 68, 59, 83, 74];

  return (
    <svg viewBox="0 0 140 90" aria-hidden="true" className="pointer-events-none absolute -right-4 bottom-0 hidden h-40 w-64 opacity-60 sm:block">
      {heights.map((h, i) => (
        <rect key={i} x={6 + i * 19} y={88 - h} width={13} height={h} rx={2} className="fill-accent-500/15 dark:fill-accent-400/15" />
      ))}
    </svg>
  );
}

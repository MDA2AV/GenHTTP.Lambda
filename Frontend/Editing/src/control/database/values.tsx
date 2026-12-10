import type { ReactNode } from 'react';

import type { DatabaseValue } from '@genhttp-lambda/kit/api';
import { tagOf, useLanguage } from '@genhttp-lambda/kit/i18n';
import { CopyButton } from '@genhttp-lambda/kit/ui/copy';
import { bytes } from '@genhttp-lambda/kit/ui/format';
import { useEditorT } from '../../i18n';

/** A time as SQLite keeps it by convention: ISO 8601 text, with or without its zone. */
const MOMENT = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/;

/**
 * A time as people read it, where a text is one - for the simple view, which
 * shows what the app keeps rather than how it keeps it.
 */
function readable(text: string, tag: string): string | null {
  if (!MOMENT.test(text)) {
    return null;
  }

  const moment = new Date(text.includes('T') ? text : text.replace(' ', 'T'));

  return Number.isNaN(moment.getTime()) ? null : moment.toLocaleString(tag, { dateStyle: 'medium', timeStyle: 'short' });
}

/**
 * A value in one line of a cell: nothing as NULL, numbers as numbers, text
 * cut at the edge, bytes by their length - and, where it is friendly, times
 * as people read them, with what is stored on hover.
 */
export function Cell({ value, friendly = false, align = true }: { value: DatabaseValue; friendly?: boolean; align?: boolean }) {
  const said = useEditorT().data.database;
  const tag = tagOf(useLanguage());

  if (value === null) {
    return <span className="font-mono text-xs italic text-slate-400">{said.nullValue}</span>;
  }

  if (typeof value === 'number') {
    return <span className={`block font-mono tabular-nums ${align ? 'text-right' : ''}`}>{value}</span>;
  }

  if (typeof value === 'object' && 'blob' in value) {
    return <span className="whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-ink-850">{said.bytes(bytes(value.blob))}</span>;
  }

  const text = typeof value === 'string' ? value : value.text;
  const moment = friendly ? readable(text, tag) : null;

  return <span className="block truncate" title={text.length > 200 ? `${text.slice(0, 200)}…` : text}>{moment ?? text}</span>;
}

/**
 * A value in full, for a row opened on its own: JSON laid out in the font of
 * code, other text wrapped in the font of the page, and what was cut said.
 */
export function Whole({ value, friendly }: { value: DatabaseValue; friendly: boolean }) {
  const said = useEditorT().data.database;
  const tag = tagOf(useLanguage());

  if (value === null || typeof value === 'number' || (typeof value === 'object' && 'blob' in value)) {
    return <Cell value={value} align={false} />;
  }

  const text = typeof value === 'string' ? value : value.text;
  const cut = typeof value === 'object' ? value.length : null;
  const json = laidOut(text);
  const moment = friendly ? readable(text, tag) : null;

  return (
    <div className="space-y-1">
      <Copyable text={text}>
        {json !== null ? (
          <pre className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-ink-900 dark:text-slate-200">{json}</pre>
        ) : (
          <p className="whitespace-pre-wrap break-words text-[13px] leading-relaxed text-ink-900 dark:text-slate-200" title={moment ? text : undefined}>
            {moment ?? text}
          </p>
        )}
      </Copyable>
      {cut !== null && <p className="text-xs text-slate-500">{said.cut(cut)}</p>}
    </div>
  );
}

/** JSON indented, where the text is JSON; nothing otherwise. */
function laidOut(text: string): string | null {
  const trimmed = text.trim();

  if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
    try {
      return JSON.stringify(JSON.parse(trimmed), null, 2);
    } catch {
      // not JSON after all, which is fine
    }
  }

  return null;
}

/** A value with a way to copy it, which is what somebody reading a record often wants next. */
function Copyable({ text, children }: { text: string; children: ReactNode }) {
  const said = useEditorT().data.database;

  return (
    <div className="group relative pr-7">
      {children}
      <CopyButton
        text={text}
        label={said.copy}
        className="absolute right-0 top-0 rounded-full p-1 text-slate-400 opacity-60 hover:text-slate-700 group-hover:opacity-100 dark:hover:text-slate-200"
      />
    </div>
  );
}

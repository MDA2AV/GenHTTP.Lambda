import { useCallback, useEffect, useRef, useState } from 'react';

import { IconCheck, IconCopy } from '../components/Icons';

/**
 * Copying a text to the clipboard, the one way every page does it.
 *
 * A clipboard that refuses - a page not in focus, a browser that asks first
 * and was told no - is not worth an error: nothing happens, and nothing says
 * it was copied.
 */

/** How long a button says it copied, before it offers to copy again. */
const SAID = 1500;

/** Copies a text; whether the clipboard took it. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copies a text, and says so for a moment: whether it was just copied, and
 * what copies it.
 */
export function useCopy(text: string): [copied: boolean, copy: () => void] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // a page left while it still says so does not change after it is gone
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(() => {
    void copyText(text).then((done) => {
      if (!done) {
        return;
      }

      window.clearTimeout(timer.current);
      setCopied(true);
      timer.current = window.setTimeout(() => setCopied(false), SAID);
    });
  }, [text]);

  return [copied, copy];
}

/**
 * A small button that copies a text: the copy icon, a tick for a moment once
 * it did. Named by what it copies, in the words of the page it is on.
 */
export function CopyButton({
  text,
  label,
  title,
  copiedLabel,
  className = 'p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200',
  icon = 'h-3.5 w-3.5',
}: {
  text: string;
  /** What it copies, for whoever cannot see the icon. */
  label: string;
  /** What a pointer is told, where it is shorter than the label - "Copy" beside a long value. */
  title?: string;
  /** What it says once it copied, where the page has a word for it. */
  copiedLabel?: string;
  className?: string;
  /** The size of the icon. */
  icon?: string;
}) {
  const [copied, copy] = useCopy(text);
  const said = copied && copiedLabel ? copiedLabel : label;

  return (
    <button type="button" onClick={copy} className={className} aria-label={said} title={copied && copiedLabel ? copiedLabel : (title ?? label)}>
      {copied ? <IconCheck className={`${icon} text-emerald-500`} /> : <IconCopy className={icon} />}
    </button>
  );
}

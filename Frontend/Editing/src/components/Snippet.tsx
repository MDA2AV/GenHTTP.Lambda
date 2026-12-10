import { CopyButton } from '@genhttp-lambda/kit/ui/copy';

/**
 * A line of code inside a sentence, with a way to copy it - how a section of
 * data says what to write to reach it.
 */
export function Snippet({ text, label }: { text: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap bg-slate-100 px-1.5 py-0.5 align-baseline dark:bg-ink-850">
      <code className="font-mono text-[12px] text-ink-900 dark:text-slate-200">{text}</code>
      <CopyButton text={text} label={label} icon="h-3 w-3" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200" />
    </span>
  );
}

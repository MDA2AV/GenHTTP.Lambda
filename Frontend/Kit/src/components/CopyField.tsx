import { IconCheck, IconCopy, IconExternal } from './Icons';
import { useT } from '../i18n';
import { CopyButton, useCopy } from '../ui/copy';

interface Props {
  value: string;
  href?: string;
  label?: string;
  tone?: 'default' | 'accent';
}

/**
 * A read-only address with a copy button, and optionally a link to open it.
 *
 * In the accent it is the one address a page is about - the MCP endpoint an
 * agent is connected with, the editor link that was just made - so it is an
 * object of its own, with its label inside it and a button that says what it
 * does; otherwise a quiet field among others.
 */
export function CopyField({ value, href, label, tone = 'default' }: Props) {
  const t = useT();

  if (tone === 'accent') {
    return <Prominent value={value} href={href} label={label} />;
  }

  return (
    <div>
      {label && <div className="mb-1.5 text-xs font-medium text-grey-700 dark:text-grey-400">{label}</div>}
      <div className="flex items-stretch overflow-hidden rounded-lg border border-grey-300 bg-white dark:border-ink-700 dark:bg-ink-900">
        <code className="min-w-0 flex-1 truncate px-3 py-2 font-mono text-sm text-grey-900 dark:text-grey-200">{value}</code>
        <CopyButton
          text={value}
          label={t.common.copyToClipboard}
          icon="h-4 w-4"
          className="border-l border-grey-200 px-3 text-grey-500 transition-colors hover:bg-grey-100 hover:text-grey-900 dark:border-ink-700 dark:hover:bg-ink-850 dark:hover:text-grey-100"
        />
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            title={t.common.openInNewTab}
            aria-label={t.common.openInNewTab}
            className="flex items-center border-l border-grey-200 px-3 text-grey-500 transition-colors hover:bg-grey-100 hover:text-grey-900 dark:border-ink-700 dark:hover:bg-ink-850 dark:hover:text-grey-100"
          >
            <IconExternal />
          </a>
        )}
      </div>
    </div>
  );
}

function Prominent({ value, href, label }: Omit<Props, 'tone'>) {
  const t = useT();
  const [copied, copy] = useCopy(value);

  return (
    <div className="studio-object flex items-center gap-3 rounded-xl bg-white px-4 py-3 dark:bg-ink-900">
      <div className="min-w-0 flex-1">
        {label && <div className="text-xs font-medium text-grey-700 dark:text-grey-400">{label}</div>}
        <code className="block truncate font-mono text-sm font-semibold text-accent-600 dark:text-accent-400">{value}</code>
      </div>

      <button type="button" onClick={copy} className="btn-secondary shrink-0 !px-3 !py-1.5 text-xs" aria-label={copied ? t.common.copied : t.common.copyToClipboard}>
        {copied ? <IconCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <IconCopy className="h-3.5 w-3.5" />}
        <span aria-hidden="true">{copied ? t.common.copied : t.common.copy}</span>
      </button>

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          title={t.common.openInNewTab}
          aria-label={t.common.openInNewTab}
          className="btn-secondary shrink-0 !px-2.5 !py-1.5"
        >
          <IconExternal className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

import { IconMail } from '@genhttp-lambda/kit/components/Icons';
import { useInstallation } from '@genhttp-lambda/kit/installation';
import { useEditorT } from '../../i18n';

/**
 * For a free app that counted more than its tier shows: where the rest is.
 * The address of the app in the mail, never its editor link.
 */
export function Nudge({ since, tier, address }: { since: string; tier: string; address: string }) {
  const said = useEditorT().analytics;

  const installation = useInstallation();

  // there is nobody to write to where the installation names nobody - one
  // run for oneself, whose owner assigns the tiers in the panel
  if (!installation?.contact) {
    return null;
  }

  const mail = `mailto:${installation.contact}?subject=${encodeURIComponent(said.premiumSubject(tier))}&body=${encodeURIComponent(said.premiumBody(address))}`;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 border border-logo-500/40 bg-logo-500/[0.03] px-4 py-3 text-sm dark:border-logo-400/30 dark:bg-logo-400/[0.04]">
      <span className="flex-1">{said.moreKept(since, tier)}</span>
      <a href={mail} className="inline-flex items-center gap-1.5 text-[13px] text-logo-700 hover:underline dark:text-logo-400">
        <IconMail className="h-3.5 w-3.5" />
        {said.premiumAsk(tier)}
      </a>
    </div>
  );
}

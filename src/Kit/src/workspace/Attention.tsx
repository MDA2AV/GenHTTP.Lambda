import { absoluteAddress } from '../address';
import type { Feature, LambdaSummary } from '../api';
import { IconExternal, IconSpinner } from '../components/Icons';
import { useT } from '../i18n';
import { KeyField } from './KeyField';
import { Notice } from './Notice';

/**
 * What waits for the owner, above the conversation, and only while it does:
 * an app that is offline, the keys and passwords its code waits for, a
 * draft to try. Blocked, nothing else is offered.
 */
export function Attention({
  privateKey,
  summary,
  features,
  offered,
  busy,
  onDeploy,
  onPutOnline,
  onBringUp,
  onSaved,
}: {
  privateKey: string;
  summary: LambdaSummary;
  features: Feature[];
  /** The draft offered under the last answer already. */
  offered: string | null;
  busy: boolean;
  onDeploy: () => void;
  onPutOnline: (feature: Feature) => void;
  onBringUp: (feature: Feature) => void;
  onSaved: () => Promise<void>;
}) {
  const said = useT().workspace.attention;
  const lambda = summary.lambda;

  if (lambda.blocked) {
    return <Notice tone="bad" title={said.blockedTitle} text={lambda.blockReason ?? said.blockedText} />;
  }

  const missing = summary.storage.missingSecrets ?? [];
  const drafts = features.filter((feature) => feature.key !== offered && feature.online);
  const offline = !lambda.deployedAt && lambda.latestVersion != null;

  if (!offline && missing.length === 0 && drafts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {offline && (
        <Notice tone="warn" title={said.offlineTitle} text={said.offlineText}>
          <button type="button" onClick={onDeploy} disabled={busy} className="btn-primary !px-4 !py-1.5 text-[13px]">
            {busy && <IconSpinner className="h-3.5 w-3.5" />}
            {said.putBack}
          </button>
        </Notice>
      )}

      {missing.length > 0 && (
        <Notice tone="warn" title={said.keysTitle(missing.length)} text={said.keysText}>
          <div className="w-full space-y-2">
            {missing.map((name) => (
              <KeyField key={name} privateKey={privateKey} name={name} enabled={summary.storage.secretsEnabled} onSaved={onSaved} />
            ))}
          </div>
        </Notice>
      )}

      {drafts.map((draft) => (
        <Notice key={draft.key} tone="ready" title={said.draftTitle(draft.name)} text={draft.mergeable ? said.draftText : said.outOfDate}>
          <a href={absoluteAddress(draft.previewPath)} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-1.5 text-[13px]">
            <IconExternal className="h-3.5 w-3.5" />
            {said.tryIt}
          </a>
          {draft.mergeable ? (
            <button type="button" onClick={() => onPutOnline(draft)} disabled={busy} className="btn-ghost !px-3 !py-1.5 text-[13px]">
              {said.putOnline}
            </button>
          ) : (
            <button type="button" onClick={() => onBringUp(draft)} className="btn-ghost !px-3 !py-1.5 text-[13px]">
              {said.bringUp}
            </button>
          )}
        </Notice>
      ))}
    </div>
  );
}

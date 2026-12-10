import { useState } from 'react';

import type { Lambda, LambdaFile } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';

/*
 * What the operator confirms on a lambda's page before it is done, and the
 * code of a version, read there. Each is shown while it is asked for and
 * keeps what is typed into it, so it opens with what the lambda has now.
 */

/** Which of the operator's actions is under way, or none. */
export type Busy = 'deploy' | 'undeploy' | 'tier' | 'domain' | 'remove' | null;

/** What the operator is asked to confirm, or nothing. */
export type Asking = { what: 'deploy'; version: number } | { what: 'undeploy' } | { what: 'remove' } | { what: 'tier' } | { what: 'domain' } | null;

/** Putting a version online, or taking the lambda offline. */
export function OnlineDialog({ lambda, version, busy, onClose, onDeploy, onUndeploy }: {
  lambda: Lambda;
  /** The version to put online, or nothing to take it offline. */
  version: number | null;
  busy: Busy;
  onClose: () => void;
  onDeploy: (version: number) => void;
  onUndeploy: () => void;
}) {
  const live = lambda.activeVersion != null;

  return (
    <Dialog
      title={version != null ? `Deploy version ${version} of “${lambda.publicKey}”?` : `Take “${lambda.publicKey}” offline?`}
      open
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
          {version != null ? (
            <button type="button" onClick={() => onDeploy(version)} disabled={busy !== null} className="btn-primary">
              {busy === 'deploy' && <IconSpinner />}
              Deploy
            </button>
          ) : (
            <button type="button" onClick={onUndeploy} disabled={busy !== null} className="btn-danger">
              {busy === 'undeploy' && <IconSpinner />}
              Take offline
            </button>
          )}
        </>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {version != null
          ? <>The version compiles first and deploys only if compilation succeeds. {live ? `Version ${lambda.activeVersion} will be replaced. ` : ''}Runtime data stays intact, and deployment history will record this as an operator action.</>
          : 'The app will stop serving requests until deployed again. All code and data remain intact, and the owner can deploy it again.'}
      </p>
    </Dialog>
  );
}

/** What each tier is for, in the dialog that moves a lambda. */
const TIER_PURPOSE: Record<string, string> = {
  Sandbox: 'For trying things out: goes offline when inactive and is deleted later.',
  Production: 'For live apps: never expires, supports custom domains, and has higher storage limits.',
  System: 'Core platform app: never expires, cannot be blocked, excluded from showcase, and deletable only by operators.',
};

/** Moving a lambda to another tier. */
export function TierDialog({ lambda, tiers, blocked, busy, called, onClose, onChange }: {
  lambda: Lambda;
  /** The tiers there are. */
  tiers: string[];
  blocked: boolean;
  busy: Busy;
  /** A tier by its name and, for the lambda's own, the label the installation gives it. */
  called: (name: string) => string;
  onClose: () => void;
  onChange: (tier: string) => void;
}) {
  const [tier, setTier] = useState(lambda.tier);

  return (
    <Dialog
      title={`Change tier for “${lambda.publicKey}”`}
      open
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
          <button type="button" onClick={() => onChange(tier)} disabled={busy !== null || tier === lambda.tier} className="btn-primary">
            {busy === 'tier' && <IconSpinner />}
            Update tier
          </button>
        </>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Changing the tier updates limits and retention without interrupting the running app or deleting existing data. Future saves and writes will follow the new tier’s limits.
      </p>
      <div role="radiogroup" aria-label="Tier" className="mt-4 space-y-2">
        {tiers.map((name) => {
          // a system lambda is never blocked, so a blocked one is not moved there
          const closed = blocked && name === 'System' && name !== lambda.tier;

          return (
            <label key={name} className={`flex items-start gap-2.5 text-sm ${closed ? 'opacity-50' : 'cursor-pointer'}`}>
              <input type="radio" name="tier" className="mt-0.5 accent-accent-500" checked={tier === name} disabled={closed} onChange={() => setTier(name)} />
              <span>
                <span className="font-medium">{called(name)}</span>
                {name === lambda.tier && <span className="text-slate-500"> (current)</span>}
                <span className="block text-[13px] text-slate-500">
                  {closed ? 'Unavailable while blocked: System lambdas cannot be blocked. Lift the block first.' : TIER_PURPOSE[name] ?? ''}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {lambda.domain && tier === 'Sandbox' && (
        <p className="mt-3 text-[13px] text-amber-600 dark:text-amber-400">{lambda.domain} stays saved, but won’t be served while in the Sandbox tier.</p>
      )}
    </Dialog>
  );
}

/** Setting, changing or clearing a lambda's own domain. */
export function DomainDialog({ lambda, busy, onClose, onSave }: {
  lambda: Lambda;
  busy: Busy;
  onClose: () => void;
  /**
   * Saves the domain - nothing to clear it - and tells the dialog what is
   * wrong with it, where the platform refuses it.
   */
  onSave: (domain: string | null, problem: (message: string) => void) => void;
}) {
  const [domain, setDomain] = useState(lambda.domain ?? '');
  const [problem, setProblem] = useState<string | null>(null);

  const ownDomain = lambda.tierPolicy.ownDomain;
  const clearing = domain.trim() === '' && lambda.domain;

  const save = () => {
    setProblem(null);
    onSave(domain.trim() || null, setProblem);
  };

  return (
    <Dialog
      title={`Custom domain for “${lambda.publicKey}”`}
      open
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
          <button
            type="button"
            onClick={save}
            disabled={busy !== null || domain.trim() === (lambda.domain ?? '') || (!ownDomain && domain.trim() !== '')}
            className={clearing ? 'btn-danger' : 'btn-primary'}
          >
            {busy === 'domain' && <IconSpinner />}
            {clearing ? 'Remove domain' : 'Save'}
          </button>
        </>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {ownDomain
          ? 'Owners normally configure this in the editor; you can update or clear it here. The domain must point to this server.'
          : 'Only Production and System lambdas support custom domains. You can still clear an existing domain here.'}
      </p>
      <input
        value={domain}
        onChange={(event) => setDomain(event.target.value)}
        placeholder={ownDomain ? 'shop.example.com' : 'production only'}
        disabled={!ownDomain && !lambda.domain}
        spellCheck={false}
        autoComplete="off"
        aria-label="Domain"
        className="field mt-4 font-mono"
      />
      {problem && <p className="mt-2 text-xs text-red-500">{problem}</p>}
    </Dialog>
  );
}

/** Deleting a lambda for good. */
export function RemoveDialog({ lambda, busy, onClose, onRemove }: {
  lambda: Lambda;
  busy: Busy;
  onClose: () => void;
  onRemove: () => void;
}) {
  return (
    <Dialog
      title={`Delete “${lambda.publicKey}”?`}
      open
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
          <button type="button" onClick={onRemove} disabled={busy !== null} className="btn-danger">
            {busy === 'remove' && <IconSpinner />}
            Delete
          </button>
        </>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        All code, versions, data{lambda.domain ? ', and custom domain settings' : ''} will be permanently deleted. The editor link will stop working and this cannot be undone.
      </p>
    </Dialog>
  );
}

/** The files of a version, read only. */
export function VersionDialog({ publicKey, version, files, onClose }: {
  publicKey: string;
  version: number;
  files: LambdaFile[];
  onClose: () => void;
}) {
  return (
    <Dialog title={`Version ${version} of ${publicKey}`} open onClose={onClose} wide>
      <div className="max-h-[60vh] space-y-4 overflow-auto">
        {files.map((file) => (
          <div key={file.name}>
            <p className="mb-1 font-mono text-xs text-slate-500">{file.name}</p>
            <pre className="overflow-auto border border-grey-300 p-3 font-mono text-[12.5px] leading-relaxed dark:border-ink-800">
              {file.encoding === 'base64' ? '(not text)' : file.code}
            </pre>
          </div>
        ))}
      </div>
    </Dialog>
  );
}

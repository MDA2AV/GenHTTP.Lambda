import { useState } from 'react';
import { Link } from 'react-router-dom';

import { ApiError, api, isDemo, refusedToken, type AdminLambdaDetail, type EditorAddress } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { Ago } from '@genhttp-lambda/kit/ui/ui';
import { Action, actionButton } from './parts';

/**
 * Blocking a lambda and lifting the block, for the operator: a row of the
 * Manage card on the lambda's page, which says whether it is blocked and
 * opens the dialog that does the rest. Why it was blocked is shown with the
 * lambda, apart from the row.
 *
 * Blocking may block the addresses the lambda was changed from as well. All
 * of them are offered ticked but the operator's own, which is marked: an
 * operator who blocks themselves still reaches the panel, but nothing else.
 *
 * In English, like the panel it is a part of.
 */
export function BlockAction({ token, detail, onChanged, deny }: {
  token: string;
  detail: AdminLambdaDetail;
  onChanged: (detail: AdminLambdaDetail) => void;
  /** The server turned the token away. */
  deny: () => void;
}) {
  const toast = useToast();

  const [asking, setAsking] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [reason, setReason] = useState('');
  const [chosen, setChosen] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const { lambda, block, editorAddresses, you } = detail;

  const mine = (editor: EditorAddress) => you != null && editor.range === you;

  async function act(action: () => Promise<AdminLambdaDetail>, done: string, failed: string) {
    setBusy(true);

    try {
      onChanged(await action());
      toast(done, 'success');
      setAsking(false);
      setLifting(false);
    } catch (error) {
      // the platform's own refusals say what kind they are; the token's do not
      if (refusedToken(error) && !(error as ApiError).kind) {
        deny();
      } else {
        toast(error instanceof ApiError ? error.message : failed, 'error');
      }
    } finally {
      setBusy(false);
    }
  }

  const ask = () => {
    setReason('');
    // every address it was changed from, but whoever is asking and what is blocked already
    setChosen(editorAddresses.filter((e) => !e.blocked && !mine(e)).map((e) => e.address));
    setAsking(true);
  };

  const toggle = (address: string) =>
    setChosen((now) => (now.includes(address) ? now.filter((a) => a !== address) : [...now, address]));

  const blockIt = () =>
    act(
      () => api.admin.block(token, lambda.publicKey, reason.trim(), chosen),
      chosen.length > 0
        ? `Blocked “${lambda.publicKey}” along with ${chosen.length === 1 ? '1 IP address' : `${chosen.length} IP addresses`}.`
        : `Blocked “${lambda.publicKey}”.`,
      'Could not block lambda.',
    );

  const liftIt = () =>
    act(() => api.admin.unblock(token, lambda.publicKey), `Unblocked “${lambda.publicKey}”. It remains offline until deployed.`,
        'Could not lift block.');

  if (block) {
    return (
      <Action
        label="Block"
        state={<span className="text-red-600 dark:text-red-400">Blocked <Ago at={block.since} /></span>}
        note="Your reason is shown to the owner in the editor. You can still delete this lambda."
      >
        <button type="button" onClick={() => setLifting(true)} disabled={busy} className={`btn-ghost ${actionButton}`}>
          Unblock…
        </button>

        <Dialog
          title={`Unblock “${lambda.publicKey}”?`}
          open={lifting}
          onClose={() => setLifting(false)}
          footer={
            <>
              <button type="button" onClick={() => setLifting(false)} className="btn-ghost">Keep blocked</button>
              <button type="button" onClick={liftIt} disabled={busy} className="btn-primary">
                {busy && <IconSpinner />}
                Unblock
              </button>
            </>
          }
        >
          <p className="text-sm text-slate-600 dark:text-slate-400">
            The lambda can be edited again and stays offline until deployed. For Sandbox lambdas, retention timers resume.
            Any IP addresses blocked alongside it remain blocked under{' '}
            <Link to="/admin/blocks" className="text-accent-500 hover:underline">Blocked addresses</Link> until removed or expired after two weeks.
          </p>
        </Dialog>
      </Action>
    );
  }

  const demo = isDemo(lambda.tier);
  const installation = lambda.tierPolicy.installation;

  return (
    <Action
      label="Block"
      state="Not blocked"
      note={demo ? 'Demo lambdas cannot be blocked.' : installation ? 'System lambdas cannot be blocked; change its tier first.' : undefined}
    >
      {!demo && !installation && (
        <button type="button" onClick={ask} disabled={busy} className={`btn-danger ${actionButton}`}>
          Block…
        </button>
      )}

      <Dialog
        title={`Block “${lambda.publicKey}”?`}
        open={asking}
        onClose={() => setAsking(false)}
        footer={
          <>
            <button type="button" onClick={() => setAsking(false)} className="btn-ghost">Cancel</button>
            <button type="button" onClick={blockIt} disabled={busy} className="btn-danger">
              {busy && <IconSpinner />}
              {chosen.length > 0 ? `Block lambda and ${chosen.length === 1 ? '1 address' : `${chosen.length} addresses`}` : 'Block lambda'}
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Takes the lambda and its draft previews offline immediately and blocks all changes across the editor, REST API,
          MCP, and Git until unblocked. The owner can still inspect and download it and will see your reason in the editor.
        </p>

        <label className="mt-4 block text-[13px] font-medium" htmlFor="block-reason">Reason <span className="font-normal text-slate-500">(shown to owner)</span></label>
        <textarea
          id="block-reason"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          maxLength={500}
          rows={2}
          placeholder="Phishing for bank logins"
          className="field mt-1 w-full text-sm"
        />

        <p className="mt-4 text-[13px] font-medium">Also block these editor IP addresses for two weeks</p>

        {editorAddresses.length === 0 ? (
          <p className="mt-1 text-[13px] text-slate-500">
            None recorded. Either no external edits occurred in the last 30 days or client IP logging is disabled.
          </p>
        ) : (
          <ul className="mt-1 divide-y divide-slate-100 text-[13px] dark:divide-ink-850">
            {editorAddresses.map((editor) => (
              <li key={editor.address}>
                <label className={`flex items-start gap-2.5 py-2 ${editor.blocked ? 'opacity-60' : 'cursor-pointer'}`}>
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={editor.blocked || chosen.includes(editor.address)}
                    disabled={editor.blocked}
                    onChange={() => toggle(editor.address)}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="break-all font-mono">{editor.range}</span>
                      {mine(editor) && (
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                          your address
                        </span>
                      )}
                      {editor.blocked && (
                        <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:text-red-400">
                          blocked already
                        </span>
                      )}
                    </span>
                    <span className="block text-slate-500">
                      {editor.range !== editor.address && <><span className="font-mono">{editor.address}</span> · </>}
                      first <Ago at={editor.firstSeen} />, last <Ago at={editor.lastSeen} />
                    </span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}

        {chosen.some((address) => editorAddresses.some((e) => e.address === address && mine(e))) && (
          <p className="mt-2 text-[13px] text-amber-600 dark:text-amber-400">
            Warning: this includes your own IP address. Only this admin panel will remain accessible until you lift the block.
          </p>
        )}
      </Dialog>
    </Action>
  );
}

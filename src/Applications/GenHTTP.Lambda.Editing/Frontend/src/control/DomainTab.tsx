import { useCallback, useEffect, useState } from 'react';

import { domainAddress } from '@genhttp-lambda/kit/address';
import { ApiError, api, type DomainState } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconAlert, IconCheck, IconCopy, IconExternal, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { LambdaLink } from '@genhttp-lambda/kit/components/LambdaLink';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { useEditorT } from '../i18n';
import { useControl } from './context';
import { Section } from '@genhttp-lambda/kit/ui/ui';

/**
 * A domain of the lambda's own.
 *
 * Part of the tiers with domains of their own - production - which only the operator assigns - the editor
 * only offers this section to a lambda in it. Once a domain is set the page
 * is mostly about DNS - what to set, and whether it has been set - since that
 * is the part only the owner can do.
 */
export function DomainTab() {
  const control = useControl();
  const { privateKey, lambda } = control;

  const t = useEditorT();
  const said = t.domain;
  const title = t.frame.sections.domain;

  const toast = useToast();

  const [state, setState] = useState<DomainState | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState(false);
  const [removing, setRemoving] = useState(false);

  const load = useCallback(async (quiet = false) => {
    if (!quiet) {
      setChecking(true);
    }

    try {
      const found = await api.domain(privateKey);

      setState(found);
      setFailure(null);
      setTyped((was) => (was === '' ? found.domain ?? '' : was));
    } catch (error) {
      setFailure(error instanceof ApiError ? error.message : said.readFailed);
    } finally {
      setChecking(false);
    }
  }, [privateKey, said]);

  useEffect(() => {
    // the tier is changed by somebody else, so the frame's refresh is the cue
    void lambda.tier;
    void load(true);
  }, [load, lambda.tier]);

  async function save(event: React.FormEvent) {
    event.preventDefault();

    setSaving(true);
    setProblem(null);

    try {
      const saved = await api.setDomain(privateKey, typed.trim());

      setState(saved);
      setTyped(saved.domain ?? '');

      await control.refresh();

      toast(said.reaching(saved.domain ?? ''), 'success');
    } catch (error) {
      setProblem(error instanceof ApiError ? error.message : said.saveFailed);
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    setRemoving(false);

    try {
      const removed = await api.removeDomain(privateKey);

      setState(removed);
      setTyped('');

      await control.refresh();

      toast(said.removed);
    } catch (error) {
      toast(error instanceof ApiError ? error.message : said.removeFailed, 'error');
    }
  }

  const hint = said.hint;

  if (!state) {
    return (
      <Section title={title} hint={hint}>
        {failure ? (
          <p className="py-10 text-sm text-red-500">{failure}</p>
        ) : (
          <div className="flex items-center gap-2 py-10 text-sm text-slate-500"><IconSpinner /> {said.loading}</div>
        )}
      </Section>
    );
  }

  const changed = typed.trim() !== (state.domain ?? '') && typed.trim() !== '';
  const visible = state.domain ?? (typed.trim() || said.example);

  return (
    <Section
      title={title}
      hint={hint}
      actions={
        state.served && state.domain ? (
          <LambdaLink address={domainAddress(state.domain)} className="btn-ghost !px-3 !py-1.5 text-[13px]">
            {said.open(state.domain)}
            <IconExternal className="h-3.5 w-3.5" />
          </LambdaLink>
        ) : undefined
      }
    >
      <>
        <form onSubmit={save} className="surface p-4">
          <label htmlFor="domain" className="text-[15px] font-medium">{said.label}</label>
          <p className="mt-1 text-[13px] text-slate-500">
            {state.served && state.domain ? said.serving(<span className="font-mono">{state.domain}</span>) : said.none}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <input
              id="domain"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder="shop.example.com"
              spellCheck={false}
              autoComplete="off"
              className="field min-w-0 flex-1 font-mono sm:max-w-md"
            />
            <button type="submit" disabled={!changed || saving} className="btn-primary">
              {saving && <IconSpinner />}
              {state.domain ? said.change : said.use}
            </button>
            {state.domain && (
              <button type="button" onClick={() => setRemoving(true)} className="btn-ghost">
                {said.remove}
              </button>
            )}
          </div>

          {problem && <p className="mt-2 text-xs text-red-500">{problem}</p>}
        </form>

        <Records domain={visible} configured={state.domain != null} state={state} checking={checking} onCheck={() => load()} />
      </>

      <Dialog
        title={said.confirm}
        open={removing}
        onClose={() => setRemoving(false)}
        footer={
          <>
            <button type="button" onClick={() => setRemoving(false)} className="btn-ghost">{said.keep}</button>
            <button type="button" onClick={remove} className="btn-danger">{said.remove}</button>
          </>
        }
      >
        <p className="text-slate-600 dark:text-slate-400">
          {said.confirmText(<span className="font-mono">{state.domain}</span>)}
        </p>
      </Dialog>
    </Section>
  );
}

/**
 * The records to set at the domain's DNS provider, and whether the server
 * sees them yet.
 */
function Records({ domain, configured, state, checking, onCheck }: {
  domain: string;
  configured: boolean;
  state: DomainState;
  checking: boolean;
  onCheck: () => void;
}) {
  const said = useEditorT().domain;
  const resolved = state.dns?.addresses ?? [];
  // where this installation's own address points, as the server sees it -
  // which is where the domain has to point too
  const target = state.target?.addresses ?? [];
  const ours = new Set(target);
  const pointsHere = resolved.some((address) => ours.has(address));
  const elsewhere = resolved.filter((address) => !ours.has(address));
  const records = [...target].sort((a, b) => Number(a.includes(':')) - Number(b.includes(':')));
  const canonical = state.target?.name ?? null;
  // typed with www by some, and sent on to the domain by the server - unless
  // the owner chose the name with www, which is then the domain itself
  const www = domain.startsWith('www.') ? null : `www.${domain}`;

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">{said.point}</h2>
        {configured && (
          <button type="button" onClick={onCheck} disabled={checking} className="btn-ghost !px-3 !py-1 text-[13px]">
            {checking && <IconSpinner />}
            {said.check}
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">{said.noTarget}</p>
      ) : (
        <>
          <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">{said.records}</p>

          <div className="surface mt-3 overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="text-slate-500">
                <tr className="border-b border-slate-200 dark:border-ink-800">
                  <th className="px-4 py-2 font-normal">{said.type}</th>
                  <th className="px-4 py-2 font-normal">{said.name}</th>
                  <th className="px-4 py-2 font-normal">{said.value}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-ink-850">
                {[domain, ...(www ? [www] : [])].flatMap((name) =>
                  records.map((address) => (
                    <Record key={`${name} ${address}`} type={address.includes(':') ? 'AAAA' : 'A'} name={name} value={address} />
                  )),
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {www && (
        <p className="mt-2 text-[13px] text-slate-600 dark:text-slate-400">
          {said.www(<span className="font-mono">{www}</span>, <span className="font-mono">{domain}</span>)}
        </p>
      )}

      {configured && state.dns && (
        <p className="mt-3 flex items-start gap-2 text-[13px]">
          {pointsHere ? (
            <>
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>
                {said.pointsHere(<span className="font-mono">{domain}</span>)}
                {elsewhere.length > 0 && said.alsoElsewhere(elsewhere.join(', '))}
              </span>
            </>
          ) : (
            <>
              <IconAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span className="text-slate-600 dark:text-slate-400">
                {resolved.length > 0 ? said.elsewhere(resolved.join(', ')) : state.dns.problem} {said.wait}
              </span>
            </>
          )}
        </p>
      )}

      {canonical && records.length > 0 && (
        <details className="mt-5 text-[13px]">
          <summary className="cursor-pointer select-none text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">
            {said.cname}
          </summary>
          <div className="mt-2 space-y-2 text-slate-600 dark:text-slate-400">
            <p>{said.cnameText(<span className="font-mono">{canonical}</span>)}</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>{said.cnameRoot(<span className="font-mono">example.com</span>)}</li>
              <li>{said.cnameAlone}</li>
              <li>{said.cnameLookup}</li>
            </ul>
          </div>
        </details>
      )}
    </section>
  );
}

function Record({ type, name, value }: { type: string; name: string; value: string }) {
  return (
    <tr>
      <td className="px-4 py-2 font-mono">{type}</td>
      <td className="px-4 py-2 font-mono">{name}</td>
      <td className="px-4 py-2">
        <span className="flex items-center gap-1 font-mono">
          <span className="min-w-0 truncate">{value}</span>
          <Copy value={value} />
        </span>
      </td>
    </tr>
  );
}

function Copy({ value }: { value: string }) {
  const said = useEditorT().domain;
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          // a clipboard that refuses is not worth an error
        }
      }}
      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
      title={said.copy}
      aria-label={said.copyValue(value)}
    >
      {copied ? <IconCheck className="h-3.5 w-3.5 text-emerald-500" /> : <IconCopy className="h-3.5 w-3.5" />}
    </button>
  );
}

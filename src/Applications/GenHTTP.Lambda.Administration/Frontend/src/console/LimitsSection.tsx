import { Fragment, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ApiError, refusedToken, api, type AdminLimits, type TierLimits } from '@genhttp-lambda/kit/api';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { Section } from '@genhttp-lambda/kit/ui/ui';
import type { Access } from './context';

type Tier = 'sandbox' | 'production' | 'system';

/** The tiers the operator sets, a column each - the demos are held to the sandbox's. */
const TIERS: { key: Tier; name: string }[] = [
  { key: 'sandbox', name: 'Sandbox' },
  { key: 'production', name: 'Production' },
  { key: 'system', name: 'System' },
];

const MB = 1024 * 1024;

/** One limit as the form shows it. Bytes are edited in megabytes and sent as bytes. */
interface Limit {
  key: string;
  title: string;
  note: string;
  unit: string;
  bytes?: boolean;
  /** A yes or a no rather than a number. */
  flag?: boolean;
  /** Words rather than a number, which may be left empty. */
  text?: boolean;
}

/** What each tier has, the same for every tier: a column each. */
const TIER: (Limit & { key: keyof TierLimits })[] = [
  { key: 'label', title: 'Display label', unit: '', text: true,
    note: 'Custom badge label shown verbatim in all languages. Leave empty to use the translated tier name. API and code always use the internal tier name.' },
  { key: 'buildBytes', title: 'Version size', unit: 'MB', bytes: true,
    note: 'Combined size limit per version for code (C#, docs, tests) and resources. Also bounds Roslyn compilation work.' },
  { key: 'dataBytes', title: 'Runtime data', unit: 'MB', bytes: true,
    note: 'Combined storage quota for a lambda’s database and workspace. Enforced on new writes without deleting existing data.' },
  { key: 'analyticsDays', title: 'Analytics window', unit: 'days',
    note: 'Maximum analytics history visible to owners (up to 365 days). Full 12-month data is always stored, so upgrading a tier immediately reveals older history.' },
  { key: 'connectivity', title: 'Outbound connectivity by default', unit: '', flag: true,
    note: 'Whether lambdas in this tier can make outbound connections without explicit approval. Per-lambda decisions in Connectivity take precedence.' },
];

/** Only the sandbox's: production and system lambdas are kept online and kept. */
const LIFETIME: Limit[] = [
  { key: 'offlineAfterHours', title: 'Take offline after', unit: 'hours',
    note: 'Hours of inactivity (no visits or edits) before a Sandbox lambda goes offline. Moving a lambda into Sandbox starts a fresh window.' },
  { key: 'removedAfterHours', title: 'Delete after', unit: 'hours',
    note: 'Hours of inactivity before a Sandbox lambda, its versions, drafts, and data are permanently deleted.' },
];

/** The same for every lambda, whatever its tier. */
const EVERY_LAMBDA: Limit[] = [
  { key: 'versions', title: 'Retained versions', unit: '',
    note: 'Maximum versions kept per lambda. Oldest versions are pruned on save; the active online version is never pruned.' },
  { key: 'features', title: 'Active drafts', unit: '',
    note: 'Maximum concurrent drafts per lambda. Each draft holds a copy of files, workspace, and database.' },
];

/** Counted per caller rather than per lambda, so there is no tier to them. */
const EVERYBODY: Limit[] = [
  { key: 'showcaseImageBytes', title: 'Showcase image', unit: 'MB', bytes: true,
    note: 'Maximum upload size for showcase screenshots.' },
  { key: 'requestsPerSecond', title: 'Requests per second', unit: '',
    note: 'Per-client rate limit across all hosted lambdas.' },
  { key: 'buildsPerDay', title: 'Agent requests per day', unit: '',
    note: 'Daily build and change requests per client IP for the built-in agent (tracked in memory).' },
];

/** The tiers a new lambda may start in: the installation's own are not among them. */
const STARTS = ['Sandbox', 'Production'];

type Draft = Record<string, string>;

const show = (value: number, bytes?: boolean) =>
  bytes ? String(Math.round((value / MB) * 100) / 100) : String(value);

function toDraft(limits: AdminLimits): Draft {
  const draft: Draft = { defaultTier: limits.defaultTier };

  for (const { key: tier } of TIERS) {
    for (const limit of TIER) {
      const value = limits[tier][limit.key];

      draft[`${tier}.${limit.key}`] = limit.flag ? String(value === true) : limit.text ? String(value ?? '') : show(value as number, limit.bytes);
    }
  }

  for (const limit of [...LIFETIME, ...EVERY_LAMBDA, ...EVERYBODY]) {
    draft[limit.key] = show(limits[limit.key as keyof AdminLimits] as number, limit.bytes);
  }

  return draft;
}

/** What a field says, as the number to send, or nothing when it is no number the server takes. */
function parse(text: string, bytes?: boolean): number | null {
  const value = Number(text.trim());

  if (text.trim() === '' || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  if (bytes) {
    return Math.round(value * MB);
  }

  return Number.isInteger(value) ? value : null;
}

/** Whether a field holds what the server takes for it. */
const valid = (limit: Limit, text: string) =>
  limit.flag ? true : limit.text ? text.trim().length <= 24 : parse(text, limit.bytes) !== null;

function fromDraft(draft: Draft): AdminLimits | null {
  const read = (key: string, bytes?: boolean) => parse(draft[key] ?? '', bytes);

  const tier = (name: Tier): TierLimits | null => {
    if (TIER.some((limit) => !valid(limit, draft[`${name}.${limit.key}`] ?? ''))) return null;

    const value = (key: string) => draft[`${name}.${key}`] ?? '';

    return {
      buildBytes: read(`${name}.buildBytes`, true)!,
      dataBytes: read(`${name}.dataBytes`, true)!,
      analyticsDays: read(`${name}.analyticsDays`)!,
      connectivity: value('connectivity') === 'true',
      label: value('label').trim() === '' ? null : value('label').trim(),
    };
  };

  const tiers = TIERS.map(({ key }) => tier(key));
  const others = [...LIFETIME, ...EVERY_LAMBDA, ...EVERYBODY];
  const rest = others.map((limit) => read(limit.key, limit.bytes));

  if (tiers.some((t) => t === null) || rest.some((v) => v === null) || !STARTS.includes(draft.defaultTier ?? '')) {
    return null;
  }

  return {
    defaultTier: draft.defaultTier,
    sandbox: tiers[0]!,
    production: tiers[1]!,
    system: tiers[2]!,
    ...Object.fromEntries(others.map((limit, i) => [limit.key, rest[i]])),
  } as AdminLimits;
}

/**
 * What a lambda may have: the limits of the tiers as a table with a column per
 * tier, and the limits that have no tier apart from it, in one column.
 */
export function LimitsSection({ access }: { access: Access }) {
  const { token, deny } = access;

  const toast = useToast();

  const [saved, setSaved] = useState<AdminLimits | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fail = useCallback((problem: unknown, fallback: string) => {
    if (refusedToken(problem)) {
      deny();
    } else {
      setError(fallback);
    }
  }, [deny]);

  useEffect(() => {
    api.admin.limits(token)
      .then((limits) => {
        setSaved(limits);
        setDraft(toDraft(limits));
      })
      .catch((problem) => fail(problem, 'Could not load limits.'));
  }, [token, fail]);

  const original = useMemo(() => (saved === null ? {} : toDraft(saved)), [saved]);

  const changed = (key: string) => saved !== null && draft[key] !== original[key];
  const dirty = Object.keys(draft).some(changed);

  const parsed = fromDraft(draft);

  async function save() {
    if (parsed === null || saving) return;

    setSaving(true);

    try {
      const result = await api.admin.saveLimits(token, parsed);

      setSaved(result);
      setDraft(toDraft(result));

      toast('Limits saved. Changes apply immediately to subsequent operations.', 'success');
    } catch (problem) {
      if (refusedToken(problem)) {
        deny();
      } else {
        toast(problem instanceof ApiError ? problem.message : 'Could not save limits.', 'error');
      }
    } finally {
      setSaving(false);
    }
  }

  const input = (limit: Limit, key: string, column?: string) => (
    <Input
      id={`limit-${key.replace('.', '-')}`}
      label={column ? `${limit.title}, ${column}` : limit.title}
      column={column}
      limit={limit}
      value={draft[key] ?? ''}
      changed={changed(key)}
      valid={valid(limit, draft[key] ?? '')}
      onChange={(value) => setDraft((current) => ({ ...current, [key]: value }))}
    />
  );

  return (
    <Section
      title="Limits"
      hint="Per-tier and global resource limits. Changes take effect immediately for subsequent saves, writes, and sweeps without removing existing data or requiring a restart."
    >
      {saved === null ? (
        error !== null ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <IconSpinner /> Loading limits…
          </div>
        )
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void save();
          }}
          className="space-y-10"
        >
          <section>
            <h2 className="text-sm font-medium">Per tier</h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Quotas by tier: Sandbox for trials, Production for live apps, and System for core installation apps
              (cannot be blocked, hidden from showcase, deletable only by operators). Demos use Sandbox limits, and
              Production limits must be at least as high as Sandbox.
            </p>

            <div className="surface mt-3">
              <div className="hidden border-b border-grey-300 px-4 py-2.5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:border-ink-800 sm:grid sm:grid-cols-[1fr_9rem_9rem_9rem] sm:gap-4">
                <span>Limit</span>
                {TIERS.map((tier) => <span key={tier.key}>{tier.name}</span>)}
              </div>

              <div className="divide-y divide-grey-300 dark:divide-ink-800">
                {TIER.map((limit) => (
                  <Row key={limit.key} limit={limit}>
                    {TIERS.map((tier) => <Fragment key={tier.key}>{input(limit, `${tier.key}.${limit.key}`, tier.name)}</Fragment>)}
                  </Row>
                ))}

                {LIFETIME.map((limit) => (
                  <Row key={limit.key} limit={limit}>
                    {input(limit, limit.key, 'Sandbox')}
                    <Kept tier="Production" />
                    <Kept tier="System" />
                  </Row>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-medium">All lambdas</h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Applies equally across every tier.
            </p>

            <div className="surface mt-3 divide-y divide-grey-300 dark:divide-ink-800">
              <Row limit={{ key: 'defaultTier', title: 'Default tier for new lambdas', unit: '', note: 'Use Sandbox for public sites with expiration; use Production on private team installations where apps shouldn’t expire.' }} single>
                <div className="min-w-0">
                  <div className="relative">
                    <select
                      id="limit-defaultTier"
                      aria-label="Default tier for new lambdas"
                      value={draft.defaultTier ?? ''}
                      onChange={(event) => setDraft((current) => ({ ...current, defaultTier: event.target.value }))}
                      className="field py-1.5 text-sm"
                    >
                      {STARTS.map((tier) => <option key={tier} value={tier}>{tier}</option>)}
                    </select>
                    {changed('defaultTier') && <span className="pointer-events-none absolute inset-y-0 right-8 flex items-center"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" title="Unsaved change" /></span>}
                  </div>
                </div>
              </Row>

              {EVERY_LAMBDA.map((limit) => (
                <Row key={limit.key} limit={limit} single>
                  {input(limit, limit.key)}
                </Row>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-medium">Global & rate limits</h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Applied per client or site-wide regardless of tier.
            </p>

            <div className="surface mt-3 divide-y divide-grey-300 dark:divide-ink-800">
              {EVERYBODY.map((limit) => (
                <Row key={limit.key} limit={limit} single>
                  {input(limit, limit.key)}
                </Row>
              ))}
            </div>
          </section>

          <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-grey-300 bg-white/95 px-4 py-3 backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 md:mx-0 md:px-0">
            <button type="submit" disabled={!dirty || parsed === null || saving} className="btn-primary">
              {saving && <IconSpinner />}
              Save limits
            </button>

            {dirty && (
              <button type="button" onClick={() => setDraft(original)} disabled={saving} className="btn-ghost">
                Discard changes
              </button>
            )}

            <span className="text-[13px] text-slate-500">
              {parsed === null
                ? 'Values must be positive whole numbers (MB sizes allow decimals; labels up to 24 characters).'
                : dirty
                  ? 'Unsaved changes.'
                  : 'All changes saved.'}
            </span>
          </div>
        </form>
      )}
    </Section>
  );
}

/**
 * One limit: what it is on the left, and on the right a value per tier, or a
 * single one in the second column for a limit that has no tier.
 */
function Row({ limit, single = false, children }: { limit: Limit; single?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-[1fr_9rem_9rem_9rem] sm:items-center sm:gap-4">
      <div className="min-w-0">
        <p className="text-[15px] font-medium">{limit.title}</p>
        <p className="mt-1 text-[13px] text-slate-500">{limit.note}</p>
      </div>

      <div className={`grid gap-3 sm:contents ${single ? 'grid-cols-1' : 'grid-cols-3'}`}>{children}</div>
    </div>
  );
}

/** Where a tier has no such limit: its lambdas stay online and are kept. */
function Kept({ tier }: { tier: string }) {
  return (
    <div>
      <span className="mb-1 block text-xs text-slate-500 sm:hidden">{tier}</span>
      <p className="py-1.5 text-[13px] text-slate-500">never expires</p>
    </div>
  );
}

function Input({ id, label, column, limit, value, changed, valid, onChange }: {
  id: string;
  label: string;
  /** The tier the column is for, said above the field where the columns have no header - on a phone. */
  column?: string;
  limit: Limit;
  value: string;
  changed: boolean;
  valid: boolean;
  onChange: (value: string) => void;
}) {
  const unit = limit.unit;
  const hours = unit === 'hours' ? Number(value) : NaN;

  if (limit.flag) {
    return (
      <div className="min-w-0">
        {column && <span className="mb-1 block text-xs text-slate-500 sm:hidden">{column}</span>}

        <label className="inline-flex cursor-pointer items-center gap-2 py-1.5 text-sm">
          <input
            id={id}
            type="checkbox"
            checked={value === 'true'}
            onChange={(event) => onChange(String(event.target.checked))}
            aria-label={label}
            className="h-4 w-4 accent-logo-600"
          />
          {value === 'true' ? 'yes' : 'no'}
          {changed && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" title="Changed, not saved yet" />}
        </label>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {column && <label htmlFor={id} className="mb-1 block text-xs text-slate-500 sm:hidden">{column}</label>}

      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          inputMode={limit.text ? 'text' : unit === 'MB' ? 'decimal' : 'numeric'}
          autoComplete="off"
          aria-label={label}
          aria-invalid={!valid}
          placeholder={limit.text ? column : undefined}
          style={{ paddingRight: `${(unit === '' ? 0.75 : unit.length * 0.5 + 1.4) + (changed ? 0.75 : 0)}rem` }}
          className={`field py-1.5 text-sm ${limit.text ? '' : 'text-right font-mono'} ${valid ? '' : '!border-red-500 !ring-red-500'}`}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center gap-1.5 text-xs text-slate-400">
          {changed && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" title="Changed, not saved yet" />}
          {unit}
        </span>
      </div>

      {Number.isFinite(hours) && hours >= 48 && (
        <span className="mt-1 block text-right text-xs text-slate-400">{Math.round((hours / 24) * 10) / 10} days</span>
      )}
    </div>
  );
}

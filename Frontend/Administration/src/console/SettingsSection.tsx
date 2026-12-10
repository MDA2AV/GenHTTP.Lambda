import { useCallback, useEffect, useState } from 'react';

import { ApiError, refusedToken, api, type AdminSettings, type AdminSettingsChange, type OptimizationOverview } from '@genhttp-lambda/kit/api';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { Ago, Section } from '@genhttp-lambda/kit/ui/ui';
import type { Access } from './context';
import { bytes, plural, Setting } from './parts';

/**
 * Who each profile is for, and what the pages and agents make of it - in the
 * order they are offered.
 */
const PROFILES: Record<string, { label: string; says: string }> = {
  cloud: {
    label: 'Cloud',
    says: 'Public platform for general use (starter examples: clubs, guestbooks, quiz nights).',
  },
  home: {
    label: 'Home',
    says: 'Personal installation for you, household, and friends (starter examples: clubs, guestbooks, quiz nights).',
  },
  enterprise: {
    label: 'Enterprise',
    says: 'Internal installation for an organization and its colleagues (starter examples: time off, room bookings, onboarding; hides GitHub/Discord links).',
  },
};

/** What the operator can switch on or off, and choose, without restarting the host. */
export function SettingsSection({ access }: { access: Access }) {
  const { token, deny } = access;

  const toast = useToast();

  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [saving, setSaving] = useState<keyof AdminSettingsChange | null>(null);
  const [error, setError] = useState<string | null>(null);

  // how the databases fared lately, beside the switch that decides whether
  // the platform looks after them - nothing where it cannot be read
  const [optimization, setOptimization] = useState<OptimizationOverview | null>(null);

  const fail = useCallback((problem: unknown, fallback: string) => {
    if (refusedToken(problem)) {
      deny();
    } else {
      setError(fallback);
    }
  }, [deny]);

  useEffect(() => {
    api.admin.settings(token)
      .then(setSettings)
      .catch((problem) => fail(problem, 'Could not load settings.'));

    api.admin.optimization(token)
      .then(setOptimization)
      .catch(() => undefined);
  }, [token, fail]);

  async function save(change: AdminSettingsChange, said: (saved: AdminSettings) => string) {
    if (settings === null || saving !== null) return;

    setSaving(Object.keys(change)[0] as keyof AdminSettingsChange);

    try {
      const saved = await api.admin.saveSettings(token, change);

      setSettings(saved);

      toast(said(saved), 'success');
    } catch (problem) {
      if (refusedToken(problem)) {
        deny();
      } else {
        toast(problem instanceof ApiError ? problem.message : 'Could not save settings.', 'error');
      }
    } finally {
      setSaving(null);
    }
  }

  return (
    <Section title="Settings" hint="Changes apply immediately to subsequent requests and background jobs without restarting. Build agent toggles live under Build agent.">
      {settings === null ? (
        error !== null ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <IconSpinner /> Loading settings…
          </div>
        )
      ) : (
        <div className="space-y-3">
          {/* only where the host lets the operator choose: genhttp.dev is the cloud */}
          {settings.profiles.length > 1 && (
            <Setting
              id="profile-choice"
              title="Installation profile"
              saving={saving === 'profile'}
              field={
                <select
                  aria-labelledby="profile-choice"
                  value={settings.profile}
                  disabled={saving !== null}
                  onChange={(event) => void save({ profile: event.target.value }, (saved) =>
                    `Profile switched to ${PROFILES[saved.profile]?.label ?? saved.profile}.`)}
                  className="field w-auto py-1.5 text-[13px] disabled:opacity-60"
                >
                  {settings.profiles.map((profile) => (
                    <option key={profile} value={profile}>{PROFILES[profile]?.label ?? profile}</option>
                  ))}
                </select>
              }
            >
              {PROFILES[settings.profile]?.says}{' '}
              Adjusts page wording, starter examples, and agent context in platform_guide without changing limits or access rules.
            </Setting>
          )}

          <Setting
            id="optimization-switch"
            title="Optimize databases during quiet hours"
            on={settings.optimizeDatabases}
            saving={saving === 'optimizeDatabases'}
            onToggle={() => void save({ optimizeDatabases: !settings.optimizeDatabases }, (saved) =>
              saved.optimizeDatabases ? 'Automatic database optimization enabled.' : 'Automatic database optimization disabled.')}
            status={settings.optimizeDatabases && optimization ? <Optimized overview={optimization} /> : undefined}
          >
            {settings.optimizeDatabases
              ? 'Optimizes the platform database and active lambda databases up to once daily during quiet hours (see Quiet hours). SQLite runs PRAGMA optimize, VACUUM when at least 25% of pages are free, and WAL checkpoints; PostgreSQL runs VACUUM (ANALYZE).'
              : 'Disabled. Database maintenance is left to your database engine’s own background jobs.'}
          </Setting>
        </div>
      )}
    </Section>
  );
}

/** What optimizing the databases came to lately: the platform's own, and the lambdas' of the last day. */
function Optimized({ overview }: { overview: OptimizationOverview }) {
  const { platform, lambdas, failed, freed } = overview;

  return (
    <>
      {platform ? (
        <>
          Platform database <Ago at={platform.optimized} />
          {platform.failure ? <span className="text-red-500"> (failed: {platform.failure})</span> : <>, {bytes(Math.max(0, platform.before - platform.after))} reclaimed</>}
        </>
      ) : (
        'Not run yet'
      )}
      {' · '}
      {plural(lambdas, 'lambda database', 'lambda databases')} in the last 24h{lambdas > 0 && <>, {bytes(freed)} reclaimed</>}
      {failed > 0 && <span className="text-red-500">, {plural(failed, 'failure')}</span>}
    </>
  );
}

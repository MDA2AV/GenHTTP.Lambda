import { useEffect, useState } from 'react';

import { api, refusedToken, type Activity, type AdminAgentOption, type AdminStorage, type EventHistory } from '@genhttp-lambda/kit/api';
import { Chart } from '@genhttp-lambda/kit/components/Chart';
import { Pills, Section } from '@genhttp-lambda/kit/ui/ui';
import { CHART_COLORS } from '@genhttp-lambda/kit/ui/palette';
import { Ranked } from '@genhttp-lambda/kit/ui/Ranked';
import { Segments } from './charts';
import { lambdaPage, lambdasWhere, type Access } from './context';
import { Card, Reading, Tile, Tiles, bytes, count, plural, share } from './parts';
import { FEATURES } from './uses';

/** What each kind of event is called, and what it counts. */
const EVENTS: { kind: string; label: string; note: string }[] = [
  { kind: 'created', label: 'Created', note: 'Total lambdas created (excluding demos), including historical records backfilled from timestamps.' },
  { kind: 'saved', label: 'Saved', note: 'Total versions saved across all lambdas.' },
  { kind: 'deployed', label: 'Deployed', note: 'Total deployments, including redeployments of existing lambdas.' },
  { kind: 'undeployed', label: 'Undeployed', note: 'Manual take-offline actions (excluding automatic expiration).' },
  { kind: 'deleted', label: 'Deleted', note: 'Total lambdas permanently deleted.' },
];

const RANGES = [
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
  { days: 365, label: '12 months' },
];

/** Where the versions came from, in the order the bar shows them; the rest is other. */
/** Names in the order the agent has them, those it no longer has last. */
const inOrder = (names: string[], order: string[]) =>
  [...names].sort((a, b) => (order.includes(a) ? order.indexOf(a) : order.length) - (order.includes(b) ? order.indexOf(b) : order.length));

/** The colours the values of an option of the agent's take, in turn - its options are its integration's, whatever they are. */
const AGENT_COLORS = [CHART_COLORS.blue, CHART_COLORS.purple, CHART_COLORS.green, CHART_COLORS.orange, CHART_COLORS.grey];

const ORIGINS = [
  { origin: 'agent', label: 'Agent via MCP', color: CHART_COLORS.blue },
  { origin: 'api', label: 'REST API', color: CHART_COLORS.orange },
  { origin: 'git', label: 'Git push', color: CHART_COLORS.purple },
  { origin: 'template', label: 'Starter template', color: CHART_COLORS.green },
];

/**
 * The lambdas of the installation, counted and drawn: how many and in which
 * state, what they are used for, what of the platform they use, how they
 * are made, and which of them are busiest and largest. Each part leads to
 * the lambdas it counts.
 */
export function StatisticsSection({ access }: { access: Access }) {
  const { token, deny, dark, overview } = access;

  const [days, setDays] = useState(30);
  const [events, setEvents] = useState<EventHistory | null>(null);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [storage, setStorage] = useState<AdminStorage | null>(null);
  const [agentOptionsOffered, setAgentOptionsOffered] = useState<AdminAgentOption[]>([]);

  useEffect(() => {
    let current = true;

    api.telemetry(1, token, days)
      .then((read) => current && setEvents(read.events))
      .catch((error) => refusedToken(error) && deny());

    return () => {
      current = false;
    };
  }, [token, deny, days]);

  useEffect(() => {
    const failed = (error: unknown) => refusedToken(error) && deny();

    api.activity(token).then(setActivity).catch(failed);
    api.admin.storage(token).then(setStorage).catch(failed);

    // the agent's options, for their order and labels - the counts are kept by name
    api.admin.agent(token).then((agent) => setAgentOptionsOffered(agent.options ?? [])).catch(() => setAgentOptionsOffered([]));
  }, [token, deny]);

  if (overview === null) {
    return (
      <Section title="Statistics">
        <Reading what="the lambdas" />
      </Section>
    );
  }

  const { lambdas } = overview;
  const pick = (kind: string) => events?.series.find((s) => s.kind === kind)?.counts ?? [];
  const other = Object.entries(lambdas.saved).filter(([origin]) => !ORIGINS.some((o) => o.origin === origin)).reduce((sum, [, n]) => sum + n, 0);
  // by every option of the agent's; a server from before counted models and efforts only
  const agentOptions = lambdas.agentOptions ?? { model: lambdas.agentModels ?? {}, effort: lambdas.agentEfforts ?? {} };
  const written = Math.max(0, ...Object.values(agentOptions).map((values) => Object.values(values).reduce((sum, n) => sum + n, 0)));

  return (
    <Section
      title="Statistics"
      hint="Current counts across all lambdas on this installation. Demos are counted separately. Request counts are tracked in memory since the last server restart."
    >
      <Tiles columns={5}>
        <Tile label="Lambdas" value={count(lambdas.total)} to="/admin/lambdas" detail={`+ ${plural(lambdas.demos, 'demo')}`} />
        <Tile label="Online" value={count(lambdas.online)} to={lambdasWhere({ state: 'online' })} detail={`${share(lambdas.online, lambdas.total)} of total`} />
        <Tile label="Created (30d)" value={count(lambdas.createdMonth)} to={lambdasWhere({ created: '30' })} detail={`${count(lambdas.createdWeek)} in last 7d`} />
        <Tile label="Active (30d)" value={count(lambdas.activeMonth)} detail="edited or visited" title="Modified or visited within the last 30 days" />
        <Tile label="Versions stored" value={count(lambdas.versions)} detail={`${(lambdas.versions / Math.max(1, lambdas.total)).toFixed(1)} avg / lambda`} />
      </Tiles>

      <div className="mt-6">
        {events === null ? (
          <Card title="Daily activity">
            <Reading what="activity" />
          </Card>
        ) : (
          <Chart
            title="Daily activity"
            hint="Daily event totals. Deployments count every deploy, including redeployments."
            toolbar={<Pills label="Range" value={days} onChange={setDays} options={RANGES.map((r) => ({ value: r.days, label: r.label }))} />}
            labels={events.days.map((d) => d.slice(5))}
            dark={dark}
            format={(v) => count(v)}
            shape="step"
            series={[
              { label: 'Created', color: CHART_COLORS.blue, values: pick('created') },
              { label: 'Saved', color: CHART_COLORS.purple, values: pick('saved') },
              { label: 'Deployed', color: CHART_COLORS.green, values: pick('deployed') },
              { label: 'Deleted', color: CHART_COLORS.grey, values: pick('deleted') },
            ]}
          />
        )}
      </div>

      {/* the whole life of the installation: the tables hold the present, and
          only the events remember last week */}
      {events !== null && (
        <div className="mt-6">
          <h2 className="mb-2 text-sm font-medium">All-time totals</h2>
          <Tiles columns={5}>
            {EVENTS.map((event) => (
              <Tile key={event.kind} label={event.label} title={event.note} value={count(events.series.find((s) => s.kind === event.kind)?.total ?? 0)} />
            ))}
          </Tiles>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Status" hint="Online vs. offline and blocked lambdas. Inactive Sandbox lambdas go offline automatically.">
          <Segments
            label="Status"
            dark={dark}
            parts={[
              { label: 'Online', value: lambdas.online, color: CHART_COLORS.blue, to: lambdasWhere({ state: 'online' }) },
              { label: 'Offline', value: lambdas.offline, color: CHART_COLORS.grey, to: lambdasWhere({ state: 'offline' }) },
              { label: 'Blocked', value: lambdas.blocked, color: CHART_COLORS.red, to: lambdasWhere({ state: 'blocked' }) },
            ]}
          />
        </Card>

        <Card title="Tiers" hint={`Distribution by tier (${plural(lambdas.demos, 'demo')} excluded).`}>
          <Segments
            label="Tiers"
            dark={dark}
            parts={[
              { label: 'Sandbox', value: lambdas.tiers.Sandbox ?? 0, color: CHART_COLORS.grey, to: lambdasWhere({ tier: 'Sandbox' }), hint: 'trial & experiments' },
              { label: 'Production', value: lambdas.tiers.Production ?? 0, color: CHART_COLORS.blue, to: lambdasWhere({ tier: 'Production' }), hint: 'live apps' },
              { label: 'System', value: lambdas.tiers.System ?? 0, color: CHART_COLORS.purple, to: lambdasWhere({ tier: 'System' }), hint: 'core platform apps' },
            ]}
          />
        </Card>

        <Card title="Feature usage" hint="Number of lambdas using each platform feature. Workspace storage is enabled by default.">
          <Ranked
            format={count}
            limit={FEATURES.length}
            of={lambdas.total}
            empty="No lambdas yet."
            rows={FEATURES.map((f) => ({
              key: f.id,
              label: f.label,
              value: lambdas.uses[f.id],
              aside: share(lambdas.uses[f.id], lambdas.total),
              to: lambdasWhere({ uses: f.id }),
            })).sort((a, b) => b.value - a.value)}
          />
        </Card>

        <div className="space-y-6">
          <Card title="Default editor views" hint="Simple view for no-code users (default for build agent apps) vs. Full view for developers.">
            <Segments
              label="Views"
              dark={dark}
              parts={[
                { label: 'Simple view', value: lambdas.simple, color: CHART_COLORS.orange, to: lambdasWhere({ view: 'simple' }) },
                { label: 'Full view', value: lambdas.full, color: CHART_COLORS.blue, to: lambdasWhere({ view: 'full' }) },
              ]}
            />
          </Card>

          <Card title="Version origins (30 days)" hint="How versions were created over the last 30 days.">
            <Segments
              label="Origins"
              dark={dark}
              parts={[
                ...ORIGINS.map((o) => ({ label: o.label, value: lambdas.saved[o.origin] ?? 0, color: o.color })),
                { label: 'Other', value: other, color: CHART_COLORS.grey, hint: 'operator or platform' },
              ]}
            />
          </Card>

          {written > 0 && (
            <Card
              title="Built-in agent usage"
              hint="Versions written by this installation’s built-in agent, broken down by model and option."
            >
              {inOrder(Object.keys(agentOptions), agentOptionsOffered.map((o) => o.name)).map((option, index) => {
                const offered = agentOptionsOffered.find((o) => o.name === option);
                const values = agentOptions[option];

                return (
                  <div key={option} className={index > 0 ? 'mt-4' : undefined}>
                    <Segments
                      label={offered?.label ?? option.charAt(0).toUpperCase() + option.slice(1)}
                      dark={dark}
                      parts={inOrder(Object.keys(values), offered?.values.map((v) => v.name) ?? []).map((name, at) => ({
                        label: offered?.values.find((v) => v.name === name)?.label ?? name,
                        value: values[name],
                        color: AGENT_COLORS[at % AGENT_COLORS.length],
                      }))}
                    />
                  </div>
                );
              })}
            </Card>
          )}
        </div>

        <Card title="Busiest lambdas (since restart)" hint="In-memory request counts since the last server restart." more={{ to: '/admin/server', label: 'Server' }}>
          {activity === null ? (
            <Reading what="traffic" />
          ) : (
            <Ranked
              format={count}
              empty="No requests recorded yet."
              rows={activity.lambdas.filter((a) => a.requests > 0).map((a) => ({ key: a.publicKey, label: a.publicKey, value: a.requests, to: lambdaPage(a.publicKey), mono: true }))}
            />
          )}
        </Card>

        <Card title="Most server errors (since restart)" hint="In-memory server error counts since the last server restart." more={{ to: '/admin/log?level=error', label: 'Log' }}>
          {activity === null ? (
            <Reading what="traffic" />
          ) : (
            <Ranked
              format={count}
              empty="No server errors recorded."
              rows={activity.lambdas
                .filter((a) => a.failed > 0)
                .sort((a, b) => b.failed - a.failed)
                .map((a) => ({ key: a.publicKey, label: a.publicKey, value: a.failed, aside: `of ${count(a.requests)}`, to: lambdaPage(a.publicKey), mono: true, bad: true }))}
            />
          )}
        </Card>

        <Card title="Largest lambdas" hint="Total disk usage including data, versions, drafts, and cached files." more={{ to: '/admin/storage', label: 'Storage' }}>
          {storage === null ? (
            <Reading what="storage" />
          ) : (
            <Ranked
              format={count}
              empty="Not scanned yet."
              rows={storage.largest.map((l) => ({ key: l.publicKey, label: l.publicKey, value: l.totalBytes, said: bytes(l.totalBytes), to: lambdaPage(l.publicKey), mono: true }))}
            />
          )}
        </Card>

        <Card title="Expiring soon" hint="Inactive Sandbox lambdas scheduled to go offline or be deleted within 7 days."
              more={lambdas.expiring > 0 ? { to: lambdasWhere({ state: 'expiring' }), label: `All ${count(lambdas.expiring)}` } : undefined}>
          {lambdas.expiring === 0 ? (
            <p className="py-3 text-[13px] text-slate-500">No lambdas expiring this week.</p>
          ) : (
            <Ranked
              format={count}
              empty=""
              of={Math.max(lambdas.goingOffline, lambdas.removed, 1)}
              rows={[
                { key: 'offline', label: 'Going offline', value: lambdas.goingOffline, to: lambdasWhere({ state: 'expiring' }) },
                { key: 'removed', label: 'Scheduled for deletion', value: lambdas.removed, to: lambdasWhere({ state: 'expiring' }) },
              ]}
            />
          )}
        </Card>
      </div>
    </Section>
  );
}

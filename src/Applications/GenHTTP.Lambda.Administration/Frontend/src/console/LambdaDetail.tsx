import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { ApiError, api, isDemo, type AdminLambdaDetail, type LambdaFile, type TypicalDay } from '@genhttp-lambda/kit/api';
import { Chart } from '@genhttp-lambda/kit/components/Chart';
import { IconChevronLeft, IconExternal, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { LambdaLink } from '@genhttp-lambda/kit/components/LambdaLink';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { Entrances } from '@genhttp-lambda/kit/ui/Entrances';
import { AgentMark, Ago, Empty, LevelMark, Meter, Sparkline, StatusBadge, TierBadge } from '@genhttp-lambda/kit/ui/ui';
import { clock, ending, millis, origin, percent, span } from '@genhttp-lambda/kit/ui/format';
import { CHART_COLORS } from '@genhttp-lambda/kit/ui/palette';
import { BlockAction } from './BlockControl';
import { ConnectivityAction } from './ConnectivityControl';
import type { Access } from './context';
import { Action, Actions, Card, Fact, Facts, Notice, Reading, Tile, Tiles, actionButton, bytes, count, plural, share } from './parts';
import { DayChart, counted, describe, total, zone } from './day';
import { DomainDialog, OnlineDialog, RemoveDialog, TierDialog, VersionDialog, type Asking, type Busy } from './LambdaDialogs';
import { FEATURES, connectivityWord } from './uses';

/**
 * One lambda, for whoever runs the installation: everything about it in one
 * column, and everything the operator can do to it in another, apart.
 *
 * The column is what the owner's editor would show, summed up: what the app
 * is, how it is doing, which of the platform's features it uses and what it
 * keeps, its traffic, problems and history - so the editor is opened to
 * read the code or change it, not to find out how it is set up. The Manage
 * card is only what the operator decides: whether it is online, its tier and
 * domain, its connectivity, a block, and removing it.
 */
export function LambdaDetail({ access, publicKey }: { access: Access; publicKey: string }) {
  const { token, deny, dark, changed } = access;

  const toast = useToast();
  const navigate = useNavigate();

  const [detail, setDetail] = useState<AdminLambdaDetail | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState<Busy>(null);
  const [asking, setAsking] = useState<Asking>(null);
  const [viewing, setViewing] = useState<{ version: number; files: LambdaFile[] } | null>(null);

  /*
   * Every read, and every answer that replaces what is shown, counts one up:
   * a read is shown only where nothing was asked or shown since it started -
   * so a read the timer started before a change is not drawn over the
   * change's answer, and nothing is drawn once the page is left.
   */
  const generation = useRef(0);

  const show = useCallback((next: AdminLambdaDetail) => {
    generation.current++;
    setDetail(next);
  }, []);

  const load = useCallback(async () => {
    const asked = ++generation.current;

    try {
      const found = await api.admin.lambda(token, publicKey);

      if (asked === generation.current) {
        setDetail(found);
        setFailure(null);
      }
    } catch (error) {
      if (asked !== generation.current) {
        return;
      }

      if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        deny();
      } else if (error instanceof ApiError && error.status === 404) {
        setFailure(`No lambda found with key “${publicKey}”.`);
      } else {
        setFailure('Could not load lambda details.');
      }
    }
  }, [token, publicKey, deny]);

  useEffect(() => {
    load();

    const timer = window.setInterval(() => document.visibilityState === 'visible' && load(), 15_000);

    return () => {
      window.clearInterval(timer);
      // what is still on its way is for a page that is gone
      generation.current++;
    };
  }, [load]);

  async function act(kind: Busy, action: () => Promise<void>, failed: string) {
    setBusy(kind);

    try {
      await action();
      changed();
    } catch (error) {
      // the platform's own refusals - a demo, a blocked lambda - say what
      // kind they are; only the token's lock the panel again
      if (error instanceof ApiError && (error.status === 401 || error.status === 403) && !error.kind) {
        deny();
      } else {
        toast(error instanceof ApiError ? error.message : failed, 'error');
      }
    } finally {
      setBusy(null);
    }
  }

  const back = (
    <Link to="/admin/lambdas" className="inline-flex items-center gap-1 text-[13px] text-accent-600 hover:underline dark:text-accent-400">
      <IconChevronLeft className="h-3.5 w-3.5" />
      All lambdas
    </Link>
  );

  if (!detail) {
    return (
      <div className="px-4 pb-16 pt-6 md:px-0">
        {back}
        <h1 className="mt-3 font-mono text-lg font-semibold">{publicKey}</h1>
        <div className="mt-5">
          <Reading what="the lambda" failure={failure} />
        </div>
      </div>
    );
  }

  const { lambda, traffic, versions, activations, tiers, summary, uses } = detail;

  const live = lambda.activeVersion != null;
  const latest = lambda.latestVersion;
  const blocked = detail.block != null;
  const demo = isDemo(lambda.tier);
  const ownDomain = lambda.tierPolicy.ownDomain;
  const called = (name: string) => (name === lambda.tier && lambda.tierPolicy.label ? `${name} (“${lambda.tierPolicy.label}”)` : name);

  const deploy = (version: number) =>
    act('deploy', async () => {
      setAsking(null);

      const result = await api.admin.deploy(token, lambda.publicKey, version);

      if (!result.success) {
        toast(`Compilation failed: ${result.diagnostics[0]?.message ?? 'check the code'}`, 'error');
      } else {
        toast(`Deployed version ${result.lambda?.activeVersion} of “${lambda.publicKey}”.`, 'success');
      }

      await load();
    }, 'Could not deploy lambda.');

  const undeploy = () =>
    act('undeploy', async () => {
      setAsking(null);
      await api.admin.undeploy(token, lambda.publicKey);
      toast(`“${lambda.publicKey}” taken offline.`, 'success');
      await load();
    }, 'Could not take lambda offline.');

  const changeTier = (tier: string) =>
    act('tier', async () => {
      show(await api.admin.tier(token, lambda.publicKey, tier));
      setAsking(null);
      toast(`Moved “${lambda.publicKey}” to the ${tier} tier. Existing data and runtime state stay intact.`, 'success');
    }, 'Could not update tier.');

  const changeDomain = (value: string | null, problem: (message: string) => void) =>
    act('domain', async () => {
      try {
        show(await api.admin.domain(token, lambda.publicKey, value));
        setAsking(null);
        toast(value ? `“${lambda.publicKey}” now routes to ${value}.` : 'Custom domain removed.', 'success');
      } catch (error) {
        if (error instanceof ApiError && error.status !== 401 && error.status !== 403) {
          problem(error.message);
          return;
        }

        throw error;
      }
    }, 'Could not update domain.');

  const remove = () =>
    act('remove', async () => {
      setAsking(null);
      await api.admin.remove(token, lambda.publicKey);
      toast(`“${lambda.publicKey}” deleted.`, 'success');
      navigate('/admin/lambdas');
    }, 'Could not delete lambda.');

  const view = (version: number) =>
    act(null, async () => {
      const content = await api.admin.version(token, lambda.publicKey, version);
      setViewing({ version, files: content.files });
    }, 'Could not load version files.');

  const adopt = (next: AdminLambdaDetail) => {
    show(next);
    changed();
  };

  const day = summary?.traffic;
  const storage = summary?.storage;
  const limits = summary?.limits;
  const docs = summary?.documentation;
  const newest = versions[0];
  const missing = storage?.missingSecrets ?? [];
  const dataBytes = (storage?.databaseBytes ?? 0) + (storage?.workspaceBytes ?? 0);

  return (
    <div className="min-w-0 px-4 pb-16 pt-6 md:px-0">
      {back}

      {/* ------------------------------------------------------------ what it is */}

      <header className="mt-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="min-w-0 break-all font-mono text-xl font-semibold tracking-tight">{lambda.publicKey}</h1>
          <div className="flex flex-wrap items-center gap-1.5">
            {blocked ? <BlockedBadge /> : <StatusBadge version={lambda.activeVersion} />}
            <TierBadge tier={lambda.tier} label={lambda.tierPolicy.label} />
          </div>
        </div>

        <nav aria-label="Where it is" className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
          <LambdaLink address={lambda.address} className="font-mono text-accent-600 hover:underline dark:text-accent-400" />
          <a href={lambda.editorPath} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent-600 hover:underline dark:text-accent-400"
             title="The owner's editor, where the code can be changed as well as read">
            Editor <IconExternal className="h-3 w-3" />
          </a>
          <Link to={`/admin/log?lambda=${encodeURIComponent(lambda.publicKey)}`} className="text-accent-600 hover:underline dark:text-accent-400">Log</Link>
          {detail.source?.published && !blocked && (
            <a href={detail.source.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent-600 hover:underline dark:text-accent-400">
              Published source <IconExternal className="h-3 w-3" />
            </a>
          )}
          <a href="#manage" className="text-accent-600 hover:underline dark:text-accent-400 lg:hidden">Manage</a>
        </nav>
      </header>

      {/* ------------------------------------------------------- what waits */}

      <Notices detail={detail} dataBytes={dataBytes} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-6">
          <Card title="About">
            {docs?.about ? (
              <p className="text-sm leading-relaxed">{docs.about}</p>
            ) : (
              <p className="text-[13px] text-slate-500">No product description in documentation.</p>
            )}

            <p className="mt-3 flex flex-wrap gap-1.5 text-xs">
              <Page has={docs?.product ?? false}>docs/product.md</Page>
              <Page has={docs?.decisions ?? false}>docs/decisions.md</Page>
              <Page has={docs?.tests ?? false}>tests/README.md</Page>
            </p>

            {newest?.specification && (
              <div className="mt-4 border-t border-grey-300 pt-3 dark:border-ink-800">
                <p className="text-xs text-slate-500">Request for version {newest.version}</p>
                <blockquote className="mt-1 line-clamp-4 whitespace-pre-line break-words border-l-2 border-grey-300 pl-3 text-[13px] text-slate-600 dark:border-ink-700 dark:text-slate-400" title={newest.specification}>
                  {newest.specification}
                </blockquote>
              </div>
            )}
          </Card>

          {day && (
            <Tiles>
              <Tile label="Requests (24h)" value={count(day.dayRequests)} detail={day.upgrades > 0 ? `and ${count(day.upgrades)} WebSockets` : `${count(day.hourRequests)} in the last hour`}>
                <Sparkline values={day.hourly} label="Requests per hour over the last 24 hours" />
              </Tile>
              <Tile label="Server errors (24h)" value={day.dayRequests > 0 ? percent(day.dayFailed, day.dayRequests) : '-'}
                    detail={`${count(day.dayFailed)} total`} tone={day.dayFailed > 0 ? 'bad' : undefined} />
              <Tile label="Response time" value={day.dayRequests > 0 ? millis(day.averageMillis) : '-'} detail="24h average" />
              <Tile label="Last visit" value={day.lastSeen ? <Ago at={day.lastSeen} /> : 'none yet'} detail="since server start" />
            </Tiles>
          )}

          <Card title="Enabled features" hint="Platform features configured by the owner or agent.">
            <ul className="grid gap-px border border-grey-300 bg-grey-300 dark:border-ink-800 dark:bg-ink-800 sm:grid-cols-2 xl:grid-cols-3">
              <Use id="database" on={storage?.databaseEnabled ?? uses?.database ?? false}>
                {storage?.databaseEnabled
                  ? <>{plural(storage.databaseTables, 'table')} · {bytes(storage.databaseBytes)}{!storage.usesDatabase && ' · unused in code'}</>
                  : storage?.usesDatabase ? <span className="text-amber-600 dark:text-amber-400">Off (referenced in code)</span> : 'Off'}
              </Use>
              <Use id="workspace" on={storage?.workspaceEnabled ?? uses?.workspace ?? false}>
                {storage?.workspaceEnabled
                  ? <>{plural(storage.workspaceFiles, 'file')} · {bytes(storage.workspaceBytes)}{storage.servesWorkspace && ' · served publicly'}</>
                  : 'Off'}
              </Use>
              <Use id="secrets" on={storage?.secretsEnabled ?? uses?.secrets ?? false}>
                {storage?.secretsEnabled
                  ? <>{plural(storage.secrets, 'secret')} stored{missing.length > 0 && <span className="text-amber-600 dark:text-amber-400"> · missing {missing.join(', ')}</span>}</>
                  : 'Off'}
              </Use>
              <Use id="analytics" on={uses?.analyticsSince != null}>
                {uses?.analyticsSince ? <>Enabled <Ago at={uses.analyticsSince} /></> : 'Off'}
              </Use>
              <Use id="showcase" on={detail.showcase != null}>
                {detail.showcase ? <>“{detail.showcase.title}”{!detail.showcase.online && ' · hidden while offline'}</> : 'Not listed'}
              </Use>
              <Use id="source" on={detail.source?.published ?? false}>
                {detail.source?.published
                  ? <>{detail.source.license.id} · {plural(detail.source.stars, 'star')}</>
                  : detail.source ? 'Unpublished' : 'Private'}
              </Use>
              <Use id="domain" on={lambda.domain != null}>
                {lambda.domain
                  ? <span className={lambda.domainServed ? 'font-mono' : 'font-mono text-slate-400 line-through'} title={lambda.domainServed ? undefined : 'Configured, but not served in a tier without custom domains'}>{lambda.domain}</span>
                  : 'None'}
              </Use>
              <Use id="connects" on={lambda.connectivity.allowed}>
                {connectivityWord(lambda.connectivity)} · code {detail.connects ? 'makes outbound calls' : 'makes no outbound calls'}
              </Use>
              <Use id="drafts" on={(detail.features?.length ?? 0) > 0}>
                {detail.features && detail.features.length > 0
                  ? detail.features.map((f) => `${f.name}${f.online ? ' (preview online)' : ''}`).join(', ')
                  : 'None'}
              </Use>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Default editor view: {lambda.view === 'Simple' ? 'Simple (no-code)' : 'Full (developer)'}.
            </p>
          </Card>

          {storage && limits && (
            <Card title="Storage usage" hint="Usage compared against tier limits. Version size reflects the online or latest version.">
              <div className="space-y-4">
                <Meter label={`Version ${storage.version ?? ''} (code and resources)`} used={storage.codeBytes + storage.resourceBytes} of={limits.buildBytes} format={bytes}
                       extra={<span className="text-xs text-slate-500">{plural(storage.codeFiles + storage.resourceFiles, 'file')}</span>} />
                <Meter label="Runtime data (database and workspace)" used={dataBytes} of={limits.dataBytes} format={bytes} />
              </div>
            </Card>
          )}

          <Card title="Traffic since server start" hint="In-memory request counts per minute over the last hour.">
            {traffic.minutes.some((p) => p.requests > 0 || p.upgrades > 0) ? (
              <Chart
                title="Requests"
                labels={traffic.minutes.map((p) => clock(p.at))}
                dark={dark}
                shape="stacked"
                height={150}
                format={(v) => count(Math.round(v))}
                series={[
                  { label: 'Succeeded', color: CHART_COLORS.blue, values: traffic.minutes.map((p) => Math.max(0, p.requests - p.failed - p.rejected)) },
                  { label: 'Not found or refused', color: CHART_COLORS.orange, values: traffic.minutes.map((p) => p.rejected) },
                  { label: 'Failed', color: CHART_COLORS.red, values: traffic.minutes.map((p) => p.failed) },
                ]}
              />
            ) : (
              <p className="text-[13px] text-slate-500">No requests in the last hour.</p>
            )}

            <Entrances traffic={traffic} publicUrl={lambda.publicUrl} />

            {traffic.paths.length > 0 && (
              <table className="mt-6 w-full text-left text-[13px]">
                <thead className="text-slate-500">
                  <tr className="border-b border-grey-300 dark:border-ink-800">
                    <th className="py-2 pr-3 font-normal">Top paths</th>
                    <th className="py-2 pr-3 text-right font-normal">Requests</th>
                    <th className="py-2 pr-3 text-right font-normal">Failed</th>
                    <th className="py-2 text-right font-normal">Average</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-grey-300 dark:divide-ink-800">
                  {traffic.paths.slice(0, 8).map((path) => (
                    <tr key={path.path}>
                      <td className="max-w-xs truncate py-2 pr-3 font-mono" title={path.path}>{path.path}</td>
                      <td className="py-2 pr-3 text-right tabular-nums">{count(path.requests)}</td>
                      <td className={`py-2 pr-3 text-right tabular-nums ${path.failed > 0 ? 'text-red-500' : 'text-slate-400'}`}>{count(path.failed)}</td>
                      <td className="py-2 text-right tabular-nums text-slate-500">{millis(path.averageMillis)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>

          <Card title="Usage pattern" hint={`Typical hourly requests in your local time (${zone()}), excluding draft previews.`}>
            {detail.typicalDay && counted(detail.typicalDay) ? (
              <>
                <DayChart day={detail.typicalDay} dark={dark} label="Typical hourly requests" stretch="busy" height={130} />
                <p className="mt-2 text-xs text-slate-500">
                  {detail.typicalDay.known ? <Used day={detail.typicalDay} /> : 'Not enough traffic yet to identify peak hours.'}
                </p>
              </>
            ) : (
              <p className="text-[13px] text-slate-500">No requests recorded yet.</p>
            )}
          </Card>

          {summary && summary.recentProblems.length > 0 && (
            <Card title="Recent errors" hint="Latest errors from this lambda’s logs and server messages." flush
                  more={{ to: `/admin/log?lambda=${encodeURIComponent(lambda.publicKey)}&level=warn`, label: 'Log' }}>
              <ul className="divide-y divide-grey-300 dark:divide-ink-800">
                {summary.recentProblems.map((line) => (
                  <li key={line.seq} className="flex items-start gap-3 px-4 py-2.5 text-[13px]">
                    <LevelMark level={line.level} />
                    <div className="min-w-0 flex-1">
                      <p className="break-words font-mono text-[12px]">{line.text}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{line.source} · <Ago at={line.at} /></p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <div className="grid gap-6 2xl:grid-cols-2">
            <Card title="Versions" hint={`The newest first, ${plural(versions.length, 'version')} kept.`} flush>
              {versions.length === 0 ? (
                <Empty>Nothing saved.</Empty>
              ) : (
                <ul className="divide-y divide-grey-300 text-[13px] dark:divide-ink-800">
                  {versions.map((version) => (
                    <li key={version.version} className="flex items-start gap-3 px-4 py-2.5">
                      <span className="w-8 shrink-0 tabular-nums text-slate-500">v{version.version}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className="truncate" title={version.change ?? undefined}>
                            {version.change ?? <span className="text-slate-400">No description</span>}
                          </span>
                          <AgentMark origin={version.origin} written={version} detail />
                        </span>
                        <span className="text-slate-500">
                          <Ago at={version.created} /> · {origin(version.origin)}
                          {version.version === lambda.activeVersion && <span className="text-emerald-600 dark:text-emerald-400"> · online</span>}
                        </span>
                      </span>
                      <span className="flex shrink-0 gap-1">
                        <button type="button" onClick={() => view(version.version)} disabled={busy !== null} className="btn-ghost !px-2 !py-0.5 text-xs">
                          Code
                        </button>
                        {version.version !== lambda.activeVersion && !blocked && !demo && (
                          <button type="button" onClick={() => setAsking({ what: 'deploy', version: version.version })} disabled={busy !== null} className="btn-ghost !px-2 !py-0.5 text-xs">
                            Put online…
                          </button>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card title="Deployments" hint="When it was online, the newest first." flush>
              {activations.length === 0 ? (
                <Empty>Never online.</Empty>
              ) : (
                <ul className="divide-y divide-grey-300 text-[13px] dark:divide-ink-800">
                  {activations.slice(0, 15).map((activation) => (
                    <li key={`${activation.started}-${activation.version}`} className="flex items-start gap-3 px-4 py-2.5">
                      <span className="w-8 shrink-0 tabular-nums text-slate-500">v{activation.version}</span>
                      <span className="min-w-0 flex-1">
                        <span>By {origin(activation.origin)}, <Ago at={activation.started} /></span>
                        <span className="block text-slate-500">
                          {activation.ended ? `${span(activation.seconds)}, ${ending(activation.endedBy)}` : `online for ${span(activation.seconds)}`}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <Card title="Lifecycle">
            <Facts>
              <Fact label="Created"><Ago at={lambda.created} /></Fact>
              <Fact label="Last updated"><Ago at={lambda.modified} /></Fact>
              <Fact label="Online">
                {live ? <>Version {lambda.activeVersion}{lambda.deployedAt && <>, since <Ago at={lambda.deployedAt} /></>}</> : 'No'}
              </Fact>
              <Fact label="Goes offline">
                {lambda.deployedUntil ? <><Ago at={lambda.deployedUntil} /> unless active</> : live ? 'Never expires' : '-'}
              </Fact>
              <Fact label="Deleted">
                {lambda.keptUntil ? <><Ago at={lambda.keptUntil} /> unless active</> : blocked ? 'Only when deleted manually' : 'Retained by tier'}
              </Fact>
              {limits && <Fact label="Tier limits">{plural(limits.versions, 'version')} retained, up to {plural(limits.features, 'draft')} active</Fact>}
            </Facts>
          </Card>

          <Card title="Recent editor IP addresses" hint="IP ranges used to edit this lambda over the last 30 days. Available for blocking if needed." flush>
            {detail.editorAddresses.length === 0 ? (
              <p className="px-4 py-4 text-[13px] text-slate-500">
                None recorded. Either no external edits occurred in the last 30 days or client IP logging is disabled.
              </p>
            ) : (
              <ul className="divide-y divide-grey-300 text-[13px] dark:divide-ink-800">
                {detail.editorAddresses.map((editor) => (
                  <li key={editor.address} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
                    <span className="break-all font-mono">{editor.range}</span>
                    {detail.you != null && editor.range === detail.you && (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-400">your address</span>
                    )}
                    {editor.blocked && (
                      <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:text-red-400">blocked</span>
                    )}
                    <span className="ml-auto text-slate-500">first <Ago at={editor.firstSeen} />, last <Ago at={editor.lastSeen} /></span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* ---------------------------------------------- what the operator does */}

        <aside id="manage" className="min-w-0 scroll-mt-4 lg:sticky lg:top-6 lg:self-start">
          <Actions hint="Operator actions for this lambda. Every action asks for confirmation and is logged as an operator change.">
            <Action
              label="Status"
              state={blocked ? 'Offline while blocked' : live ? `Version ${lambda.activeVersion}` : 'Offline'}
              note={demo ? 'Demo lambdas are kept online automatically.' : undefined}
            >
              {!blocked && !demo && latest != null && latest !== lambda.activeVersion && (
                <button type="button" onClick={() => setAsking({ what: 'deploy', version: latest })} disabled={busy !== null} className={`btn-primary ${actionButton}`}>
                  {busy === 'deploy' && <IconSpinner />}
                  Deploy v{latest}…
                </button>
              )}
              {!blocked && !demo && live && (
                <button type="button" onClick={() => setAsking({ what: 'undeploy' })} disabled={busy !== null} className={`btn-ghost ${actionButton}`}>
                  Take offline…
                </button>
              )}
            </Action>

            <Action label="Tier" state={called(lambda.tier)} note={demo ? 'Demo tiers are managed automatically.' : undefined}>
              {!demo && (
                <button type="button" onClick={() => setAsking({ what: 'tier' })} disabled={busy !== null} className={`btn-ghost ${actionButton}`}>
                  Change…
                </button>
              )}
            </Action>

            <Action
              label="Domain"
              state={lambda.domain ? <span className="font-mono">{lambda.domain}</span> : 'None'}
              note={blocked ? 'Frozen while this lambda is blocked.' : !ownDomain && !lambda.domain ? 'Only Production and System tiers support custom domains.' : undefined}
            >
              {!blocked && !demo && (ownDomain || lambda.domain) && (
                <button
                  type="button"
                  onClick={() => setAsking({ what: 'domain' })}
                  disabled={busy !== null}
                  className={`btn-ghost ${actionButton}`}
                >
                  Change…
                </button>
              )}
            </Action>

            <ConnectivityAction token={token} detail={detail} onChanged={adopt} deny={deny} />

            <BlockAction token={token} detail={detail} onChanged={adopt} deny={deny} />

            <Action label="Delete" note={demo ? 'Demos can only be removed via installation configuration.' : 'Permanently delete code, versions, and data.'}>
              {!demo && (
                <button type="button" onClick={() => setAsking({ what: 'remove' })} disabled={busy !== null} className={`btn-danger ${actionButton}`}>
                  Delete…
                </button>
              )}
            </Action>
          </Actions>
        </aside>
      </div>

      {/* ---------------------------------------------------------- dialogs */}

      {(asking?.what === 'deploy' || asking?.what === 'undeploy') && (
        <OnlineDialog
          lambda={lambda}
          version={asking.what === 'deploy' ? asking.version : null}
          busy={busy}
          onClose={() => setAsking(null)}
          onDeploy={deploy}
          onUndeploy={undeploy}
        />
      )}

      {asking?.what === 'tier' && (
        <TierDialog lambda={lambda} tiers={tiers} blocked={blocked} busy={busy} called={called} onClose={() => setAsking(null)} onChange={changeTier} />
      )}

      {asking?.what === 'domain' && <DomainDialog lambda={lambda} busy={busy} onClose={() => setAsking(null)} onSave={changeDomain} />}

      {asking?.what === 'remove' && <RemoveDialog lambda={lambda} busy={busy} onClose={() => setAsking(null)} onRemove={remove} />}

      {viewing && <VersionDialog publicKey={lambda.publicKey} version={viewing.version} files={viewing.files} onClose={() => setViewing(null)} />}
    </div>
  );
}

/**
 * What waits about this lambda, or what the operator should know before
 * reading on: a block and why, a request to connect, data beyond its room,
 * keys its code waits for, and an end coming up.
 */
function Notices({ detail, dataBytes }: { detail: AdminLambdaDetail; dataBytes: number }) {
  const { lambda, block, summary } = detail;
  const connectivity = lambda.connectivity;

  const notices: ReactNode[] = [];

  if (isDemo(lambda.tier)) {
    notices.push(
      <Notice key="demo" tone="info" title="Installation demo">Read-only across all endpoints; anyone can create a copy from it.</Notice>,
    );
  }

  if (block) {
    notices.push(
      <Notice key="block" tone="problem" title={<>Blocked <Ago at={block.since} /></>}>
        {block.reason ? <>“{block.reason}” (shown to owner).</> : 'No reason provided.'} Offline and frozen until you lift the block.
      </Notice>,
    );
  }

  if (connectivity.status === 'Requested' && !block) {
    notices.push(
      <Notice key="connectivity" tone="wanted" title={<>Requested outbound connectivity <Ago at={connectivity.changed} /></>}>
        <span className="whitespace-pre-line break-words">“{connectivity.purpose}”</span>
        {' '}Code {detail.connects ? 'makes outbound calls and won’t compile until approved' : 'does not make outbound calls yet'}. Review under Manage.
      </Notice>,
    );
  } else if (connectivity.note && connectivity.changed) {
    notices.push(
      <Notice key="note" tone="info" title={<>Connectivity {connectivity.status === 'Declined' ? 'declined' : 'approved'} <Ago at={connectivity.changed} /></>}>
        {connectivity.purpose && <>Requested: “{connectivity.purpose}”. </>}Operator note: “{connectivity.note}”
      </Notice>,
    );
  }

  if (summary && dataBytes > summary.limits.dataBytes) {
    notices.push(
      <Notice key="over" tone="wanted" title="Exceeds tier storage quota">
        {bytes(dataBytes)} of {bytes(summary.limits.dataBytes)}. Existing data is kept, but new writes are blocked until usage drops below the limit.
      </Notice>,
    );
  }

  const missing = summary?.storage.missingSecrets ?? [];

  if (missing.length > 0) {
    notices.push(
      <Notice key="secrets" tone="info" title={`Missing ${plural(missing.length, 'required secret')}`}>
        {missing.join(', ')} — the owner must set {missing.length === 1 ? 'it' : 'them'} in the editor; affected features will fail until then.
      </Notice>,
    );
  }

  const soon = Date.now() + 7 * 24 * 3600 * 1000;

  if (!block && (lambda.deployedUntil && new Date(lambda.deployedUntil).getTime() < soon || lambda.keptUntil && new Date(lambda.keptUntil).getTime() < soon)) {
    notices.push(
      <Notice key="expiring" tone="info" title="Expiring this week if inactive">
        {lambda.deployedUntil && <>Goes offline <Ago at={lambda.deployedUntil} />. </>}
        {lambda.keptUntil && <>Deleted <Ago at={lambda.keptUntil} />. </>}
        Move to Production to keep it permanently.
      </Notice>,
    );
  }

  return notices.length === 0 ? null : <div className="mt-5 space-y-2">{notices}</div>;
}

/**
 * When an app is used, in a line: the hours it is busy - every hour with at
 * least half the requests of its busiest - the share of its requests they
 * hold, its busiest hour and how many requests a day comes to.
 */
function Used({ day }: { day: TypicalDay }) {
  const busy = describe(day, 'busy');

  return (
    <>
      {busy.allDay ? 'Used around the clock' : <>Busy {busy.ranges}, with {share(busy.share, 1)} of its requests</>}
      {' · '}busiest {busy.peak} · about {count(Math.round(total(day)))} requests a day · counted since <Ago at={day.since!} />
    </>
  );
}

/** A feature the lambda may use: whether it does, and what of it. */
function Use({ id, on, children }: { id: string; on: boolean; children: ReactNode }) {
  const known = FEATURES.find((f) => f.id === id)!;
  const Icon = known.icon;

  return (
    <li className="flex items-start gap-3 bg-white px-3 py-3 dark:bg-ink-900">
      <span className={`mt-0.5 shrink-0 ${on ? 'text-accent-600 dark:text-accent-400' : 'text-slate-300 dark:text-slate-600'}`}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className={`block text-[13px] font-medium ${on ? '' : 'text-slate-500'}`}>{known.label}</span>
        <span className="block break-words text-xs text-slate-500">{children}</span>
      </span>
    </li>
  );
}

/** A page of its documentation, there or not. */
function Page({ has, children }: { has: boolean; children: ReactNode }) {
  return (
    <span className={`rounded-full px-2 py-0.5 font-mono ${has ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-slate-400/10 text-slate-400 line-through'}`}
          title={has ? 'Written' : 'Missing'}>
      {children}
    </span>
  );
}

/** That the operator blocked a lambda, beside its other badges. */
export function BlockedBadge() {
  return (
    <span
      title="Blocked by the operator: offline, and nothing about it can be changed"
      className="inline-flex items-center whitespace-nowrap rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-600 dark:text-red-400"
    >
      Blocked
    </span>
  );
}


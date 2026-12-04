import { useId, useState, type RefObject } from 'react';
import { Link } from 'react-router-dom';

import { absoluteAddress, shownAddress } from '@genhttp-lambda/kit/address';
import { api, isActive, type Feature, type SourceSettings } from '@genhttp-lambda/kit/api';
import {
  IconCheck, IconCode, IconCopy, IconExternal, IconPlay, IconSpinner, IconViewFull, IconViewSimple,
} from '@genhttp-lambda/kit/components/Icons';
import { PhoneNav, SideNav, type NavEntry, type NavGroup } from '@genhttp-lambda/kit/components/Navigation';
import { Link as SiteLink } from '@genhttp-lambda/kit/i18n/links';
import { Menu, StatusBadge, TierBadge, menuItem, menuRule } from '@genhttp-lambda/kit/ui/ui';
import { DATA_KINDS, kindOf, useControl, type FeatureView } from '../control/context';
import { useKindName } from '../control/DataTab';
import type { View } from '../control/view';
import { useEditorT } from '../i18n';
import { FEATURE_VIEWS, GROUPS, SIMPLE_SECTIONS, type SectionId } from './sections';
import type { FeatureDialogKind } from './useEditorActions';

/**
 * The lambda's sidebar and mobile section bar: identity, online status,
 * actions menu, address, active feature card, grouped navigation, and the
 * simple/full view switcher.
 */
export function EditorSidebar({
  base,
  section,
  featureKey,
  featureView,
  open,
  source,
  view,
  demo,
  blocked,
  databaseWanted,
  connectivityWanted,
  missingSecrets,
  absent,
  unsaved,
  previewing,
  scroller,
  onGo,
  onSwitch,
  onRename,
  onRemove,
  onPreview,
  onPutOnline,
  onFeatureDialog,
  onStopPreview,
  featurePath,
}: {
  base: string;
  section: SectionId;
  featureKey: string | null;
  featureView: FeatureView;
  open: Feature | null | undefined;
  source: SourceSettings | null;
  view: View;
  demo: boolean;
  blocked: boolean;
  databaseWanted: boolean;
  connectivityWanted: boolean;
  missingSecrets: string[];
  absent: (id: SectionId) => boolean;
  unsaved: boolean;
  previewing: boolean;
  scroller: RefObject<HTMLDivElement>;
  onGo: (to: string) => boolean;
  onSwitch: (next: View) => void;
  onRename: () => void;
  onRemove: () => void;
  onPreview: () => void;
  onPutOnline: (key: string) => void;
  onFeatureDialog: (dialog: FeatureDialogKind) => void;
  onStopPreview: (key: string) => void;
  featurePath: (key: string, view?: FeatureView) => string;
}) {
  const control = useControl();
  const { privateKey, lambda, summary, versions, features, busy, refresh, deploy, undeploy, agent, simple } = control;

  const t = useEditorT();
  const said = t.frame;
  const kindName = useKindName();

  const change = agent.state?.job;
  const changing = isActive(change);

  const live = lambda.activeVersion != null;
  const editorUrl = `${window.location.origin}${lambda.editorPath}`;
  const latest = lambda.latestVersion;
  const ahead = latest != null && latest !== lambda.activeVersion;
  const problems = (summary?.recentProblems.length ?? 0) > 0;

  /** A dot beside the name of a section, saying it wants a look. */
  const dot = (colour: string, title: string) => <span className={`ml-auto h-1.5 w-1.5 shrink-0 rounded-full ${colour}`} title={title} />;

  /** A count beside the name of a section. */
  const count = (value: number) => <span className="ml-auto text-xs tabular-nums text-slate-400">{value}</span>;

  /**
   * What is worth noticing about a section, beside its name - the same in
   * the sidebar and in the list a phone opens, whose bar sums up what the
   * sections it hides ask for.
   */
  const markOf = (id: SectionId): Pick<NavEntry, 'marker' | 'calls'> => {
    switch (id) {
      case 'versions':
        return versions.length > 0 ? { marker: count(versions.length) } : {};
      case 'features':
        return features.length > 0 ? { marker: count(features.length) } : {};
      case 'logs':
        return problems ? { marker: dot('bg-red-500', said.problems), calls: 'problem' } : {};
      case 'connectivity':
        return connectivityWanted ? { marker: dot('bg-amber-500', t.connectivity.connects), calls: 'wanted' } : {};
      case 'secrets':
        return missingSecrets.length > 0 && !demo ? { marker: dot('bg-amber-500', t.data.missingDot), calls: 'wanted' } : {};
      case 'database':
        return databaseWanted && !demo ? { marker: dot('bg-amber-500', t.data.offDot), calls: 'wanted' } : {};
      case 'change':
        if (changing) {
          return {
            marker: (
              <span className="ml-auto" title={said.changeRunning}>
                <IconSpinner className="h-3.5 w-3.5 text-accent-500 dark:text-accent-400" />
              </span>
            ),
            calls: 'busy',
          };
        }

        return agent.unseen
          ? { marker: dot(change?.result?.ok ? 'bg-emerald-500' : 'bg-amber-500', said.changeEnded), calls: change?.result?.ok ? 'done' : 'wanted' }
          : {};
      default:
        return {};
    }
  };

  /** One section, as both navigations list it. */
  const entry = (id: SectionId): NavEntry => {
    const kind = kindOf(id);

    const label = kind
      ? kindName(kind, simple)
      : simple && id === 'docs' ? t.simple.about : said.sections[id as keyof typeof said.sections];

    return { id, to: id === 'overview' ? base : `${base}/${id}`, label, ...markOf(id) };
  };

  /** The sections there are, in the groups of the full view - the simple view has one, without a name. */
  const groups: NavGroup[] = simple
    ? [{ id: 'simple', label: null, entries: SIMPLE_SECTIONS.filter((id) => !absent(id)).map(entry) }]
    : GROUPS
        .map((group) => ({
          id: group.id ?? 'top',
          label: group.id ? said.groups[group.id] : null,
          entries: group.sections.filter((id) => !absent(id)).map(entry),
        }))
        .filter((group) => group.entries.length > 0);

  /** A feature's views: its own, and its test data. */
  const featureEntry = (key: string) => (item: FeatureView): NavEntry => {
    const kind = kindOf(item);

    return {
      id: item,
      to: featurePath(key, item),
      label: kind ? kindName(kind, false) : t.features.views[item as keyof typeof t.features.views],
    };
  };

  const featureGroups: NavGroup[] = featureKey
    ? [
        { id: 'feature', label: null, entries: FEATURE_VIEWS.filter((item) => !kindOf(item)).map(featureEntry(featureKey)) },
        { id: 'data', label: t.features.views.data, entries: DATA_KINDS.map(featureEntry(featureKey)) },
      ]
    : [];

  /** The section already open, asked for again, is asked for as it is now. */
  const opening = (item: NavEntry) => {
    if (item.id === (featureKey ? featureView : section)) {
      refresh().catch(() => undefined);
    } else {
      onGo(item.to);
    }
  };

  // one view is no choice, so the simple view has no list of a draft's
  const navigation = featureKey
    ? (simple ? null : { label: t.features.viewsLabel, groups: featureGroups, current: featureView, title: featureEntry(featureKey)(featureView).label })
    : { label: said.sectionsLabel, groups, current: section, title: entry(section).label };

  return (
    <>
      {/* where it is taller than the window, its sections scroll on their
          own, under the lambda: it stays where it is as the page moves, and
          the last of them would otherwise be out of reach until the page
          was read to its end. As tall as the window below the site's bar,
          which is 3.75rem high. */}
      <aside className="shrink-0 border-b border-slate-200 dark:border-ink-800 md:sticky md:top-0 md:flex md:max-h-[calc(100dvh-3.75rem)] md:w-56 md:flex-col md:self-start md:border-b-0">
        <div className="px-4 pb-3 pt-4 md:px-3 md:pt-6">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <span className="block truncate font-mono text-[15px] font-semibold" title={lambda.publicKey}>{lambda.publicKey}</span>
              {/* pulled left by the padding of a badge, so what they say lines
                  up with the name above and the addresses below */}
              <div className="-ml-2 mt-2 flex flex-wrap items-center gap-1.5">
                <StatusBadge version={lambda.activeVersion} online={simple ? t.simple.badge : undefined} />
                <TierBadge tier={lambda.tier} label={lambda.tierPolicy.label} />
              </div>
            </div>

            <Menu label={said.moreActions} align="start">
              {(close) => (
                <>
                  {live && !demo && !simple && (
                    <button type="button" role="menuitem" className={menuItem} disabled={busy !== null}
                            onClick={() => { close(); deploy(lambda.activeVersion!); }}>
                      {said.redeploy(lambda.activeVersion!)}
                    </button>
                  )}
                  {live && !demo && (
                    <button type="button" role="menuitem" className={menuItem} disabled={busy !== null}
                            onClick={() => { close(); undeploy(); }}>
                      {said.takeOffline}
                    </button>
                  )}
                  {live && !demo && menuRule}
                  <CopyItem value={editorUrl} label={demo ? said.copyLink : said.copyPrivate} title={said.privateLink} onDone={close} />
                  {!demo && (
                    <button type="button" role="menuitem" className={menuItem} onClick={() => { close(); onRename(); }}>
                      {said.rename}
                    </button>
                  )}
                  {!simple && (
                    <a role="menuitem" href={api.exportUrl(privateKey)} className={menuItem} onClick={close}>
                      {said.download}
                    </a>
                  )}
                  {/* on a phone the switch is at the foot of the list of sections;
                      a draft in the simple view has no list, so it is here */}
                  {!navigation && (
                    <button type="button" role="menuitem" className={`${menuItem} md:hidden`}
                            onClick={() => { close(); onSwitch('full'); }}>
                      <IconViewFull className="h-4 w-4 text-slate-400" />
                      {t.simple.toFull}
                    </button>
                  )}
                  {!demo && menuRule}
                  {!demo && (
                    <button type="button" role="menuitem" className={`${menuItem} text-red-500`}
                            onClick={() => { close(); onRemove(); }}>
                      {said.delete}
                    </button>
                  )}
                </>
              )}
            </Menu>
          </div>

          {/* where it answers: its own domain while it has one - its address
              here only sends visitors on to it then - and its address here
              otherwise */}
          <div className="mt-3 space-y-0.5">
            <Address url={lambda.address} live={live} />
            {/* where anybody reads its code, once its owner published it -
                not while it is blocked, when nobody does */}
            {source?.published && !blocked && (
              <SiteLink
                to={source.path}
                target="_blank"
                className="flex items-center gap-1.5 pt-0.5 text-xs text-slate-500 hover:text-accent-600 hover:underline dark:hover:text-accent-400"
              >
                <IconCode className="h-3.5 w-3.5" />
                {t.openSource.sidebar} · {source.license.id}
              </SiteLink>
            )}
          </div>

          {/* not while the agent is at work: what it saved last may be a
              version it is still fixing, and it deploys what it finishes */}
          {!featureKey && ahead && latest != null && !demo && !blocked && !changing && !(simple && connectivityWanted) && (
            <button
              type="button"
              onClick={() => deploy(latest)}
              disabled={busy !== null}
              className="btn-primary mt-4 w-full"
              title={versions[0]?.change ?? undefined}
            >
              {busy === 'deploy' ? <IconSpinner /> : <IconPlay />}
              {simple ? t.simple.publish : said.deploy(latest)}
            </button>
          )}

          {open && (
            <FeatureCard
              feature={open}
              base={base}
              privateKey={privateKey}
              previewing={previewing}
              unsaved={unsaved}
              compact={featureView === 'code'}
              simple={simple}
              onPreview={onPreview}
              onPutOnline={() => onPutOnline(open.key)}
              onDialog={onFeatureDialog}
              onStop={() => onStopPreview(open.key)}
              onBack={() => onGo(`${base}/features`)}
            />
          )}
        </div>

        <div className="hidden min-h-0 flex-1 overflow-y-auto pb-6 [scrollbar-width:thin] md:block">
          {navigation && <SideNav {...navigation} onOpen={opening} />}

          <ViewSwitch view={view} onSwitch={onSwitch} className="mt-6 border-t px-3 pt-4" />
        </div>
      </aside>

      {/* on a phone the sections are a bar of their own, which stays at the
          top of the page as it moves - outside the sidebar, which does not */}
      {navigation && (
        <PhoneNav
          {...navigation}
          onOpen={opening}
          scroller={scroller}
          footer={(close) => (
            <ViewSwitch
              view={view}
              onSwitch={(next) => {
                close();
                onSwitch(next);
              }}
              className="border-t px-4 py-3"
            />
          )}
        />
      )}
    </>
  );
}

/**
 * Which view is showing, at the foot of the sidebar: the simple one or every
 * section. Kept for this lambda in the browser of whoever switches, and
 * nowhere else (see control/view.ts). On a phone the sidebar has no foot, so
 * the switch is at the foot of the list of sections instead.
 */
function ViewSwitch({ view, onSwitch, className }: { view: View; onSwitch: (view: View) => void; className: string }) {
  const said = useEditorT().simple;
  const labelled = useId();

  const options: { id: View; label: string; title: string; Icon: typeof IconViewSimple }[] = [
    { id: 'simple', label: said.simple, title: said.simpleTitle, Icon: IconViewSimple },
    { id: 'full', label: said.full, title: said.fullTitle, Icon: IconViewFull },
  ];

  return (
    <div className={`border-slate-200 dark:border-ink-800 ${className}`}>
      <div id={labelled} className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{said.view}</div>

      <div role="radiogroup" aria-labelledby={labelled} className="mt-2 grid grid-cols-2 border border-slate-200 p-0.5 dark:border-ink-800">
        {options.map(({ id, label, title, Icon }) => {
          const on = view === id;

          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              title={title}
              onClick={() => !on && onSwitch(id)}
              className={`flex items-center justify-center gap-1.5 px-2 py-1.5 text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-500 ${
                on
                  ? 'bg-accent-500/10 font-medium text-accent-700 dark:text-accent-400'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-ink-850 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-slate-500">{view === 'simple' ? said.simpleNote : said.fullNote}</p>
    </div>
  );
}

/**
 * The feature the page is opened on, in the sidebar: what it is called,
 * where it can be tried, and the two things done with it - trying it, and
 * putting it online. The rest is in its menu.
 *
 * Its edge and its name line up with the views listed underneath, which are
 * the feature's own, so it reads as their heading.
 */
function FeatureCard({ feature, base, privateKey, previewing, unsaved, compact, simple, onPreview, onPutOnline, onDialog, onStop, onBack }: {
  feature: Feature;
  base: string;
  privateKey: string;
  previewing: boolean;
  /** Whether the code view holds something unsaved, which neither the preview nor putting it online would include. */
  unsaved: boolean;
  /** Whether the code is open below it, which has room for little else on a phone. */
  compact: boolean;
  /** Whether the simple view is showing, which leaves the agent to bring a draft up to date and has no use for its files. */
  simple: boolean;
  onPreview: () => void;
  onPutOnline: () => void;
  onDialog: (dialog: FeatureDialogKind) => void;
  onStop: () => void;
  onBack: () => void;
}) {
  const said = useEditorT().features;
  const preview = absoluteAddress(feature.previewPath);

  return (
    <div className="mt-4 border-l-2 border-accent-500 pl-3 dark:border-accent-400 md:-ml-3">
      <Link
        to={`${base}/features`}
        onClick={(event) => { event.preventDefault(); onBack(); }}
        className="text-xs text-slate-500 hover:text-slate-800 hover:underline dark:hover:text-slate-200"
      >
        ← {said.all}
      </Link>

      <div className="mt-1 flex items-start gap-1.5">
        <span className="min-w-0 flex-1 break-words text-[15px] font-semibold leading-snug">{feature.name}</span>

        <Menu label={said.actions} align="start">
          {(close) => (
            <>
              <button type="button" role="menuitem" className={menuItem} onClick={() => { close(); onDialog('notes'); }}>
                {said.editNotes}
              </button>
              {/* up to date already, there is nothing to mark */}
              {!feature.mergeable && !simple && (
                <button type="button" role="menuitem" className={menuItem} onClick={() => { close(); onDialog('base'); }}>
                  {said.moveBase}
                </button>
              )}
              {!simple && (
                <a role="menuitem" href={api.feature.zipUrl(privateKey, feature.key)} className={menuItem} onClick={close}>
                  {said.download}
                </a>
              )}
              {feature.online && (
                <button type="button" role="menuitem" className={menuItem} onClick={() => { close(); onStop(); }}>
                  {said.stopPreview}
                </button>
              )}
              {menuRule}
              <button type="button" role="menuitem" className={`${menuItem} text-red-500`} onClick={() => { close(); onDialog('delete'); }}>
                {said.delete}
              </button>
            </>
          )}
        </Menu>
      </div>

      {/* which version it began from is nothing to the owner, until a newer one means it cannot go online as it is */}
      {!feature.mergeable && (
        <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400" title={said.behindTitle}>
          {said.behind(feature.newest ?? feature.base)}
        </p>
      )}

      <div className={compact ? 'hidden md:block' : ''}>
        <div className="mt-2">
          <Address url={preview} live={feature.online} primary={false} />
        </div>

        <div className="mt-3 grid gap-1.5">
          {feature.current ? (
            <a href={preview} target="_blank" rel="noreferrer" className="btn-ghost w-full" title={said.openPreviewTitle}>
              <IconExternal />
              {said.openPreview}
            </a>
          ) : (
            <button type="button" onClick={onPreview} disabled={previewing || unsaved} className="btn-primary w-full">
              {previewing ? <IconSpinner /> : <IconPlay />}
              {feature.online ? said.updatePreview : said.deployPreview}
            </button>
          )}
          <button
            type="button"
            onClick={onPutOnline}
            disabled={unsaved}
            className={`${feature.current && feature.mergeable ? 'btn-primary' : 'btn-ghost'} w-full`}
            title={feature.mergeable ? said.mergeTitleShort : said.behindTitle}
          >
            <IconPlay />
            {said.mergeButton}
          </button>
          {unsaved && <p className="text-xs text-amber-700 dark:text-amber-400">{said.saveFirst}</p>}
        </div>
      </div>
    </div>
  );
}

/**
 * One address the lambda answers at, with copying and opening beside it. The
 * main one is the link to follow; any other is there to be found, not to
 * compete with it.
 */
function Address({ url, live, primary = true }: { url: string; live: boolean; primary?: boolean }) {
  const said = useEditorT().frame;
  const shown = shownAddress(url);

  return (
    <div className={`flex items-center gap-1 ${primary ? 'text-[13px]' : 'text-xs'}`}>
      <a
        href={live ? url : undefined}
        target="_blank"
        rel="noreferrer"
        title={url}
        className={`min-w-0 flex-1 truncate ${
          !live
            ? 'text-slate-400'
            : primary
              ? 'font-medium text-accent-600 hover:underline dark:text-accent-400'
              : 'text-slate-500 hover:text-accent-600 hover:underline dark:hover:text-accent-400'
        }`}
      >
        {shown}
      </a>
      <CopyButton value={url} />
      {live && (
        <a href={url} target="_blank" rel="noreferrer" className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
           title={said.openInTab} aria-label={said.open(shown)}>
          <IconExternal className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const said = useEditorT().frame;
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
      title={said.copyAddress}
      aria-label={said.copyAddress}
    >
      {copied ? <IconCheck className="h-3.5 w-3.5 text-emerald-500" /> : <IconCopy className="h-3.5 w-3.5" />}
    </button>
  );
}

function CopyItem({ value, label, title, onDone }: { value: string; label: string; title: string; onDone: () => void }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={menuItem}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          // as above
        }

        onDone();
      }}
      title={title}
    >
      {label}
    </button>
  );
}

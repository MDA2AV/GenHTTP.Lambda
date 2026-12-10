import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { isDemo, type Feature, type Lambda, type LambdaSummary } from '@genhttp-lambda/kit/api';
import { DATA_KINDS, type DataKind, type FeatureView } from '../control/context';
import type { View } from '../control/view';
import type { Area } from '../control/written';
import { useEditorT } from '../i18n';
import {
  ALL_SECTIONS,
  FEATURE_VIEWS,
  MOVED,
  SIMPLE_FEATURE_VIEWS,
  SIMPLE_SECTIONS,
  WRITABLE,
  dataAtKind,
  featurePathOf,
  holdsKind,
  type SectionId,
} from './sections';

/**
 * Resolves the active section or feature view, guards navigation while an
 * editor holds unsaved changes, rewrites legacy /data URLs, and builds the
 * memoized navigation helpers handed to tabs via ControlContext.
 */
export function useEditorNavigation({
  privateKey,
  parts,
  segment,
  featureKey,
  lambda,
  summary,
  features,
  simple,
  choose,
}: {
  privateKey: string;
  parts: string[];
  segment: string;
  featureKey: string | null;
  lambda: Lambda | null;
  summary: LambdaSummary | null;
  features: Feature[] | null;
  simple: boolean;
  choose: (view: View) => void;
}) {
  const said = useEditorT().frame;
  const navigate = useNavigate();
  const location = useLocation();

  const base = `/editor/${privateKey}`;
  const holding = summary?.storage;
  const missingSecrets = holding?.missingSecrets ?? [];

  const featureView: FeatureView = parts[2] === 'build'
    ? 'code'
    : parts[2] === 'data'
      ? dataAtKind(holding, simple, parts[3])
      : (FEATURE_VIEWS.find((view) => view === parts[2]) ?? 'overview');

  const section: SectionId = segment === 'data'
    ? dataAtKind(holding, simple, parts[1])
    : MOVED[segment] ?? (ALL_SECTIONS.find((id) => id === segment) ?? 'overview');

  // legacy /data addresses are rewritten once the lambda's summary says which kind opens
  const former = featureKey ? parts[2] === 'data' : segment === 'data';

  /** Whether the code or context view holds something unsaved, so leaving it can ask first. */
  const dirty = useRef(false);

  /** The same, for what is drawn: the sidebar's preview and merge use what is saved, not what is typed. */
  const [unsaved, setUnsaved] = useState(false);

  const onDirty = useCallback((value: boolean) => {
    dirty.current = value;
    setUnsaved(value);
  }, []);

  // the lambda arrives with its summary, which says which kind a bare /data opens on;
  // the query - a table to show, a secret to set - goes along
  useEffect(() => {
    if (former && lambda) {
      navigate(`${featureKey ? `${base}/features/${featureKey}/${featureView}` : `${base}/${section}`}${location.search}`, { replace: true });
    }
  }, [former, lambda, featureKey, featureView, section, base, location.search, navigate]);

  // where the code being edited is: the lambda's, or the open feature's
  const coding = featureKey ? (featureView === 'code' ? `${base}/features/${featureKey}/code` : null) : section === 'code' ? `${base}/code` : null;

  // where something can be left unsaved: the code, or a page of the documentation or the tests
  const editing = featureKey
    ? (WRITABLE.includes(featureView) ? `${base}/features/${featureKey}/${featureView}` : null)
    : WRITABLE.includes(section) ? `${base}/${section}` : null;

  const go = useCallback(
    (to: string) => {
      if (editing && dirty.current && !to.startsWith(editing) && !window.confirm(said.leave)) {
        return false;
      }

      dirty.current = false;
      setUnsaved(false);
      navigate(to);

      return true;
    },
    [editing, navigate, said],
  );

  /*
   * A domain of its own is part of some tiers only - production - so the
   * section is not there for any other: a link to it, or a lambda moved out
   * of such a tier while it was open, lands on the overview instead.
   */
  const hidden = lambda != null && !lambda.tierPolicy.ownDomain;

  // a demo is read by anybody holding its announced key, and changed by nobody
  const demo = lambda != null && isDemo(lambda.tier);

  // blocked by the operator: offline, and nothing about it can be changed -
  // so there is no agent to ask; the rest is there to be read
  const blocked = lambda?.blocked != null;

  // the code connects to a database that is switched off - the agent's to
  // switch on, so the simple view is not asked about it
  const databaseWanted = !simple && holding != null && holding.usesDatabase && !holding.databaseEnabled;

  // the code connects to other servers, which the lambda may not: it does
  // not compile until the operator allows it
  const connectivityWanted = summary?.connects === true && lambda != null && !lambda.connectivity.allowed;

  // sections that only change the lambda, which a demo does not have - and
  // the drafts, while there are none: they are met through a change the agent
  // leaves to be tried, or started from a version or the code, and the list
  // of them is nothing to look at until then
  const absent = useCallback(
    (id: SectionId) =>
      (hidden && id === 'domain')
      || (demo && (id === 'showcase' || id === 'source' || id === 'change' || id === 'features' || id === 'analytics'))
      // nor what only changes a blocked one, or puts it before the public again
      || (blocked && (id === 'change' || id === 'showcase' || id === 'source'))
      // a demo connects to nothing, and of a blocked lambda nothing changes
      || (id === 'connectivity' && (demo || blocked))
      || (id === 'features' && section !== 'features' && (features?.length ?? 0) === 0)
      // the simple view has a kind of data once the app keeps something in it,
      // or the keys and passwords while it waits for one
      || (simple && section !== id && DATA_KINDS.some((kind) => kind === id && !holdsKind(holding, kind)))
      // the full view has the versions for it - known once the lambda is,
      // which says which view it opens in
      || (id === 'history' && lambda != null && !simple),
    [hidden, demo, blocked, section, features, simple, holding, lambda],
  );

  const away = absent(section);

  // whether the simple view has what is open; when it does not - come to by
  // a link, say - the page says so rather than pretending it is not there
  const kept = featureKey
    ? SIMPLE_FEATURE_VIEWS.includes(featureView)
    : SIMPLE_SECTIONS.includes(section);
  const outside = simple && !kept;

  /**
   * Switches the view, leaving what the simple view does not have for the
   * overview - or the draft's - and the history for the versions, which are
   * what it is in the full view.
   */
  const switchTo = useCallback(
    (next: View) => {
      if (next === 'simple' && !kept && !go(featureKey ? `${base}/features/${featureKey}` : base)) {
        return;
      }

      if (next === 'full' && !featureKey && section === 'history') {
        go(`${base}/versions`);
      }

      choose(next);
    },
    [kept, go, featureKey, base, section, choose],
  );

  // the feature the page is opened on, as last read; undefined until the list arrives
  const open = featureKey && features ? (features.find((f) => f.key === featureKey) ?? null) : undefined;
  const openKey = open ? open.key : null;

  // merged or deleted elsewhere while its code was open: nothing is left to save
  const gone = featureKey != null && open === null;

  useEffect(() => {
    if (gone) {
      dirty.current = false;
      setUnsaved(false);
    }
  }, [gone]);

  useEffect(() => {
    if (away) {
      navigate(base, { replace: true });
    }
  }, [away, base, navigate]);

  /** What scrolls: the page beside the sidebar, unless the code fills it. */
  const scroller = useRef<HTMLDivElement>(null);

  /*
   * A section opened is a page opened, so it starts at the top. Otherwise one
   * opened from the foot of a sidebar taller than the window - the operator's
   * is last - shows the space below it, and a short one looks empty.
   */
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [section, featureKey, featureView]);

  const featurePath = useCallback(
    (key: string, view: FeatureView = 'overview') => featurePathOf(base, key, view),
    [base],
  );

  const edit = useCallback(
    (version?: number, file?: string) => {
      const query = new URLSearchParams();

      if (version != null) {
        query.set('version', String(version));
      }

      if (file) {
        query.set('file', file);
      }

      const search = query.toString() ? `?${query}` : '';

      go(openKey && version == null ? `${featurePath(openKey, 'code')}${search}` : `${base}/code${search}`);
    },
    [openKey, featurePath, base, go],
  );

  const openContext = useCallback(
    (area: Area, version?: number) => {
      go(openKey && version == null ? featurePath(openKey, area) : `${base}/${area}${version != null ? `?version=${version}` : ''}`);
    },
    [openKey, featurePath, base, go],
  );

  const openData = useCallback(
    (kind: DataKind, set?: string) => {
      go(`${featureKey && openKey ? featurePath(featureKey, kind) : `${base}/${kind}`}${set ? `?set=${encodeURIComponent(set)}` : ''}`);
    },
    [featureKey, openKey, featurePath, base, go],
  );

  const openFeature = useCallback(
    (key: string, view?: FeatureView) => {
      go(featurePath(key, view));
    },
    [featurePath, go],
  );

  const askAgent = useCallback(
    (key?: string, prompt?: string) => {
      const query = new URLSearchParams();

      if (key) {
        query.set('feature', key);
      }

      if (prompt) {
        query.set('ask', prompt);
      }

      const search = query.toString();

      go(`${base}/change${search ? `?${search}` : ''}`);
    },
    [base, go],
  );

  return {
    base,
    section,
    featureKey,
    featureView,
    open,
    holding,
    missingSecrets,
    hidden,
    demo,
    blocked,
    databaseWanted,
    connectivityWanted,
    absent,
    outside,
    code: coding != null,
    unsaved,
    onDirty,
    scroller,
    go,
    switchTo,
    featurePath,
    edit,
    openContext,
    openData,
    openFeature,
    askAgent,
  };
}

import type { LambdaSummary } from '@genhttp-lambda/kit/api';
import { DATA_KINDS, kindOf, type DataKind, type FeatureView } from '../control/context';

export type SectionId =
  | 'overview' | 'docs' | 'change' | 'features' | 'code' | 'tests' | DataKind | 'versions' | 'deployments' | 'stats' | 'analytics'
  | 'logs' | 'showcase' | 'source' | 'domain' | 'history' | 'connectivity';

/*
 * Where the sections that went into Code used to be - its files, what it was
 * built from - and the old address of the code itself, so a link kept from
 * before still opens what it showed. The data was one section too, its kinds
 * picked from pills: /data/{kind} is the section of that kind now, and /data
 * the first one the lambda keeps (see dataAtKind).
 */
export const MOVED: Record<string, SectionId> = { edit: 'code', files: 'code', build: 'code' };

export type GroupId = 'develop' | 'program' | 'run' | 'sharing';

/*
 * The full view's sections, in groups, because twenty of them in one list
 * is a list nobody reads: the groups are what somebody scans for, and the
 * section is found inside the one it belongs to. Every section stays one
 * click away - folding some behind pills in others would have made the list
 * shorter by making the log, which developers open all the time, further
 * away. That is why the kinds of data are sections of their own, too: they
 * were pills of one, and the secrets a click further than they needed to be.
 *
 * The overview and the documentation first, under no heading: how the
 * lambda is doing, and what it is and why - where anybody starts, a stranger
 * reading a demo included. Then how people find it and what they get to see
 * of it: the showcase, its published source and its domain - right under
 * what the lambda is, since those are what it is to everybody else. Then
 * where a change is made: Change and the drafts, the code - every file of a
 * version, its resources included - and the tests that say whether a change
 * works. Then the program and what it keeps, side by side - the versions,
 * and the kinds of data that all of them share. Then how it runs - and,
 * beside where it is put online, whether it may connect to other servers,
 * which the operator decides and which decides whether code that does goes
 * online at all.
 */
export const GROUPS: { id: GroupId | null; sections: SectionId[] }[] = [
  { id: null, sections: ['overview', 'docs'] },
  { id: 'sharing', sections: ['showcase', 'source', 'domain'] },
  { id: 'develop', sections: ['change', 'features', 'code', 'tests'] },
  { id: 'program', sections: ['versions', ...DATA_KINDS] },
  { id: 'run', sections: ['deployments', 'connectivity', 'stats', 'analytics', 'logs'] },
];

export const SECTIONS: SectionId[] = GROUPS.flatMap((group) => group.sections);

/*
 * What a feature is worked on with: what it is, what is written about it,
 * its code, its tests and what its preview said - and, under a heading of
 * their own, the kinds of its copy of the data, its test data. The rest -
 * the showcase, the domain, the figures, the deployments - belongs to the
 * lambda, which the feature leaves alone until it is put online. Every kind
 * is there whether the lambda keeps it or not, as in the lambda's own
 * sections: a draft whose code wants a kind that is off is told so there.
 */
export const FEATURE_VIEWS: FeatureView[] = ['overview', 'docs', 'code', 'tests', 'logs', ...DATA_KINDS];

/** The views something can be written and left unsaved in. */
export const WRITABLE = ['code', 'docs', 'tests'];

/*
 * What the simple view keeps: the app, what it is for, asking for a change,
 * the drafts a change can leave to be tried, what changed so far, what the
 * app keeps, and how people find it. What it is for right after the
 * overview, as in the full view - it is what the agent understood from what
 * was asked, which is worth checking - and Change after that, since asking
 * for one is what the simple view is for. Its tests are not there: they are
 * the agent's to keep and to run. Nothing that is about the code - its
 * files, its deployments, its log - and not the figures either, which the
 * overview sums up in the two that matter. The versions are there, as the
 * history: the changes the app went through and a way back to any of them,
 * without the files to compare. Each kind of data is there once the app
 * keeps something in it - its records, what it saved, the keys it uses or
 * waits for - and not while there is nothing in it, so an app that keeps
 * nothing has none of them. Publishing its code is there, next to the
 * showcase: it is the owner's to decide whoever built the app, and said in
 * the same words in both views. And who visits it, after how people find it:
 * an owner who never reads the code wants to know who comes as much as one
 * who does - it is about the audience, not the program, so unlike the
 * figures it is in both.
 */
export const SIMPLE_SECTIONS: SectionId[] = ['overview', 'docs', 'change', 'features', 'history', ...DATA_KINDS, 'showcase', 'source', 'domain', 'analytics'];

export const ALL_SECTIONS: SectionId[] = [...SECTIONS, ...SIMPLE_SECTIONS];

/** A draft, in the simple view, is what it does and where to try it - not its code, its data or its log. */
export const SIMPLE_FEATURE_VIEWS: FeatureView[] = ['overview'];

/** Builds the path of one view of a feature below the editor's base path. */
export function featurePathOf(base: string, key: string, view: FeatureView = 'overview'): string {
  return `${base}/features/${key}${view === 'overview' ? '' : `/${view}`}`;
}

/** Whether the lambda keeps something in a kind of data - or, the secrets, is waiting for one - which is when the simple view has it. */
export function holdsKind(holding: LambdaSummary['storage'] | undefined, kind: DataKind): boolean {
  if (holding == null) {
    return false;
  }

  return kind === 'database'
    ? holding.databaseTables > 0
    : kind === 'workspace'
      ? holding.workspaceFiles > 0
      : holding.secrets > 0 || (holding.missingSecrets?.length ?? 0) > 0;
}

/** Whether a kind of data is switched on. */
export function keepsKind(holding: LambdaSummary['storage'] | undefined, kind: DataKind): boolean {
  if (holding == null) {
    return false;
  }

  return kind === 'database'
    ? holding.databaseEnabled
    : kind === 'workspace'
      ? holding.workspaceEnabled
      : holding.secretsEnabled;
}

/**
 * The kind an address from before the kinds were sections of their own
 * names - /data/{kind} - or, where it names none, the first the lambda
 * keeps: what the one section of them opened on, so a lambda that never
 * switched its database on opens on what it does keep.
 */
export function dataAtKind(holding: LambdaSummary['storage'] | undefined, simple: boolean, part?: string): DataKind {
  return kindOf(part) ?? DATA_KINDS.find((kind) => (simple ? holdsKind(holding, kind) : keepsKind(holding, kind))) ?? 'database';
}

/**
 * Parses the wildcard portion of /editor/:privateKey/* into the parts needed
 * both for data polling (before the lambda loads) and for full navigation.
 */
export function parseEditorRoute(rest: string) {
  const parts = rest.split('/');
  const segment = parts[0];
  const featureKey = segment === 'features' && parts[1] ? parts[1] : null;

  const isFeatureOverview = featureKey != null
    && parts[2] !== 'build'
    && parts[2] !== 'data'
    && (FEATURE_VIEWS.find((view) => view === parts[2]) ?? 'overview') === 'overview';

  const isLambdaOverview = featureKey == null
    && segment !== 'data'
    && (MOVED[segment] ?? (ALL_SECTIONS.find((id) => id === segment) ?? 'overview')) === 'overview';

  const routeKey = featureKey
    ? `feature:${featureKey}:${parts[2] ?? 'overview'}:${parts[2] === 'data' ? parts[3] ?? '' : ''}`
    : `section:${segment}:${segment === 'data' ? parts[1] ?? '' : ''}`;

  return {
    parts,
    segment,
    featureKey,
    routeKey,
    isOverview: isFeatureOverview || isLambdaOverview,
  };
}

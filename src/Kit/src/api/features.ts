/**
 * The features of a lambda - its drafts, in the simple view: changes worked
 * on beside it, each with a copy of the data and a preview of its own, until
 * they are merged or deleted. The copies of the workspace, the database and
 * the secrets are reached through their own calls, given the feature (data.ts).
 */

import { base, logQuery, request, send, type LogQuery } from './client';
import type { Diagnostic } from './code';
import type { DataStore } from './data';
import type { DeploymentResult, FileChanges, LambdaFile, Origin, OwnerLogPage, VersionInfo } from './lambdas';

/**
 * A change being worked on beside the lambda: it starts as a copy of a
 * version and of the lambda's data, can be tried at an address of its own,
 * and becomes the next version when it is merged.
 */
export interface Feature {
  /** What it is addressed by, and where its preview answers. */
  key: string;
  name: string;
  /** The branch it is in the lambda's git repository, kept when it is renamed. */
  branch: string;
  /** What the user wants from it and why. */
  specification?: string | null;
  /** What it changes, in a line - what the version it becomes will say. */
  change?: string | null;
  /** The version it is based on. */
  base: number;
  /** The newest version of the lambda. */
  newest?: number | null;
  /** Whether it can be merged: it is based on the newest version. */
  mergeable: boolean;
  origin?: Origin | null;
  created: string;
  modified: string;
  /** Whether its preview is online. */
  online: boolean;
  /** Whether its preview is online and serves what the feature holds now, rather than an earlier save. */
  current: boolean;
  /** When its preview last went online, while it is. */
  previewed?: string | null;
  /** Where its preview answers, online or not. */
  previewPath: string;
  /** How many times its files were saved, counting the ones it began with. */
  revision: number;
  /** Who wrote what it holds - its last save - where the platform knows it: the agent of this installation, on a job it was given. */
  writer?: 'build-agent' | null;
  /** The model the agent ran on, by the name it was offered by: opus, sonnet, haiku, fable. */
  model?: string | null;
  /** The effort it ran at: low, medium, high, xhigh, max. */
  effort?: string | null;
  /** The value of each of the agent's options it ran on, by option. */
  options?: Record<string, string> | null;
}

export interface FeatureContent {
  feature: Feature;
  /** Every file, lambda.cs first. */
  files: LambdaFile[];
}

export interface FeaturePreview {
  success: boolean;
  feature: Feature;
  diagnostics: Diagnostic[];
}

export interface FeatureSaved {
  feature: Feature;
  /** How putting the preview online went, when that was asked for. */
  preview?: FeaturePreview | null;
}

export interface FeatureMerge {
  merged: boolean;
  /** The version it became. */
  version?: VersionInfo | null;
  /** Why it was not merged, where its code does not compile. */
  diagnostics: Diagnostic[];
  /** How putting that version online went, when that was asked for. */
  deployment?: DeploymentResult | null;
}

export const featureCalls = {
  feature: {
    list: (privateKey: string) => request<Feature[]>(`/lambdas/${privateKey}/features`),

    /** Starts one from a version - the newest when none is named. */
    create: (privateKey: string, name: string, specification?: string, base?: number) =>
      request<Feature>(`/lambdas/${privateKey}/features`, send({ name, specification: specification || null, base: base ?? null })),

    /** One feature with its files - only those below a folder when one is named. */
    get: (privateKey: string, feature: string, folder?: string) =>
      request<FeatureContent>(`/lambdas/${privateKey}/features/${feature}${folder ? `?folder=${encodeURIComponent(folder)}` : ''}`),

    /** Changes some of its files, leaving the rest as they are, and puts its preview online as well if asked. */
    change: (privateKey: string, feature: string, changes: FileChanges, deploy = false) =>
      request<FeatureSaved>(`/lambdas/${privateKey}/features/${feature}/changes${deploy ? '?deploy=true' : ''}`, send(changes)),

    /** What is left out stays as it is. */
    update: (privateKey: string, feature: string, update: { name?: string; specification?: string; change?: string; base?: number }) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}`, { method: 'PATCH', body: JSON.stringify(update) }),

    remove: (privateKey: string, feature: string) => request<void>(`/lambdas/${privateKey}/features/${feature}`, { method: 'DELETE' }),

    /**
     * Replaces every file it holds, and puts its preview online as well if
     * asked. Given the save the files were made from, it is refused with 409
     * when the feature was saved again since.
     */
    save: (privateKey: string, feature: string, files: LambdaFile[], deploy = false, revision?: number) =>
      request<FeatureSaved>(`/lambdas/${privateKey}/features/${feature}/files${deploy ? '?deploy=true' : ''}`, {
        method: 'PUT',
        body: JSON.stringify({ files, revision: revision ?? null }),
      }),

    /** Puts what it holds online at its preview address. A failure answers 422, and the preview stays as it was. */
    preview: (privateKey: string, feature: string) =>
      request<FeaturePreview>(`/lambdas/${privateKey}/features/${feature}/preview/start`, { method: 'POST' }, [422]),

    stop: (privateKey: string, feature: string) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}/preview/stop`, { method: 'POST' }),

    /** What its preview has been doing, kept apart from the lambda's own log. */
    logs: (privateKey: string, feature: string, options: Pick<LogQuery, 'since' | 'level' | 'limit'> = {}) =>
      request<OwnerLogPage>(`/lambdas/${privateKey}/features/${feature}/logs?${logQuery(options)}`),

    /** Its copy of the lambda's data, kind by kind. */
    data: (privateKey: string, feature: string) => request<DataStore[]>(`/lambdas/${privateKey}/features/${feature}/data`),

    /** Throws its copy of the data away and copies the lambda's again. */
    refresh: (privateKey: string, feature: string) =>
      request<Feature>(`/lambdas/${privateKey}/features/${feature}/data/refresh`, { method: 'POST' }),

    /**
     * Makes it the next version and deletes it. Answers 422 while its code
     * does not compile, and refuses with 409 while it is not based on the
     * newest version.
     */
    merge: (privateKey: string, feature: string, merge: { deploy: boolean; change?: string; specification?: string }) =>
      request<FeatureMerge>(`/lambdas/${privateKey}/features/${feature}/merge`, send({
        deploy: merge.deploy,
        change: merge.change || null,
        specification: merge.specification || null,
      }), [422]),

    zipUrl: (privateKey: string, feature: string) => `${base}/lambdas/${privateKey}/features/${feature}/zip`,
  },
};

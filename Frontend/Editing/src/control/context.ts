import { createContext, useContext } from 'react';

import type { Diagnostic, Feature, Lambda, LambdaFile, LambdaSummary, VersionInfo } from '@genhttp-lambda/kit/api';
import type { Theme } from '@genhttp-lambda/kit/theme';
import type { AgentControl } from './agent';
import type { Area } from './written';

/**
 * What every tab of the control center is handed: the lambda as last read,
 * and the few things that change it. The tabs read; the frame acts, so a
 * deployment started from the versions tab and one started from the header
 * are the same deployment with the same feedback.
 */
export interface Control {
  privateKey: string;
  lambda: Lambda;
  /** The dashboard figures, refreshed on an interval. Null until the first arrives. */
  summary: LambdaSummary | null;
  /** Every stored version, newest first. */
  versions: VersionInfo[];
  /** The features being worked on, most recently changed first. */
  features: Feature[];
  /** What is running right now, so buttons can say so and wait. */
  busy: Busy;
  theme: Theme;
  /** Reads the lambda, its versions, its features and the summary again. */
  refresh: () => Promise<void>;
  /** Puts a version online - the newest when none is named. */
  deploy: (version?: number) => Promise<boolean>;
  undeploy: () => Promise<void>;
  /** Opens a version in the code view - or, in a feature, the feature's code - at one of its files, if one is named. */
  edit: (version?: number, file?: string) => void;
  /**
   * Opens what a version says about itself - its documentation or its tests -
   * or, in a feature, the feature's: the newest version when none is named.
   */
  openContext: (area: Area, version?: number) => void;
  /** The agent changing this lambda, followed wherever the owner is. */
  agent: AgentControl;
  /**
   * Opens a kind of the lambda's data, which no version holds - or, in a
   * feature, of its test data - with the dialog that sets the secret named,
   * if one is.
   */
  openData: (kind: DataKind, set?: string) => void;
  /**
   * Asks for a new feature, starting from a version - the newest when none is
   * named - and holding the files given instead of that version's, if any.
   */
  startFeature: (base?: number, files?: LambdaFile[]) => void;
  /** Opens a feature, at one of its views. */
  openFeature: (key: string, view?: FeatureView) => void;
  /**
   * Asks to put a feature online - to merge it, and deploy the version it
   * becomes - wherever the owner is: the frame holds the dialog.
   */
  putOnline: (key: string) => void;
  /** Asks the agent to go on with a feature, with a request to start from if there is an obvious one. */
  askAgent: (feature?: string, prompt?: string) => void;
  /** The feature being worked on, when the control center is opened on one. */
  feature: FeatureControl | null;
  /**
   * Whether the simple view is showing, which says nothing of code, files,
   * versions or deployments: a section that shows in both leaves out what
   * only the full view explains.
   */
  simple: boolean;
}

/**
 * The kinds of data a lambda keeps, each a section of its own - of the
 * lambda, and of a feature's test data - in the order they are listed.
 */
export type DataKind = 'database' | 'workspace' | 'secrets';

export const DATA_KINDS: DataKind[] = ['database', 'workspace', 'secrets'];

/** The kind a part of an address names, if it names one. */
export const kindOf = (part?: string): DataKind | undefined => DATA_KINDS.find((kind) => kind === part);

/**
 * The views of a feature: what it is and changes, its documentation, its
 * code, its tests, each kind of its copy of the data, what its preview said.
 */
export type FeatureView = 'overview' | 'docs' | 'code' | 'tests' | DataKind | 'logs';

/**
 * A feature the control center is opened on. The frame holds it, so the
 * sidebar, the header and the views all show the same state of it, and a
 * preview deployed from the code view is the one the sidebar links to.
 */
export interface FeatureControl {
  info: Feature;
  /** Reads the feature again, and the lambda with it. */
  refresh: () => Promise<void>;
  /** Puts what the feature holds online at its preview address, with the frame's feedback. */
  preview: () => Promise<boolean>;
  /** Whether its preview is being put online right now. */
  previewing: boolean;
}

export type Busy = 'deploy' | 'undeploy' | null;

/** The compiler's refusal of a deployment, shown by the frame. */
export interface Rejection {
  version?: number;
  /** Set when it was the preview of a feature that was refused. */
  feature?: string;
  diagnostics: Diagnostic[];
}

export type { Lambda };

/** Holds the memoized Control handed down by Editor so tabs and dialogs read it without prop drilling. */
export const ControlContext = createContext<Control | null>(null);

/** Reads the surrounding editor's Control from ControlContext. */
export function useControl(): Control {
  const control = useContext(ControlContext);

  if (!control) {
    throw new Error('useControl must be used within ControlContext.Provider');
  }

  return control;
}

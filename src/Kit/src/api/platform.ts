/**
 * The installation as a page meets it before there is a lambda: its terms and
 * operator, what a new lambda starts from and may come to, its tiers, its
 * agent and its brand - and whether a public key is free.
 */

import { request } from './client';
import type { AgentOffer } from './agent';
import type { Completion } from './code';
import type { TierPolicy } from './lambdas';

/** Everything anybody may know about a public key. */
export interface KeyStatus {
  /** The key the way it would be stored. */
  publicKey: string;
  /** Whether it is a key a lambda could have at all. */
  valid: boolean;
  /** Whether a new lambda could be created with it. */
  available: boolean;
  /** Whether a lambda has it. */
  exists: boolean;
  /** Whether that lambda is online. */
  deployed: boolean;
  /** Why it cannot be claimed, if it cannot. */
  reason?: string;
}

/** Something a new lambda can be started from: a demo to copy, or nothing much. */
export interface Starter {
  id: string;
  /** What somebody would want to build, in their words. */
  title: string;
  description: string;
  /** Where the demo it copies runs, to look at first; left out for the empty lambda. */
  demo?: string | null;
}

export interface Platform {
  /** The terms of use creating a lambda accepts; none where the installation has none. */
  terms: string | null;
  /** Who runs the installation, as far as a page has to say so (see installation.ts). */
  operator: { contact: string | null; abuse: string | null; legal: boolean; start: string };
  starters: Starter[];
  /** How large a version of a new lambda may be, its code and its resources together. */
  buildBytes: number;
  /** How long a sandbox lambda may go unused before it is taken offline, and removed. */
  deploymentLifetimeHours: number;
  retentionDays: number;
  imports: string[];
  completions: Completion[];
  /** Whether the box on /build has an agent behind it, and on which models and efforts. */
  build: { available: boolean; perDay: number; offer: AgentOffer };
  /** Where a lambda answers, with {key} where its public key goes: https://{key}.genhttp.run/. See address.ts. */
  lambdaUrl: string;
  /** The tier a new lambda starts in. */
  defaultTier: TierPolicy;
  /** Every tier the operator assigns, as this installation set it. */
  tiers: TierPolicy[];
  /** How the installation presents itself on its pages (see brand.ts), and whether its operator may change that here. */
  brand: { name: string; logo?: string; changeable: boolean };
  /** Who the installation is for - cloud, home or enterprise - which the pages speak to (see profile.ts). */
  profile: string;
}

export const platformCalls = {
  platform: () => request<Platform>('/system'),

  key: (key: string) => request<KeyStatus>(`/keys/${encodeURIComponent(key)}`),
};

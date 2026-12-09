/**
 * Typed access to /api/v1, a module per domain. Every call goes through
 * `request` (client.ts), which turns the error shape of the server into an
 * ApiError the pages can render.
 *
 * The pages import from here alone, as `@genhttp-lambda/kit/api`: the types of
 * every domain, the few values beside them, and `api` - the calls of every
 * module as one object. How a module makes its calls stays among the modules.
 */

import { adminCalls } from './admin';
import { agentCalls } from './agent';
import { analyticsCalls } from './analytics';
import { codeCalls } from './code';
import { dataCalls } from './data';
import { featureCalls } from './features';
import { lambdaCalls } from './lambdas';
import { platformCalls } from './platform';
import { showcaseCalls } from './showcase';
import { sourceCalls } from './sources';
import { telemetryCalls } from './telemetry';

export { ApiError, followRun, refusedToken } from './client';
export { CONNECTIVITY_REFUSED, TIERS, isDemo } from './lambdas';
export { isActive, isOver } from './agent';

// every type of the domains; a value only where it is named above, so that a
// module's part of `api` is called through `api` and nothing else
export type * from './admin';
export type * from './agent';
export type * from './analytics';
export type * from './branding';
export type * from './code';
export type * from './data';
export type * from './features';
export type * from './lambdas';
export type * from './platform';
export type * from './showcase';
export type * from './sources';
export type * from './telemetry';

/** The names two of the parts share, each part checked against those before it; none while they are apart. */
type Shared<Parts extends readonly object[], Seen extends PropertyKey = never> =
  Parts extends readonly [infer First extends object, ...infer Rest extends readonly object[]]
    ? (keyof First & Seen) | Shared<Rest, Seen | keyof First>
    : never;

type Joined<Parts extends readonly object[]> =
  Parts extends readonly [infer First extends object, ...infer Rest extends readonly object[]] ? First & Joined<Rest> : unknown;

/**
 * The parts as one object. Put together, a name two of them had would be the
 * later one's call without a word - which one object literal would not
 * compile, and neither does this: it names the call that clashes.
 */
function join<Parts extends readonly object[]>(
  ...parts: Parts & ([Shared<Parts>] extends [never] ? unknown : { clash: Shared<Parts> })
): Joined<Parts> {
  return Object.assign({}, ...parts);
}

export const api = join(
  platformCalls,
  lambdaCalls,
  codeCalls,
  dataCalls,
  featureCalls,
  agentCalls,
  analyticsCalls,
  showcaseCalls,
  sourceCalls,
  telemetryCalls,
  adminCalls,
);

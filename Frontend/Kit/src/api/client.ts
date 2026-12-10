/**
 * How a call of the API is made: `request`, which turns the error shape of the
 * server into an ApiError the pages can render, and where a call about a
 * lambda - or about a feature's copy of it - goes. The modules of the domains
 * build their calls on this; of it the pages see only ApiError, refusedToken
 * and followRun, through the index.
 */

export class ApiError extends Error {
  /**
   * What kind of refusal the platform says it is - `Forbidden`, `Blocked`, … -
   * where it says; absent for one made before its own checks, like a token
   * that was not accepted.
   */
  readonly kind?: string;

  constructor(readonly status: number, message: string, kind?: string) {
    super(message);
    this.kind = kind;
  }
}

/**
 * Whether the operator's token was not accepted: missing (401), wrong (403),
 * or there is no panel on this installation at all (404).
 */
export const refusedToken = (error: unknown) => error instanceof ApiError && [401, 403, 404].includes(error.status);

export const base = '/api/v1';

export async function request<T>(path: string, init?: RequestInit, allow: number[] = []): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${base}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}), ...init?.headers },
    });
  } catch {
    throw new ApiError(0, 'The server could not be reached.');
  }

  if (!response.ok && !allow.includes(response.status)) {
    const { message, kind } = await describe(response);
    throw new ApiError(response.status, message, kind);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function describe(response: Response): Promise<{ message: string; kind?: string }> {
  try {
    const body = await response.json();
    return { message: body.message ?? body.error ?? `The server responded with ${response.status}.`, kind: body.message ? body.error : undefined };
  } catch {
    return { message: `The server responded with ${response.status}.` };
  }
}

export const send = (body: unknown) => ({ method: 'POST', body: JSON.stringify(body) });

/** The panel and the figures behind it are the parts of this API that authenticate. */
export const withToken = (token: string, init: RequestInit = {}) => ({
  ...init,
  headers: { ...init.headers, 'X-Admin-Token': token },
});

/**
 * Where the calls about a lambda go - or, given a feature, about its copy,
 * whose routes are the lambda's below features/{key}. One place for the
 * choice, so a call that may be about either is written once.
 */
export const scope = (privateKey: string, feature?: string | null) =>
  `/lambdas/${privateKey}${feature ? `/features/${feature}` : ''}`;

/** What a page of a log is asked for: the server's may be narrowed to a lambda and a caller as well. */
export interface LogQuery {
  since?: number;
  lambda?: string;
  level?: string;
  client?: string;
  limit?: number;
}

/** The query a page of a log is asked with - of the server's log, a lambda's, or a feature's preview's. */
export function logQuery(options: LogQuery) {
  const query = new URLSearchParams();

  // no cursor means "whatever is there now", which the server answers with
  // the tail rather than the whole ring; a cursor of 0 is a cursor all the same
  if (options.since !== undefined) query.set('since', String(options.since));
  if (options.lambda) query.set('lambda', options.lambda);
  if (options.level) query.set('level', options.level);
  if (options.client) query.set('client', options.client);
  if (options.limit) query.set('limit', String(options.limit));

  return query;
}

/**
 * Follows a run as the server pushes it - an event of the name given each
 * time it changes - until it has ended (over), then closes, before the
 * browser's own reconnecting would ask again. Where the stream cannot be had (the run is
 * not there any more, the server restarted) gone is told, and the caller
 * reads once to know which.
 */
export function followRun<T>(url: string, event: string, take: (progress: T) => void, over: (progress: T) => boolean, gone: () => void): () => void {
  if (typeof EventSource === 'undefined') {
    gone();
    return () => {};
  }

  const source = new EventSource(url);
  let closed = false;

  const close = () => {
    closed = true;
    source.close();
  };

  source.addEventListener(event, (message) => {
    if (closed) return;

    let progress: T;

    try {
      progress = JSON.parse((message as MessageEvent<string>).data) as T;
    } catch {
      return;
    }

    take(progress);

    if (over(progress)) {
      close();
    }
  });

  // a stream that fails before it starts - a 404, a 5xx - is closed for good
  // by the browser; one that broke on the way is picked up again by it
  source.onerror = () => {
    if (!closed && source.readyState === EventSource.CLOSED) {
      close();
      gone();
    }
  };

  return close;
}

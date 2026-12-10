import { useCallback, useEffect, useRef, useState } from 'react';

import { api, ApiError, followRun, isActive, type AgentState } from '../api';

/**
 * Where the agent of one app stands, as a page that shows it learns it: read
 * once as the page opens, and again whenever the page is looked at again;
 * while a run is under way, pushed to the page as it happens, wherever it was
 * asked. The workspace's conversation and the editor's frame both follow it
 * this way.
 *
 * Listening only while a run is under way: a browser keeps six connections to
 * a site, which every open tab shares. Where the push breaks off, or a read
 * fails, it is read again after a while that grows with every failure; a
 * refusal - the app is not there, not this browser's to read, or has no
 * agent - is not asked again, since asking again changes nothing.
 *
 * Answers with a function that reads and follows again from the start: after
 * a message was sent, or refused.
 */
export function useAgentStream({
  privateKey,
  enabled = true,
  onState,
  onFailure,
  patience = [5_000, 60_000],
  readAgainOn,
}: {
  privateKey: string;
  /** Off where nobody may ask the agent anything: a demo, a lambda not known yet. */
  enabled?: boolean;
  /** Each state as it is read or pushed. */
  onState: (state: AgentState) => void;
  /** A read that did not work; a refusal among them is not asked again. */
  onFailure?: (error: unknown) => void;
  /** How long to wait before reading again after the first failure, and at most: doubled on every one. */
  patience?: [first: number, most: number];
  /** Reads again whenever this changes: the editor's Change section being opened, for an allowance that is up to date. */
  readAgainOn?: unknown;
}): () => void {
  /** Bumped to read and follow again. */
  const [round, setRound] = useState(0);

  // read through a ref, so following does not start over whenever a page
  // hands down a new function
  const hooks = useRef({ onState, onFailure });
  hooks.current = { onState, onFailure };

  const [first, most] = patience;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let alive = true;
    let timer: number | undefined;
    let close: (() => void) | undefined;
    let wait = first;

    const later = () => {
      if (!alive) return;

      window.clearTimeout(timer);
      timer = window.setTimeout(start, wait);
      wait = Math.min(wait * 2, most);
    };

    const start = async () => {
      try {
        const state = await api.agent.state(privateKey);

        if (!alive) return;

        hooks.current.onState(state);
        wait = first;

        if (isActive(state.job)) {
          close?.();
          close = followRun<AgentState>(
            api.agent.events(privateKey),
            'state',
            (pushed) => alive && hooks.current.onState(pushed),
            (pushed) => !isActive(pushed.job),
            later,
          );
        }
      } catch (error) {
        if (!alive) return;

        hooks.current.onFailure?.(error);

        if (!(error instanceof ApiError && [400, 403, 404].includes(error.status))) {
          later();
        }
      }
    };

    const onLook = () => {
      if (document.visibilityState === 'visible') void start();
    };

    void start();
    document.addEventListener('visibilitychange', onLook);

    return () => {
      alive = false;
      window.clearTimeout(timer);
      close?.();
      document.removeEventListener('visibilitychange', onLook);
    };
  }, [privateKey, enabled, round, first, most, readAgainOn]);

  return useCallback(() => setRound((n) => n + 1), []);
}

import { useCallback, useMemo, useRef, useState } from 'react';

import { useAgentStream } from '@genhttp-lambda/kit/agent/useAgentStream';
import { ApiError, api, isActive, type AgentState, type ChangeJob, type ChangeRequest } from '@genhttp-lambda/kit/api';

/**
 * The agent changing this lambda, as the whole control center knows it.
 *
 * Held by the frame rather than by the Change section, because a change takes
 * minutes and nobody should have to sit on one section to see it through: the
 * sidebar marks it while it runs, the other sections say so, and when it ends
 * the lambda is read again wherever the owner happens to be - so the version
 * it made is in the history and, where it went online, in the badge.
 *
 * Nothing about the change is kept in the browser. The platform keeps the
 * runs, so a reload, a second tab or another device all find the same one -
 * read once as the page opens, then pushed to it as it goes on, wherever it
 * was asked (the kit's agent/useAgentStream, which /build follows it with
 * too).
 */
export interface AgentControl {
  /** Null until the first answer, and for a demo, which nobody changes. */
  state: AgentState | null;
  /** When that answer arrived, to count the seconds of a running change from. */
  received: number;
  failure: string | null;
  /** Whether a change ended while the owner was somewhere else in the control center. */
  unseen: boolean;
  /** Asks for a change; answers with why it was refused, or null. */
  start: (change: ChangeRequest) => Promise<string | null>;
  /** Stops the change under way; answers with why that did not work, or null. */
  stop: () => Promise<string | null>;
  /** The owner has looked at how the last change ended. */
  seen: () => void;
}

/**
 * How many things a change has done so far that the page shows: versions
 * saved or put online, and features started, saved, tried, merged or deleted.
 */
const milestones = (job?: ChangeJob | null) =>
  (job?.steps ?? []).filter((step) =>
    step.done && (
      ((step.kind === 'write' || step.kind === 'deploy') && (step.version != null || step.preview))
      || step.kind === 'feature' || step.kind === 'update' || step.kind === 'merge' || step.kind === 'discard'
    )).length;

export function useAgent({
  privateKey,
  enabled,
  watching,
  refresh,
  onFinished,
  failed,
}: {
  privateKey: string;
  /** Off for a demo, and until the lambda is known. */
  enabled: boolean;
  /** Whether the Change section is open, where an ending needs no marking. */
  watching: boolean;
  /** Reads the lambda again. */
  refresh: () => Promise<void>;
  /** Said once, when a change this page watched run comes to an end. */
  onFinished: (job: ChangeJob) => void;
  /** What to say when the agent could not be asked. */
  failed: string;
}): AgentControl {
  const [state, setState] = useState<AgentState | null>(null);
  const [received, setReceived] = useState(0);
  const [failure, setFailure] = useState<string | null>(null);
  const [unseen, setUnseen] = useState(false);

  const last = useRef<ChangeJob | null>(null);

  // read through refs, so following does not start over whenever the frame
  // hands down a new function
  const hooks = useRef({ refresh, onFinished, watching });
  hooks.current = { refresh, onFinished, watching };

  const take = useCallback((next: AgentState) => {
    const before = last.current;
    const job = next.job ?? null;

    last.current = job;

    setState(next);
    setReceived(Date.now());
    setFailure(null);

    // a change first seen here is news to nobody: it was running, or ended,
    // before this page looked
    if (!before || !job || before.id !== job.id) {
      return;
    }

    // a version saved or put online changes what the rest of the page shows,
    // so it is read now rather than on the next tick of the frame
    if (milestones(job) > milestones(before)) {
      hooks.current.refresh().catch(() => undefined);
    }

    if (isActive(before) && !isActive(job)) {
      hooks.current.refresh().catch(() => undefined);
      hooks.current.onFinished(job);

      if (!hooks.current.watching) {
        setUnseen(true);
      }
    }
  }, []);

  // read once, and again when the section opens or the tab is looked at;
  // while a change is under way, told what happens as it happens
  const followAgain = useAgentStream({
    privateKey,
    enabled,
    onState: take,
    // not there, or not to be read, is not asked again
    onFailure: (error) => setFailure(error instanceof ApiError ? error.message : failed),
    patience: [10_000, 120_000],
    // opening the section reads again, for an allowance that is up to date
    readAgainOn: watching,
  });

  const start = useCallback(
    async (change: ChangeRequest) => {
      try {
        take(await api.agent.start(privateKey, change));
        setUnseen(false);

        // under way now: followed as it goes on
        followAgain();
        return null;
      } catch (error) {
        // most likely one already under way, asked for elsewhere: show it
        followAgain();
        return error instanceof ApiError ? error.message : failed;
      }
    },
    [privateKey, take, failed, followAgain],
  );

  const stop = useCallback(async () => {
    try {
      take(await api.agent.stop(privateKey));
      return null;
    } catch (error) {
      return error instanceof ApiError ? error.message : failed;
    }
  }, [privateKey, take, failed]);

  const seen = useCallback(() => setUnseen(false), []);

  const visibleState = enabled ? state : null;

  return useMemo(
    () => ({ state: visibleState, received, failure, unseen, start, stop, seen }),
    [visibleState, received, failure, unseen, start, stop, seen],
  );
}

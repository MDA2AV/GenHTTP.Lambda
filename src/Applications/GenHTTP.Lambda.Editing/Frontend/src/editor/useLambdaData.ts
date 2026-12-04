import { useCallback, useEffect, useRef, useState } from 'react';

import {
  ApiError,
  api,
  type Feature,
  type Lambda,
  type LambdaSummary,
  type SourceSettings,
  type VersionInfo,
} from '@genhttp-lambda/kit/api';
import { askPlatform } from '@genhttp-lambda/kit/site';
import { whenMonaco } from '../monacoLoader';

/**
 * Owns all server state of the open lambda: initial load, sequence-guarded
 * refreshes, visibility and interval polling, and registering this lambda's
 * Monaco providers once Monaco is loaded.
 */
export function useLambdaData({
  privateKey,
  routeKey,
  isOverview,
  loadFailed,
}: {
  privateKey: string;
  /** Changes whenever the user moves between sections or feature views, triggering a fresh read. */
  routeKey: string;
  /** Overviews poll more often so changes from agents or visitors appear promptly. */
  isOverview: boolean;
  loadFailed: string;
}) {
  const [lambda, setLambda] = useState<Lambda | null>(null);
  const [summary, setSummary] = useState<LambdaSummary | null>(null);
  const [versions, setVersions] = useState<VersionInfo[]>([]);
  const [features, setFeatures] = useState<Feature[] | null>(null);
  /** Whether its code is published, for the link to where it is read. */
  const [source, setSource] = useState<SourceSettings | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  /** Where a lambda answers, with {key} where its key goes - for the field a new key is typed into. */
  const [lambdaUrl, setLambdaUrl] = useState<string | null>(null);

  // completions come from the server, so they always match what compiles -
  // asked once with whatever else on the page wants to know the platform, and
  // handed to the editor once one is shown (see monacoLoader.ts)
  useEffect(() => {
    askPlatform()
      .then((platform) => {
        whenMonaco((monaco) => monaco.registerCompletions(platform.completions));
        setLambdaUrl(platform.lambdaUrl);
      })
      .catch(() => undefined);
  }, []);

  // the compiler colours this lambda's code, so the provider needs its key
  useEffect(() => {
    whenMonaco((monaco) => {
      monaco.registerSemantics(async (code) => (await api.semantics(privateKey, code)).tokens);

      monaco.registerResolver(async (code, line, column) =>
        (await api.completions(privateKey, code, line, column)).completions);
    });
  }, [privateKey]);

  /*
   * Read on an interval and after every action, so two reads can be under
   * way at once; only one newer than the last applied is applied, or a slow
   * poll would bring back what an action had just changed.
   */
  const issued = useRef(0);
  const applied = useRef(0);

  const refresh = useCallback(async () => {
    const mine = ++issued.current;

    const [current, history, figures, open, published] = await Promise.all([
      api.get(privateKey),
      api.versions(privateKey),
      api.summary(privateKey).catch(() => null),
      // one that could not be read is not one that is gone: the last list stays
      api.feature.list(privateKey).catch(() => null),
      api.source(privateKey).catch(() => undefined),
    ]);

    if (mine < applied.current) {
      return;
    }

    applied.current = mine;

    setLambda(current);
    setVersions(history);

    if (open) {
      setFeatures(open);
    }

    if (figures) {
      setSummary(figures);
    }

    if (published !== undefined) {
      setSource(published.source ?? null);
    }
  }, [privateKey]);

  useEffect(() => {
    let alive = true;

    refresh().catch((error) => {
      if (alive) {
        setFailure(error instanceof ApiError ? error.message : loadFailed);
      }
    });

    return () => {
      alive = false;
    };
  }, [refresh, loadFailed]);

  /*
   * An agent can deploy while this is open, so the lambda is read again every
   * so often - more often on the overview, not at all while the page is
   * hidden.
   */
  useEffect(() => {
    const every = isOverview ? 10_000 : 30_000;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refresh().catch(() => undefined);
      }
    }, every);

    return () => window.clearInterval(timer);
  }, [refresh, isOverview]);

  /*
   * Opening a section is asking how things are now. The sections that load
   * their own figures do so as they open; the ones that show what the frame
   * holds - the overview, the versions - would otherwise show what it held
   * when it was last read, which after a few requests is plainly wrong. The
   * same goes for coming back to the tab after a while somewhere else.
   */
  const opened = useRef(false);

  useEffect(() => {
    if (!opened.current) {
      // the first read is the load above
      opened.current = true;
      return;
    }

    refresh().catch(() => undefined);
  }, [refresh, routeKey]);

  useEffect(() => {
    const back = () => document.visibilityState === 'visible' && refresh().catch(() => undefined);

    document.addEventListener('visibilitychange', back);

    return () => document.removeEventListener('visibilitychange', back);
  }, [refresh]);

  return {
    lambda,
    setLambda,
    summary,
    versions,
    features,
    setFeatures,
    source,
    failure,
    lambdaUrl,
    refresh,
  };
}

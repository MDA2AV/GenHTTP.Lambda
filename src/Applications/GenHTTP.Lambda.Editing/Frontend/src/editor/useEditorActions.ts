import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';

import { shownAddress } from '@genhttp-lambda/kit/address';
import {
  ApiError,
  api,
  type ChangeJob,
  type Feature,
  type FeatureMerge,
  type Lambda,
  type LambdaFile,
} from '@genhttp-lambda/kit/api';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { useLanguage } from '@genhttp-lambda/kit/i18n';
import { localize } from '@genhttp-lambda/kit/i18n/links';
import type { Busy, FeatureView, Rejection } from '../control/context';
import { useEditorT } from '../i18n';

export type FeatureDialogKind = 'notes' | 'base' | 'delete' | null;

/**
 * Owns editor-wide mutations (deploy, undeploy, preview, stop preview, delete,
 * rename, feature creation/merge) and the dialog state that accompanies them.
 */
export function useEditorActions({
  privateKey,
  base,
  featureKey,
  simple,
  setLambda,
  setFeatures,
  refresh,
  onDirty,
  featurePath,
}: {
  privateKey: string;
  base: string;
  featureKey: string | null;
  simple: boolean;
  setLambda: Dispatch<SetStateAction<Lambda | null>>;
  setFeatures: Dispatch<SetStateAction<Feature[] | null>>;
  refresh: () => Promise<void>;
  onDirty: (dirty: boolean) => void;
  featurePath: (key: string, view?: FeatureView) => string;
}) {
  const t = useEditorT();
  const said = t.frame;
  const language = useLanguage();
  const navigate = useNavigate();
  const toast = useToast();

  const [busy, setBusy] = useState<Busy>(null);
  const [rejection, setRejection] = useState<Rejection | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [removing, setRemoving] = useState(false);

  /** What a new feature is to start from, while the dialog for one is open. */
  const [creating, setCreating] = useState<{ base?: number; files?: LambdaFile[] } | null>(null);
  /** Whether the simple view's dialog that asks to use other services is open. */
  const [askingServices, setAskingServices] = useState(false);
  const [featureDialog, setFeatureDialog] = useState<FeatureDialogKind>(null);

  /** The feature being put online, while the dialog for that is open - from its own page, or from the change that left it. */
  const [merging, setMerging] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);

  const deploy = useCallback(
    async (version?: number) => {
      setBusy('deploy');

      try {
        const result = await api.deploy(privateKey, version);

        await refresh();

        if (!result.success) {
          setRejection({ version, diagnostics: result.diagnostics });
          return false;
        }

        toast(simple ? t.simple.deployed : said.online(result.lambda?.activeVersion ?? version ?? ''), 'success');
        return true;
      } catch (error) {
        toast(error instanceof ApiError ? error.message : said.deployFailed, 'error');
        return false;
      } finally {
        setBusy(null);
      }
    },
    [privateKey, refresh, toast, said, simple, t],
  );

  /** Puts what the open feature holds online at its preview address, saying how it went. */
  const previewFeature = useCallback(async () => {
    if (!featureKey) {
      return false;
    }

    setPreviewing(true);

    try {
      const result = await api.feature.preview(privateKey, featureKey);

      await refresh();

      if (!result.success) {
        setRejection({ feature: featureKey, diagnostics: result.diagnostics });
        return false;
      }

      toast(t.features.previewDeployed, 'success');
      return true;
    } catch (error) {
      toast(error instanceof ApiError ? error.message : t.features.previewFailed, 'error');
      return false;
    } finally {
      setPreviewing(false);
    }
  }, [privateKey, featureKey, refresh, toast, t]);

  const stopFeaturePreview = useCallback(
    async (key: string) => {
      try {
        await api.feature.stop(privateKey, key);
        await refresh();
        toast(t.features.previewStopped);
      } catch (error) {
        toast(error instanceof ApiError ? error.message : t.features.previewFailed, 'error');
      }
    },
    [privateKey, refresh, toast, t],
  );

  const undeploy = useCallback(async () => {
    setBusy('undeploy');

    try {
      setLambda(await api.undeploy(privateKey));
      await refresh();
      toast(said.offline);
    } catch (error) {
      toast(error instanceof ApiError ? error.message : said.offlineFailed, 'error');
    } finally {
      setBusy(null);
    }
  }, [privateKey, setLambda, refresh, toast, said]);

  /** Said once when a change this page watched comes to an end, wherever the owner is. */
  const finished = useCallback(
    (job: ChangeJob) => {
      // the simple view has no versions to name
      const words = simple
        ? { ...t.change.toast, online: t.simple.results.online, saved: t.simple.results.saved }
        : t.change.toast;
      const result = job.result;

      if (job.state === 'cancelled') {
        toast(words.stopped);
      } else if (result?.ok && result.online != null) {
        toast(words.online(result.online));
      } else if (result?.ok && result.version == null && result.feature) {
        const name = result.featureName ?? result.feature.slice(0, 8);

        toast(result.compiles === false ? t.change.results.featureBroken(name) : words.feature(name), result.compiles === false ? 'error' : 'success');
      } else if (result?.ok && result.version != null) {
        toast(words.saved(result.version), result.compiles === false ? 'error' : 'success');
      } else if (result?.unchanged && job.state === 'done') {
        toast(words.unchanged);
      } else {
        toast(words.failed, 'error');
      }
    },
    [t, toast, simple],
  );

  const startFeature = useCallback((from?: number, files?: LambdaFile[]) => {
    setCreating({ base: from, files });
  }, []);

  const putOnline = useCallback((key: string) => {
    setMerging(key);
  }, []);

  /** A new feature is there: open it where work on it starts. */
  const onFeatureCreated = useCallback(
    (feature: Feature, carried: boolean) => {
      setCreating(null);

      // known at once, so the page it opens does not first say it is missing
      setFeatures((was) => [feature, ...(was ?? []).filter((f) => f.key !== feature.key)]);
      refresh().catch(() => undefined);
      toast(t.features.created(feature.name), 'success');

      // what was typed in the code view is in the feature now, not lost
      onDirty(false);
      navigate(featurePath(feature.key, carried ? 'code' : 'overview'));
    },
    [setFeatures, refresh, toast, t, onDirty, navigate, featurePath],
  );

  /** A feature became a version: show the version. */
  const onFeatureMerged = useCallback(
    (result: FeatureMerge) => {
      setMerging(null);
      refresh().catch(() => undefined);

      const version = result.version?.version;

      if (result.deployment && !result.deployment.success) {
        setRejection({ version, diagnostics: result.deployment.diagnostics });
      } else {
        toast(result.deployment ? t.features.mergedOnline(version ?? '') : t.features.merged(version ?? ''), 'success');
      }

      navigate(`${base}/versions${version != null ? `?version=${version}` : ''}`);
    },
    [refresh, toast, t, navigate, base],
  );

  const onFeatureDeleted = useCallback(
    (name: string) => {
      setFeatureDialog(null);
      toast(t.features.deleted(name));
      onDirty(false);
      navigate(`${base}/features`);
      refresh().catch(() => undefined);
    },
    [toast, t, onDirty, navigate, base, refresh],
  );

  const onRenamed = useCallback(
    (updated: Lambda) => {
      setLambda(updated);
      setRenaming(false);
      refresh().catch(() => undefined);
      toast(said.moved(shownAddress(updated.publicUrl)));
    },
    [setLambda, refresh, toast, said],
  );

  const removeLambda = useCallback(async () => {
    try {
      await api.remove(privateKey);
      // the front page belongs to the site, not to the editor
      window.location.replace(localize(language, '/'));
    } catch (error) {
      toast(error instanceof ApiError ? error.message : said.deleteFailed, 'error');
    }
  }, [privateKey, language, toast, said]);

  return {
    busy,
    rejection,
    setRejection,
    renaming,
    setRenaming,
    removing,
    setRemoving,
    creating,
    setCreating,
    askingServices,
    setAskingServices,
    featureDialog,
    setFeatureDialog,
    merging,
    setMerging,
    previewing,
    deploy,
    undeploy,
    previewFeature,
    stopFeaturePreview,
    finished,
    startFeature,
    putOnline,
    onFeatureCreated,
    onFeatureMerged,
    onFeatureDeleted,
    onRenamed,
    removeLambda,
  };
}

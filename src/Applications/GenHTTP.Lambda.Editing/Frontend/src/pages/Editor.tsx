import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import type { Feature } from '@genhttp-lambda/kit/api';
import { optionsOf } from '@genhttp-lambda/kit/components/AgentChoice';
import { IconAlert, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { usePageMeta } from '@genhttp-lambda/kit/meta';
import type { Theme } from '@genhttp-lambda/kit/theme';
import { AgentOrderContext } from '@genhttp-lambda/kit/ui/ui';
import { SharedWordsContext } from '@genhttp-lambda/kit/ui/words';
import { useAgent } from '../control/agent';
import { ControlContext, type Control, type FeatureControl } from '../control/context';
import { useView } from '../control/view';
import { EditorBanners } from '../editor/EditorBanners';
import { EditorDialogs } from '../editor/EditorDialogs';
import { EditorSection } from '../editor/EditorSection';
import { EditorSidebar } from '../editor/EditorSidebar';
import { parseEditorRoute } from '../editor/sections';
import { useEditorActions } from '../editor/useEditorActions';
import { useEditorNavigation } from '../editor/useEditorNavigation';
import { useLambdaData } from '../editor/useLambdaData';
import { useEditorT } from '../i18n';

interface Props {
  theme: Theme;
}

const EMPTY_FEATURES: Feature[] = [];

/**
 * The control center of one lambda.
 *
 * Laid out for the person who owns it rather than the one typing it: most of
 * the code here is written by an agent. The sidebar is the lambda - whether
 * it is online, where, and its sections; the page beside it is one section at
 * a time. Everything done rarely sits behind one menu, so what is left on the
 * screen is what is worth looking at.
 *
 * Opened on a feature - /features/{key}/{view} - the frame is the feature's:
 * the sidebar holds it, with where it can be tried and the buttons that try
 * it and put it online, and the views are its own code, its copy of the data
 * and what its preview said. The lambda stays at the top, so it is always
 * clear whose feature it is.
 *
 * The owner reads of drafts rather than features: somebody who had an app
 * built knows what a draft is, and does not need to know what merging is.
 * Putting one online merges it and deploys the version it becomes, in one.
 */
export function Editor({ theme }: Props) {
  const t = useEditorT();
  const said = t.frame;

  usePageMeta({ title: said.title, index: false });

  const { privateKey = '', '*': rest = '' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const route = parseEditorRoute(rest);

  const {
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
  } = useLambdaData({
    privateKey,
    routeKey: route.routeKey,
    isOverview: route.isOverview,
    loadFailed: said.loadFailed,
  });

  const { view, choose } = useView(lambda?.publicKey, lambda?.view);
  const simple = view === 'simple';

  const nav = useEditorNavigation({
    privateKey,
    parts: route.parts,
    segment: route.segment,
    featureKey: route.featureKey,
    lambda,
    summary,
    features,
    simple,
    choose,
  });

  const actions = useEditorActions({
    privateKey,
    base: nav.base,
    featureKey: nav.featureKey,
    simple,
    setLambda,
    setFeatures,
    refresh,
    onDirty: nav.onDirty,
    featurePath: nav.featurePath,
  });

  const agent = useAgent({
    privateKey,
    // a demo is changed by nobody, the agent included - nor is a lambda the
    // operator blocked
    enabled: lambda != null && !nav.demo && !nav.blocked,
    watching: nav.section === 'change',
    refresh,
    onFinished: actions.finished,
    failed: t.change.readFailed,
  });

  // the order of the agent's options, for the marks on what it wrote
  const agentOrder = useMemo(
    () => optionsOf(agent.state?.offer).map((option) => option.name),
    [agent.state?.offer],
  );

  // the creation page says so in the router state
  const fresh = (location.state as { created?: boolean } | null)?.created === true;
  const [welcome, setWelcome] = useState(fresh);

  const featureControl = useMemo<FeatureControl | null>(
    () => (nav.open ? { info: nav.open, refresh, preview: actions.previewFeature, previewing: actions.previewing } : null),
    [nav.open, refresh, actions.previewFeature, actions.previewing],
  );

  const control = useMemo<Control | null>(() => {
    if (!lambda) {
      return null;
    }

    return {
      privateKey,
      lambda,
      summary,
      versions,
      features: features ?? EMPTY_FEATURES,
      busy: actions.busy,
      theme,
      refresh,
      deploy: actions.deploy,
      undeploy: actions.undeploy,
      edit: nav.edit,
      openContext: nav.openContext,
      agent,
      openData: nav.openData,
      startFeature: actions.startFeature,
      openFeature: nav.openFeature,
      putOnline: actions.putOnline,
      askAgent: nav.askAgent,
      feature: featureControl,
      simple,
    };
  }, [
    privateKey,
    lambda,
    summary,
    versions,
    features,
    actions.busy,
    theme,
    refresh,
    actions.deploy,
    actions.undeploy,
    nav.edit,
    nav.openContext,
    agent,
    nav.openData,
    actions.startFeature,
    nav.openFeature,
    actions.putOnline,
    nav.askAgent,
    featureControl,
    simple,
  ]);

  if (failure) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col items-start px-5 py-24">
        <div className="flex h-11 w-11 items-center justify-center bg-red-500/10 text-red-500">
          <IconAlert className="h-5 w-5" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">{said.nothingTitle}</h1>
        <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-400">{failure}</p>
        <button type="button" onClick={() => navigate('/editor/create')} className="btn-primary mt-8 px-5 py-2.5">
          {said.createNew}
        </button>
      </div>
    );
  }

  if (!control) {
    return (
      <div className="flex flex-1 items-center justify-center gap-2 text-sm text-slate-500">
        <IconSpinner />
        {said.loading}
      </div>
    );
  }

  /*
   * One centred column holding the sidebar and the section beside it, the
   * way a repository page is laid out, rather than two panes pinned to the
   * edges of a wide window. The page scrolls as a whole and the sidebar stays
   * where it is - except in the code, which is an editor and fills the height.
   */
  return (
    <SharedWordsContext.Provider value={t.shared}>
      <AgentOrderContext.Provider value={agentOrder}>
        <ControlContext.Provider value={control}>
          <div ref={nav.scroller} className={nav.code ? 'flex min-h-0 flex-1 flex-col' : 'min-h-0 flex-1 overflow-y-auto'}>
            <div className={`mx-auto flex w-full max-w-[max(80rem,90%)] flex-col md:flex-row md:gap-6 md:px-6 ${nav.code ? 'min-h-0 flex-1' : ''}`}>
              <EditorSidebar
                base={nav.base}
                section={nav.section}
                featureKey={nav.featureKey}
                featureView={nav.featureView}
                open={nav.open}
                source={source}
                view={view}
                demo={nav.demo}
                blocked={nav.blocked}
                databaseWanted={nav.databaseWanted}
                connectivityWanted={nav.connectivityWanted}
                missingSecrets={nav.missingSecrets}
                absent={nav.absent}
                unsaved={nav.unsaved}
                previewing={actions.previewing}
                scroller={nav.scroller}
                onGo={nav.go}
                onSwitch={nav.switchTo}
                onRename={() => actions.setRenaming(true)}
                onRemove={() => actions.setRemoving(true)}
                onPreview={actions.previewFeature}
                onPutOnline={actions.putOnline}
                onFeatureDialog={actions.setFeatureDialog}
                onStopPreview={actions.stopFeaturePreview}
                featurePath={nav.featurePath}
              />

              <main className={`flex min-w-0 flex-1 flex-col ${nav.code ? 'min-h-0' : ''}`}>
                <EditorBanners
                  base={nav.base}
                  section={nav.section}
                  featureKey={nav.featureKey}
                  demo={nav.demo}
                  blocked={nav.blocked}
                  welcome={welcome}
                  outside={nav.outside}
                  onDismissWelcome={() => setWelcome(false)}
                  onGo={nav.go}
                  onChooseView={choose}
                  featurePath={nav.featurePath}
                />

                <EditorSection
                  base={nav.base}
                  section={nav.section}
                  featureKey={nav.featureKey}
                  featureView={nav.featureView}
                  open={nav.open}
                  demo={nav.demo}
                  blocked={nav.blocked}
                  hidden={nav.hidden}
                  onDirty={nav.onDirty}
                  onFeatureDialog={actions.setFeatureDialog}
                  onGo={nav.go}
                />
              </main>
            </div>

            <EditorDialogs
              base={nav.base}
              lambdaUrl={lambdaUrl}
              open={nav.open}
              rejection={actions.rejection}
              onCloseRejection={() => actions.setRejection(null)}
              askingServices={actions.askingServices}
              onOpenAskingServices={() => actions.setAskingServices(true)}
              onCloseAskingServices={() => actions.setAskingServices(false)}
              creating={actions.creating}
              onCloseCreating={() => actions.setCreating(null)}
              onFeatureCreated={actions.onFeatureCreated}
              merging={actions.merging}
              onCloseMerging={() => actions.setMerging(null)}
              onFeatureMerged={actions.onFeatureMerged}
              featureDialog={actions.featureDialog}
              onFeatureDialog={actions.setFeatureDialog}
              onFeatureDeleted={actions.onFeatureDeleted}
              renaming={actions.renaming}
              onCloseRenaming={() => actions.setRenaming(false)}
              onRenamed={actions.onRenamed}
              removing={actions.removing}
              onCloseRemoving={() => actions.setRemoving(false)}
              onRemoveLambda={actions.removeLambda}
              onGo={nav.go}
            />
          </div>
        </ControlContext.Provider>
      </AgentOrderContext.Provider>
    </SharedWordsContext.Provider>
  );
}

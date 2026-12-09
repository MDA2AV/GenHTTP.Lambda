import type { ReactNode } from 'react';

import type { Feature } from '@genhttp-lambda/kit/api';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { AnalyticsTab } from '../control/analytics/AnalyticsTab';
import { ChangeTab } from '../control/change/ChangeTab';
import { CodeTab } from '../control/CodeTab';
import { ConnectivityTab } from '../control/ConnectivityTab';
import { useControl, type FeatureView } from '../control/context';
import { ContextTab } from '../control/ContextTab';
import { DataTab } from '../control/DataTab';
import { DeploymentsTab } from '../control/DeploymentsTab';
import { DomainTab } from '../control/DomainTab';
import { FeaturesTab } from '../control/FeaturesTab';
import { FeatureTab } from '../control/FeatureTab';
import { HistoryTab } from '../control/HistoryTab';
import { LogsTab } from '../control/LogsTab';
import { ShowcaseTab } from '../control/ShowcaseTab';
import { SimpleOverview } from '../control/SimpleOverview';
import { SourceTab } from '../control/SourceTab';
import { StatsTab } from '../control/StatsTab';
import { SummaryTab } from '../control/SummaryTab';
import { VersionsTab } from '../control/VersionsTab';
import { useEditorT } from '../i18n';
import type { SectionId } from './sections';
import type { FeatureDialogKind } from './useEditorActions';

interface FeatureRenderContext {
  open: Feature;
  onDirty: (dirty: boolean) => void;
  onFeatureDialog: (dialog: FeatureDialogKind) => void;
}

interface SectionRenderContext {
  demo: boolean;
  blocked: boolean;
  hidden: boolean;
  simple: boolean;
  onDirty: (dirty: boolean) => void;
  onRefresh: () => Promise<void>;
}

const FEATURE_VIEW_RENDERERS: Record<FeatureView, (ctx: FeatureRenderContext) => ReactNode> = {
  overview: ({ onFeatureDialog }) => (
    <FeatureTab onNotes={() => onFeatureDialog('notes')} onRebase={() => onFeatureDialog('base')} />
  ),
  code: ({ open, onDirty }) => <CodeTab key={open.key} onDirty={onDirty} />,
  docs: ({ open, onDirty }) => <ContextTab key={`${open.key}-docs`} area="docs" onDirty={onDirty} />,
  tests: ({ open, onDirty }) => <ContextTab key={`${open.key}-tests`} area="tests" onDirty={onDirty} />,
  database: ({ open }) => <DataTab key={`${open.key}-database`} kind="database" />,
  workspace: ({ open }) => <DataTab key={`${open.key}-workspace`} kind="workspace" />,
  secrets: ({ open }) => <DataTab key={`${open.key}-secrets`} kind="secrets" />,
  logs: ({ open }) => <LogsTab key={open.key} />,
};

const SECTION_RENDERERS: Record<SectionId, (ctx: SectionRenderContext) => ReactNode | null> = {
  overview: () => null,
  code: ({ onDirty }) => <CodeTab onDirty={onDirty} />,
  docs: ({ onDirty }) => <ContextTab key="docs" area="docs" onDirty={onDirty} />,
  tests: ({ onDirty }) => <ContextTab key="tests" area="tests" onDirty={onDirty} />,
  features: ({ demo }) => (!demo ? <FeaturesTab /> : null),
  change: ({ demo, blocked }) => (!demo && !blocked ? <ChangeTab /> : null),
  database: () => <DataTab key="database" kind="database" />,
  workspace: () => <DataTab key="workspace" kind="workspace" />,
  secrets: () => <DataTab key="secrets" kind="secrets" />,
  history: ({ simple }) => (simple ? <HistoryTab /> : null),
  versions: () => <VersionsTab />,
  deployments: () => <DeploymentsTab />,
  analytics: () => <AnalyticsTab />,
  stats: () => <StatsTab />,
  logs: () => <LogsTab />,
  showcase: ({ demo, blocked }) => (!demo && !blocked ? <ShowcaseTab /> : null),
  source: ({ demo, blocked, onRefresh }) => (!demo && !blocked ? <SourceTab onChanged={() => onRefresh().catch(() => undefined)} /> : null),
  domain: ({ hidden }) => (!hidden ? <DomainTab /> : null),
  connectivity: ({ demo, blocked }) => (!demo && !blocked ? <ConnectivityTab /> : null),
};

/**
 * Renders the active feature view or lambda section from declarative maps,
 * falling back to the appropriate overview when a section is unavailable.
 */
export function EditorSection({
  base,
  section,
  featureKey,
  featureView,
  open,
  demo,
  blocked,
  hidden,
  onDirty,
  onFeatureDialog,
  onGo,
}: {
  base: string;
  section: SectionId;
  featureKey: string | null;
  featureView: FeatureView;
  open: Feature | null | undefined;
  demo: boolean;
  blocked: boolean;
  hidden: boolean;
  onDirty: (dirty: boolean) => void;
  onFeatureDialog: (dialog: FeatureDialogKind) => void;
  onGo: (to: string) => boolean;
}) {
  const { simple, refresh } = useControl();
  const t = useEditorT();

  if (featureKey) {
    if (open === undefined) {
      return (
        <div className="flex items-center gap-2 px-4 py-10 text-sm text-slate-500 md:px-0">
          <IconSpinner /> {t.features.loading}
        </div>
      );
    }

    if (open === null) {
      return <FeatureMissing onBack={() => onGo(`${base}/features`)} onVersions={() => onGo(`${base}/versions`)} />;
    }

    return FEATURE_VIEW_RENDERERS[featureView]({ open, onDirty, onFeatureDialog });
  }

  return (
    SECTION_RENDERERS[section]({ demo, blocked, hidden, simple, onDirty, onRefresh: refresh })
    ?? (simple ? <SimpleOverview /> : <SummaryTab />)
  );
}

/** A feature link that no longer leads anywhere: merged, deleted, or never there. */
function FeatureMissing({ onBack, onVersions }: { onBack: () => void; onVersions: () => void }) {
  const t = useEditorT();
  const said = t.features;

  return (
    <div className="max-w-xl px-4 py-16 md:px-0">
      <h1 className="text-lg font-semibold">{said.missingTitle}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{said.missingText}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={onVersions} className="btn-primary !px-4 !py-1.5 text-[13px]">{t.frame.sections.versions}</button>
        <button type="button" onClick={onBack} className="btn-ghost !px-3 !py-1.5 text-[13px]">{said.all}</button>
      </div>
    </div>
  );
}

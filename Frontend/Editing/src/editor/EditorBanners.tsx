import { Link } from 'react-router-dom';

import { isActive } from '@genhttp-lambda/kit/api';
import { CopyField } from '@genhttp-lambda/kit/components/CopyField';
import { IconSpark, IconSpinner, IconViewFull } from '@genhttp-lambda/kit/components/Icons';
import { useInstallation } from '@genhttp-lambda/kit/installation';
import { useControl, type FeatureView } from '../control/context';
import type { View } from '../control/view';
import { useEditorT } from '../i18n';
import type { SectionId } from './sections';

/**
 * Status banners shown above the active editor section: demo notice,
 * operator block notice, newly-created link reminder, active agent change
 * banner, and the simple-view notice for full-only sections.
 */
export function EditorBanners({
  base,
  section,
  featureKey,
  demo,
  blocked,
  welcome,
  outside,
  onDismissWelcome,
  onGo,
  onChooseView,
  featurePath,
}: {
  base: string;
  section: SectionId;
  featureKey: string | null;
  demo: boolean;
  blocked: boolean;
  welcome: boolean;
  outside: boolean;
  onDismissWelcome: () => void;
  onGo: (to: string) => boolean;
  onChooseView: (view: View) => void;
  featurePath: (key: string, view?: FeatureView) => string;
}) {
  const { lambda, agent } = useControl();
  const installation = useInstallation();
  const t = useEditorT();
  const said = t.frame;

  const editorUrl = `${window.location.origin}${lambda.editorPath}`;
  const change = agent.state?.job;
  const changing = isActive(change);

  return (
    <>
      {demo && (
        <div className="mx-4 mt-6 border border-accent-500/30 bg-accent-500/5 px-4 py-3 text-sm md:mx-0">
          <p className="font-medium">{said.demoTitle}</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            {said.demo((text) => (
              <Link to={`/editor/create?from=${encodeURIComponent(lambda.publicKey)}`} className="text-accent-500 hover:underline">
                {text}
              </Link>
            ))}
          </p>
        </div>
      )}

      {blocked && (
        <div className="mx-4 mt-6 border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm md:mx-0">
          <p className="font-medium text-red-700 dark:text-red-400">{said.blockedTitle}</p>
          {lambda.blockReason && (
            <p className="mt-1 whitespace-pre-line break-words text-slate-700 dark:text-slate-300">
              {said.blockedReason(lambda.blockReason)}
            </p>
          )}
          {/* where the installation says whom to write to */}
          {installation?.contact && (
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              {said.blocked((text) => (
                <a href={`mailto:${installation.contact}?subject=${encodeURIComponent(lambda.publicKey)}`} className="text-accent-500 hover:underline">
                  {text}
                </a>
              ))}
            </p>
          )}
        </div>
      )}

      {welcome && !demo && !blocked && (
        <div className="mx-4 mt-6 border border-accent-500/30 bg-accent-500/5 px-4 py-3 md:mx-0">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium">{said.keep}</p>
            <button type="button" onClick={onDismissWelcome} className="text-xs text-slate-500 hover:underline">
              {said.gotIt}
            </button>
          </div>
          <div className="mt-2 max-w-xl">
            <CopyField value={editorUrl} tone="accent" />
          </div>
        </div>
      )}

      {changing && section !== 'change' && change && (
        <div className="mx-4 mt-6 flex items-center gap-3 border border-accent-500/30 bg-accent-500/5 px-4 py-2.5 text-sm md:mx-0">
          {change.state === 'running'
            ? <IconSpinner className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400" />
            : <IconSpark className="h-4 w-4 shrink-0 text-accent-500 dark:text-accent-400" />}
          <p className="min-w-0 flex-1 truncate">
            <span className="font-medium">{change.state === 'running' ? said.changing : said.waiting}</span>
            <span className="text-slate-500"> - {change.prompt}</span>
          </p>
          <Link
            to={`${base}/change`}
            onClick={(event) => { event.preventDefault(); onGo(`${base}/change`); }}
            className="shrink-0 text-[13px] font-medium text-accent-500 hover:underline dark:text-accent-400"
          >
            {said.follow}
          </Link>
        </div>
      )}

      {outside && (
        <div className="mx-4 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-ink-800 dark:bg-ink-900 md:mx-0">
          <IconViewFull className="h-4 w-4 shrink-0 text-slate-400" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">{t.simple.outsideTitle}</p>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">{t.simple.outsideText}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onGo(featureKey ? featurePath(featureKey) : base)} className="btn-ghost !px-3 !py-1.5 text-[13px]">
              {t.simple.back}
            </button>
            <button type="button" onClick={() => onChooseView('full')} className="btn-primary !px-4 !py-1.5 text-[13px]">
              {t.simple.toFull}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

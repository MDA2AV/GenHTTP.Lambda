import { useState } from 'react';
import { Link } from 'react-router-dom';

import { absoluteAddress } from '@genhttp-lambda/kit/address';
import type { ChangeJob, Feature } from '@genhttp-lambda/kit/api';
import { RunBlockers, RunOutcome, type Tone } from '@genhttp-lambda/kit/components/AgentRun';
import type { AgentChoiceState } from '@genhttp-lambda/kit/components/AgentChoice';
import { IconDraft, IconExternal, IconPlay, IconSpark, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useLanguage, useT } from '@genhttp-lambda/kit/i18n';
import { Reply } from '@genhttp-lambda/kit/workspace/Reply';
import { useEditorT } from '../../i18n';
import type { Control } from '../context';
import { verdict } from './verdict';
import type { Words } from './words';

/**
 * How a change ended - its verdict, what the agent said, and what to do
 * next: try the draft and put it online, deploy the version, open the app,
 * undo, go on where it stopped, or ask again.
 */
export function Outcome({ control, job, choice, onAgain }: { control: Control; job: ChangeJob; choice: AgentChoiceState; onAgain: () => void }) {
  const t = useEditorT();
  const kit = useT();
  const language = useLanguage();
  const { simple } = control;
  const [going, setGoing] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  // the simple view says what happened to the change, not which version it became
  const said: Words = simple ? { ...t.change, results: { ...t.change.results, ...t.simple.results } } : t.change;
  const { lambda, busy } = control;
  const result = job.result;

  // the feature it left the change in, as it is now: merged or deleted since,
  // there is nothing left to open
  const left: Feature | undefined = result?.feature ? control.features.find((f) => f.key === result.feature) : undefined;
  const name = left?.name ?? result?.featureName ?? null;

  // the name it was given, or - never said - the start of its key
  const judged = verdict(job, lambda.activeVersion, result?.feature ? name ?? result.feature.slice(0, 8) : null, said);

  // the draft it left is gone since - put online, or discarded - so there is
  // nothing left to try, and what the verdict says about it is history
  const gone = result?.feature != null && !left && result.version == null && (result.ok || job.state === 'cancelled');
  const { tone, headline, notes } = gone ? { ...judged, tone: 'quiet' as Tone, notes: [t.features.missingText] } : judged;

  const version = result?.version ?? undefined;
  const online = result?.online ?? undefined;
  const before = result?.before ?? job.before ?? undefined;

  // what is offered depends on how things are now, not on how the change
  // left them: once the owner has put the old version back, there is nothing
  // left to undo
  const live = online != null && lambda.activeVersion === online;
  const deployable = version != null && online == null && result?.compiles !== false && lambda.activeVersion !== version;
  const undoable = live && before != null && before !== online;
  const cut = result?.reason === 'timeout' || result?.reason === 'turns';
  const retry = !cut && !result?.answered && !result?.asked && (!result?.ok || (version == null && !left && !gone && result.online == null));

  // going on where it stopped: what it waited for is there now, or it ran out
  // of time - on what the box offers now, with the password where it needs one
  const goOn = async () => {
    if (going || !choice.ready) return;

    setGoing(true);

    const refused = await control.agent.start({
      continues: job.id,
      deploy: job.deploy,
      view: simple ? 'simple' : 'full',
      ...choice.request,
      language,
      feature: left?.key,
    });

    setProblem(refused);
    setGoing(false);
  };

  const words = simple ? kit.workspace.results : said;

  return (
    <>
    <RunOutcome
      tone={tone}
      headline={headline}
      notes={notes}
      summary={result?.asked && result.question ? <Reply text={result.question} /> : result?.summary ? <Reply text={result.summary} /> : null}
      detail={result?.detail}
      detailLabel={said.log}
    >
          {cut && (
            <button type="button" onClick={() => void goOn()} disabled={going || !choice.ready} title={said.goOnTitle} className="btn-primary !px-4 !py-1.5 text-[13px]">
              {going && <IconSpinner className="h-3.5 w-3.5" />}
              {said.goOn}
            </button>
          )}

          {/* left as a draft: try it, and put it online from here once it is right */}
          {left?.online && (
            <a href={absoluteAddress(left.previewPath)} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-1.5 text-[13px]">
              <IconExternal className="h-3.5 w-3.5" />
              {said.openPreview}
            </a>
          )}

          {left && result?.compiles !== false && (
            <button type="button" onClick={() => control.putOnline(left.key)} className="btn-ghost !px-3 !py-1.5 text-[13px]" title={t.features.mergeTitleShort}>
              <IconPlay className="h-3.5 w-3.5" />
              {t.features.mergeButton}
            </button>
          )}

          {left && (
            <button type="button" onClick={() => control.openFeature(left.key)} className={`${left.online ? 'btn-ghost !px-3' : 'btn-primary !px-4'} !py-1.5 text-[13px]`}>
              <IconDraft className="h-3.5 w-3.5" />
              {said.openFeature}
            </button>
          )}

          {deployable && (
            <button type="button" onClick={() => control.deploy(version)} disabled={busy !== null} className="btn-primary !px-4 !py-1.5 text-[13px]">
              {busy === 'deploy' ? <IconSpinner className="h-3.5 w-3.5" /> : <IconPlay className="h-3.5 w-3.5" />}
              {simple ? t.simple.deploy : said.deploy(version!)}
            </button>
          )}

          {live && (
            <a href={absoluteAddress(lambda.address)} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-1.5 text-[13px]">
              <IconExternal className="h-3.5 w-3.5" />
              {said.open}
            </a>
          )}

          {version != null && !simple && (
            <Link to={`/editor/${control.privateKey}/versions?version=${version}`} className="btn-ghost !px-3 !py-1.5 text-[13px]">
              {said.seeChanges}
            </Link>
          )}

          {undoable && (
            <button
              type="button"
              onClick={() => control.deploy(before)}
              disabled={busy !== null}
              title={simple ? t.simple.undoTitle : said.undoTitle}
              className="btn-ghost !px-3 !py-1.5 text-[13px]"
            >
              {simple ? t.simple.undo : said.undo(before!)}
            </button>
          )}

          {retry && (
            <button type="button" onClick={onAgain} className="btn-ghost !px-3 !py-1.5 text-[13px]">
              {said.again}
            </button>
          )}
    </RunOutcome>

    {result?.waitsFor && result.waitsFor.length > 0 && (
      <RunBlockers blockers={result.waitsFor} words={words.waitsFor}>
        <button type="button" onClick={() => void goOn()} disabled={going || !choice.ready} title={said.goOnTitle} className="btn-ghost !px-3 !py-1.5 text-[13px]">
          {said.goOn}
        </button>
      </RunBlockers>
    )}

    {(result?.created?.length ?? 0) > 0 && (
      <ul className="flex flex-wrap gap-2 border-t border-slate-200 px-4 py-2.5 dark:border-ink-800">
        {result!.created!.map((name) => {
          const made = result?.apps?.find((app) => app.publicKey === name);

          return (
            <li key={name} className="inline-flex items-center gap-1.5 rounded-full bg-accent-500/10 px-2.5 py-0.5 text-xs font-medium text-accent-700 dark:text-accent-400">
              <IconSpark className="h-3 w-3" />
              {made?.editorUrl ? (
                <a href={made.editorUrl} target="_blank" rel="noreferrer" className="underline">
                  {words.created(name)}
                </a>
              ) : (
                words.created(name)
              )}
            </li>
          );
        })}
      </ul>
    )}

    {problem && <p className="border-t border-slate-200 px-4 py-2 text-sm text-red-500 dark:border-ink-800">{problem}</p>}
    </>
  );
}

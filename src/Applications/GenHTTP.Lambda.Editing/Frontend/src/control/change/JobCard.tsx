import { useEffect, useState } from 'react';

import { isActive, type ChangeJob } from '@genhttp-lambda/kit/api';
import { FileList, RunFiles, RunHeader, RunProgress } from '@genhttp-lambda/kit/components/AgentRun';
import { useChoiceLabel, type AgentChoiceState } from '@genhttp-lambda/kit/components/AgentChoice';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconSpinner, IconStop } from '@genhttp-lambda/kit/components/Icons';
import { useT } from '@genhttp-lambda/kit/i18n';
import { span } from '@genhttp-lambda/kit/ui/format';
import { useShared } from '@genhttp-lambda/kit/ui/words';
import { useProgressWords } from '@genhttp-lambda/kit/workspace/Turns';
import { useEditorT } from '../../i18n';
import type { Control } from '../context';
import { Outcome } from './Outcome';
import { StepText, Timeline } from './Steps';

/** One change: what was asked, where it has got to or how it ended, and everything the agent did on the way. */
export function JobCard({ control, job, choice, onAgain }: { control: Control; job: ChangeJob; choice: AgentChoiceState; onAgain: () => void }) {
  const said = useEditorT().change;
  const kit = useT();
  const shared = useShared();
  const ranOn = useChoiceLabel();
  const running = isActive(job);
  const offer = control.agent.state?.offer;
  const ran = ranOn(offer, job.options ?? { ...(job.model ? { model: job.model } : {}), ...(job.effort ? { effort: job.effort } : {}) });
  const given = job.feature ? control.features.find((f) => f.key === job.feature) : undefined;
  const [stopping, setStopping] = useState(false);
  const [halting, setHalting] = useState(false);
  const [stopError, setStopError] = useState<string | null>(null);

  // a container is killed a moment after it is asked to be, so the button
  // says it is stopping until the change says it has stopped
  useEffect(() => {
    if (!running) {
      setHalting(false);
    }
  }, [running]);

  return (
    <article className="surface" aria-busy={running}>
      <RunHeader
        label={said.asked}
        prompt={job.prompt}
        meta={
          <>
            {given && `${said.inFeature(given.name)} · `}
            {job.deploy ? said.goesOnline : said.review}
            {ran && ` · ${ran}`}
            {!running && job.seconds > 0 && ` · ${said.took(span(job.seconds, shared))}`}
          </>
        }
        action={
          running && offer?.cancels !== false && (
            <button type="button" onClick={() => setStopping(true)} disabled={halting} className="btn-danger !px-3 !py-1.5 text-[13px]">
              {halting ? <IconSpinner className="h-3.5 w-3.5" /> : <IconStop className="h-3.5 w-3.5" />}
              {halting ? said.stopping : said.stop}
            </button>
          )
        }
      />

      {(job.attachments?.length ?? 0) > 0 && (
        <div className="border-b border-slate-200 px-4 py-2.5 dark:border-ink-800">
          <FileList files={job.attachments ?? []} download={kit.workspace.files.save} />
        </div>
      )}

      {running ? <Progress control={control} job={job} /> : <Outcome control={control} job={job} choice={choice} onAgain={onAgain} />}

      <RunFiles files={job.files ?? []} label={kit.workspace.files.forYou} download={kit.workspace.files.save} />

      {job.steps.some((step) => !control.simple || step.kind === 'say') && <Timeline job={job} running={running} simple={control.simple} />}

      <Dialog
        title={said.stopTitle}
        open={stopping}
        onClose={() => setStopping(false)}
        footer={
          <>
            <button type="button" onClick={() => setStopping(false)} className="btn-ghost">
              {said.keepGoing}
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={async () => {
                setStopping(false);
                setHalting(true);

                const refused = await control.agent.stop();

                setStopError(refused);

                if (refused) {
                  setHalting(false);
                }
              }}
            >
              {said.stopIt}
            </button>
          </>
        }
      >
        <p className="text-slate-600 dark:text-slate-400">{said.stopText}</p>
      </Dialog>

      {stopError && <p className="border-t border-slate-200 px-4 py-2 text-sm text-red-500 dark:border-ink-800">{stopError}</p>}
    </article>
  );
}

/** Where a running change has got to: in the queue, or at work, and for how long. */
function Progress({ control, job }: { control: Control; job: ChangeJob }) {
  const said = useEditorT().change;

  // the step it is on, when it is on one; what it said last is already on
  // the screen, underneath
  const pending = [...job.steps].reverse().find((step) => step.kind !== 'say');
  const doing = pending && !pending.done && !control.simple ? <StepText step={pending} said={said} /> : said.working;
  const waits = useProgressWords();

  return <RunProgress run={job} received={control.agent.received} doing={doing} words={{ ...waits, queued: said.queued, starting: said.starting, leaveOpen: said.leaveOpen }} />;
}

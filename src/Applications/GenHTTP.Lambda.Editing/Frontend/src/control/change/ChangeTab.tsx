import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

import { isActive } from '@genhttp-lambda/kit/api';
import { useAgentChoice } from '@genhttp-lambda/kit/components/AgentChoice';
import { IconAlert, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { Section } from '@genhttp-lambda/kit/ui/ui';
import { useEditorT } from '../../i18n';
import { useControl } from '../context';
import { ChangeBox } from './ChangeBox';
import { HowItWorks } from './HowItWorks';
import { JobCard } from './JobCard';
import { OwnAgent } from './OwnAgent';
import { useDraft } from './useDraft';

/**
 * Asking the agent of this installation for a change.
 *
 * Built like a conversation with somebody who does the work while you watch:
 * what you asked for at the top, what it is doing underneath as it does it,
 * and how it ended with what to do next - look at the difference, open it,
 * or put the version before back. Then the box again, for the next thing.
 *
 * The change itself is followed by the frame (control/agent.ts), so this only
 * draws it: leaving the section does not stop anything, and coming back finds
 * it where it got to.
 *
 * The agent works in a feature - a draft, to the owner: a new one, or one
 * the owner picks to go on with - so what it does is tried at the feature's
 * own address before any visitor sees it. Told to put it online, it merges
 * the feature into the next version once it works and deploys that; told
 * not to, it leaves the draft for the owner to try and put online from here.
 */
export function ChangeTab() {
  const control = useControl();
  const t = useEditorT();
  const said = t.change;
  const heading = t.frame.sections.change;

  const { agent } = control;
  const state = agent.state;
  const job = state?.job ?? null;
  const running = isActive(job);

  // what the box asks with, which going on from a change asks with as well
  const choice = useAgentChoice(state?.offer);

  const [prompt, setPrompt] = useDraft(control.lambda.publicKey);
  const composer = useRef<HTMLTextAreaElement>(null);

  // a feature asked for by the link - "ask the agent" on a feature - or the
  // one the last change left open, which is what a next request builds on
  const [params, setParams] = useSearchParams();
  const open = (key?: string | null) => (key && control.features.some((f) => f.key === key) ? key : null);
  const target = open(params.get('feature')) ?? open(job?.result?.feature) ?? null;

  // a request the link suggests - bringing a draft up to date - goes into the
  // box once, to be sent or changed; a reload does not put it back
  const suggested = params.get('ask');

  useEffect(() => {
    if (!suggested) {
      return;
    }

    setPrompt(suggested);
    setParams((was) => {
      const next = new URLSearchParams(was);
      next.delete('ask');
      return next;
    }, { replace: true });

    window.requestAnimationFrame(() => composer.current?.focus());
  }, [suggested, setPrompt, setParams]);

  // looking at the section is looking at how the last change ended
  const { seen } = agent;

  useEffect(() => {
    seen();
  }, [seen, job?.state]);

  if (!state) {
    return (
      <Section title={heading} hint={said.hint}>
        {agent.failure ? (
          <p className="flex items-center gap-2 py-10 text-sm text-red-500">
            <IconAlert className="h-4 w-4" /> {agent.failure}
          </p>
        ) : (
          <div className="flex items-center gap-2 py-10 text-sm text-slate-500">
            <IconSpinner /> {said.reading}
          </div>
        )}
      </Section>
    );
  }

  if (!state.available) {
    return (
      <Section title={heading}>
        <div className="max-w-2xl">
          <OwnAgent control={control} alone />
        </div>
      </Section>
    );
  }

  /** Puts words into the box and the cursor at their end, to ask again or build on them. */
  const prefill = (text: string) => {
    setPrompt(text);

    window.requestAnimationFrame(() => {
      const field = composer.current;

      if (field) {
        field.focus();
        field.setSelectionRange(text.length, text.length);
        field.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  };

  return (
    <Section title={heading} hint={said.hint}>
      <div className="max-w-3xl space-y-6">
        {job && <JobCard control={control} job={job} choice={choice} onAgain={() => prefill(job.prompt)} />}

        {!running && (
          <ChangeBox
            key={target ?? 'new'}
            control={control}
            state={state}
            prompt={prompt}
            onPrompt={setPrompt}
            field={composer}
            next={job != null}
            target={target}
            answering={job?.result?.asked ? job : null}
            choice={choice}
          />
        )}

        {!job && <HowItWorks />}

        <OwnAgent control={control} />
      </div>
    </Section>
  );
}

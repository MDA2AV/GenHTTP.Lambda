import { useState, type RefObject } from 'react';

import { AttachedFiles } from '@genhttp-lambda/kit/agent/AttachedFiles';
import { useAllowanceReset } from '@genhttp-lambda/kit/agent/useAllowanceReset';
import { usePromptComposer } from '@genhttp-lambda/kit/agent/usePromptComposer';
import { useRememberedOnline } from '@genhttp-lambda/kit/agent/useRememberedOnline';
import type { AgentState, ChangeJob } from '@genhttp-lambda/kit/api';
import { AgentChoice, type AgentChoiceState } from '@genhttp-lambda/kit/components/AgentChoice';
import { IconAlert, IconDraft, IconPaperclip, IconSpark, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useAttachments } from '@genhttp-lambda/kit/components/useAttachments';
import { useLanguage, useT } from '@genhttp-lambda/kit/i18n';
import { bytes } from '@genhttp-lambda/kit/ui/format';
import { Switch } from '@genhttp-lambda/kit/ui/ui';
import { useEditorT } from '../../i18n';
import type { Control } from '../context';

/**
 * The box a change is asked for in: what to change, in which draft, whether
 * it goes online once it works, and on what the agent makes it.
 *
 * A form rather than a chat - Enter is a new line, and Ctrl or ⌘ + Enter
 * sends, as the hint beside the button says. Growing with what is typed and
 * taking files pasted, dropped or picked is what every box for the agent does
 * (the kit's agent/usePromptComposer); this is how the editor draws it.
 */
export function ChangeBox({
  control,
  state,
  prompt,
  onPrompt,
  field,
  next,
  target,
  answering,
  choice,
}: {
  control: Control;
  state: AgentState;
  prompt: string;
  onPrompt: (text: string) => void;
  field: RefObject<HTMLTextAreaElement>;
  /** Whether this follows a change, which changes what the box asks. */
  next: boolean;
  /** The feature to go on with, as the page suggests it; a new one when null. */
  target: string | null;
  /** The change whose question the next message answers, where the last one asked. */
  answering: ChangeJob | null;
  choice: AgentChoiceState;
}) {
  const t = useEditorT();
  const kit = useT();
  const said = t.change;
  const plain = t.simple;
  const language = useLanguage();
  const attachments = useAttachments(state.offer.attachments, kit.workspace.files);
  const reset = useAllowanceReset();

  const [online, toggleOnline] = useRememberedOnline();
  const [picked, setWhere] = useState<string>(target ?? '');

  const { features } = control;

  // merged or deleted since it was picked: a new one, then
  const where = features.some((f) => f.key === picked) ? picked : '';
  const limit = control.summary?.limits.features ?? Infinity;
  const full = features.length >= limit;
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const spent = state.left <= 0;
  const wanted = prompt.trim();
  const room = where !== '' || !full;
  const ready = wanted.length >= 3 && !sending && !spent && room && choice.ready && !attachments.uploading;

  async function send() {
    if (!ready) {
      return;
    }

    setSending(true);
    setError(null);

    const refused = await control.agent.start({
      prompt: wanted,
      deploy: online,
      ...choice.request,
      language,
      feature: where || undefined,
      view: control.simple ? 'simple' : 'full',
      attachments: attachments.ids.length > 0 ? attachments.ids : undefined,
      continues: answering?.id,
    });

    setSending(false);

    if (refused) {
      setError(refused);
    } else {
      onPrompt('');
      attachments.clear();
    }
  }

  const composer = usePromptComposer({
    value: prompt,
    attachments,
    onSend: () => void send(),
    sendsWith: 'mod-enter',
    disabled: sending,
    tallest: 320,
    field,
  });

  const { policy } = composer;

  const problems = (control.summary?.recentProblems.length ?? 0) > 0;
  const ideas = problems ? [said.fixLog, ...said.ideas] : said.ideas;

  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <label htmlFor="change-prompt" className="block text-[15px] font-medium">
          {answering ? said.answering : next ? said.placeholderNext : said.label}
        </label>

        {/* where it works: a draft of its own, or one to go on with - which
            is only a question once there is one to go on with */}
        {features.length > 0 && (
          <label className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-400" title={said.whereTitle}>
            <IconDraft className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            {said.where}
            <select
              value={where}
              onChange={(event) => setWhere(event.target.value)}
              className="max-w-[14rem] truncate rounded border border-slate-200 bg-transparent px-1.5 py-0.5 text-[13px] dark:border-ink-800"
            >
              <option value="" disabled={full}>{said.newFeature}</option>
              {features.map((feature) => (
                <option key={feature.key} value={feature.key}>{feature.name}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div
        {...composer.drop}
        className="surface focus-within:border-accent-500 focus-within:ring-1 focus-within:ring-accent-500 dark:focus-within:border-accent-400 dark:focus-within:ring-accent-400"
      >
        <AttachedFiles attachments={attachments} className="px-3 pt-3" />

        <textarea
          {...composer.textarea}
          id="change-prompt"
          value={prompt}
          onChange={(event) => onPrompt(event.target.value)}
          rows={3}
          disabled={sending}
          placeholder={answering ? said.placeholderAnswer : said.placeholder}
          className="block min-h-[5.5rem] w-full resize-none bg-transparent px-4 py-3 text-[15px] leading-relaxed outline-none placeholder:text-slate-400 disabled:opacity-60 dark:placeholder:text-slate-600"
        />

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 px-3 py-2 dark:border-ink-800">
          <div className="flex items-center gap-2" title={control.simple ? (online ? plain.askOnline : plain.askDraft) : online ? said.goOnlineOn : said.goOnlineOff}>
            <Switch on={online} onToggle={toggleOnline} labelledBy="change-online" />
            <span id="change-online" className="text-[13px] text-slate-600 dark:text-slate-400">
              {said.goOnline}
            </span>
          </div>

          {policy && (
            <>
              {composer.picker}
              <button
                type="button"
                onClick={composer.pick}
                disabled={sending || composer.full}
                title={kit.workspace.files.attachHint(policy.maxCount, bytes(policy.maxBytes))}
                className="flex items-center gap-1.5 text-[13px] text-slate-600 hover:text-slate-900 disabled:opacity-40 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <IconPaperclip className="h-4 w-4" />
                {kit.workspace.files.attach}
              </button>
            </>
          )}

          <AgentChoice choice={choice} className="text-slate-600 dark:text-slate-400" />

          <span className="ml-auto flex items-center gap-3">
            <Allowance state={state} />
            <span className="hidden text-xs text-slate-400 lg:inline">{mac ? '⌘ Enter' : 'Ctrl + Enter'}</span>
          </span>

          <button type="button" onClick={send} disabled={!ready} className="btn-primary !px-4 !py-1.5 text-[13px]">
            {sending ? <IconSpinner className="h-3.5 w-3.5" /> : <IconSpark className="h-3.5 w-3.5" />}
            {sending ? said.sending : said.send}
          </button>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {control.simple ? (online ? plain.askOnline : plain.askDraft) : online ? said.goOnlineOn : said.goOnlineOff}
        {choice.guarded && ` ${said.unlimited}`}
      </p>

      {attachments.problem && <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">{attachments.problem}</p>}

      {!room && (
        <p className="mt-3 text-sm text-amber-600 dark:text-amber-400">{said.full(limit)}</p>
      )}

      {spent && <p className="mt-3 text-sm text-amber-600 dark:text-amber-400">{said.noneLeft(reset)}</p>}

      {error && (
        <p className="mt-3 flex items-start gap-2 text-sm text-red-500">
          <IconAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      {wanted === '' && !spent && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => {
                onPrompt(idea);
                field.current?.focus();
              }}
              className="rounded-full border border-slate-200 px-3 py-1 text-[13px] text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-ink-800 dark:text-slate-400 dark:hover:border-ink-700 dark:hover:text-slate-200"
            >
              {idea}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** How many more the owner may ask for today, beside the button that spends one. */
function Allowance({ state }: { state: AgentState }) {
  const said = useEditorT().change;

  return (
    <span
      title={said.leftTitle}
      className={`text-xs tabular-nums ${state.left === 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500'}`}
    >
      {said.left(state.left, state.perDay)}
    </span>
  );
}

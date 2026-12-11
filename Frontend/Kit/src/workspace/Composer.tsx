import type { ReactNode, RefObject } from 'react';

import { AttachedFiles } from '../agent/AttachedFiles';
import { usePromptComposer } from '../agent/usePromptComposer';
import { IconAlert, IconArrowUp, IconPaperclip, IconSpinner, IconStop } from '../components/Icons';
import type { Attachments } from '../components/useAttachments';
import { useT } from '../i18n';
import { bytes } from '../ui/format';

/**
 * The box a message is typed into, at the foot of a conversation - or in the
 * middle of the page, before there is one.
 *
 * Enter sends and Shift + Enter starts a new line, as in every chat people
 * know; on a phone, whose keyboard has no Shift worth the name, Enter is a new
 * line and the button sends. It grows with what is typed, up to a point - all
 * of which, and taking files, is what every box for the agent does
 * (agent/usePromptComposer); this is how the chat draws it.
 *
 * Where the agent takes files, a paper clip picks them - pasting or dropping
 * one works as well - and they are shown above what is typed until sent.
 * Where it takes none there is no paper clip, rather than one that refuses.
 * In the large box the clip and the button sit in a bar under the words, each
 * saying what it does, so the words start at the edge of the box; at the foot
 * of a conversation they frame a single line as icons.
 */
export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  placeholder,
  ready,
  busy = false,
  running = false,
  stopping = false,
  disabled = false,
  large = false,
  field,
  footer,
  label,
  attachments,
}: {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
  /** Stops what the agent is doing; offered in place of sending while it works. */
  onStop?: () => void;
  placeholder: string;
  /** Whether what is in the box can be sent. */
  ready: boolean;
  /** Sending: the box keeps what it has until it was taken. */
  busy?: boolean;
  /** The agent is working on the last message. */
  running?: boolean;
  stopping?: boolean;
  disabled?: boolean;
  /** The first box of a page, before anything was said: taller, with larger words. */
  large?: boolean;
  field?: RefObject<HTMLTextAreaElement>;
  /** What goes under the box: switches, the allowance. */
  footer?: ReactNode;
  /** What the box is, for whoever cannot see the placeholder. */
  label: string;
  /** The files the message goes with, where the agent takes any. */
  attachments?: Attachments | null;
}) {
  const said = useT().workspace;

  const composer = usePromptComposer({
    value,
    attachments,
    onSend: () => {
      if (ready && !running) {
        onSend();
      }
    },
    disabled,
    tallest: large ? 320 : 240,
    field,
  });

  const { policy, full, dragging } = composer;

  const clip = policy && (
    <>
      {composer.picker}
      <button
        type="button"
        onClick={composer.pick}
        disabled={disabled || full}
        aria-label={large ? undefined : said.files.attach}
        title={said.files.attachHint(policy.maxCount, bytes(policy.maxBytes))}
        className={`flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg text-grey-700 transition hover:bg-grey-200/70 hover:text-grey-900 disabled:opacity-40 dark:text-grey-400 dark:hover:bg-ink-800 dark:hover:text-grey-100 ${
          large ? 'px-2.5 text-sm font-medium' : 'w-9'
        }`}
      >
        <IconPaperclip className="h-[18px] w-[18px]" />
        {large && said.files.attach}
      </button>
    </>
  );

  const words = (
    <textarea
      {...composer.textarea}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={large ? 2 : 1}
      disabled={disabled}
      aria-label={label}
      placeholder={placeholder}
      className={`block w-full resize-none bg-transparent outline-none placeholder:text-grey-500 focus-visible:outline-none disabled:cursor-not-allowed ${
        large ? 'min-h-[6rem] px-5 py-4 text-lg leading-relaxed' : 'min-h-[2.5rem] px-3 py-2 text-[15px] leading-relaxed'
      }`}
    />
  );

  const send =
    running && onStop ? (
      <button
        type="button"
        onClick={onStop}
        disabled={stopping}
        aria-label={stopping ? said.stopping : said.stop}
        title={stopping ? said.stopping : said.stop}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-grey-800 text-white transition hover:bg-grey-900 disabled:opacity-50 dark:bg-grey-200 dark:text-ink-950 dark:hover:bg-white"
      >
        {stopping ? <IconSpinner className="h-4 w-4" /> : <IconStop className="h-3.5 w-3.5" />}
      </button>
    ) : (
      <button
        type="button"
        onClick={onSend}
        disabled={!ready || running || disabled}
        aria-label={large ? undefined : said.send}
        title={large ? undefined : said.send}
        className={`btn-send h-9 shrink-0 ${large ? 'gap-2 px-4 text-sm font-semibold' : 'w-9'}`}
      >
        {large && said.send}
        {busy ? <IconSpinner className="h-4 w-4" /> : <IconArrowUp className="h-4 w-4" />}
      </button>
    );

  return (
    <div>
      <div
        {...composer.drop}
        className={`studio-object overflow-hidden rounded-xl bg-white transition-colors focus-within:border-accent-500 dark:bg-ink-900 dark:focus-within:border-accent-400 ${
          large ? '' : 'p-2'
        } ${disabled ? 'opacity-60' : ''} ${dragging ? '!border-accent-500 dark:!border-accent-400' : ''}`}
      >
        <AttachedFiles attachments={attachments} className={large ? 'px-4 pt-4' : 'px-1 pb-2 pt-1'} />

        {large ? (
          // the first box of a page: what is typed spans the box, the paper
          // clip and the button wait in a bar below it - nothing beside the
          // words pushes them in
          <>
            {words}
            <div className="flex items-center justify-between gap-2 border-t border-grey-200 bg-grey-100 px-3 py-2.5 dark:border-ink-800 dark:bg-ink-850">
              <div className="flex items-center">{clip}</div>
              {send}
            </div>
          </>
        ) : (
          // at the foot of a conversation, one line as in any chat
          <div className="flex items-end gap-2">
            {clip && <div className="mb-0.5 flex">{clip}</div>}
            {words}
            <div className="mb-0.5 flex">{send}</div>
          </div>
        )}
      </div>

      {attachments?.problem && (
        <p className="mt-2 flex items-start gap-1.5 px-1 text-xs text-amber-700 dark:text-amber-400">
          <IconAlert className="mt-px h-3.5 w-3.5 shrink-0" />
          {attachments.problem}
        </p>
      )}

      {footer && <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 px-1 text-xs text-grey-700 dark:text-grey-400">{footer}</div>}
    </div>
  );
}
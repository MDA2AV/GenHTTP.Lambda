import { useEffect, useLayoutEffect, useRef, useState, type ClipboardEvent, type DragEvent, type KeyboardEvent, type ReactNode, type RefObject } from 'react';

import type { Attachments } from '../components/useAttachments';

/** Measured before it is drawn in a browser; a page rendered on the server has nothing to measure. */
const useMeasure = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** The longest message the agent is asked with, in characters. */
const LONGEST = 2000;

/**
 * What every box a message to the agent is typed into does, whatever it
 * looks like - the workspace's chat box (`workspace/Composer`) and the
 * editor's Change section each draw their own around it:
 *
 * - it grows with what is typed, up to a point, and scrolls after that;
 * - the keys send: Enter as in every chat people know, Shift + Enter for a
 *   new line and the button on a phone, whose keyboard has no Shift worth
 *   the name - or, in a form whose Enter is a new line, Ctrl or ⌘ + Enter;
 * - where the agent takes files, a picture pasted goes with the message -
 *   but what comes with text as well (a copy out of a spreadsheet carries a
 *   picture of itself) is pasted as text - and so do files dropped on the
 *   box or picked with the hidden picker, which the box opens with `pick`.
 *
 * Whether what is typed can be sent is the page's to say: `onSend` is called
 * whenever the keys that send are pressed.
 */
export function usePromptComposer({
  value,
  attachments,
  onSend,
  sendsWith = 'enter',
  disabled = false,
  tallest,
  field,
}: {
  value: string;
  /** The files the message goes with, where the agent takes any. */
  attachments?: Attachments | null;
  onSend: () => void;
  sendsWith?: 'enter' | 'mod-enter';
  /** Takes no files while it is. */
  disabled?: boolean;
  /** How tall the box grows, in pixels, before what is in it scrolls. */
  tallest: number;
  /** The page's own handle on the box, to put the cursor in it; one of its own otherwise. */
  field?: RefObject<HTMLTextAreaElement>;
}) {
  const own = useRef<HTMLTextAreaElement>(null);
  const box = field ?? own;
  const picker = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const policy = attachments?.policy ?? null;
  const full = policy != null && attachments != null && attachments.files.length >= policy.maxCount;

  const take = (files: FileList | null | undefined) => {
    if (attachments && files && files.length > 0) {
      attachments.add([...files]);
    }
  };

  useMeasure(() => {
    const area = box.current;

    if (area) {
      area.style.height = 'auto';
      area.style.height = `${Math.min(area.scrollHeight, tallest)}px`;
    }
  }, [value, box, tallest]);

  // a phone's keyboard sends with its button; Enter there is a new line
  const coarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

  const textarea = {
    ref: box,
    maxLength: LONGEST,
    onPaste: (event: ClipboardEvent<HTMLTextAreaElement>) => {
      if (policy && event.clipboardData.files.length > 0 && !event.clipboardData.types.includes('text/plain')) {
        event.preventDefault();
        take(event.clipboardData.files);
      }
    },
    onKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key !== 'Enter' || event.nativeEvent.isComposing) {
        return;
      }

      const sends = sendsWith === 'mod-enter' ? event.metaKey || event.ctrlKey : !event.shiftKey && !coarse;

      if (sends) {
        event.preventDefault();
        onSend();
      }
    },
  };

  const drop = {
    onDragOver: (event: DragEvent<HTMLElement>) => {
      if (policy && !disabled && event.dataTransfer.types.includes('Files')) {
        event.preventDefault();
        setDragging(true);
      }
    },
    onDragLeave: () => setDragging(false),
    onDrop: (event: DragEvent<HTMLElement>) => {
      setDragging(false);

      if (policy && !disabled && event.dataTransfer.files.length > 0) {
        event.preventDefault();
        take(event.dataTransfer.files);
      }
    },
  };

  const hidden: ReactNode = policy && (
    <input
      ref={picker}
      type="file"
      multiple={policy.maxCount > 1}
      accept={attachments?.accept}
      className="hidden"
      tabIndex={-1}
      onChange={(event) => {
        take(event.target.files);
        event.target.value = '';
      }}
    />
  );

  return {
    /** Spread on the textarea: its handle, its length, pasting and the keys that send. */
    textarea,
    /** Spread on the box around it, where files are dropped. */
    drop,
    /** Whether files are held over the box, to light it up. */
    dragging,
    /** What the agent takes, where it takes files; nothing to pick otherwise. */
    policy,
    /** As many files as a message takes are picked already. */
    full,
    /** The hidden file picker, drawn anywhere in the box; null where the agent takes no files. */
    picker: hidden,
    /** Opens the picker. */
    pick: () => picker.current?.click(),
  };
}

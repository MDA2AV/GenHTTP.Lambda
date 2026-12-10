import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { ApiError, api, refusedToken, type AdminGuide, type SharedFile } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { MarkdownPage } from '@genhttp-lambda/kit/components/MarkdownPage';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { renderMarkdown, type MarkdownPlace } from '@genhttp-lambda/kit/markdown';
import { Section } from '@genhttp-lambda/kit/ui/ui';
import type { Access } from './context';
import { Card, Reading, actionButton, bytes } from './parts';

/** The guide is one page with nothing beside it: no pictures, no other pages. */
const ALONE: MarkdownPlace = { name: 'guide.md', picture: () => null, page: () => false };

const EXAMPLE = '- Every app is in German.\n- Keep no personal data beyond an email address.\n- Use the colours of acme.example/brand.';

/**
 * A text with the links to shared files as agents are handed them, by their
 * full address (Services/Guide/GuideLinks.cs) - so its preview shows the
 * pictures and leads where they do.
 */
const linked = (text: string) => text.replace(/(\]\(\s*<?)(?:\.\/)?shared\//g, `$1${window.location.origin}/api/v1/shared/`);

/** The text as the server keeps it: line breaks as \n, trimmed. */
const kept = (text: string) => text.replace(/\r\n?/g, '\n').trim();

const utf8 = (text: string) => new TextEncoder().encode(text).length;

/**
 * The guide agents read first over MCP, and the section the operator writes
 * into it - on every installation that has an operator.
 *
 * The section is the setting, a form of two fields saved together, with what
 * it will look like drawn below it as it is typed. The guide around it is
 * shown as agents read it, rendered or as the Markdown they are handed.
 * Taking the section out again is the one action, in the header, and says
 * what it does first.
 */
export function GuideSection({ access }: { access: Access }) {
  const { token, deny } = access;

  const toast = useToast();

  const [read, setRead] = useState<AdminGuide | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [raw, setRaw] = useState(false);
  const [shared, setShared] = useState<SharedFile[]>([]);

  const area = useRef<HTMLTextAreaElement>(null);

  const take = useCallback((guide: AdminGuide) => {
    setRead(guide);
    setTitle(guide.section?.title ?? '');
    setText(guide.section?.text ?? '');
  }, []);

  useEffect(() => {
    api.admin.guide(token)
      .then(take)
      .catch((error) => (refusedToken(error) ? deny() : setFailure('Could not load platform guide.')));

    // what the section may link to; without it the section is written as before
    api.admin.sharedFiles(token).then((read) => setShared(read.files)).catch(() => undefined);
  }, [token, take, deny]);

  /** A link to a shared file where the cursor is - a picture as a picture. */
  function link(file: SharedFile) {
    const field = area.current;
    const at = field ? field.selectionStart : text.length;
    const to = field ? field.selectionEnd : text.length;

    const words = text.slice(at, to) || file.name;
    const written = `${file.kind === 'picture' ? '!' : ''}[${words}](shared/${file.name})`;

    setText(text.slice(0, at) + written + text.slice(to));

    // after the text is drawn, behind what was written
    window.requestAnimationFrame(() => {
      field?.focus();
      field?.setSelectionRange(at + written.length, at + written.length);
    });
  }

  const section = read?.section ?? null;
  const limits = read?.limits;

  const trimmed = title.trim();
  const body = kept(text);
  const size = utf8(body);

  const titleProblem = limits && trimmed.length > limits.title ? `At most ${limits.title} characters.` : null;
  const textProblem = limits && size > limits.textBytes ? `${bytes(size)} - at most ${bytes(limits.textBytes)}.` : null;

  const dirty = read !== null && (trimmed !== (section?.title ?? '') || body !== (section?.text ?? ''));
  const complete = trimmed !== '' && body !== '';

  // 23 KB of Markdown, rendered once per guide read rather than per keystroke
  const rendered = useMemo(() => (read === null ? null : renderMarkdown(read.guide, ALONE)), [read]);

  /** The section as agents will read it once saved. */
  const preview = useMemo(
    () => (dirty && complete ? renderMarkdown(linked(`## ${trimmed}\n\n${body}`), ALONE) : null),
    [dirty, complete, trimmed, body],
  );

  async function reread() {
    take(await api.admin.guide(token));
  }

  async function save() {
    if (!dirty || !complete || titleProblem !== null || textProblem !== null || saving) {
      return;
    }

    setSaving(true);

    try {
      await api.admin.saveGuide(token, trimmed, body);
      await reread();

      toast('Custom guide section saved. Agents will see it on their next platform_guide call.', 'success');
    } catch (error) {
      if (refusedToken(error)) {
        deny();
      } else {
        toast(error instanceof ApiError ? error.message : 'Could not save guide section.', 'error');
      }
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    setRemoving(true);

    try {
      await api.admin.removeGuide(token);
      await reread();

      setConfirming(false);
      toast('Custom section removed. Agents will now receive only the standard platform guide.', 'success');
    } catch (error) {
      if (refusedToken(error)) {
        deny();
      } else {
        toast(error instanceof ApiError ? error.message : 'Could not remove guide section.', 'error');
      }
    } finally {
      setRemoving(false);
    }
  }

  return (
    <Section
      title="Guide"
      hint="The platform_guide document that MCP agents and the built-in build agent read first. Add an optional custom section at the end to set installation-specific conventions."
      actions={section && (
        <button type="button" onClick={() => setConfirming(true)} className={`btn-ghost ${actionButton}`}>
          Remove custom section
        </button>
      )}
    >
      {read === null ? (
        <Reading what="platform guide" failure={failure} />
      ) : (
        <div className="space-y-6">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
            className="space-y-6"
          >
            <div className="surface divide-y divide-grey-300 dark:divide-ink-800">
              <div className="grid gap-3 p-4 sm:grid-cols-[1fr_minmax(0,22rem)] sm:items-start sm:gap-6">
                <Label id="guide-title" title="Section title" note="Heading for your custom section (cannot match an existing platform section name)." />

                <div className="min-w-0">
                  <div className="relative">
                    <input
                      id="guide-title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="Organization guidelines"
                      autoComplete="off"
                      aria-invalid={titleProblem !== null}
                      className={`field py-1.5 pr-14 text-sm ${titleProblem ? '!border-red-500 !ring-red-500' : ''}`}
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs tabular-nums text-slate-400">
                      {trimmed.length}/{limits?.title}
                    </span>
                  </div>
                  {titleProblem && <p className="mt-1 text-xs text-red-500">{titleProblem}</p>}
                </div>
              </div>

              <div className="space-y-3 p-4">
                <Label
                  id="guide-text"
                  title="Instructions"
                  note={
                    <>
                      Keep it concise: agents load the full guide on every session. Use Markdown with{' '}
                      <code className="font-mono text-[12px]">###</code> for subheadings. Applies where the platform
                      guide leaves choices open and cannot override platform security rules.
                    </>
                  }
                />

                <textarea
                  ref={area}
                  id="guide-text"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder={EXAMPLE}
                  rows={12}
                  spellCheck
                  aria-invalid={textProblem !== null}
                  className={`field resize-y font-mono text-[13px] leading-relaxed ${textProblem ? '!border-red-500 !ring-red-500' : ''}`}
                />

                <p className={`text-xs tabular-nums ${textProblem ? 'text-red-500' : 'text-slate-400'}`}>
                  {textProblem ?? `${bytes(size)} of ${limits ? bytes(limits.textBytes) : ''}`}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                  {shared.length > 0 ? (
                    <>
                      <span>Link to a shared file:</span>
                      {shared.map((file) => (
                        <button
                          key={file.name}
                          type="button"
                          onClick={() => link(file)}
                          className="border border-grey-300 px-2 py-0.5 font-mono hover:border-accent-500 hover:text-accent-600 dark:border-ink-700 dark:hover:text-accent-400"
                        >
                          {file.name}
                        </button>
                      ))}
                    </>
                  ) : (
                    <span>
                      What is too long for this - a style guide, a style sheet - goes under{' '}
                      <Link to="/admin/shared" className="text-accent-600 hover:underline dark:text-accent-400">Shared files</Link>, which the text links to.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-grey-300 bg-white/95 px-4 py-3 backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 md:mx-0 md:px-0">
              <button type="submit" disabled={!dirty || !complete || titleProblem !== null || textProblem !== null || saving} className="btn-primary">
                {saving && <IconSpinner />}
                Save section
              </button>

              {dirty && (
                <button type="button" onClick={() => take(read)} disabled={saving} className="btn-ghost">
                  Discard changes
                </button>
              )}

              <span className="text-[13px] text-slate-500">
                {!dirty ? (section ? 'All changes saved.' : 'No custom section configured.') : complete ? 'Unsaved changes.' : 'Enter both a title and instructions.'}
              </span>
            </div>
          </form>

          {preview !== null && (
            <Card title="Preview" hint="How your custom section will appear at the end of platform_guide once saved.">
              <Rendered html={preview} />
            </Card>
          )}

          <Card
            title="Full platform guide"
            hint={`${bytes(read.bytes)} of Markdown returned by platform_guide.${section ? ' Your custom section appears at the end.' : ''}`}
          >
            <div className="mb-3 flex gap-1" role="group" aria-label="Guide view mode">
              <ViewButton active={!raw} onClick={() => setRaw(false)}>Rendered</ViewButton>
              <ViewButton active={raw} onClick={() => setRaw(true)}>Markdown</ViewButton>
            </div>

            <div className="max-h-[40rem] overflow-y-auto border border-grey-300 p-4 [scrollbar-width:thin] dark:border-ink-800">
              {raw ? (
                <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-slate-700 dark:text-slate-300">{read.guide}</pre>
              ) : (
                <Rendered html={rendered ?? ''} />
              )}
            </div>
          </Card>

          <Card title="API access">
            <p className="text-[13px] text-slate-600 dark:text-slate-400">
              Manage this programmatically with your admin token using <code className="font-mono text-[12px]">PUT /api/v1/admin/guide</code>{' '}
              or <code className="font-mono text-[12px]">DELETE /api/v1/admin/guide</code>.
            </p>
          </Card>
        </div>
      )}

      <Dialog
        title="Remove custom guide section?"
        open={confirming}
        onClose={() => setConfirming(false)}
        footer={
          <>
            <button type="button" onClick={() => setConfirming(false)} className="btn-ghost">Cancel</button>
            <button type="button" onClick={() => void remove()} disabled={removing} className="btn-primary">
              {removing && <IconSpinner />}
              Remove
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Agents will receive only the standard platform guide on subsequent calls. Your custom title and text will be
          permanently deleted.
        </p>
      </Dialog>
    </Section>
  );
}

function Label({ id, title, note }: { id: string; title: string; note: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-[15px] font-medium">{title}</label>
      <p className="mt-1 text-[13px] text-slate-500">{note}</p>
    </div>
  );
}

/** Markdown as the rest of the site shows it: written by whoever, so raw markup is text. */
function Rendered({ html }: { html: string }) {
  const holder = useRef<HTMLDivElement>(null);

  return <MarkdownPage html={html} holder={holder} />;
}

function ViewButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-2.5 py-1 text-[13px] ${active
        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-ink-950'
        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-ink-850'}`}
    >
      {children}
    </button>
  );
}

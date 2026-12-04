import { useMemo, useRef, useState, type ReactNode } from 'react';

import type { LambdaFile } from '@genhttp-lambda/kit/api';
import { encodeBytes, readable } from '@genhttp-lambda/kit/bytes';
import { IconPlus, IconTrash, IconUpload } from '@genhttp-lambda/kit/components/Icons';
import { bytes } from '@genhttp-lambda/kit/ui/format';
import { useEditorT } from '../i18n';
import { GroupList, Tree, sizeOf } from './FileBrowser';
import { ENTRY, complaintOf, starterFor } from './fileRules';
import { RESOURCES, isResource } from './written';

/** Where a new file or an upload goes: the code, or the resources. */
export type FileGroupKind = 'code' | 'resources';

/**
 * One group of the files - the code, or the resources - as a tree, with
 * adding, uploading and removing files where they may be changed.
 *
 * The resources are named in the tree as they are below resources/, which
 * the group is: a front end in resources/web/ shows as web/.
 */
export function FileGroup({ group, title, exposure, files, all, active, faulty, editable, onSelect, onChange }: {
  group: FileGroupKind;
  title: string;
  exposure: ReactNode;
  files: LambdaFile[];
  /** Every file of the version, which a new one may not share a name with. */
  all: LambdaFile[];
  active: string;
  faulty: Set<string>;
  editable: boolean;
  onSelect: (name: string) => void;
  onChange: (files: LambdaFile[]) => void;
}) {
  const t = useEditorT();
  const said = t.tabs;
  const words = t.code;

  const prefix = group === 'resources' ? RESOURCES : '';

  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const picker = useRef<HTMLInputElement>(null);

  const entries = useMemo(() => files.map((file) => ({ path: file.name.slice(prefix.length), size: sizeOf(file) })), [files, prefix]);

  const marked = useMemo(() => new Set([...faulty].filter((file) => file.startsWith(prefix)).map((file) => file.slice(prefix.length))), [faulty, prefix]);

  const selected = active.startsWith(prefix) && (group === 'code' ? !isResource(active) : true) ? active.slice(prefix.length) : null;

  function add(event: React.FormEvent) {
    event.preventDefault();

    const typed = name.trim().replace(/^\/+/, '');

    /*
     * A name of the code with no extension and no folder is taken to be C#,
     * which is what it almost always was. Anything else is the file it says
     * - and it may name a folder, as frontend/app.ts or web/index.html.
     */
    const wanted = prefix + (group === 'code' && !typed.includes('.') && !typed.includes('/') ? `${typed}.cs` : typed);

    const wrong = complaintOf(wanted, said);

    if (wrong) {
      setProblem(wrong);
      return;
    }

    if (all.some((file) => file.name.toLowerCase() === wanted.toLowerCase())) {
      setProblem(said.exists);
      return;
    }

    // a new file starts as a comment rather than empty, because an empty file
    // compiles and therefore says nothing about what it is for
    onChange([...all, { name: wanted, code: starterFor(wanted) }]);
    onSelect(wanted);

    setName('');
    setProblem(null);
    setAdding(false);
  }

  /*
   * Anything that is not text - an image, a font - cannot be typed into the
   * editor, so it comes in here. It lands beside the file that is open where
   * that is in this group and in a folder, which is where a picture for a
   * page goes, and at the top of the group otherwise.
   */
  async function upload(chosen: FileList | null) {
    if (!chosen) {
      return;
    }

    const folder = selected != null && selected.includes('/') ? selected.slice(0, selected.lastIndexOf('/') + 1) : '';

    const added: LambdaFile[] = [];

    for (const file of Array.from(chosen)) {
      const wanted = `${prefix}${folder}${file.name}`;

      if ([...all, ...added].some((one) => one.name.toLowerCase() === wanted.toLowerCase())) {
        setProblem(said.there(wanted));
        continue;
      }

      const wrong = complaintOf(wanted, said);

      if (wrong) {
        setProblem(`${wanted}: ${wrong}`);
        continue;
      }

      const content = new Uint8Array(await file.arrayBuffer());

      added.push(readable(content)
        ? { name: wanted, code: new TextDecoder().decode(content) }
        : { name: wanted, code: encodeBytes(content), encoding: 'base64' });
    }

    if (picker.current) {
      picker.current.value = '';
    }

    if (added.length > 0) {
      onChange([...all, ...added]);
      onSelect(added[0].name);
    }
  }

  function remove(path: string, folder: boolean) {
    const target = prefix + path;

    if (target === ENTRY) {
      return;
    }

    const gone = folder ? all.filter((file) => file.name.startsWith(`${target}/`)) : all.filter((file) => file.name === target);

    if (gone.length === 0 || !window.confirm(folder ? said.removeFolder(path, gone.length) : said.remove(path))) {
      return;
    }

    onChange(all.filter((file) => !gone.includes(file)));

    if (gone.some((file) => file.name === active)) {
      onSelect(ENTRY);
    }
  }

  const size = useMemo(() => files.reduce((sum, file) => sum + sizeOf(file), 0), [files]);

  return (
    <GroupList
      title={title}
      exposure={exposure}
      usage={words.groupUsage(words.count(files.length), bytes(size))}
      action={
        editable && (
          <span className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => { setAdding((was) => !was); setProblem(null); }}
              className="rounded-full p-1 text-slate-400 hover:bg-accent-500/10 hover:text-accent-500"
              title={words.newIn(title)}
              aria-label={words.newIn(title)}
            >
              <IconPlus className="h-3.5 w-3.5" />
            </button>
            <input ref={picker} type="file" multiple className="hidden" onChange={(event) => upload(event.target.files)} />
            <button
              type="button"
              onClick={() => picker.current?.click()}
              className="rounded-full p-1 text-slate-400 hover:bg-accent-500/10 hover:text-accent-500"
              title={words.uploadIn(title)}
              aria-label={words.uploadIn(title)}
            >
              <IconUpload className="h-3.5 w-3.5" />
            </button>
          </span>
        )
      }
    >
      {adding && (
        <form onSubmit={add} className="mb-2 px-1">
          <div className="flex items-center gap-1">
            {prefix && <span className="font-mono text-[12px] text-slate-400">{prefix}</span>}
            <input
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              onKeyDown={(event) => event.key === 'Escape' && setAdding(false)}
              placeholder={group === 'code' ? said.codePlaceholder : said.resourcePlaceholder}
              className="w-full rounded-full border border-slate-300 bg-white px-3 py-1 font-mono text-xs dark:border-ink-700 dark:bg-ink-900"
            />
          </div>
        </form>
      )}

      {problem && <p className="mb-2 px-1 text-xs text-red-500">{problem}</p>}

      <Tree
        entries={entries}
        selected={selected}
        onSelect={(path) => onSelect(prefix + path)}
        empty={group === 'resources' ? words.noResources : words.count(0)}
        marked={marked}
        markedLabel={said.errors}
        filesFirst={group === 'code'}
        action={editable
          // the snippet stays, but keeps the room of the button the other files have, so the sizes line up
          ? (node) => (prefix + node.path === ENTRY ? <span aria-hidden="true" className="inline-block h-4 w-4" /> : (
              <button
                type="button"
                onClick={() => remove(node.path, node.folder)}
                className="rounded-full p-0.5 text-slate-400 hover:text-red-500"
                aria-label={said.removeFile(node.path)}
                title={said.removeTitle}
              >
                <IconTrash className="h-3 w-3" />
              </button>
            ))
          : undefined}
      />
    </GroupList>
  );
}

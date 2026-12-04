import type { LambdaFile } from '@genhttp-lambda/kit/api';
import type { EditorMessages } from '../locales/en';
import { RESOURCES, isCompiled, isResource } from './written';

type Said = EditorMessages['tabs'];

/** The file the snippet lives in, which cannot be renamed or removed. */
export const ENTRY = 'lambda.cs';

/** The names at the top that an exported or cloned project has for its own. */
const TAKEN = ['dockerfile', '.gitignore', '.dockerignore', 'license', 'agents.md', 'claude.md'];

/** The folders at the top that an exported or cloned project has for its own - and the resources, in lowercase. */
const FOLDERS = ['platform', 'bin', 'obj', 'workspace', 'database', 'resources'];

/**
 * Compares the working file list against the last saved snapshot without
 * serializing the whole bundle. Untouched files keep their object reference
 * across edits, so multi-megabyte binary resources are skipped in O(1).
 */
export function areFilesDirty(current: LambdaFile[], saved: LambdaFile[] | null): boolean {
  if (saved === null || current === saved) {
    return false;
  }

  if (current.length !== saved.length) {
    return true;
  }

  for (let i = 0; i < current.length; i++) {
    const a = current[i];
    const b = saved[i];

    if (a === b) {
      continue;
    }

    if (a.name !== b.name || a.encoding !== b.encoding || a.code !== b.code) {
      return true;
    }
  }

  return false;
}

/**
 * What is wrong with the name of a new file, if anything - the rules the
 * server applies, so a name is refused where it is typed.
 */
export function complaintOf(name: string, said: Said): string | null {
  if (isResource(name)) {
    const rest = name.slice(RESOURCES.length);
    const parts = rest.split('/');

    const usable = rest.length > 0 && rest.length <= 120 && !rest.endsWith('/') && parts.length <= 6
      && parts.every((part) => part.length > 0 && part.length <= 60 && !part.startsWith('.') && /^[A-Za-z0-9._-]+$/.test(part))
      && /\.[A-Za-z0-9]+$/.test(rest);

    return usable ? null : said.resourceName;
  }

  const parts = name.split('/');
  const top = parts[0].toLowerCase();

  if (top === '.lambda') {
    return said.lambda;
  }

  if (parts.length > 1 && top === 'assets') {
    return said.assets;
  }

  if ((parts.length === 1 && (TAKEN.includes(top) || top.endsWith('.csproj'))) || (parts.length > 1 && FOLDERS.includes(top))) {
    return said.taken;
  }

  const usable = !name.endsWith('/') && name.length <= 240 && parts.length <= 16
    && parts.every((part) => part.length > 0 && part.length <= 100 && part !== '.' && part !== '..' && !part.endsWith('.')
                             && part.toLowerCase() !== '.git' && /^[A-Za-z0-9\-_.+@()[\]{}$~]+$/.test(part));

  if (!usable) {
    return said.name;
  }

  // C# is compiled in any folder, and its own name is held to more: it is written into what the compiler is given
  const file = parts[parts.length - 1];

  return !isCompiled(name) || (file.length <= 40 && /^[A-Za-z][A-Za-z0-9_.-]*\.cs$/.test(file) && !file.endsWith('..cs')) ? null : said.codeName;
}

/**
 * What a new file starts as. Never empty: an empty file is valid and says
 * nothing about what it is for.
 */
export function starterFor(name: string): string {
  const file = name.slice(name.lastIndexOf('/') + 1);

  if (name.endsWith('.md')) {
    const stem = file.slice(0, -3);

    return `# ${stem.charAt(0).toUpperCase()}${stem.slice(1)}\n`;
  }

  if (isCompiled(name)) {
    return `// Types for ${file.slice(0, -3)}.\n// Everything here is compiled beside the snippet and needs no using.\n`;
  }

  if (isResource(name) && (name.endsWith('.html') || name.endsWith('.htm'))) {
    const within = name.slice(RESOURCES.length);
    const folder = within.includes('/') ? within.slice(0, within.lastIndexOf('/')) : null;

    return [
      '<!doctype html>',
      '<html lang="en">',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>My app</title>',
      '',
      '<h1>It is served</h1>',
      '',
      folder
        ? `<!-- Serve this folder from lambda.cs with:\n     return Layout.Create().Add(Resources.App("${folder}")); -->`
        : '<!-- Serve these files from lambda.cs with:\n     return Layout.Create().Add(Resources.App()); -->',
      '',
    ].join('\n');
  }

  if (name.endsWith('.css')) {
    return 'body {\n  font: 16px/1.5 system-ui, sans-serif;\n  margin: 3rem auto;\n  max-width: 40rem;\n}\n';
  }

  return '';
}

export function imageType(name: string): string | null {
  const extension = name.split('.').pop()?.toLowerCase();

  return (
    {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      gif: 'image/gif',
      webp: 'image/webp',
      svg: 'image/svg+xml',
      ico: 'image/x-icon',
      avif: 'image/avif',
    }[extension ?? ''] ?? null
  );
}

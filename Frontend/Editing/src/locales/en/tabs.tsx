/** Adding, uploading and removing the files of the code view, and what their names may be. */
export const tabs = {
  /** Said of a name a C# file may not have, in whichever folder it is. */
  codeName: 'C# file names may contain letters, digits, hyphens, underscores, and dots, must start with a letter, end in .cs, and be at most 40 characters.',
  /** Said of a name any other file of the code may not have. */
  name: 'Use letters, digits, and - _ . + @ ( ) [ ] { } $ ~, separated by slashes for folders, with no spaces or trailing dots.',
  /** Said of a name at the top that an exported or cloned project has for its own. */
  taken: 'That top-level name is reserved for exported and cloned projects. Move it into a folder or choose another name.',
  /** Said of a name below .lambda/, where the documentation and the tests were kept once. */
  lambda: 'The .lambda/ folder is no longer used. Put documentation in docs/ and tests in tests/.',
  /** Said of a name below assets/, where the files it serves were kept once. */
  assets: 'Served files belong in resources rather than assets/. Add it under resources instead.',
  /** Said of a name a resource may not have. */
  resourceName: 'Use letters, digits, hyphens, underscores, and dots, up to six folders deep, with a file extension so it’s served with the right content type.',
  exists: 'A file with that name already exists.',
  remove: (name: string) => `Remove ${name}? Its contents will be lost.`,
  removeFolder: (name: string, files: number) => `Remove ${name} and ${files === 1 ? '1 file' : `${files} files`} inside it?`,
  there: (name: string) => `${name} already exists.`,
  entry: 'Entry point: returns the handler that serves requests',
  errors: 'has errors',
  removeFile: (name: string) => `Remove ${name}`,
  removeTitle: 'Remove',
  codePlaceholder: 'Store.cs, models/Item.cs or docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Upload file',
};

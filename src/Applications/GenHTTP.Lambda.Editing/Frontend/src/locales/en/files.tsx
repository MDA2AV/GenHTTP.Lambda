import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * Browsing files: the workspace in its own section, and a version's pages
 * and the files beside them under Documentation and Tests.
 */
export const files = {
  version: 'Version',
  shown: (version: number, online: boolean, newest: boolean) =>
    `Version ${version}${online ? ', online' : newest ? ', latest' : ''}`,
  optionOnline: ' (online)',
  count: (files: number) => (files === 1 ? '1 file' : `${files} files`),
  usage: (files: string, used: string, of: string) => `${files}, ${used} of ${of}`,
  dataPublic: 'Public: served by the online version via Workspace.',
  dataPrivate: 'Private to this lambda and not part of any version.',
  uploadFailed: (path: string) => `Could not upload ${path}.`,
  deleteFolder: (path: string, held: number) =>
    held > 0
      ? `Delete ${path} and ${held === 1 ? '1 file' : `${held} files`} inside it?`
      : `Delete folder ${path}?`,
  deleteFile: (path: string) => `Delete ${path}? Your lambda will no longer be able to read it.`,
  deleteFailed: 'Could not delete item.',
  full: 'Storage quota reached',
  uploadInto: (folder: string) => `Upload to ${folder}`,
  upload: 'Upload',
  reading: 'Loading…',
  noData: 'No files yet. Files written by your lambda at runtime appear here.',
  delete: (path: string) => `Delete ${path}`,
  deleteShort: 'Delete',
  fileFailed: 'Could not read file.',
  pick: 'Select a file to inspect it.',
  tooLarge: (name: Node, size: string) => (
    <>
      {name} ({size}) is too large to preview here.
    </>
  ),
  download: 'Download',
  readingFile: (name: string) => `Loading ${name}…`,
  missing: (name: string) => `No file named ${name} exists in this version.`,
  saved: 'saved',
  notText: 'Binary file. Download it to inspect its contents.',
};

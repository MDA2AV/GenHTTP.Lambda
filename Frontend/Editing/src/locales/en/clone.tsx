import type { ReactNode } from 'react';

type Node = ReactNode;

/**
 * Cloning a lambda with git, offered in the full view only - on its overview
 * and beside its code. Said in git's words where they are git's (clone,
 * commit, main, branch), and in the editor's for what the platform makes of
 * them: a version, a draft, putting it online.
 */
export const clone = {
  button: 'Clone',
  title: 'Clone with Git',
  intro:
    'Work on this lambda locally with your own editor or coding agent. Every commit on main becomes a version, and every branch becomes a draft.',
  /** Under the address, which holds the editor key. */
  keyWarning: 'This URL contains your editor key. Anyone who has it can modify your app, so keep it private.',
  /** In a draft's code: which branch of the clone it is. */
  draft: (branch: Node) => <>This draft maps to branch {branch}.</>,
  pushing: 'Pushing',
  toMain: (deploy: Node) => <>Pushing to main saves a new version without deploying it. Add {deploy} to put it online immediately.</>,
  toBranch: 'Pushing a branch creates or updates a draft with its own preview URL.',
  agents: (file: Node) => <>See {file} in the repository for agent instructions.</>,
  readOnly: 'Demos are read-only. Clone it to explore locally, or create your own copy to make changes.',
  copy: 'Copy',
  copied: 'Copied',
};

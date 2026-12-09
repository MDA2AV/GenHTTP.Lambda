# The editor

Read whole before changing the editor's pages (`src/Applications/GenHTTP.Lambda.Editing/Frontend`): what its views show, how its sections are laid out, and what is loaded where. The panel shares its navigation. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## The simple view's sections

The simple view has a section per kind of data (Records, Saved by your app,
Keys and passwords) only once the app keeps something there or, for keys,
its code waits for one. No switches, folders, code or column types there;
entering a key switches secrets on.

## Code and the sidebar

- **The editor loads Monaco where code is shown, nowhere else**: through
  `monacoLoader.ts` (the code view, a diff, a code block in a page); nothing
  imports `monaco.ts` directly, what only names a grammar reads
  `grammars.ts`, and the editor's contributions are listed one by one, not
  `editor.all.js`. The simple view downloads it only for a code block on its
  About page.

- The full view's sidebar is **grouped** (overview and docs; sharing; develop;
  program and data; run). A new section joins its group, not the end. On a
  phone the sections are a bar that opens all of them, never a sideways
  scrolling row **(owner)** (`components/Navigation.tsx`, shared with the
  panel).

## What the editor shares

- **Charts, ranked lists and copying are the kit's**, the same in the
  editor, the panel and the sites: `components/Chart` for a series over
  time, `ui/Columns` for a count per interval, `ui/Ranked` for the largest
  parts, all in `CHART_COLORS`; `ui/copy` (`useCopy`, `CopyButton`) for
  anything copied to the clipboard. A section does not draw its own, and
  what one needs that they lack is added there.
- **Asking the agent is the kit's (`src/Kit/src/agent/`)**, the same in the
  Change section and the workspace on `/build`: following a run
  (`useAgentStream`), the go-online switch this browser remembers
  (`useRememberedOnline`), when the allowance starts again
  (`useAllowanceReset`), what a box for the agent does - growing, the keys
  that send, files pasted, dropped or picked (`usePromptComposer`,
  `AttachedFiles`) - and how a change ended (`classifyChangeOutcome`). Each
  page draws its own box around it and says an outcome's kind in its own
  words and tone (`control/change/verdict.ts`, `workspace/Turns.tsx`, and
  the editor's toast when a change ends, `editor/finishedToast.ts`, tested
  under node beside it as the classifier is): a rule about what a run's
  records mean goes into the classifier, never into one page; a new kind
  fails the build until each of them says it.
- A section that grows past one concern becomes a folder of its own
  (`control/analytics/`, `control/database/`, `control/change/`): the tab,
  and a file per part.

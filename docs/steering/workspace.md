# The workspace (`/build`)

Read whole before changing the chat on `/build` (`Frontend/Kit/src/workspace`, the build pages of both editions): what it keeps, the doors it goes through, what is shown above the conversation and under an answer. What a run does is [agent.md](agent.md). Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

**(owner)** A chat like ChatGPT or Claude: the apps this browser knows in a
sidebar, a conversation about the one open, the box at its foot. A message is a
question, a setting or a change.

- **Kept in the browser by editor key (owner)** - local storage
  (`Frontend/Kit/src/workspace/store.ts`), the newest sixty turns. No accounts. The
  platform keeps the runs themselves for thirty days, so a run is found after
  a reload or a restart; the privacy page says so. An app is remembered when
  built there or added by its editor link or key; demos are not added. The address names the open app by its public key (`?app=`),
  never the editor key. Scripts on the platform's origin (previews, lambdas by
  path) can read that storage; the docs say so (Security).
- **Through the existing doors**: the first message is a build (`POST
  /builds`, its id kept so a reload finds the result), every later one a change
  (`…/agent/start`) with the newest turns as `history` - cut by the server
  (`AgentInput.History`), handed to the agent as context, never instructions;
  only the message is logged. So every operator switch, allowance and guard
  holds unchanged, and each message costs one of the day's.
- **A question is answered, a setting changed, only a change makes a draft.**
  Questions are answered from the tools and start no feature; settings the
  tools can change are changed without one; the result says which
  (`answered`, `settings`). What no tool does (a domain, switching anything
  off, a secret's value) the agent sends to the editor. The agent has nothing
  that deletes data or sets a secret, and discards a draft only where the
  owner's message names it.
- **A run may ask back, wait and go on.** A question ends a run; the next
  message answers it (`continues`). What the app waits for after a run and
  whom (`waitsFor`: the operator's connectivity, keys to enter) is read from
  the lambda, and the run goes on with a button, nothing retyped - as does one
  cut short.
- **Simple, not the editor.** Above the conversation only what waits for the
  owner (an app offline, keys its code waits for - entered there through the
  REST API, never the agent - a draft to try, a block); under an answer: open
  the app, try or put online its draft, files it handed back, what it waits
  for, undo - the version online before back online, nothing more **(owner)**:
  the way back from anything else is History or asking the agent. Everything
  else links to the editor. What happens is pushed
  while a run is under way, never polled; a page reads again when it is
  looked at (a browser keeps six connections to a site for all its tabs).
- Before anything is asked it is the prerendered page that creates a website;
  the sidebar appears once the browser knows an app.
- **What it shares with the editor's Change section is the kit's**
  (`Frontend/Kit/src/agent/`, listed in [editor.md](editor.md)): following a run,
  the go-online switch, the box's behaviour and how a change ended - said
  here in the workspace's words, which tell what happened to the change,
  never which version it became.

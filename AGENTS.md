# GenHTTP Lambda - instructions for agents

The steering for this repository lives in [CLAUDE.md](CLAUDE.md) (kept as a
single source of truth and intentionally not duplicated or inlined here, as it
exceeds the per-file size cap of some agent rule loaders).

Before planning or making any change:

1. **Read [CLAUDE.md](CLAUDE.md) in full.** Every rule there - especially those
   marked **(owner)** - binds every agent working in this repository.
2. **Read whole every relevant area file in `docs/steering/`**, listed under
   *The areas* in [CLAUDE.md](CLAUDE.md), for any area your change touches.
3. **Read the relevant section of [docs/reference.md](docs/reference.md)** for
   routes, API contracts, configuration, and operations before modifying a
   feature.

Note: `deploy/claude-code/AGENTS.md` is the brief of the build agent inside its
throwaway container, not a steering file for this repository.

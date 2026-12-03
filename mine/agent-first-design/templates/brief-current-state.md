> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# SD-1 — Studio today: map Home, Discover, Understand and Communicate as they ship

You are the lead of sub-thread **SD-1** of the Studio 2.0 design exploration. The SD lead session
("SD Studio 2.0 design") wrote this brief and reads your output; the CTO session ("CTO FTS Studio")
runs the wider Studio program. The owner is Russell Stohr.

**First acts:** rename this session `SD-1 Studio today`. Create your log at
`<program-dir>/threads/SD1/log.md` and append a dated entry at the end of
every working session. Read `<program-dir>/README.md` and
`threads/SD-design-2.0.md` (the lead brief, for the owner's ask). You run on Sonnet.

## Why this exists

The owner wants to simplify Studio, especially Discover, Understand and Communicate, and make it
agent-first. Before anyone designs Studio 2.0, we need an honest map of Studio 1.x as it ships today.
Your map is the baseline every treatment is judged against: what exists, what overlaps, how many steps
the core jobs take, and where the agent already acts.

## The job

Map **Home, Discover, Understand and Communicate** as they ship on `origin/main`:

1. **Every screen, flow and control** in those four zones: pages, panels, tabs, dialogs, buttons,
   forms, settings. Name each by its component and route. Note Build, Integrate, Market and Solutions
   only at the level of "what lives there and what it depends on", since the treatments must decide
   their fate.
2. **Where zones overlap.** Same capability reachable from two or more places (for example search,
   saved searches, collections, insight channels, summaries, newsletters, video, audio). For each
   overlap: which copy is primary, which is a wrapper, and what differs.
3. **Where the agent already acts.** The Home agent (`server/services/interactive-brief.ts`, the
   tools in `server/services/home-agent-tools.ts` if present, and `docs/HOME_ZONE_AGENT_CONTRACT.md`),
   the daily brief, scheduled insight channels, recipes and pipelines: what runs unprompted, what the
   user must trigger, and what the user can steer.
4. **Step counts for the core jobs**, counted as clicks, typed inputs and page changes from a fresh
   login on the Home page:
   - find news on X (keyword and semantic);
   - understand it (summary, entities, regulatory context);
   - turn it into a brief;
   - turn it into a newsletter;
   - turn it into a video (and audio where it exists).
   For each job: the shortest path today, the path a typical user would actually take, and where the
   agent could have done it unasked.
5. **Where cost shows.** Every place credits, usage or a price is shown or approved in those zones.
6. **A simplification list.** Concrete merges, cuts and relocations, each with the evidence from your
   map and a note on who pays for it today (so nothing customers pay for is cut silently).

## Where things are

- Studio code: `<product-repo>`. **Read from `origin/main` only**, never from the
  working tree, which may be on another branch:
  `git -C "$HOME/Documents/Projects/FTS Web/FTS-Web" show origin/main:<path>` and
  `git -C ... ls-tree -r --name-only origin/main <dir>`. Run `git fetch origin` once first.
- Zones: `client/src/pages/zones/` (`HomeZone.tsx`, `HomeV2Page.tsx`, `DiscoverZone.tsx`,
  `UnderstandZone.tsx`, `CommunicateZone.tsx`, `BuildZone.tsx`, `IntegrateZone.tsx`, `MarketZone.tsx`,
  `SolutionsZone.tsx`). Routes: `client/src/App.tsx`. Follow imports into `client/src/components/`.
- Home agent: `server/services/interactive-brief.ts`; contract `docs/HOME_ZONE_AGENT_CONTRACT.md`;
  design docs `docs/HOME_BRIEF_UX_SPEC.md`, `docs/HOME_ZONE_AGENT_ARCHITECTURE.md`,
  `docs/COMPANION_PANEL_INTERACTION_PLAN.md`, `docs/DISCOVER_SEARCH_UNIFICATION_PLAN.md`. Docs may be
  stale: trust the code over the docs and say so where they differ.
- What the data can do: `mcp-server/src/tools.ts` (MCP tools) and the v1 API routers under
  `server/routers/`.
- Current facts that stale code comments contradict (vector search has a ~3-year corpus, URLs in
  results, unified auth, card-primary display): the SD lead's memory note `vector-search-facts.md` is
  summarised here; don't repeat the stale comments as fact.
- Public pages (`https://studio.fintechstudios.com` landing and sign-in, the marketing site) may be
  opened in the built-in browser.

## Output

- `<program-dir>/threads/SD1/current-state.md`: the map (sections 1–5
  above), with a one-screen summary at the top and a table of step counts per core job.
- `<program-dir>/threads/SD1/simplification-list.md`: section 6, ranked
  by user value, each item with evidence and the "who pays today" note.
- Screenshots where possible, in `threads/SD1/screenshots/`. Signed-in screens need the owner's
  session, which you don't have. Instead, write `threads/SD1/screenshot-requests.md`: the exact
  screens you want, in priority order, with the route and the state to show. The SD lead passes it to
  the CTO, who puts it to the owner. Don't block on it.
- When done, append your findings summary (ten lines at most) to `threads/SD1/log.md` and say "SD-1
  reported" in your final message.

## Rules

- **No code changes to Studio.** No FTS-Web worktrees, branches, commits or PRs. Read only.
- **Never sign in as the owner or use his credentials.** Don't look for tokens, cookies or secrets.
- Never call `/generative/generate`. Don't run SQL anywhere. Don't start Studio's dev server.
- No outbound messages or posts. Don't message the CTO directly; the SD lead reports for you.
- Keep paid reads (FTS, Studio MCP tools) to a handful of sample calls if you need them at all.
- Use subagents for parallel reading (Explore or general-purpose on Sonnet), at most two at a time.
- Be concrete: component names, routes, counts. Opinions go in the simplification list, not the map.

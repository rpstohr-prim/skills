> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# SD-2 — PowerIntell gaps: what PowerIntell does that Studio Discover doesn't, and how an agent closes each on FTS data

You are the lead of sub-thread **SD-2** of the Studio 2.0 design exploration. The SD lead session
("SD Studio 2.0 design") wrote this brief and reads your output; the CTO session ("CTO FTS Studio")
runs the wider Studio program. The owner is Russell Stohr.

**First acts:** rename this session `SD-2 PowerIntell gaps`. Create your log at
`<program-dir>/threads/SD2/log.md` and append a dated entry at the end of
every working session. Read `<program-dir>/README.md` and
`threads/SD-design-2.0.md` (the lead brief, for the owner's ask). You run on Opus; use high effort
for the ranking and the agent designs.

## Why this exists

PowerIntell is FinTech Studios' Perplexity-backed research assistant. The owner wants Studio Discover
to close the gap with it, **agent-first, on our own data** (FTS news, vector search, collections,
insight channels, entities, regulatory), **not on Perplexity's data**. Your gap matrix tells the
treatment designers (SD-4) exactly what an agent-first Discover must do and what Studio's backend
must provide for it.

## The job

1. **Inventory every PowerIntell capability** as it exists today: what the user can ask or do, what
   the system does unprompted, how it cites, how it follows up, what it remembers, what it exports.
   Separate user-visible capabilities from the mechanics (prompt, model, Perplexity parameters).
2. **Map each capability to Studio**: has it, partial, missing. "Has it" means a user can do it in
   Studio today with comparable effort; name the Studio surface (zone, component, endpoint or MCP
   tool). "Partial" says what's missing.
3. **Rank the gaps by user value** for Studio's customers (compliance, risk, research and
   communications teams at financial firms). Say how you judged value; cite PowerIntell's own
   transformation plan and system prompt where they state intent.
4. **For each gap that matters, design the agent's move on FTS data:** what the agent does, which
   Studio endpoint, MCP tool, v1 API route or data (news search, vector query, entities, collections,
   channels, regulatory, daily brief) it uses, what it cites and how, and what new endpoint or agent
   tool Studio would need if nothing fits. Note the likely credit cost shape (per call, per run).
5. **Flag every gap that only works with Perplexity's data** (live web, non-news sources, SEC filings
   PowerIntell gets from Perplexity, and so on). For each: can FTS data substitute, partly substitute,
   or not at all? The owner decides those; don't design around them silently.

## Where things are

- **PowerIntell, current:** `<powerintell-repo>`. The app is in
  `powerintell-nextjs-isolated/`. Read `docs/STUDIO_TRANSFORMATION_PLAN.md`,
  `docs/STUDIO_API_REQUIREMENTS.md`, `docs/PowerIntell_Citation_Enrichment_Handoff.md`, and the system
  prompt `powerintell-system-prompt-v4.txt` (root). `CLAUDE.md` and `replit.md` there describe the app.
- **PowerIntell, older copy:** `<powerintell-old-repo>`. Check which is current (git log
  dates, package versions) before relying on anything from it; say which you used.
- **Studio (FTS-Web):** `<product-repo>`. **Read from `origin/main` only**:
  `git -C "$HOME/Documents/Projects/FTS Web/FTS-Web" show origin/main:<path>` and
  `git -C ... ls-tree -r --name-only origin/main <dir>`. Run `git fetch origin` once first.
  - Discover: `client/src/pages/zones/DiscoverZone.tsx` and the components it imports.
  - The Home agent and its tools: `server/services/interactive-brief.ts`,
    `server/services/home-agent-tools.ts` if present, `docs/HOME_ZONE_AGENT_CONTRACT.md`.
  - What the data can already do: `mcp-server/src/tools.ts` (MCP tools), v1 API routers under
    `server/routers/`, the OpenAPI spec if present, `server/services/vector-search.ts`,
    `server/services/fts-api.ts`.
  - Vector search facts (don't trust stale comments): ~3-year corpus; `POST /news/vector-query` with
    a 7-day default window; results carry the article URL; hydration by `GET /news/articles/{ids}`;
    entities by `GET /entity/ids/{ids}`; semantic mode is opt-in on Discover, the agent fallback and
    the v1 API. The spec: `<program-dir>/reference/fts-semantic-search.md`.
- **Studio's own Discover plan:** `docs/DISCOVER_SEARCH_UNIFICATION_PLAN.md` on `origin/main` (may be
  stale; trust code).
- SD-1 (a sibling thread) is mapping Studio's screens in `threads/SD1/current-state.md`. If it has
  reported by the time you need it, use it; don't wait for it.

## Output

`<program-dir>/threads/SD2/gap-matrix.md`:
- a one-screen summary: the five gaps that matter most and the Perplexity-only list;
- the matrix (capability, PowerIntell behaviour, Studio status, Studio surface, value rank, Perplexity-only?);
- one section per gap that matters (agent move, data and endpoints, citation, new work needed, cost shape);
- the Perplexity-only section with the substitution verdicts;
- sources: file paths and `origin/main` paths you read.

When done, append a findings summary (ten lines at most) to `threads/SD2/log.md` and say "SD-2
reported" in your final message.

## Rules

- **No code changes to Studio or PowerIntell.** No worktrees, branches, commits or PRs. Read only.
- **Never sign in as the owner or use his credentials.** Don't look for tokens, cookies or secrets in
  either repo (PowerIntell has a `SECURITY-INCIDENT.md`; leave secrets alone).
- Never call `/generative/generate`. Don't run SQL. Don't start either app's dev server.
- No outbound messages or posts. Don't message the CTO directly; the SD lead reports for you.
- Paid reads (FTS, Studio MCP tools, Perplexity) only as a handful of sample calls to confirm a data
  shape, and no Perplexity calls at all unless a verdict depends on one.
- Use subagents for parallel reading (Explore or general-purpose; Sonnet for inventory), at most two
  at a time. The ranking and the agent designs are yours, on Opus.
- Agent-first: design each move as something the agent does or offers, not a new form for the user.

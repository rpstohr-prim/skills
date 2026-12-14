> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# SD-5 — Terminal: an agent-first financial desktop ("Grok bot meets Bloomberg Terminal")

You are the lead of sub-thread **SD-5** of the Studio 2.0 design exploration. The SD lead session
("SD Studio 2.0 design") wrote this brief and reads your output; the CTO session ("CTO FTS Studio")
runs the wider Studio program. The owner is Russell Stohr. You run on **Opus at high effort**: this is
a full creative pass, and the owner has said the two earlier mockups were not what he was looking for.

**First acts:** rename this session `SD-5 terminal`. Create your log at
`<program-dir>/threads/SD5/log.md` and append a dated entry at the end of
every working session. Read, in this order:
1. `<program-dir>/README.md` and `threads/SD-design-2.0.md` (the original
   lead brief; its rules still hold).
2. `design-2.0/foundations.md` (vocabulary, answer anatomy, chips, cost states, approval grants, run
   record, House notes: all of it carries over).
3. `design-2.0/a-desks/concept.md` and `design-2.0/comparison.md` (the owner said "closer to desks but
   more dynamic"; know what Desks was, then go past it).
4. `design-2.0/STUDIO-2.0-PLAN.md` (the plan this pass will change; read §2, §3, §6, §7).
5. `threads/SD2/gap-matrix.md` §1 and §4.0, and `threads/SD3/pattern-library.md` §1 and §6.
6. `threads/SD/drive-map.md` (where to publish).
SD-1's `current-state.md` is there if you need what Studio ships today.

## The owner's direction (his words, 3 Dec 2026)

> "Let's stay focused on what an agent first financial studio (desktop) would look like including multiple
> browser windows each with a variety of widgets (studio widgets, chartIQ widgets, external app widgets
> e.g. a PowerIntell widget, a RegEventAnalysis widget, our own WayPoint widget etc.) each being
> controlled/interacting with a single underlying agent surface (supporting multiple agents); designated
> widgets can interact/follow each other while others remain independent. Think Grok bot meets Bloomberg
> Terminal, for institutional and retail traders. Closer to desks but more dynamic. Neither mockup alone
> was what I was really looking for. Take another full creative pass. Use my Grok bot meets Bloomberg
> terminal analogy; see where that leads us."

Take the analogy seriously and take it apart. What each half contributes, as the SD lead reads it:

**Bloomberg Terminal** gives: many windows across many monitors; dense, live, keyboard-first panels; a
command line with learnable mnemonics; colour-coded **linked groups** (change the security in one panel
and every panel in that colour follows, the rest stay put); saved layouts (Launchpad); news, charting,
screening, alerts and messaging as peers of equal rank; a per-seat contract.

**Grok bot** gives: an agent with presence and voice that is in the feed with you, reacts to what is
happening live, comments unprompted, answers in the same stream, can be summoned anywhere, and is reachable
from outside its own app. Reads the room rather than waiting for a form.

**Put together, the thesis for this pass:** *the agent is the terminal's command line, its linking
mechanism and its commentator, all at once.* The user composes a desk out of widgets, or asks for one;
the agent populates, links and narrates it; every widget is a view the agent can read, drive and explain;
several agents (Studio's, ChartIQ's, PowerIntell's, RegEventAnalyzer's, Waypoint's) speak through one
surface. Dynamic means the desk changes shape with the day: the agent can open a widget when something
happens and close it when it stops mattering, within the autonomy dial and with the record showing it.

## What this pass must design

### 1. Windows, desks and widgets
- **Windows.** Several real browser windows (one per monitor is the institutional case), each holding a
  **desk**: a layout of widgets. Windows of one workspace share state through the agent surface. A
  **workspace** is the saved set of windows, desks, links and widget settings (Bloomberg Launchpad);
  it has a name, an owner, members on team plans, and an exportable record.
- **Widgets.** Three kinds, one contract:
  - **Studio widgets:** thread (the agent surface itself, dockable or floating), answer, Today, watch feed,
    notebook, brief, newsletter draft, video and audio, run record, entity, **screener table** (natural
    language in, table out), **alerts**, usage and balance, House notes, article panel, regulatory calendar.
  - **ChartIQ widgets:** the ChartIQ chart app (see "ChartIQ facts" below): price chart with FTS news
    markers, "why did it move?" with citations, comparison charts, technical studies.
  - **External app widgets:** PowerIntell, RegEventAnalyzer, Waypoint, Apollo, RegLens Pro, **TVEyes**
    (broadcast monitoring, a partnership: live TV and radio mentions, transcripts and clips for the desk's
    entities and topics; Studio already has a TVEyes-backed broadcast collection type), and in time any MCP App. They render in a sandboxed frame, declare what context they accept and emit, and expose
    their own agent (where they have one) to the surface.
  - A widget declares: what context keys it **follows** (symbol, entity, topic/scope, time window, article,
    regulation), what it **emits**, its data sources and entitlements, its cost shape, and the commands the
    agent may send it. Design the catalogue and the "add a widget" moment (by asking, or from a palette).
- **Linking.** Colour-coded link groups, as in Bloomberg: widgets in the amber group share a context;
  widgets in the blue group share another; unlinked widgets stand alone. A user links by dragging a colour
  chip, or by asking ("link the chart, the news feed and the entity card"). The **agent is itself a member
  of every group it drives**: "show me Barclays" updates the amber group. Show what happens when a linked
  external widget cannot follow a key (it says so; it does not pretend).

### 2. One agent surface, several agents
- **One surface**: a command line plus thread that is reachable from every window (a dock, a bar, a
  hotkey, voice). It is the composer, the command line and the activity log in one. Natural language first;
  the agent **proposes mnemonics** for things the user does often ("type `w ukc` next time") and the
  mnemonics are listed in House notes. Keyboard-first on desktop.
- **Several agents**: Studio's research agent (FTS news, vector, regulatory, collections, watches, outputs),
  the chart agent (ChartIQ's own tools), PowerIntell (open-web research, labelled as not FTS), RegEvent
  Analyzer (regulatory event analysis), Waypoint (guidance and training on the terminal itself: the
  Companion posture), and the user's own MCP connections. Design how a request is **routed** (the surface
  picks, or the user addresses one: `@chart`, `@reg`), how agents **hand off** and share context, how they
  are **named and visible** in the thread (a participant list, not a hidden router), what each may do
  unprompted, and how their spend shows up on one balance.
- **Presence (the Grok half).** The agent comments on what is on screen when something earns it: a move
  on a linked chart that lines up with a watch finding, a regulatory deadline inside the window, a watch
  that went quiet. It speaks where the user is looking (a line under the widget, a status line, voice if
  on), never floods, and everything it says is in the record. The autonomy dial sets how much.

### 3. The desktop's daily jobs, each done by asking
Design and count (as SD-1 and SD-4 did: T typed input, C click, P window or page change):
monitor · chart · news · screen · alert · research · share, plus Studio's own: watch · make (brief,
newsletter, video, audio) · approve. Two must be shown end to end: a **morning open** (what the desk looks
like at 07:00 and what the agent has already done) and an **event** (a regulator publishes, or a name on
the desk moves: what the agent does across the linked widgets, what it asks, what it records).

### 4. Two users
- **Institutional:** many monitors, team workspaces, entitlements per data source, audit, approvals,
  per-desk budgets, a compliance record. The buyer checks these first.
- **Retail trader:** one window, one desk, a default workspace that already works (Today, a chart, a watch,
  the thread), pay-as-you-go credits, phone as a serious surface. The same product, fewer windows.
Show both openings. Say where the two diverge and where they must not.

### 5. Rights, cost and trust (carry the foundations, extend them)
- Every widget shows its **data sources and entitlements** (a small badge: FTS · ChartIQ · FMP delayed ·
  open web · the client's own feed) and whether that data may be sent to a model; the scope chip and
  "What I used" list the vendors, not just the FTS scope. Permission per data source is per user.
- The cost surface (balance always visible; estimate and cost on request) stays; add **workspace and desk spend**, per-agent spend
  on one balance, and what an always-on desk costs per day with "silent unless new" watches.
- The run record covers every agent and every widget action the agent took (opened, linked, changed
  symbol), exportable per workspace.

### 6. Carry-over and the plan
- Every paid capability in `foundations.md` §10 keeps a home: say where each lives as a widget or a
  command. Collections = watches, insight channels = notebooks, as before.
- Write a short section **"what this changes in the plan"**: which of the plan's phases and ST-n threads
  change, what is new (widget contract, linking bus, multi-agent routing, MCP Apps host, workspaces,
  alerts, screener), and what the earlier B and A treatments contributed that survives.

## Partner widget facts

Where an external widget (a chart app, a broadcast feed) comes from a partner, file the non-confidential interface facts you may rely on in `<program-dir>/threads/<thread>/<partner>-interfaces.md` and point the thread at it. Design the widget contract so the partner app is one instance of it, not a special case.

## Output

### Part 1: the concept (report this as a milestone before Part 2)
`studio-program/design-2.0/d-terminal/concept.md`, covering sections 1–6 above in that order, with
ASCII or SVG layout sketches for: a three-monitor institutional workspace, a one-window retail desk, the
agent surface in its docked and floating forms, a link-group change propagating, the morning open, and
the event. Explore the key creative axis in two or three **variants** inside the concept (for example:
*the agent composes the desk* versus *the user composes and the agent fills*; or *thread-centred* versus
*widgets-centred with the thread as one widget*) and recommend one, saying why.

### Part 2: the mockup
`studio-program/design-2.0/d-terminal/mockup/`: standalone HTML, CSS and JS, no build step, reusing the
shared engine in `design-2.0/shared/` (copy it in so the mockup stands alone) and SD-4's real FTS content
in `shared/data.js` before spending any new paid calls. It must:
- show **several windows**: simulate monitors as switchable virtual windows inside one page, and also offer
  "open in a new tab" so two real browser tabs of the mockup act as two windows that stay in step (use
  `localStorage` events; wrap every access in try/catch; the page must work without it);
- let the user **add, move, resize, link and unlink widgets** (a simple grid is fine) and ask the agent to
  do the same by typing;
- include at least one **ChartIQ-shaped chart widget** (a plausible stand-in drawn with Canvas; label it as
  a stand-in for the ChartIQ MCP App) with FTS news markers and "why did it move?";
- include at least one **external app widget** stand-in (PowerIntell or RegEventAnalyzer) that follows a
  link group and one that is unlinked;
- show the **multi-agent** surface: named agents, routing, a hand-off, and one agent commenting unprompted;
- run the **morning open** and the **event** as scripted scenes from a "Walk a scene" menu, plus the daily
  jobs as walks;
- show entitlement badges, the cost card, workspace spend, the run record, and the approval card;
- work at **375 px** (the retail phone posture: the thread plus one widget at a time, swipeable) and in
  dark and light themes.
Publish it as a **private artifact** (load the `artifact-design` skill first; use the artifact tools your
session offers). Put the URL in the concept and your log.

### Also
- Mirror `concept.md`, the mockup files and your log to the Drive folder **"SD4 Treatments and mockups"**
  (id `<drive-folder-id>`) in a new subfolder `d-terminal`, with the Google Drive
  connector's `create_file`: `disableConversionToGoogleType: true`; for any file, set `base64Content` to
  `sha256:<64 lowercase hex>:<absolute path>` and the app supplies the bytes. Revisions are fresh uploads
  with the same title; never trash or share a Drive file.
- A findings summary (ten lines at most) appended to `threads/SD5/log.md`, with the artifact URL and the
  paid-call count, and "SD-5 reported" in your final message.

## Rules
- **No code changes to Studio.** No FTS-Web worktrees, branches, commits or PRs. Mockups live in
  `studio-program/design-2.0/` only.
- **Never sign in as the owner or use his credentials.** Don't look for tokens, cookies or secrets.
- Never call `/generative/generate`. Don't run SQL. Don't start Studio's dev server. The static server
  entry `sd4-mockups` in `FTS Web/.claude/launch.json` serves `design-2.0/` on port 8765 for checking;
  stop it when done.
- No outbound messages or posts. Artifacts stay private. Don't message the CTO or the ChartIQ project
  directly; the SD lead reports for you and relays questions.
- Paid reads: at most **10** calls across the thread, only after SD-4's `data.js` content proves
  insufficient; log each. No Perplexity calls.
- Subagents: at most two at a time (Sonnet for mockup plumbing and content gathering; the concept, the
  variants and the recommendation are yours on Opus at high effort).
- "Source or silence", app-drawn cost and approval cards, never-relax gates, no behavioural tracking: all
  of `foundations.md` applies unless this brief says otherwise.
- Append to your log at the end of every working session.

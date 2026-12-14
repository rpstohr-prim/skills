> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# SD-4 — Treatments and mockups for an agent-first Studio 2.0

You are the lead of sub-thread **SD-4** of the Studio 2.0 design exploration. The SD lead session
("SD Studio 2.0 design") wrote this brief and reads your output; the CTO session ("CTO FTS Studio")
runs the wider Studio program. The owner is Russell Stohr. You run on **Opus at high effort**: this is
the design synthesis the whole exploration exists for.

**First acts:** rename this session `SD-4 treatments`. Create your log at
`<program-dir>/threads/SD4/log.md` and append a dated entry at the end of
every working session. Read, in this order:
1. `<program-dir>/README.md` and `threads/SD-design-2.0.md` (the lead brief:
   the owner's ask and "What the treatments must answer" are binding).
2. `threads/SD1/current-state.md` and `threads/SD1/simplification-list.md` (Studio as it ships; the
   KEEP-PAID notes).
3. `threads/SD2/gap-matrix.md` (G1–G11 agent designs, §4.0 shared foundations, §5 Perplexity-only verdicts).
4. `threads/SD3/pattern-library.md` (12 patterns, §6 cross-source table, §7 starting points).
5. `threads/SD/drive-map.md` (where to publish).
Appendices (`SD1/notes-*.md`, `SD2/working/*`, `SD3/notes-*.md`) are there when you need control-level detail.

## Why this exists

The owner wants Studio simpler, especially across Discover, Understand and Communicate, and
**agent-first** rather than chat bolted on. SD-1 measured today's product, SD-2 said what an
agent-first Discover must do on FTS data, SD-3 gathered the patterns worth taking. Your job is to
turn that into **two or three distinct design treatments**, then **interactive mockups of the strongest
one or two**, so the owner can see and click the choices before anyone writes a plan or code.

## The job

### Part 1: treatments (2 or 3, distinct)

Each treatment is a different answer to "what do you see when you open Studio, and where does the
agent live?" Make them differ on that axis, not on colour. Three seeds, drawn from SD-3's sources;
use, merge or replace them, but say why in your log:

- **A. Desks** (Hermes Bot Mode, Muse side chats, Perplexity Teammates). Topic desks replace zones.
  A desk = a standing watch + its thread + its outputs (insights, briefs, newsletters, video, audio).
  Home is the roster: which desks are active, which need you (approval badge), the feed of what changed.
- **B. One thread** (Perplexity Computer, Muse chat). One conversation canvas with a work-product pane
  beside it. Discover, Understand and Communicate collapse into chips on every answer: Ask → Watch →
  Make. Home is the thread with today's brief as its first card; the old zones become a Library of
  saved objects.
- **C. Feed first** (Muse Feed and Ideas, Perplexity Finance home, Waypoint HUD). Studio opens on a
  feed of cards from standing watches and the daily brief, with the agent as an orb or side companion.
  Chat is secondary; every card carries approve, discuss and make actions.

For **each treatment**, write `studio-program/design-2.0/<slug>/concept.md` covering, in this order:

1. **The first screen** and the agent's posture (what it shows unprompted, where the user steers).
2. **Information architecture.** What becomes of each of the 8 zones. Discover, Understand and
   Communicate as one flow from question to understanding to output. Build, Integrate, Market and
   Solutions: merged, moved or kept, with the SD-1 item 12 "Connect and extend" idea as one option.
3. **The agent's responsibilities**: what it does unprompted (watch, brief, draft, blind-spot
   briefings), what it offers, what it never does without approval (publish, send, spend over a
   threshold). Use SD-3's autonomy dial and Waypoint's "the human commits".
4. **The five core jobs**, each as a numbered walk-through with the step count, against SD-1's
   baseline table (§1 of current-state.md): find news on X (keyword, semantic, and **in scope**:
   SD-2 G2), understand it (analysis depth, entity strip, tone: G3, G8, G9), brief, newsletter,
   video and audio. Add two agent-first jobs: **a deep research run** (G1) and **"watch this"**
   (one-step tracking with a plain-language rule).
5. **PowerIntell gaps closed**: a table mapping G1–G11 to where each lives in this treatment, and
   how the Perplexity-only items P1–P4 appear (a labelled "open web" option, a decline, or absent).
   Don't assume the owner's answer; show the surface that works either way.
6. **What carries over and where**: collections, insight channels, daily brief, house brief,
   newsletters (Builder, My Newsletters, Browse), video, audio, regulatory add-on, distribution lists,
   v1 API, MCP, API keys, apps (Apollo, RegLens Pro, PowerIntell). Every **KEEP-PAID** item in
   SD-1's list keeps a home or is flagged in a "needs the owner" line.
7. **Cost surface**: the always-visible balance that goes down as runs spend; where the user can ask
   for an estimate before a run, or what a run cost after (no default quote or receipt); what happens
   when credits run out or a gate denies. Design the surface, not the prices (the owner
   is revisiting billing). SD-2 §4.0 has rate shapes; SD-3 pattern 10 says nobody does this yet.
8. **Trust surface**: source chips carrying the FTS document id on every claim ("source or silence");
   the scope chip ("Answering from: UK Conduct Regulation · 30 days · FTS only"); "what I used";
   the run record; editable memory with a review gate.
9. **Phone**: the same session at 375 px: one chat or feed, one editable progress line, approval
   cards, push for needs-you.
10. **Risks and what this treatment gives up.**

Then `studio-program/design-2.0/comparison.md`: the treatments side by side on the owner's criteria
(agent-first, fewer places, gaps closed, carry-over, cost visible, phone), with your recommendation
of the strongest one or two to mock up, and why. Tell the SD lead at this point (a line in your
final message of that session is enough: the lead reads your log and comparison.md).

### Part 2: interactive mockups (strongest one or two)

Standalone HTML, CSS and JS in `studio-program/design-2.0/<slug>/mockup/`, outside the FTS-Web repo.
No build step, no framework install: a single `index.html` plus a few files is ideal. Load libraries,
if any, only from the hosts the artifact-design skill allows, pinned to exact versions.

- **Clickable across the core jobs.** Every screen is reachable from the first screen; the seven jobs
  above each have a path; back always works. Simulate the agent with scripted, realistic content:
  streamed-looking replies, status line updating, a cost card that waits for approval, a run record
  that fills, source chips that open an article panel.
- **Real FTS content where practical.** Small samples through existing read paths: the Studio MCP
  read tools in your session (`search_news`, `get_trending_entities`, `get_daily_brief`,
  `list_collections`) or the `fts-vector-search` / `fts-stages-query` skills. **Budget: at most 15
  paid calls across the whole thread**, each small. Log every call. Otherwise use clearly plausible
  but invented content, marked as such in the mockup's footer. Never invent a real outlet's headline;
  invented headlines get an invented outlet.
- **Phone width works.** Every screen at 375 px as well as desktop; a width toggle in the mockup is welcome.
- **Publish each treatment's mockup as a private artifact** (load the `artifact-design` skill first,
  and `artifact-capabilities` only if you need runtime capabilities). Keep the artifact private.
  Put the artifact URL in your log and in `comparison.md`; the SD lead sends it to the CTO and owner.
- Also publish `concept.md`, `comparison.md`, your log and the mockup files to the Drive folder
  **"SD4 Treatments and mockups"** (id `<drive-folder-id>`) with the Google Drive
  connector's `create_file`: `parentId` = that id, `contentMimeType` `text/markdown` or `text/html`
  (and `text/css`, `text/javascript`), `disableConversionToGoogleType: true`. Make a subfolder per
  treatment (`application/vnd.google-apps.folder`). The connector cannot replace a file's contents,
  so a revision is a fresh upload with the same title; never trash or share a Drive file.

## Design constraints (from the three reports; treat as requirements)

- **Agent first.** The scope chip, depth chip and cost quote are the steering surface (SD-2 §6).
  No filter sidebars; controls appear as chips the agent pre-fills and the user can tap or say.
- **Source or silence** (SD-3 pattern 3, Waypoint rule 5): no claim without an FTS document; "no
  source found" is an answer. Citation style: Studio's linked `(Outlet, Month DD, YYYY)` inline plus
  an article rail with hover highlight; numbered chips are allowed as a compact mode over the same
  objects (SD-2 §4.0).
- **Cost on the balance**, with an estimate and the actual cost on request, and no default quote or
  receipt (owner rule 14 Dec 2026; supersedes SD-1 item 8 and SD-2 §4.0 on this point). Approval cards are drawn by the app, with scoped grants (once / this task / always /
  deny) (SD-3 pattern 4).
- **Silent unless new** for watches; zero change costs nothing (SD-3 pattern 2).
- **Status line plus run record**, exportable (SD-3 pattern 5; Waypoint Record).
- **Autonomy dial** with gates that never relax: publish, send, spend over threshold (SD-3 pattern 11).
- **Work product beside the conversation** (SD-3 pattern 9): the draft brief, newsletter or script
  renders in a pane while the agent continues.
- **One vocabulary**: one name for "what I watch" and one for "where findings land" (SD-1 item 3);
  old names stay as aliases in the API and MCP. Keep the data model (collections, recipes, insight
  channels) underneath; change the front door.
- **Don't port PowerIntell's mechanics** (SD-2 §6): no behavioural tracking, no facet sidebar of
  prompt hints, no fake follow-ups.
- **Don't design away anything customers pay for without flagging it** (SD-1 KEEP-PAID: Free tier's
  unlimited collections and channels, 3 newsletters, Pro avatar, video, distribution lists,
  pipelines advertised on Pro 25, My Newsletters' running scheduler, Apollo and RegLens Pro apps,
  the regulatory add-on, "API Key & SDK" on every plan).
- **Fix-regardless defects** (SD-1's table of 10) are not design work; assume them fixed.

## Where things are

- Reports and appendices: `<program-dir>/threads/SD1/`, `SD2/`, `SD3/`
  (screenshots in `SD3/refs/`; the six Waypoint ones are client-confidential mocks: look, don't reuse
  their imagery or the Broadridge name).
- Studio code, if you need to check a detail: `<product-repo>`, **read from
  `origin/main` only** with `git -C "$HOME/Documents/Projects/FTS Web/FTS-Web" show origin/main:<path>`.
- Waypoint for posture reference: `<waypoint-repo>/docs/02-experience-design.md`
  and `mockups/index.html` (read only).
- Studio's visual language today: `client/src/index.css` and `tailwind.config.ts` on `origin/main`,
  shadcn/ui components. Treatments may keep or change it; say which.

## Output checklist

- `studio-program/design-2.0/<slug>/concept.md` for each treatment (2 or 3).
- `studio-program/design-2.0/comparison.md` with the recommendation.
- `studio-program/design-2.0/<slug>/mockup/` for the strongest one or two, each published as a
  private artifact; URLs in `comparison.md` and your log.
- Everything mirrored to the Drive folder.
- A findings summary (ten lines at most) appended to `threads/SD4/log.md`, with the artifact URLs
  and the paid-call count, and "SD-4 reported" in your final message. Report the treatments
  (Part 1) as a milestone before starting Part 2, so the SD lead can pass them on.

## Rules

- **No code changes to Studio.** No FTS-Web worktrees, branches, commits or PRs. Mockups live in
  `studio-program/design-2.0/` only.
- **Never sign in as the owner or use his credentials.** Don't look for tokens, cookies or secrets.
  If a mockup needs a real signed-in screenshot, write the request in your log; the SD lead passes it on.
- Never call `/generative/generate`. Don't run SQL. Don't start Studio's dev server.
- No outbound messages or posts. Artifacts stay private until the owner shares them. Don't message
  the CTO directly; the SD lead reports for you.
- Paid reads: the 15-call budget above; no Perplexity calls.
- Subagents: at most two at a time (Sonnet for content gathering and mockup plumbing; the design
  decisions, concepts and comparison are yours on Opus).
- Append to your log at the end of every working session.

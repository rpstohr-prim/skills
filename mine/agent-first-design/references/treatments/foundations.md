> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Studio 2.0 — shared foundations for all three treatments

SD-4, 25 Nov 2026. The three treatments (`a-desks/`, `b-one-thread/`, `c-feed-first/`) differ on one axis: **what you
see when you open Studio, and where the agent lives**. Everything on this page is the same in all three, so the
treatments can be compared on posture rather than on details. Each concept says where these pieces sit in its layout.

Sources: SD-1 `current-state.md` and `simplification-list.md`, SD-2 `gap-matrix.md` (§4.0, G1–G11, §5), SD-3
`pattern-library.md` (patterns 1–12). Prices below are **shapes, not prices** (the owner is revisiting billing);
"cr" means credits, and every figure is a placeholder taken from SD-2's rate table.

---

## 1. One vocabulary (SD-1 item 3)

| The user sees | What it is underneath | Old names kept as aliases (API, MCP, deep links) |
|---|---|---|
| **Watch** — "what I watch", written as one plain-language rule ("Tell me when the FCA or PRA publishes anything on consumer duty; check daily at 07:00; quiet unless new") | a collection (`saved_searches`, `ftsStages`, FTS channel ids, regulatory taxonomy) + a recipe (schedule, prompt, model) | collection, saved search, channel, recipe, automation |
| **Where findings land** — named per treatment: **Desk** (A), **Notebook** (B and C) | an insight channel (`insight_channels`, `insight_channel_publications`) | insight channel |
| **Output** — Brief, Newsletter, Video, Audio, Report | daily-brief profile, newsletter config + editions, video, audio, research run report | daily brief, newsletter, video brief, podcast |
| **Run** — any agent job that spends: an answer, a research run, a watch check, a make job | new `runs` record (plan, steps, sources, approvals, credits); research runs per SD-2 G1 | — |
| **Answer** — one agent reply with its article set | `brief_messages` row + article ids (SD-2 G5 "stored answer object") | — |

The data model does not change shape: collections, recipes and insight channels stay, the v1 API and MCP keep
`collections` and `insight_channels`. Only the front door and the words change.

## 2. The answer (same object in every treatment)

```
┌ Answering from: UK Conduct Regulation · 30 days · FTS only ▾ │ Depth: Analysis ▾ │ Framed for: Compliance ┐
│ Summary (3–5 bullets) … the FCA's second consumer-duty review (Outlet, Nov 18, 2026) found …             │
│ Analysis / Key insights / What to watch (analysis depth only)                                              │
│ Key players: [FCA] [PRA] [Lloyds] [Nationwide]          Tone: cautious (opinion over the cited set)        │
│ Ask next:  • Which firms were named?  • What deadlines fall in Q1?  • How did coverage change since July?  │
│ Do next:   [Watch this]  [Make ▾ brief · newsletter · video · audio · report]  [Save to …]  [Share]       │
│ 12 sources · 6 cr · What I used ›                                                                          │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
                                         article rail: cards with outlet, date, FTS id; hover highlights claim
```

- **Citations** (SD-2 §4.0): inline linked `(Outlet, Month DD, YYYY)`, outlet names normalised; article rail with hover
  highlight. A compact mode shows numbered chips `[3]` over the same objects (phone default). Every chip carries the
  FTS document id and opens the article panel (title, outlet, date, summary, passage that supports the claim, FTS id,
  "open original").
- **Source or silence** (SD-3 pattern 3, Waypoint rule 5): the reduce step drops any sentence without an article id.
  "No FTS source found for that" is a complete answer, followed by an offer (widen scope, widen window, open web if
  enabled).
- **Syndication collapse is a precondition** (SD-2 G7): one card per story with "+3 outlets".
- **Ask next** = 3–5 questions drawn from the retrieved set, run in the same thread (G4). **Do next** = actions (G5).
  No fake follow-ups.

## 3. Steering chips (SD-2 §6: chips the agent pre-fills, never a filter sidebar)

| Chip | Values | Default inferred from |
|---|---|---|
| **Scope** "Answering from:" | All FTS news · a Watch / collection · a Desk or Notebook's sources · a regulatory boundary (jurisdiction, agency, doc type; add-on) · two scopes side by side (comparative) · **+ Open web (labelled)** if the org allows it | the words ("in my FCA watch"), the surface the user is on, the last scope used |
| **Window** | 48 h · 7 d · 30 d · 1 y · custom up to ~3 y (long windows chunked into calendar slices) | the words ("latest", "since 2024"); persona default |
| **Depth** | Brief (≤250 words) · Analysis (800–1,500 words, PowerIntell sections) · **Research run** (G1, background, plan card) | the question's shape; multi-part or long-span questions get an offer to escalate |
| **Framed for** | the persona from House notes (Compliance, Comms, Research …); frames, never recommends (MiFID guard, G10) | House notes |

Tapping a chip opens a small sheet; saying it ("make that a year", "only my FCA watch") does the same. A thin in-scope
result says so and offers to widen; widening is a visible chip change, never a silent fallback.

## 4. Cost: estimate, approve, receipt (SD-1 item 8, SD-2 §4.0, SD-3 pattern 10)

Nobody in SD-3's set quotes before a run. Studio does, with three states and one rule: **the app draws the card,
not the model**, and the numbers come from the estimate service (`/api/v1/estimate` logic), not from generated text.

| State | When | What the user sees |
|---|---|---|
| **Under threshold** | estimate below the user's "ask me above" setting (default 25 cr) | the run starts; the status line shows a live meter; a receipt line closes the answer ("6 cr · balance 2,394") |
| **Quote** | estimate above the threshold, any research run, any new recurring spend, any external billing | a **cost card**: what it will do (plan in one line), estimate as a range ("≈ 110–160 cr"), balance after, and buttons **Run** · **Cheaper version** (shows the alternative, e.g. "Analysis depth, 30 days ≈ 18 cr") · **Edit plan** · **Not now**. Recurring spend adds a **monthly cap** field ("quiet days cost 0; cap 200 cr / month") |
| **Receipt** | after every run that spent | receipt line on the answer; full breakdown in the run record (each search, full-text read, model call, credits); "estimate was 110–160, used 132" |

- **Denial or "Not now":** nothing is spent; the plan is kept as a draft the user can reopen; the agent says what it can
  do for free (answer from already-retrieved articles).
- **Not enough credits:** the card says so before running, shows the balance, the cheaper version, and **Top up** or
  **Ask your admin** (team plans). Never a silent fallback to a worse answer (today's Discover behaviour).
- **External billing:** video on the user's HeyGen account says "Rendering is billed by HeyGen to your account; Studio
  part ≈ 4 cr". Same card, honest split.
- **Balance:** a pill in the header in every treatment ("2,400 cr"), tap for Usage. Running low (<500) turns the pill
  amber and lowers the auto-approve threshold to zero.
- **Watches:** "silent unless new" (SD-3 pattern 2): a cheap no-model check (FTS count since last run) gates the model;
  zero change costs only the search credit, or nothing if the platform absorbs checks (owner's call).
- The prices are the owner's; the surface works for any price list, including bundled ("included in your plan") items,
  which show as "0 cr · included".

## 5. Approval cards and the autonomy dial (SD-3 patterns 4 and 11, Waypoint "the human commits")

**Approval card** (drawn by the app, never by the model): exact action text, exact recipients or audience, what it costs,
"See details" (the draft and the run record), and grants:

| Grant | Meaning |
|---|---|
| **Once** | this action only |
| **This task** | every step of this run or this edition |
| **Always for …** | e.g. "always send the Weekly UK Conduct newsletter to the Compliance list on Mondays" — saved as a standing grant, listed and revocable in Settings › Grants |
| **Deny** | nothing happens; the draft stays |

**Autonomy dial** (one control in Settings and in House notes): **Quiet** (answers when asked; watches only post when
new) · **Helpful** (default: daily brief, blind-spot notes, drafts scheduled editions for approval) · **Proactive**
(also proposes watches and research runs, pre-drafts outputs from new findings).

**Gates that never relax at any dial setting:** sending to people (email, newsletter, distribution list), publishing
or sharing outside the org (public link, social), spending over the user's hard ceiling or the org's, creating a new
recurring spend, deleting anything, using the open web when the org has it off. Standing grants can cover a send, but
only one the user set up by name.

## 6. Status line and run record (SD-3 pattern 5, Waypoint Record)

- **Status line**: one line under the agent, edited in place: "Searching 2025 Q1–Q2 · 312 candidates → 46 kept · reading
  9 of 14 · 38 of ~150 cr". Tap opens the record. The user can **steer** (type while it runs: redirect, queue, or "add
  this after the next step") or **stop** (keeps what is done, charges only what was spent).
- **Run record**: plan steps that tick; every search (query, scope, window, engine, hits, kept); syndication clusters
  collapsed; full texts read; entities resolved; model and tokens per step; credits per step; approvals (who, when, which
  grant); outputs made; delivery state (delivered / failed / unverified, SD-3 Hermes). Export as PDF or JSON. On team
  plans, records are visible to the team: the compliance-grade shared log none of SD-3's sources has.
- **What I used** (SD-3 pattern 6, Waypoint "What I can see"): scope, window, depth, persona, memory lines that applied,
  articles used and dropped. One switch: "answer without my House notes".

## 7. House notes: editable memory with a review gate (SD-3 pattern 7)

One readable page per user (and one per org on team plans): role, jurisdictions, audiences and lists, house style,
exclusions ("not relevant" taps), standing grants, autonomy dial. The agent **proposes** changes in one line ("Save
'UK spelling, no exclamation marks' as house style?") and the user accepts, edits or rejects; the page shows a diff
history. Stored in today's `user_agent_memory`, widened. No behavioural tracking (SD-2 §6).

## 8. What the agent does (common contract; the treatments differ on where it shows)

- **Unprompted:** runs Watches on schedule (silent unless new); writes the daily brief (house brief for users with none,
  as today); blind-spot notes "You may be missing" from explicit interests vs trending (G6, opt-in); drafts scheduled
  editions (newsletter, audio) for approval; reports delivery state; proposes House notes changes.
- **Offers:** Ask next, Watch this, Make, escalate to a research run, widen a thin scope, the cheaper version.
- **Never without approval:** the gates in §5.

New agent tools the treatments assume (all from SD-1 item 2 and SD-2): `search_in_scope`, `start_deep_research` /
`get_research_status`, `show_entity`, `create_watch` (one-step `setup_topic_tracking` without the five-question
interview), `run_watch_now`, `save_answer_as_insight`, `make_output(kind, from)` for brief / newsletter / video / audio,
`reformat_answer`, `email_answer`, `share_answer`, `estimate`. Metering of agent tool turns must be settled first
(SD-1 item 9, SD-2 §4.0 open item).

## 9. Perplexity-only items: the surface that works whichever way the owner decides (SD-2 §5)

| Item | Surface | If the owner says no |
|---|---|---|
| **P1 open web** | a labelled scope option "+ Open web (not FTS · Brave)"; results in a separate block headed "From the open web — not FTS sources", grey chips without an FTS id; never mixed into in-scope answers | the option disappears; answers say "FTS sources only" in the scope chip |
| **P2 filing text** | the agent says "FTS has news about this filing, not the filing text" and answers from the news; an optional "SEC EDGAR" source in Connections if an adapter is built | the same sentence, no EDGAR option |
| **P3 general knowledge** | a labelled grey block "Background — not from FTS sources, uncited", collapsed by default, org switch | "No FTS source covers that. Here are related articles." |
| **P4 deep research** | the Research run (G1) on FTS; scope chip shows "FTS only" | — (G1 replaces it either way) |

PowerIntell itself keeps **one** entry point (Connect and extend › Apps) until G1–G5 ship (SD-1 item 13).

## 10. Carry-over: every paid capability keeps a home (SD-1 KEEP-PAID)

The underlying objects and APIs stay in all three treatments. Each concept gives the placement for its layout; the
"needs the owner" lines are the same in all three:

- **Pipelines** are on the Pro 25 tier list but admin-only. All treatments show multi-step Watches ("watch → write →
  make → send for approval") as the customer-facing form of "Agentic Intelligence Pipeline". **Needs the owner:** ship
  them as Watch chains, or stop advertising pipelines.
- **My Newsletters** (re-sends the daily brief on a cron; the only newsletter scheduler that runs today) becomes a
  newsletter "kind: brief re-send"; schedules migrate unchanged. **Needs the owner:** check usage before any change.
- **Video schedules** (UI, no runner): the agent becomes the runner (a Watch whose Make step is video, approval per
  edition). **Needs the owner:** build that, or remove the schedule UI with notice.
- **Free tier** keeps unlimited Watches and Desks/Notebooks and 3 newsletters. Recurring watch checks spend platform
  money; **needs the owner:** whether Free watches get a check-frequency floor (e.g. daily) rather than a count limit.
- Regulatory add-on, Pro avatar, video, distribution lists, Apollo / Apollo Pro / RegLens Pro apps, "API Key & SDK" on
  every plan: placed in every concept with their gates unchanged.

## 11. Visual language

All three treatments keep Studio's current identity (dark default: wolf `#1B1A1A`, charcoal cards `#232323`, lime
`#C3E94C` highlight, blue `#4176FF` secondary, Inter body, Space Grotesk display) and add a light theme. Two new
semantic colours: **amber** for "needs you" and quotes, **grey** for anything not from FTS (open web, background).
Lime stays reserved for the user's own primary action, so a lime button always means "you commit".

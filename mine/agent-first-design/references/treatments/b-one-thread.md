> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Treatment B — One thread

SD-4, 25 Nov 2026. **Opening answer: you see a conversation that has already started.** Studio opens on one thread whose
first card is today's brief and what changed in your watches; the agent *is* the canvas, and its work product (a draft
newsletter, a research report, a run record) renders in a pane beside it. Discover, Understand and Communicate stop
being places and become three moves on every answer: **Ask → Watch → Make**. The old zones become a **Library** of saved
objects.

Sources of the posture: Perplexity Computer (prompt beside memo), Muse (one long chat, side chats, Library, approval
cards), Hermes (preview pane, one editable progress bubble), Waypoint (Companion posture, Record, the human commits).
Everything common to all three treatments (vocabulary, answer anatomy, chips, cost states, approval grants, run record,
House notes, P1–P4 surface) is in `../foundations.md`; this file says where those pieces live in B and what is unique.
Vocabulary in B: **Watch** (what I watch) and **Notebook** (where findings land).

---

## 1. The first screen and the agent's posture

```
┌ FTS Studio ─────────────────────────────── ● Searching… (status line) ──── 2,400 cr ── 🔔2 ── avatar ┐
│ ▤ │  Tue 25 Nov                                                 │  WORK PANE                           │
│ T │  ┌ TODAY ──────────────────────────────────────────────┐     │  (empty: "Drafts, reports and run    │
│ h │  │ Your brief · 07:00 · 5 points, each cited · ▶ Listen │     │   records open here while we keep    │
│ r │  │ Watches: UK Conduct 3 new · Crypto custody quiet ·   │     │   talking")                          │
│ e │  │          Regional banks CRE 1 new                     │     │                                      │
│ a │  │ You may be missing: ESMA MiCA guidance (trending)    │     │  Tabs when filled:                   │
│ d │  │ Waiting on you: Weekly UK Conduct newsletter · Review│     │  Draft · Sources · Record            │
│   │  └──────────────────────────────────────────────────────┘     │                                      │
│ Li│  (answers, watch updates and approvals follow in order)      │                                      │
│ br│  ┌ Answering from: All FTS news · 7 days ▾ ┐                 │                                      │
│ ar│  [ Ask, or tell me to watch or make something…    🎤  ➤ ]     │                                      │
│ y │                                                              │                                      │
└───┴──────────────────────────────────────────────────────────────┴──────────────────────────────────────┘
```

- **What it shows unprompted:** the **Today card**, written once a day at the user's brief time (house brief for users
  with no profile, as today): 3–5 cited points, a line per watch that has something new (quiet watches are named but
  greyed), up to two blind-spot notes (G6, opt-in), and anything **waiting on you** (drafts for approval, research
  plans to approve, failed deliveries). Nothing else interrupts during the day except a watch result the agent judges
  material, which arrives as one card in the thread (several at once merge into one digest card).
- **Where the user steers:** the composer, with the scope chip sitting on it; the chips on every answer (scope, window,
  depth, framed for); Ask next and Do next rows; typing while a run works (redirect, queue, add after next step).
- **The rail** on the left is the Library (Thread, Watches, Notebooks, Outputs, Runs), collapsed to icons by default.
- **The thread** is one continuous conversation with date dividers and full-text search. Any answer can be **opened as
  a side thread** (Muse side chats): a topic thread attached to a Notebook, which the main thread stays aware of. Side
  threads are how a topic becomes shareable with a team.
- **Avatar and voice:** the header toggle swaps the composer for a talk bar (push-to-talk, captions always, replies
  never wait for the picture: Waypoint's rulings). Pro and trial only, as today.

## 2. Information architecture

**Four places instead of eight zones:** the Thread (home), the Library, Connect and extend, Settings.

| Today | In B |
|---|---|
| **Home** (Agent, Dashboard, Daily Briefs tabs) | The Thread. Today card replaces the Daily Briefs hero; dashboard tiles become "pin to Today" lines the user adds by asking ("pin the Regional banks notebook to Today") |
| **Discover › Search** | Asking in the composer. Keyword and semantic are blended by the agent; no checkbox, no model picker (model per depth moves to Settings › Advanced) |
| **Discover › Collections**, type selector, 7 type workspaces | Library › **Watches**. A watch is created in one step from any answer; the type workspaces (portfolio, prediction markets, regulatory scanning, broadcast, FTS Apollo channel) become the **advanced rule editor** behind a watch's "Edit rule" |
| **Discover › Search Lab** | Unchanged, system admin only |
| **Understand › Workbench** (5-step wizard) | Gone as a place. "What a watch writes" (prompt style, depth, model, schedule) is a section of the watch, edited by asking or in one form |
| **Understand › Insight Channels** | Library › **Notebooks**: each notebook is a feed of saved findings and answers, with its side thread |
| **Understand › Pipelines** (admin) | Multi-step watches ("watch → write → make → ask me to approve") in Library › Watches; see "needs the owner" |
| **Communicate › Newsletters / Video / Audio**, the 6 orphan pages | **Make** on any answer, finding or notebook; drafts render in the Work pane; Library › **Outputs** lists Briefs, Newsletters (one surface: built · brief re-send · subscriptions), Video, Audio, Reports |
| **Communicate › Distribution Lists** | Settings › **Audiences** (also named in House notes, so "send to the Compliance list" resolves) |
| **Build, Integrate, Market** | **Connect and extend** (SD-1 item 12): tabs API & SDK (keys, playground, docs, Swagger) · MCP · Connections (HeyGen, ElevenLabs, sources, EDGAR if built) · Apps (Apollo, Apollo Pro, RegLens Pro, PowerIntell) |
| **Solutions** | Deleted (already unmounted; `/app/solutions` keeps redirecting) |
| **Settings** | Account, Team, Usage, House notes, Grants, Audiences, Advanced |

**One flow from question to output:**
`Ask` (answer at brief depth, cited, scoped) → `Understand` (tap depth to Analysis: sections, key players, tone; tap an
entity for an entity brief; Ask next) → `Watch` (one tap keeps it coming) → `Make` (brief, newsletter, video, audio,
report from this answer, in the Work pane) → `Approve` (app-drawn card before anything goes to people). No page
changes; nothing is re-asked, because the answer carries its topic, scope, articles and the House notes carry voice,
audience and style.

Deep links: every old route redirects (`/app/discover/search?q=` opens the thread with that question; `/app/understand/
insight-channels/:id` opens the notebook).

## 3. The agent's responsibilities

The common contract is `../foundations.md` §8. Where it shows in B:

| | What | Where in B |
|---|---|---|
| **Unprompted** | run watches, silent unless new | Library badge always; a thread card only when material |
| | daily brief | Today card |
| | blind-spot notes (G6, opt-in) | Today card, "You may be missing", with Watch / Not relevant |
| | draft scheduled editions | Today card "Waiting on you" + Work pane draft |
| | report delivery state | the edition's card: delivered · failed · unverified |
| | propose House notes changes | one line under the answer that triggered it |
| **Offers** | Ask next, Watch this, Make, research escalation, widen scope, cheaper version | rows under each answer; cost card |
| **Never without approval** | send, publish/share outside org, spend over threshold, new recurring spend, delete, open web if off | app-drawn approval card in the thread, mirrored in the Work pane |

**Autonomy dial** default **Helpful**. "The human commits" is literal: the only lime button on a send card is the user's.

## 4. The seven jobs, step by step

Counting as SD-1 (§1 of `current-state.md`): C = click, T = typed input (one field or one message; Enter counted as a C,
as SD-1 did), P = page change. Start: signed in, on the Thread.

**Job 1 — Find news on X.**
- *Keyword:* 1. type "latest on FCA consumer duty" · 2. Enter. Answer at brief depth, cited, with the article rail in the
  Work pane's Sources tab. **1T + 1C, 0P.**
- *Semantic:* the same two steps. The agent blends keyword and semantic itself (SD-1 item 7); a "passages" link on each
  card shows the matched passage. **1T + 1C, 0P.**
- *In scope (G2):* 1. type "what changed on consumer duty this month in my UK Conduct watch" · 2. Enter. Scope chip
  reads "Answering from: UK Conduct (watch) · 30 days · FTS only"; thin results say "only 3 articles in scope; widen?"
  Or tap the scope chip, pick the watch (2C), then ask. **1T + 1C (or 1T + 3C), 0P.**

**Job 2 — Understand it.** 1. tap **Depth: Analysis** (or say "go deeper"): Summary / Analysis / Key insights / What to
watch, key players strip from FTS entity ids (G8), Tone section labelled as an opinion over the cited set (G9).
2. tap an entity → entity brief (latest news, trend score, quote if listed, which watches already track it). Regulatory
context: put a regulatory boundary in the scope chip, by words or 2C. **1–2C, 0P.**

**Job 3 — Brief.** *Add to today's:* 1. tap **Make ▾ › Add to my brief**. **1C.** *New recurring brief:* 1. type "brief me
on this every weekday at 7" · 2. Enter · 3. approve the card (recurring spend, monthly cap). **1T + 2C, 0P.**

**Job 4 — Newsletter.** 1. tap **Make ▾** · 2. **Newsletter**. The Work pane shows a drafted edition from this answer
and its sources, in house style, with audience, title and schedule as chips on the draft (pre-filled from House notes
and Audiences). Edit by saying ("shorter intro, add the PRA item") or inline. 3. **Send for approval** → approval card:
"Send 'UK Conduct Weekly' to Compliance team (42 recipients) now; then every Monday 09:00", grants Once / Always for this
newsletter / Deny → 4. tap a grant. **4C, 0P.** From a fresh login with nothing set up: ask (1T + 1C) + steps 1–4 =
**1T + 5C, 0P**, against SD-1's **≈25C + 3T, 7P**.

**Job 5 — Video and audio.**
- *Video:* 1. **Make ▾** · 2. **Video** · 3. approve the cost card ("Studio part ≈ 4 cr; rendering billed by HeyGen to
  your account"; template, avatar and voice pre-filled from House notes). Renders in the background; the status line
  shows it; the finished video lands in the Work pane and Outputs. **3C, 0P** (first time only: the card links to
  Connections to add the HeyGen key).
- *Audio:* 1. **Make ▾** · 2. **Audio**. Under the threshold it runs; above it, one card. **2–3C, 0P.**

**Job 6 — Deep research run (G1).** 1. type "how has enforcement against crypto custodians evolved since 2024, and who's
next?" · 2. Enter. The agent replies with a **plan card**: 6 sub-questions, window Jan 2024–today, scope All FTS news,
outline (Summary, sections, Timeline, Key players, What to watch, Open questions), estimate ≈110–160 cr, buttons Run ·
Cheaper version · Edit plan · Not now. 3. **Run**. The status line runs ("Searching 2024 Q3 · 46 kept · reading 9 of
14 · 38 of ~150 cr"); the user can keep asking other things meanwhile; the report builds in the Work pane, the run
record fills, a push arrives when done. **1T + 2C, 0P.** Today: not possible.

**Job 7 — "Watch this".** 1. tap **Watch this** on any answer → a watch card with the rule already written ("Tell me
when FTS news covers FCA consumer-duty reviews or enforcement; check daily 07:00; quiet unless new; findings land in
notebook 'UK Conduct'; cap 150 cr / month"), each part tappable · 2. **Start watching**. **2C, 0P.** Or say "watch this"
(1T + 1C). Today: ≈5T + 5C (the interview) or ≈14C + 1–2T, 3P.

| Job | SD-1 baseline (shortest / typical) | B |
|---|---|---|
| Find, keyword | 1T+1C (agent) / 4–7C+1T, 1P (Discover) | **1T+1C, 0P** |
| Find, semantic | 3C+1T, 1P | **1T+1C, 0P** |
| Find, in scope | no ad-hoc path (Workbench ≈14C) | **1T+1C, 0P** |
| Understand | 0–1C; regulatory: no path; lasting: ≈14C+1–2T, 3P | **1–2C, 0P** (lasting = Job 7) |
| Brief | 1C existing / ≈4C+1T new, needs a channel; agent cannot | **1C / 1T+2C, 0P** |
| Newsletter | ≈11C+1T, 3P with prereqs; ≈25C+3T, 7P from nothing | **4C, 0P / 1T+5C, 0P** |
| Video | ≈7C, 3P + key setup | **3C, 0P** |
| Audio | 5C, 3P | **2–3C, 0P** |
| Deep research | impossible | **1T+2C, 0P** |
| Watch this | ≈5T+5C or ≈14C+1–2T, 3P | **2C, 0P** |

## 5. PowerIntell gaps closed

| Gap | Where it lives in B |
|---|---|
| **G1** Deep research run | Depth chip's third value; plan card + cost card in the thread; status line; report in the Work pane; Library › Runs; schedule a monthly re-run as a watch |
| **G2** Ask within my scope | Scope chip on the composer and every answer; "in my X watch/notebook" in words; asking inside a side thread defaults to its notebook's sources; comparative = two scopes |
| **G3** Depth and time | Depth and Window chips, inferred, editable; persona defaults |
| **G4** Follow-ups in one thread | Ask next row; the thread is the history; side threads per topic; thread search |
| **G5** Answer into output | Do next row (Watch, Make, Save to notebook, Share, Email); drafts in the Work pane |
| **G6** Blind-spot briefings | Today card "You may be missing", opt-in, Watch / Not relevant |
| **G7** Source quality, dedupe | invisible in retrieval; "+N outlets" on cards; outlet names normalised; optional source-type badges |
| **G8** Entity view | Key players strip at analysis depth; entity brief on tap |
| **G9** Tone | Tone section at analysis depth, labelled opinion; "how has tone shifted" → research-lite run |
| **G10** Persona | "Framed for" chip from House notes; MiFID guard |
| **G11** Format templates | "Make that a risk assessment" → reformat with same sources; Make ▾ › Report › style list (the 11 insight formats + user formats) |
| **P1** Open web | scope chip option "+ Open web (not FTS)", separate grey block; hidden if the owner says FTS-only |
| **P2** Filing text | stated sentence + news; optional EDGAR in Connections |
| **P3** General knowledge | collapsed grey "Background — uncited" block, or decline (org switch) |
| **P4** Sonar deep research | replaced by G1; scope chip "FTS only" |

## 6. What carries over and where

| Capability | Home in B | Gate |
|---|---|---|
| Collections (all 7 types) | Library › Watches; type workspaces = advanced rule editor | Free: unlimited (unchanged) |
| Insight channels | Library › Notebooks | Free: unlimited |
| Recipes / Workbench | a watch's "what it writes" section | — |
| Daily brief (personal) | Today card; Library › Outputs › Briefs (history, PDF, email, listen, profile) | as today |
| House brief | Today card for users with no profile | Free |
| Newsletters: Builder | Make › Newsletter; Outputs › Newsletters | Free 3; Pro: lists, custom/AI persona |
| My Newsletters (brief re-send) | Outputs › Newsletters, kind "brief re-send"; scheduler unchanged | **needs the owner** (usage check) |
| Browse (curated FTS newsletters) | Outputs › Newsletters › Subscriptions | Free |
| Video (HeyGen) | Make › Video; Outputs › Video (watch, download, email, expiry) | Pro; user's HeyGen key in Connections |
| Video schedules | a watch whose Make step is video | **needs the owner** (build runner or remove) |
| Audio | Make › Audio; Outputs › Audio | as today |
| Avatar / voice | header toggle, talk bar | Pro / trial |
| Regulatory add-on | regulatory boundary in the scope chip; regulatory watch type | add-on gate unchanged |
| Broadcast monitoring (TVEyes) | watch type; transcripts open in the article panel | beta, unchanged |
| Distribution lists | Settings › Audiences | Pro |
| Pipelines (Pro 25 list) | multi-step watches | **needs the owner** (ship or stop advertising) |
| Dashboard | "Pin to Today" lines | Free |
| v1 API, API keys, SDK | Connect and extend › API & SDK; names unchanged (`collections`, `insight_channels`) | every plan |
| MCP | Connect and extend › MCP; new tools mirror agent tools (research, scope, entity) | every plan |
| Apps: Apollo, Apollo Pro, RegLens Pro, PowerIntell | Connect and extend › Apps | tier gates unchanged |
| Market data (symbol, explain move) | entity brief for listed companies | as today |
| Exports (MD / HTML / PDF) | Work pane › Export | — |

## 7. Cost surface

- **Balance:** pill in the header, always; amber under 500.
- **Estimate and approve:** the cost card appears **inline in the thread** at the point of decision (plan card for
  research, watch card for recurring spend, Make card for video) and is pinned at the top of the Work pane while the
  run waits. States, cheaper version, denial and "not enough credits" behave as `../foundations.md` §4.
- **During:** the status line carries the live meter ("38 of ~150 cr").
- **Receipt:** a line on each answer ("12 sources · 6 cr"); the run record in the Work pane's Record tab has the
  per-step breakdown and "estimate 110–160, used 132".
- **Watches:** Library › Watches shows each watch's month ("46 of 150 cr · 9 quiet days cost 0").
- **Usage:** Settings › Usage, plus "what did I spend this week?" works as a question.

## 8. Trust surface

- **Source chips** with the FTS document id on every claim; the article panel slides over the Work pane with the
  supporting passage highlighted.
- **Scope chip** sits on the composer *before* the question is sent, and repeats on the answer, so the user sees
  "Answering from: UK Conduct · 30 days · FTS only" before spending and after reading.
- **What I used** link on every answer (scope, window, depth, persona, memory lines, articles used and dropped, one
  switch to answer without House notes).
- **Run record** in the Work pane (Record tab), exportable; team-visible on team plans.
- **House notes** with proposals and a diff history (Settings › House notes, and "what do you remember about me?").

## 9. Phone (375 px)

- One column: the thread, Today card first, composer pinned to the bottom with the scope chip above it.
- The Work pane becomes a full-screen sheet opened from a "Draft ›" or "Report ›" pill on the answer; back returns to the
  same place in the thread.
- The status line becomes **one progress bubble in the thread, edited in place** (Hermes): never a flood of messages.
- Approval and cost cards are full-width with large grant buttons; a send card always shows recipients before the button.
- Library behind the menu; balance pill and bell in the top bar; push notifications for "waiting on you", finished
  research runs and failed deliveries. Citations default to compact numbered chips.
- Voice: push-to-talk mic in the composer; avatar is not offered on phone in the first release.

## 10. Risks and what B gives up

- **One long thread can sprawl.** Mitigations: date dividers, search, side threads per topic, digest cards for watch
  results. If people live in side threads anyway, B drifts towards A.
- **Blank-prompt anxiety for scanners.** The Today card answers it, but users who want to browse their channels must open
  the Library. The dashboard grid as a scanning surface is given up.
- **Watches are less visible** than in A (they live in the Library and appear only when new). Good for noise; worse for
  teams who manage many watches.
- **Team work is weaker by default:** the main thread is personal; sharing happens through side threads and notebooks.
- **Most dependent on agent tools that don't exist yet** (≈12, foundations §8) and on settling agent-turn metering first.
- **Chip inference errors** (wrong scope or window) are visible but still a risk; the scope chip on the composer before
  sending is the guard.
- Gives up: the zone-by-zone map, Discover's model picker and filter builder (moved to Advanced), the dashboard grid, the
  standalone newsletter wizard (its fields become chips on the draft).

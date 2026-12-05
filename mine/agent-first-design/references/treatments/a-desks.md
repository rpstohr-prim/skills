> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Treatment A — Desks

SD-4, 25 Nov 2026. **Opening answer: you see your desks, and which of them need you.** Studio opens on a roster of
topic desks. A desk is a standing watch, its own conversation, its findings and its outputs in one place ("UK Conduct",
"Crypto custody enforcement", "Regional banks CRE"). The agent lives **inside each desk**, scoped to it by default, with
the desk's own notes; a **Front desk** takes questions that belong to no desk yet and can turn any answer into a new
desk. Home is the roster: active desks, needs-you badges, and a short "changed today" feed.

Sources of the posture: Hermes Bot Mode (roster of named bots, needs-you badge, routines pane), Muse side chats (one
thread per topic with shared awareness), Perplexity Teammates and Catalyst tracker (ongoing jobs on a watchlist),
Waypoint (the human commits, Record). Common pieces are in `../foundations.md`. Vocabulary in A: **Watch** (what I watch,
the desk's rules) and **Desk** (where findings land, plus its thread and outputs).

---

## 1. The first screen and the agent's posture

```
┌ FTS Studio ── [ Ask the Front desk anything…                         ] ──── 2,400 cr ── 🔔2 ── avatar ┐
│ DESKS        │  Your desks                                           │  NEEDS YOU (2)                  │
│ ◎ Front desk │  ┌ UK Conduct ──────── 3 new ┐ ┌ Crypto custody ──── quiet ┐ │  ▸ UK Conduct Weekly ready   │
│ ● UK Conduct │  │ FCA second consumer-duty   │ │ Last: SEC settles with … │ │    42 recipients · Review    │
│ ○ Crypto cus │  │ review names 4 lenders (…) │ │ Next check 07:00          │ │  ▸ Research plan: CRE stress │
│ ● Reg. banks │  │ Daily brief · Weekly news  │ │ Monthly brief             │ │    ≈ 140 cr · Approve?       │
│ ⌂ House desk │  │ 46/150 cr · 👤👤            │ │ 12/100 cr                 │ │                              │
│ + New desk   │  └────────────────────────────┘ └───────────────────────────┘ │  CHANGED TODAY               │
│              │  ┌ Regional banks CRE ─ 1 new ┐ ┌ House desk (FTS) ─────────┐ │  07:02 UK Conduct · 3 new    │
│ LIBRARY      │  │ …                          │ │ Today's house brief · ▶   │ │  07:00 House brief ready     │
│ Connect & ext│  └────────────────────────────┘ └───────────────────────────┘ │  Not on any desk: ESMA MiCA  │
│ Settings     │                                                               │  guidance (trending) · + desk│
└──────────────┴───────────────────────────────────────────────────────────────┴─────────────────────────────────┘
```

- **What it shows unprompted:** each desk's state (**new N** / **quiet since Mon** / **needs you**), its latest finding
  with a source chip, its outputs and next run, its month's spend against its cap, who shares it. The right column holds
  **Needs you** (approvals across all desks: drafts to send, plans to approve, failed deliveries) and **Changed today**
  (one line per event; blind-spot notes appear here as "Not on any desk: …" with **+ desk** and **Not relevant**).
- **The House desk** is FTS's own, read-only, always present: the house brief lives there, so a brand-new user's roster
  is never empty. Onboarding (the same agent, at the Front desk) proposes the first one to three desks from what the
  user says they cover.
- **Where the user steers:** the Front desk ask bar on the roster; inside a desk, its thread (scoped to the desk); desk
  settings (watches, outputs, audience, notes, members) edited by asking or in one form.
- **Desk page:** three columns. Left **Findings** (the desk's feed of new items, silent unless new). Centre **Thread**
  (the desk's conversation; the scope chip reads "Answering from: this desk · 30 days" by default). Right **Work pane**
  (draft outputs, reports, run record) with the desk's **Outputs** list beneath. Watches, notes and members are behind
  **Desk settings**.

## 2. Information architecture

**Places:** the Roster (home), each Desk, the Front desk, the Library (outputs across desks, runs), Connect and extend,
Settings. More named objects than B; each one is familiar (a desk is a team's beat).

| Today | In A |
|---|---|
| **Home** (Agent, Dashboard, Daily Briefs) | The Roster; the agent's general conversation is the Front desk; the personal daily brief is a roster card "My brief" composed from chosen desks; the dashboard grid is given up (the roster is the scanning surface) |
| **Discover › Search** | asking at the Front desk (unscoped) or inside a desk (scoped); blended keyword + semantic |
| **Discover › Collections** and the 7 type workspaces | a desk's **Watches** (Desk settings); type workspaces are the advanced rule editor; a desk can hold several watches |
| **Understand › Workbench** | a watch's "what it writes" (style, depth, schedule), in Desk settings |
| **Understand › Insight Channels** | the desk itself (its Findings column is the channel's feed) |
| **Understand › Pipelines** | multi-step desk routines ("watch → write → make → ask me") |
| **Communicate › Newsletters, Video, Audio** | each desk's Outputs (Make in the desk); Library › Outputs across desks; newsletters as one surface (built · brief re-send · subscriptions) |
| **Distribution Lists** | Settings › Audiences; each desk has a default audience |
| **Build, Integrate, Market** | Connect and extend (API & SDK · MCP · Connections · Apps) |
| **Solutions** | deleted |
| **Team** | desks are shareable: members, roles (viewer, editor, **approver**); the approver sees the needs-you badge |

**One flow from question to output, inside a desk:** ask in the desk thread (in scope by default) → go deeper (depth,
entities, tone) → findings accumulate on the desk unprompted → Make (brief, newsletter, video, audio, report from a
finding, an answer, or "this week on the desk") → approve. From the Front desk the same flow runs unscoped, and
**Watch this** asks "add to which desk?" (or makes a new one).

## 3. The agent's responsibilities

Common contract: `../foundations.md` §8. Specific to A:

- **One agent, many desks.** Each desk has **Desk notes** (audience, jurisdictions, house style for this beat, what not
  to report) layered on the user's House notes. The agent in a desk knows the other desks exist (shared awareness) but
  answers from its desk's scope unless told otherwise.
- **Unprompted, per desk:** runs the desk's watches (silent unless new: a quiet desk shows "quiet since Mon" and spends
  nothing beyond the check); writes the desk's morning note if the desk has one; drafts the desk's scheduled outputs and
  raises them in Needs you; notes delivery state on the desk.
- **Unprompted, on the roster:** blind-spot notes ("Not on any desk: …", G6, opt-in); proposes merging two desks whose
  watches overlap; proposes retiring a desk quiet for 60 days (never does it).
- **Never without approval:** the foundation gates, plus **changing a shared desk's watches or audience** (the desk's
  approver approves).
- **Autonomy dial** can be set per desk (a compliance desk on Quiet, a comms desk on Proactive).

## 4. The seven jobs, step by step

Counting as SD-1. Start: signed in, on the Roster.

**Job 1 — Find news on X.**
- *Keyword:* 1. type in the Front desk bar · 2. Enter → the Front desk opens with the answer. **1T + 1C, 1P** (the move
  from roster to Front desk counts as a page change).
- *Semantic:* the same. **1T + 1C, 1P.**
- *In scope (G2):* 1. open the desk · 2. type · 3. Enter. Scope is the desk by default: the strongest G2 of the three
  treatments. **1T + 2C, 1P.** From the Front desk, "in my UK Conduct desk" in words works too.

**Job 2 — Understand it.** As B: 1. Depth: Analysis · 2. tap an entity. In a regulatory desk the regulatory boundary is
already the scope. **1–2C, 0P.**

**Job 3 — Brief.** *Desk morning note:* Desk settings › Outputs › Morning note on, approve recurring cost (2C).
*Personal brief across desks:* 1. type "add this desk to my morning brief" · 2. Enter. **1T + 1C, 0P.** *Add one finding
to today's brief:* 1C on the finding.

**Job 4 — Newsletter.** In a desk: 1. **Make ▾** · 2. **Newsletter (this week on the desk)** → draft in the Work pane from
the desk's findings, desk audience pre-filled · 3. **Send for approval** · 4. grant. **4C, 0P** once on the desk (+1C to
open it). From nothing: Front desk ask (1T + 1C) → **Open a desk on this** (1C) → confirm desk card with watch rule and
cap (1C) → the agent offers a backfill run so the first edition has content (quote, 1C) → steps 1–4: **1T + 8C, 1P.**
More steps than B, because a desk is set up first, but the second edition is zero steps (drafted for approval).

**Job 5 — Video and audio.** From a finding or answer in a desk: **Make ▾ › Video** + approve the cost card: **3C, 0P**;
**Make ▾ › Audio**: **2–3C, 0P.** A desk can have a standing "video of the week" routine (the runner video schedules
lack today).

**Job 6 — Deep research run (G1).** In a desk (scoped) or the Front desk: 1. type the question · 2. Enter · 3. **Run** on
the plan card. The report files into the desk's Findings and Outputs. **1T + 2C, 0P** (+1C to open the desk).

**Job 7 — "Watch this".** From a Front desk answer: 1. **Watch this** → card: "Add to desk [UK Conduct ▾] · or New desk
'Consumer duty'", rule pre-written, cap · 2. **Start watching**. **2C, 0P.** Inside a desk: "also watch the PRA's
Dear CEO letters" (1T + 1C) adds a watch to the desk after one confirm (1C).

| Job | SD-1 baseline | A |
|---|---|---|
| Find, keyword | 1T+1C / 4–7C+1T, 1P | **1T+1C, 1P** |
| Find, semantic | 3C+1T, 1P | **1T+1C, 1P** |
| Find, in scope | no ad-hoc path | **1T+2C, 1P** (scope implicit) |
| Understand | 0–1C; regulatory no path; lasting ≈14C+1–2T, 3P | **1–2C, 0P** |
| Brief | 1C / ≈4C+1T, needs a channel | **1C / 1T+1C** |
| Newsletter | ≈11C+1T, 3P / ≈25C+3T, 7P | **4–5C / 1T+8C, 1P**; later editions 1C (approve) |
| Video | ≈7C, 3P + key | **3C, 0P** |
| Audio | 5C, 3P | **2–3C, 0P** |
| Deep research | impossible | **1T+2C, 0P** |
| Watch this | ≈5T+5C or ≈14C+1–2T, 3P | **2C, 0P** |

## 5. PowerIntell gaps closed

| Gap | Where it lives in A |
|---|---|
| **G1** Deep research | plan card in a desk or Front desk thread; report files to the desk; re-run monthly as a desk routine |
| **G2** Ask within my scope | **the desk is the scope**; scope chip shows it; comparative = "compare this desk with Crypto custody" |
| **G3** Depth and time | depth and window chips on desk answers; desk default window in Desk notes |
| **G4** Follow-ups in one thread | each desk's thread is persistent; Ask next row; Front desk for everything else |
| **G5** Answer into output | Do next row; Make in the desk; "save to desk" from the Front desk |
| **G6** Blind spots | roster's "Not on any desk" lines with + desk |
| **G7** Source quality | as foundations; desk-level source preferences in Desk notes ("prefer primary regulator releases") |
| **G8** Entity view | key players strip; entity brief; "which desks track this entity" |
| **G9** Tone | analysis depth; "tone on this desk over 90 days" |
| **G10** Persona | House notes + Desk notes ("framed for: Compliance") |
| **G11** Format templates | desk output styles; reformat on request |
| **P1–P4** | as foundations §9; open web can be allowed per desk (a comms desk yes, a compliance desk no) |

## 6. What carries over and where

| Capability | Home in A | Gate |
|---|---|---|
| Collections (7 types) | desk Watches; type workspaces = advanced rule editor | Free: unlimited |
| Insight channels | desks (one desk = one channel; a desk can publish to more for API users) | Free: unlimited |
| Recipes / Workbench | watch "what it writes" | — |
| Daily brief | "My brief" roster card composed from desks; desk morning notes | as today |
| House brief | House desk | Free |
| Newsletters (Builder, brief re-send, Browse) | desk Outputs; Library › Outputs › Newsletters | Free 3; Pro lists, personas; **My Newsletters: needs the owner** |
| Video, video schedules | desk Make; desk "video of the week" routine | Pro; **schedules: needs the owner** |
| Audio | desk Make | as today |
| Avatar / voice | talk bar in any desk thread | Pro / trial |
| Regulatory add-on | regulatory desk type (scope = jurisdictions, agencies, doc types) | add-on |
| Broadcast | desk watch type | beta |
| Distribution lists | Settings › Audiences; desk default audience | Pro |
| Pipelines | desk routines | **needs the owner** |
| Team | shared desks, approver role | Team plans |
| v1 API, keys, SDK, MCP | Connect and extend; names unchanged | every plan |
| Apps (Apollo, Apollo Pro, RegLens Pro, PowerIntell) | Connect and extend › Apps | tier gates |
| Market data | entity brief | as today |

## 7. Cost surface

- **Balance** pill in the header; **per-desk month** on each roster card ("46/150 cr") so spend is visible where it
  happens: the clearest recurring-cost picture of the three treatments.
- **Estimate and approve:** cost cards in the desk thread (research, Make video, backfill) and in **Needs you** on the
  roster; a new desk or a new watch shows its monthly cap before it starts.
- **Receipt:** on each answer; the desk's Record tab sums the month by run.
- **Team plans:** a desk can have a budget set by its approver; going over asks the approver, not the member.
- Denial and not-enough-credits as foundations §4.

## 8. Trust surface

- Source chips with FTS ids; the article panel over the Work pane.
- **Scope chip** defaults to the desk; leaving the desk's scope is an explicit chip change shown in amber ("Answering from:
  All FTS news — outside this desk").
- What I used; Desk notes and House notes both listed.
- **Run record per desk**: every run, approval and send on that desk in one exportable log, shared with desk members:
  the strongest compliance story of the three (a regulator-facing team can export "everything the UK Conduct desk did
  in November").

## 9. Phone (375 px)

- Roster as a list: desk name, state badge, latest finding, needs-you badge. Bottom bar: **Desks · Needs you · Front
  desk · Library**.
- A desk opens to its thread with a horizontal strip of new findings above it; the Work pane is a full-screen sheet.
- One progress bubble per run, edited in place; approval cards full-width; push for needs-you per desk (mutable per desk).
- Front desk is one tap from anywhere.

## 10. Risks and what A gives up

- **More objects.** Desks, watches, a Front desk, a House desk, desk notes, members. Simpler than eight zones, but the
  least "one flow" of the three.
- **A desk is heavy for curiosity.** One-off questions go to the Front desk, which is B's thread in miniature; users may
  never leave it, and then desks are just a Library.
- **Opening Studio is navigation-first.** The roster is a smart dashboard; the agent is a click away, not the canvas.
  Arguably less "agent-first" at the moment of opening, though more agent-run underneath.
- **Cold start** depends on onboarding creating good first desks; a roster of one House desk looks thin.
- **Memory fragments** across desk notes; cross-desk questions need the Front desk.
- **Team model work** (shared desks, approver role, desk budgets) is new backend scope beyond B.
- Gives up: one continuous conversation, the dashboard grid, the zone map.
- Gains over B and C: scope by default (G2), per-desk spend, per-desk shared record, a team shape that matches how
  compliance and comms teams already split work.

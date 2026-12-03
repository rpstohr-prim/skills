> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Treatment C — Feed first

SD-4, 25 Nov 2026. **Opening answer: you see a feed of what the agent found and made for you since you last looked.**
Studio opens on **Today**, a stream of cards from your watches, the daily brief, blind-spot notes, agent-proposed ideas
and finished outputs, with anything waiting on you pinned at the top. Every card carries **Approve · Discuss · Make ·
Mute**. The agent lives as an **orb and a companion panel**: it slides in beside a card already knowing what it is
looking at ("Seeing: UK Conduct · 3 new"). Chat is there, but second.

Sources of the posture: Muse Feed and Ideas, Perplexity Finance home and Catalyst tracker, Waypoint's orb and Companion
posture ("Seeing: X", don't ask what you can see), Hermes (scheduled runs delivered where you read). Common pieces in
`../foundations.md`. Vocabulary in C: **Watch** and **Notebook**.

---

## 1. The first screen and the agent's posture

```
┌ FTS Studio ── Today · Watches · Library ──────────────────── 2,400 cr ── 🔔2 ── avatar ┐
│  [ Ask, or tell me what to watch…                                        ]            │
│  ┌ WAITING ON YOU ─────────────────────────────────────────────────────────────┐      │
│  │ UK Conduct Weekly is drafted · 42 recipients · [Review]                      │      │
│  │ Idea: deep research on crypto-custody enforcement since 2024 · ≈140 cr [Run] │      │
│  └──────────────────────────────────────────────────────────────────────────────┘      │
│  ┌ Your brief · 07:00 ───────────── ▶ Listen ┐                                         │
│  │ 5 points, each cited …                     │   Approve · Discuss · Make ▾ · Mute     │
│  └────────────────────────────────────────────┘                                         │
│  ┌ UK Conduct · 3 new ───────────────────────┐                                          │
│  │ FCA's second consumer-duty review … (src)  │   Discuss · Make ▾ · Mute               │
│  └────────────────────────────────────────────┘                                         │
│  ┌ You may be missing · ESMA MiCA guidance ──┐   Watch · Not relevant                   │
│  …                                                                          ( ◉ orb )   │
└────────────────────────────────────────────────────────────────────────────────────────┘
        Discuss on any card → companion panel slides in on the right: "Seeing: UK Conduct · 3 new"
```

- **What it shows unprompted:** the **Waiting on you** strip (approvals, ideas with a quoted cost, failed deliveries);
  the **brief card** (expand, listen, discuss); **watch cards** only for watches with something new (quiet watches
  never post; Watches tab shows them); **You may be missing** (G6, opt-in); **Ideas** the agent proposes from your
  watches and questions ("This topic came up three times this week; watch it?", "Run a deep research? ≈140 cr");
  **finished outputs** (an audio edition ready, a video rendered).
- **Card actions:** **Approve** (only on cards that wait on you), **Discuss** (opens the companion on that card), **Make ▾**
  (brief, newsletter, video, audio, report from this card), **Mute** (thumbs down; "not relevant" written to House notes
  as an exclusion, with a one-line confirmation). No swipe-to-approve: gates need a deliberate tap.
- **Where the user steers:** the ask bar at the top of the feed (opens the companion with the answer), Discuss on a card,
  the companion's chips, the feed's own controls (Mute, "more like this", per-watch proactivity).
- **Ordering:** waiting-on-you first, then the brief, then cards by recency within "new since you last looked"; a line
  "You're up to date" ends the new section; older cards below. Ranking is deterministic and explained ("why is this
  here?" on every card).

## 2. Information architecture

**Three tabs:** **Today** (the feed), **Watches** (every watch, quiet or not, its rule and month), **Library**
(Notebooks, Outputs, Runs). Plus Connect and extend and Settings. The fewest top-level tabs of the three, but the agent
conversation has no tab of its own: it is the companion.

| Today | In C |
|---|---|
| **Home** (Agent, Dashboard, Daily Briefs) | Today feed; brief is its first card; dashboard tiles become "pin to Today" cards; agent conversation = companion panel (history in Library › Conversations) |
| **Discover › Search** | the ask bar → companion answer; the companion can expand to a full-width **canvas** for long sessions |
| **Discover › Collections** and type workspaces | Watches tab; type workspaces = advanced rule editor |
| **Understand › Workbench** | watch "what it writes" |
| **Understand › Insight Channels** | Library › Notebooks; new notebook items also appear as feed cards |
| **Pipelines** | multi-step watches |
| **Communicate** | Make on cards; drafts open in the canvas (an overlay with the draft centre and the companion beside it); Library › Outputs |
| **Distribution Lists** | Settings › Audiences |
| **Build, Integrate, Market** | Connect and extend |
| **Solutions** | deleted |

**One flow:** the feed brings the question to you (a watch card) → **Discuss** opens the companion scoped to that card
("Answering from: UK Conduct · since your last visit") → depth, entities, tone, Ask next in the companion → **Make**
from the card or the answer → draft in the canvas → approve on the card in Waiting on you. Starting from your own
question is the same flow through the ask bar.

## 3. The agent's responsibilities

Common contract: `../foundations.md` §8. Specific to C:

- **The agent is the feed's editor.** It decides what becomes a card (silent unless new, materiality judged with a cheap
  check first), merges related items into one card, writes each card's two-line summary with source chips, and attaches
  "why is this here?".
- **Ideas** are its main proactive move: proposed watches, research runs, newsletter editions, with the cost on the card.
  At **Helpful** it proposes up to two ideas a day; at **Proactive** it may pre-draft (never send) outputs from new
  findings; at **Quiet** no ideas.
- **The companion** is Waypoint's posture: it opens already seeing the card, never asks "which one?", and closes back to
  the orb. It holds one conversation across cards (shared awareness), saved to Library › Conversations.
- **Never without approval:** the foundation gates. Approve buttons on cards are drawn by the app; an idea's Run button is
  a cost approval, so the card shows the estimate and the cheaper version.

## 4. The seven jobs, step by step

Counting as SD-1. Start: signed in, on Today.

**Job 1 — Find news on X.**
- *Keyword:* 1. type in the ask bar · 2. Enter → companion opens with the answer. **1T + 1C, 0P.**
- *Semantic:* the same. **1T + 1C, 0P.**
- *In scope (G2):* from a watch card: 1. **Discuss** · 2. type · 3. Enter (scope = that watch). **1T + 2C, 0P.** Or say
  "in my UK Conduct watch" in the ask bar.

**Job 2 — Understand it.** In the companion: Depth: Analysis (1C), tap an entity (1C). For long reading, **expand to
canvas** (1C). **1–3C, 0P.**

**Job 3 — Brief.** The brief is the top card (0 steps to read). *Add a card to today's brief:* **Make ▾ › Add to my brief**
(2C). *New recurring brief:* accept the Idea card "Make UK Conduct part of your 07:00 brief?" (1C on Approve) or say it
(1T + 1C + 1C approve).

**Job 4 — Newsletter.** From a card: 1. **Make ▾** · 2. **Newsletter** → canvas opens with the draft · 3. **Send for
approval** · 4. grant. **4C, 0P.** From nothing: ask (1T + 1C) → **Make** on the answer → steps 2–4: **1T + 5C, 0P**.
Recurring editions then arrive as Waiting-on-you cards: **1C** (approve) per edition, the lowest repeat cost of the three.

**Job 5 — Video and audio.** **Make ▾ › Video** on a card + approve the cost card: **3C, 0P.** **Make ▾ › Audio:**
**2–3C, 0P.** Finished renders arrive as cards.

**Job 6 — Deep research run (G1).** Either accept an **Idea** card ("Run a deep research on … ≈140 cr", 1C: **Run**) or
type the question (1T + 1C) and approve the plan card (1C). The report opens in the canvas; progress shows on a feed card
with the status line. **1C (from an idea) or 1T + 2C, 0P.**

**Job 7 — "Watch this".** From an answer in the companion: **Watch this** (1C) + **Start watching** (1C). From a blind-spot
card: **Watch** (1C) then confirm (1C). **2C, 0P.**

| Job | SD-1 baseline | C |
|---|---|---|
| Find, keyword | 1T+1C / 4–7C+1T, 1P | **1T+1C, 0P** |
| Find, semantic | 3C+1T, 1P | **1T+1C, 0P** |
| Find, in scope | no ad-hoc path | **1T+2C, 0P** (from a watch card) |
| Understand | 0–1C; regulatory no path | **1–3C, 0P** |
| Brief | 1C / ≈4C+1T | **0 to read; 2C add; 1C accept idea** |
| Newsletter | ≈11C+1T, 3P / ≈25C+3T, 7P | **4C / 1T+5C, 0P**; editions 1C |
| Video | ≈7C, 3P + key | **3C, 0P** |
| Audio | 5C, 3P | **2–3C, 0P** |
| Deep research | impossible | **1C (idea) / 1T+2C, 0P** |
| Watch this | ≈5T+5C or ≈14C+1–2T, 3P | **2C, 0P** |

## 5. PowerIntell gaps closed

| Gap | Where it lives in C |
|---|---|
| **G1** Deep research | Idea cards and the ask bar; plan card; progress card; report in the canvas |
| **G2** Ask within my scope | Discuss on a watch card scopes the companion; scope chip in the companion |
| **G3** Depth and time | companion chips |
| **G4** Follow-ups | Ask next in the companion; one companion conversation across cards; Library › Conversations |
| **G5** Answer into output | Make on cards and answers; canvas |
| **G6** Blind spots | "You may be missing" cards: the most visible G6 of the three |
| **G7** Source quality | as foundations; "+N outlets" on cards |
| **G8** Entity view | key players in the companion; entity cards can be pinned to Today |
| **G9** Tone | analysis depth in the companion |
| **G10** Persona | House notes; also shapes card summaries |
| **G11** Format templates | Make ▾ › Report › style |
| **P1–P4** | as foundations §9 (open-web results never become feed cards) |

## 6. What carries over and where

| Capability | Home in C | Gate |
|---|---|---|
| Collections (7 types) | Watches tab; advanced rule editor | Free: unlimited |
| Insight channels | Library › Notebooks; items as cards | Free: unlimited |
| Recipes / Workbench | watch "what it writes" | — |
| Daily brief / house brief | first card on Today; Library › Outputs › Briefs | as today |
| Newsletters (Builder, brief re-send, Browse) | Make on cards; Library › Outputs › Newsletters; editions as Waiting-on-you cards | Free 3; Pro; **My Newsletters: needs the owner** |
| Video, video schedules | Make; scheduled video as a watch whose Make step is video, each render a card | Pro; **schedules: needs the owner** |
| Audio | Make; editions as cards | as today |
| Avatar / voice | the orb becomes the avatar in talk mode; companion talk bar | Pro / trial |
| Regulatory add-on | regulatory watch type; scope chip boundary | add-on |
| Broadcast | watch type; transcript cards | beta |
| Distribution lists | Settings › Audiences | Pro |
| Pipelines | multi-step watches | **needs the owner** |
| Dashboard | pinned cards on Today | Free |
| v1 API, keys, SDK, MCP | Connect and extend; names unchanged | every plan |
| Apps | Connect and extend › Apps | tier gates |

## 7. Cost surface

- **Balance** pill in the header.
- **Estimate and approve on the card.** Every Idea and every Make shows its estimate on the card itself; Run is the
  approval. Research and recurring spend get the full cost card (range, balance after, cheaper version, cap).
- **Receipt** on the resulting card ("used 132 cr of 110–160"); the run record behind "see record".
- **Watches tab** shows each watch's month and quiet days.
- A weekly **spend card** in the feed on Helpful and Proactive ("This week: 214 cr · 61% watches · 32% research · 7% outputs").

## 8. Trust surface

- Source chips with FTS ids on every card summary and every companion answer (card summaries are claims too: source or
  silence applies to them).
- **"Why is this here?"** on every card (which watch, which rule, what was new): the feed's own trust surface.
- Scope chip in the companion; What I used; run record from any card; House notes with proposals.

## 9. Phone (375 px)

- The strongest phone fit of the three: the feed *is* the phone app. Bottom bar: **Today · Watches · Library · Ask**.
- Cards full-width; Waiting on you pinned; companion opens as a full-screen sheet with the card at its top.
- One progress card per run, updated in place; push for waiting-on-you and finished runs; a home-screen widget of the
  brief is a natural extension (Muse).
- Mute by swipe is allowed; Approve never by swipe.

## 10. Risks and what C gives up

- **Chat feels bolted on**, the thing the owner asked to avoid. The agent makes the feed, but steering it, and asking
  your own question, lives in a side panel. Discover-style work (ask, refine, compare, research) is cramped in a
  companion and pushed into a canvas overlay.
- **Feed fatigue.** If watches are not truly silent unless new, the feed becomes noise. Ranking is an editorial policy
  (owner decision), and the cheap materiality check must be good.
- **Cold start:** a new user's feed is the house brief plus trending; thin until watches exist.
- **The work product is an overlay** (canvas), not beside the conversation by default: weaker on SD-3 pattern 9.
- **Ideas spend credits** if accepted carelessly; the cost on the card is the guard, and ideas are capped per day.
- **Teams:** no shared space beyond notebooks.
- Gives up: the conversation as the primary object; the dashboard grid (replaced by the feed); the zone map.
- Gains: lowest effort to get value on opening, best phone, most visible proactive work (G6, ideas), lowest repeat cost
  for recurring outputs.

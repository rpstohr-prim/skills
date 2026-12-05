> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Treatment D — Terminal: an agent-first financial desktop

SD-5, 3 Dec 2026. The owner's direction (3 Dec): *"Grok bot meets Bloomberg Terminal, for institutional and retail
traders. Closer to desks but more dynamic."* This concept takes that analogy apart, builds a desktop of windows, desks
and widgets driven by one agent surface with several agents on it, and recommends one of three variants. Everything in
`../foundations.md` carries over (answer anatomy, chips, cost states, approval grants, never-relax gates, run record,
House notes, source or silence); this page says where each piece sits and what is new.

**Mockup:** `mockup/` · private artifact: https://claude.ai/artifact/9L5jeg61F1oYBREBwiAJt1 (slug 437328bf-0ab4-4cea-b4df-2ce0429d0caa).

---

## 0. The thesis in one paragraph

> **The agent is the terminal's command line, its linking mechanism and its commentator, all at once.**

From **Bloomberg** we take: many windows across many monitors; dense, live panels; a command line with learnable
mnemonics; **colour-coded link groups** (change the name in one panel and every panel of that colour follows, the rest
stay put); saved layouts; news, charts, screens and alerts as peers; a seat with entitlements. From **Grok** we take: an
agent with presence that is *in the feed with you*, reacts to what is happening, speaks unprompted when something earns
it, answers in the same stream, and can be summoned from anywhere. Put together: you compose a desk out of widgets (or ask
for one); the agent fills it, links it and narrates it; every widget is a view the agent can read, drive and explain;
several agents (Studio's own, RegEventAnalyzer's, PowerIntell's, Waypoint's, with ChartIQ's chart tools driven by Studio
until a chart agent exists in Phase 3) speak through **one surface, the Line**. *Dynamic* means the desk changes with the day: the agent opens a widget when something happens and lets it go
when it stops mattering, inside a lane it is allowed to use, with the record showing every move.

What we deliberately **do not** take from either half:
- From Bloomberg: the learn-the-codes-first wall. Natural language comes first; mnemonics are offered *by the agent*
  once you have said the same thing three times.
- From Grok: opinion without sources, and the "says anything to be interesting" register. The Line's agents follow
  **source or silence**: a move on a chart is said to *line up with* a cited article, never to be *caused by* it unless a
  source says so. And no agent recommends a trade (§4.3).

---

## 1. The key creative axis, three variants, and the recommendation

The axis the owner's words open up is **who composes the desk, and how much it moves under you**. "Closer to desks"
pulls towards a user-owned layout; "more dynamic" and "Grok" pull towards an agent that reshapes the screen.

### Variant D1 — Conjured desk (the agent composes)

You say what you are doing ("I'm watching UK conduct and crypto enforcement today"); the agent builds the layout,
opens and closes widgets as the day moves, re-links them, and rearranges to put what matters in front of you.

```
07:00  [ Brief ][ Chart COIN ][ News ]            11:42 (FCA publishes)  [ FCA statement ][ Reg analysis ][ Chart META ]
                                                                         [ Brief (shrunk) ][ News ]
       the whole desk is the agent's canvas; nothing stays where you left it unless you lock it
```
- **Gains:** zero setup; the purest Grok; superb for a retail first visit and for phone.
- **Costs:** muscle memory dies (a trader looks for the chart where the chart was); "what was on my screen at 11:42?"
  is hard to answer for compliance; unprompted spend is hard to bound; the agent becomes a layout engine, which is a
  hard product to get right and an easy one to resent.

### Variant D2 — Launchpad, agent fills (the user composes)

Classic Bloomberg: you build desks (or pick a template), place every widget, set links by hand. The agent fills,
links on request and comments in a margin line, but never opens or moves anything.

- **Gains:** predictable; institutional users trust it at once; simplest compliance story; cheapest to build.
- **Costs:** setup burden before value; not dynamic; the agent is a commentator bolted on: "Bloomberg with a chatbot",
  which is the thing the owner said he did not want (neither mockup was it, and both were more agent-led than this).

### Variant D3 — Pinned and passing (recommended)

**You own the layout; the agent owns the tempo.** Every desk has two kinds of widget:
- **Pinned** widgets are yours. The agent fills them, drives them through links, and comments under them, but never
  moves, resizes, closes or re-links a pinned widget without being asked.
- **Passing** widgets are the agent's. Each desk has a **passing lane** (one or two slots, or a column on wide screens)
  where the agent opens a widget when something happens ("FCA published: here is the statement and the Reg analysis
  offer") and lets it go when it stops mattering (after you have dealt with it, or at end of day). A passing widget has
  a dashed edge in the agent's colour, says why it is there, and has **Pin** (keep it, it becomes yours) and **Dismiss**.
- **Desks start by asking.** "Build me a desk for UK bank conduct" proposes a layout as a passing *desk* (a preview);
  **Keep this desk** makes it pinned and yours. After that it changes only when you change it, by hand or by asking.
- The **autonomy dial** sets how the lane behaves: **Quiet** — the agent only *proposes* passing widgets (a line in the
  Line with Open); **Helpful** (default) — it opens them in the lane; **Proactive** — it also proposes desk changes
  ("you've pinned the Reg calendar on three desks; make it a shared widget?") and may re-link *passing* widgets. At no
  setting does it touch a pinned widget unasked.

```
┌ Desk: UK Conduct & Markets ────────────────────────────────────────────┬ passing lane (agent) ┐
│ ┌ Chart COIN  ◆V ┐ ┌ News  ◆V ────────┐ ┌ Entity  ◆V ┐                  │ ┌╌ FCA statement ╌╌┐ │
│ │ pinned         │ │ pinned            │ │ pinned     │                  │ ╎ why: on your UK   ╎ │
│ └────────────────┘ └───────────────────┘ └────────────┘                  │ ╎ Conduct watch     ╎ │
│ ┌ Reg calendar ◆T ┐ ┌ RegEventAnalyzer ◆T ┐ ┌ Watch feed ┐               │ ╎ [Pin] [Dismiss]   ╎ │
│ └─────────────────┘ └─────────────────────┘ └────────────┘               │ └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘ │
├ the Line ▸ Studio · Chart · Reg · PowerIntell · Guide ───── [ ask, or type a mnemonic…   →V ] ┤
```

### Scored against what the owner asked for

| | D1 Conjured | D2 Launchpad | **D3 Pinned and passing** |
|---|---|---|---|
| Agent-first (the agent acts, not just answers) | 5 | 2 | **4** |
| "Closer to desks" (beats, layouts you own) | 2 | 5 | **5** |
| "More dynamic" (the desk changes with the day) | 5 | 1 | **4** |
| Institutional trust (predictable, auditable "what was on screen") | 1 | 5 | **4** |
| Retail first run (value before setup) | 5 | 2 | **4** (a default desk that already works, §5.2) |
| Bounded unprompted spend | 2 | 5 | **4** (the lane has a daily presence cap) |
| Build cost (relative) | highest | lowest | middle |

**Recommendation: D3, Pinned and passing.** It is the only variant that is both "closer to desks" and "more dynamic"
without trading one for the other. The dynamism lives in a bounded place (the lane and the Line), so the trader's
layout is stable, the compliance record can say exactly what the agent opened and when, and the spend of an always-on
desk has a ceiling. It also absorbs both earlier treatments: B's thread becomes the Line, A's desks become the pinned
layouts with a bound watch. D1's best moment (ask for a desk and get one) survives as **Build me a desk**; D2's best
property (nothing moves under you) survives as the pinned rule.

**A second, smaller axis: where the thread lives.** *Thread-centred* (the Line is the frame, widgets hang off it) or
*widgets-centred* (the Line is one widget among many). D3 answers **both, by posture**: the Line is **docked** at the
bottom of every window as the command line (always there, one line high, Bloomberg's command bar), it **expands** into a
thread column on the focused window, it **floats** as a palette on a hotkey, and on any one window it can become **a
widget** (resized, moved and pinned like the rest), so an institutional user can give it a monitor of its own. It is one
session in all four postures (SD-3 pattern 12); the widget posture is chosen per window (§3.1).

The rest of this page describes D3.

---

## 2. Windows, desks and widgets

### 2.1 Words

| Word | What it is | Bloomberg cousin | Underneath |
|---|---|---|---|
| **Workspace** | the saved set of windows, desks, links and widget settings; named, owned, shareable on team plans, exportable as a record | Launchpad | new `workspaces` record |
| **Window** | one real browser window (one per monitor is the institutional case); holds one desk at a time, can flip between desks | a monitor | a browser window joined to the workspace session |
| **Desk** | a layout of widgets in a window; may be **bound to a watch** (then it has a default scope and A's desk behaviour: findings, members, budget, record) | a Launchpad page | new `desks` record; a bound desk points at a collection + insight channel |
| **Widget** | one view: Studio, ChartIQ or an external app; pinned or passing | a panel / function | an instance of a widget manifest (§2.3) |
| **Link group** | a colour; widgets in it share a context; the agent joins every group it drives | security link colours | the context bus (§2.4) |
| **The Line** | the one agent surface: command line, thread, activity log | the command line + IB chat | B's thread, multi-agent (§3) |
| **Watch, Notebook, Output, Run** | unchanged from foundations §1 | alerts, notes | collections, insight channels, outputs, runs |

A **desk bound to a watch** is how A's "topic desk" survives: the UK Conduct desk has the UK Conduct watch as its scope,
its findings land in the UK Conduct notebook, it has members and an approver on team plans, a month's budget and its own
exportable record. An **unbound desk** is just a layout ("Markets", "My morning").

### 2.2 Three monitors, institutional

```
 MONITOR 1 · desk "Markets"                MONITOR 2 · desk "UK Conduct" (bound)       MONITOR 3 · desk "Line & Make"
┌─────────────────────────────────────┐  ┌─────────────────────────────────────┐  ┌─────────────────────────────────────┐
│ Chart COIN ◆V            FMP EOD │FTS│  │ Reg calendar ◆T              FTS·Reg│  │ THE LINE (as a widget)              │
│  ╱╲    ╱╲╱●──── news markers         │  │  10 Dec  PRA CP deadline            │  │ ▸ on the line: Studio Chart Reg PI  │
│ ╱  ╲╱╲╱   ↑ "why did it move?"       │  │  16 Dec  FCA PS on AI (expected)    │  │   Guide · you                       │
├──────────────────┬──────────────────┤  ├──────────────────┬──────────────────┤  │ 07:00 Studio  Morning: 3 new on UK  │
│ News ◆V   FTS    │ Entity ◆V  FTS   │  │ RegEventAnalyzer │ Watch feed  FTS  │  │   Conduct, 2 on Crypto, CRE quiet   │
│ Coinbase · 7d    │ Coinbase  [COIN] │  │ unlinked · app   │ UK Conduct · 3   │  │ 07:01 Chart   COIN markers loaded   │
│ • TerraUSD suit  │ key players, tone│  │ FCA AI statement │ new              │  │ 07:02 Reg     FCA statement: 4      │
│   dismissed …    │ quote (FMP EOD)  │  │ impact: 4 duties │                  │  │   obligations, 1 deadline           │
├──────────────────┼──────────────────┤  ├──────────────────┴──────────────────┤  ├─────────────────────────────────────┤
│ Screener ◆R FTS·FMP │ PowerIntell    │  │ Article panel ◆T  FTS               │  │ Approvals (2)  │ Workspace spend   │
│ "UK banks named  │ ◆V open web ·    │  │ (follows the Reg group's article)   │  │ UK Conduct     │ today 31 cr        │
│ on consumer duty"│ not FTS          │  │                                     │  │ Weekly · 42 ▸  │ Studio 18 Chart 4  │
└──────────────────┴──────────────────┘  └─────────────────────────────────────┘  │ Research plan  │ Reg 9 PI 0 Guide 0 │
 ◆V violet group: COIN   ◆R rose: screen     ◆T teal group: FCA AI statement (regulation)│ ≈ 140 cr ▸     │ cap 120/day        │
                                                                                     └─────────────────────────────────────┘
 every window has the docked Line at its foot; where the Line is a widget (window 3), that dock shrinks to a thin handle

 charts: 1 live of 8 (the chart server's cap per user, across sessions and windows) · each 0.1 cr a minute of use
 desk "Crypto" (flipped away on monitor 1): Chart BTC · Chart ETH  ── asleep: data paused, slow poll (20 s),  
                                                                      meter stopped, still in the 8; closed desks are
                                                                      torn down, layout kept, replayed on return
 desk bar: Markets · charts 1 live · 0.1 cr/min · today 4.2 cr · chart cap 4 of 100 cr
```
**Charts are the scarce widget.** Each open chart is its own chart session: its own per-minute meter (from 0.1 cr a
minute of use, the owner's price, 4 Dec), its own frame, and a poll to the chart server every 2 seconds. So the host keeps a chart busy only while it is on a screen: a chart on a desk
that is flipped away, or in a minimised window, **sleeps** (its data refresh paused, its poll slowed but kept under
30 seconds so it never goes stale), its meter stops, and it wakes at no extra charge. A chart on a desk that is **closed** is
torn down; Studio keeps its layout and replays it on return ("restoring chart 2 of 3" in the status line). A ninth live
chart is refused by the chart server until another lapses; the host says so before it happens: "N of N live charts:
close one?" (§6.2).

### 2.3 The widget contract (one contract, three kinds, two tiers)

Every widget, Studio's own included, is an instance of a **manifest**. The ChartIQ chart app is one instance, not a
special case; so is PowerIntell; so will any MCP App be.

**Two tiers.** A widget meets the contract at one of two tiers, and its manifest says which:
- **Lower tier** (any MCP App today): the host sets context **by tool call** (the host acts as an MCP client under the
  user's token: no model turn); the host learns the widget's own changes **by polling** a status tool, by reading
  `ui/update-model-context` when the app sends it, or by **owning the picker** (the symbol box sits in the widget header,
  drawn by Studio); cost and entitlement come from **the widget's server** on each tool result.
- **Full tier:** context and events as messages over the MCP Apps bridge, as in the table below.
Studio's own widgets are full tier from the start. **The chart starts at the lower tier** and moves up as ChartIQ's
upstream changes land (§8.1). Under both tiers, **cost and entitlement are never computed or drawn inside an app's
frame**: the host asks the widget's server and draws its own cost card, receipt and badge.

**Where apps render.** MCP Apps render in a sandboxed frame on **Studio's sandbox domain: a separate registrable domain,
a subdomain per app, never a fintechstudios.com subdomain** (so Studio's cookies and same-site trust never reach a
hosted app). The app talks to the host only over the MCP Apps bridge and to its own service over the connect domains it
declares (the chart: `<chart-service-host>`, dev `<chart-service-dev-host>`), which the host honours
and never proxies. A partner widget's availability on that domain may depend on the partner's licensing covering it; no own widget has that dependency. The sandbox domain's name is still
to be chosen (§8, decision 9).

```
widget:      chartiq.chart                         # id
kind:        chartiq        # studio | chartiq | app (external, incl. any MCP App)
tier:        lower          # moves to full as ChartIQ's upstream changes land
title:       Chart
publisher:   ChartIQ (the chart vendor) via the ChartIQ MCP server (<chart-service-host>)
render:      MCP App on Studio's sandbox domain (separate registrable domain, subdomain per app)
follows:     [symbol, window, range]               # by tool call: ciq_inline_chart_open, symbol, presetrange,
                                                   #   customrange, periodicity; ~2 s each, one at a time per chart
emits:       []             # today: nothing. The host owns the symbol picker, polls ciq_inline_chart_lookup
                            #   (~2 s stale) and reads ui/update-model-context after agent commands.
                            #   Phase 2: marker click -> article. Full tier: symbol, window, range as events.
commands:    the 76 generated chart commands, each {chartId, parameters} (symbol, periodicity, addstudy, series,
             setcharttype, chartstate, polling, ...) + ciq_inline_chart_open / _lookup / _bridge_bootstrap;
             Phase 2 news join: fts_chart_news (markers), fts_explain_move (why did it move?), fts_chart_brief
agent:       none of its own before Phase 3. Studio drives the chart's tools; an unprompted note on a chart comes
             from Studio's watching agent, citing FTS (explain, never advise)
sources:     - ChartIQ        render          model: n/a
             - FMP            free end-of-day data today (no prices shown for delayed or real-time tiers)
                              bars for drawing only: never forwarded to a model
             - FTS news       markers (Phase 2)              model: yes
entitlement: answered by the chart server per source (may see; may go to a model: raw, summary or none)
cost shape:  per chart, per minute of use, from 0.1 cr a minute (owner, 4 Dec): four charts cost four times one,
             each chart metering its own minutes even when linked; plus 1 cr each time the assistant reads
             data out of the chart (owner's figure, adjustable in admin pricing).
             News markers and explain move are Studio's own endpoints, charged once. Estimate on each tool
             definition, receipt on each tool result, both drawn by the host. Underneath, the data lease (one
             per link group, one per unlinked chart) is billing plumbing, not a price the user sees.
states:      live · following… · asleep (hidden; meter stopped) · Paused: tap to resume (untouched 8 hours;
             no charge, no data; provisional: counted from the last touch) · Paused at your daily chart cap (link
             to the setting) · Simulated live (undecided; if shown, labelled on the chart and on exports)
live limit:  N live charts per user across sessions; hidden charts sleep (host calls chart_visibility, stops the
             data refresh, tears the frame down); the host keeps the shared MCP session alive while all are asleep
layout:      the frame cannot keep it (opaque sandbox); Studio saves chartstate. Read works; one-call restore is
             unconfirmed, so a desk reopens by replaying saved state as commands (~2 s each)
sizes:       min 375 x 340 px; height fixed today (fill-the-window is a small upstream patch);
             light or dark only; phone: not a March requirement (§5.2)
record:      every command passes the chart server, so each is a run-record event (widget, command, subject, time);
             the subject is pseudonymous and Studio maps it to the user
```

What the host (Studio) brokers, so widgets never talk to each other directly:

| Message | Between | Full tier | Lower tier (the chart today) |
|---|---|---|---|
| `context.changed {key, value}` | host → widget | a message over the bridge | a tool call (`symbol`, `presetrange` …); the widget shows "following…" until it lands |
| `context.set {key, value}` | widget → host | the user did something here that sets a key (clicked a marker, picked a row) | none: the host owns the picker, or polls the status tool / reads `ui/update-model-context` |
| `context.cannot_follow {key, reason, can_map_to?}` | widget → host | "I take entity or topic, not symbol"; the host draws it (§2.4) | read from the manifest's declared keys |
| `command.invoke {name, args}` | host → widget | the agent (or the user through the Line) drives the widget | the same, as tool calls |
| `presence.note {text, sources[]}` | agent → host | a margin note; the host rate-limits, checks sources, records | from Studio's watching agent only (no chart agent before Phase 3) |
| `visibility {visible}` | host → widget's server | the widget is on or off screen; the host may tear it down | `chart_visibility` per chart + `polling` stop |
| `layout.save / layout.restore` | host ↔ widget | the host keeps the widget's state | `chartstate` read; restore by replaying commands |
| `record.append` | widget or its server → host | anything that belongs in the run record | from the chart server's command path |
| **`cost.estimate` / `cost.receipt`** | **host → widget's server** | estimate on the tool definition, receipt on each tool result; **the host draws the card** | the same |
| **`entitlement.check {source}`** | **host → widget's server** | may this user see it; may it go to a model; answered by the server, never the frame | the same |

### 2.4 Linking: colour groups, and the agent as a member

- **Colours.** Link groups use **violet, teal, rose** (and three more on big workspaces), each with a letter (V, T, R)
  so colour is never the only signal. The brief's "amber group" became violet because amber already means *needs you*
  in the foundations, lime means *you commit*, blue is the agent and grey is *not FTS*.
- **Link by hand:** drag a colour chip from the desk bar onto a widget, or click the chip in the widget's corner and pick
  a colour; **unlink** is the same chip, "none". **Link by asking:** "link the chart, the news and the entity card"
  → they join the group of whichever is already linked, or a new colour.
- **The agent is a member of every group it drives.** The Line's composer shows its target: `→ ◆V COIN · 30d`.
  "Show me Meta" sets `symbol=META, entity=Meta Platforms` on the target group; every violet widget follows, teal and
  unlinked widgets stay put. The target is the group of the focused widget, or the one you name ("on teal, open the PRA
  consultation"), or the last one you used.
- **What follows what.** A key the widget does not declare is ignored, and the widget **says so** instead of
  pretending:

```
 "show me Meta"  →  ◆V context: symbol META · entity Meta Platforms · window 30d (unchanged)

 Chart ◆V         News ◆V          Entity ◆V        PowerIntell ◆V (app)          RegEventAnalyzer (unlinked)
 COIN → META      Coinbase → Meta  Coinbase → Meta  follows topic only:            stays on
 markers reload   7d, FTS          key players      ┌ Following "Meta" as a topic ┐ FCA AI statement
 (meter runs)     (≈1–3 cr)        (≈1 cr)          │ can't follow: symbol, window│ (not in a group)
                                                    │ open web · not FTS          │
                                                    └─────────────────────────────┘
 Line:  Studio · ◆V now META. PowerIntell follows the topic only; its results are open web, not FTS.
```
  If a widget can follow a nearby key (it takes `entity` but the group set `symbol`), the host maps it through FTS
  entity resolution and says "following as entity Meta Platforms". If it cannot, it shows a quiet strip: "Not following
  symbol · this app takes regulation or jurisdiction" with **Unlink** and **Follow as…**.
- **A lower-tier widget follows more slowly, and says so.** The chart takes context by tool call, one command at a time:
  symbol then window is about 4 seconds. Its header shows **"following META…"** until the second call lands, and the
  group does not wait for it. A change the user makes **inside** the chart frame tells the host nothing today, so on the
  lower tier the chart's symbol box is in the widget header, drawn by Studio: typing there sets the group, as any other
  widget would. If the user changes the symbol inside the frame anyway, the host picks it up from the next status poll
  (about 2 seconds late) and offers "◆V to MSFT too?" rather than moving the group silently.
- **Many charts in one group** each follow by their own calls and **each runs its own meter**: four linked charts cost
  four times one (the owner's price, 4 Dec: multiple charts are where the value is). Underneath, the group shares one
  data lease (ChartIQ's ruling, 3 Dec); that is plumbing the user does not pay for separately (§6.2).

### 2.5 The catalogue and the "add a widget" moment

| Kind | Widget | Follows | Emits | Sources (badge) |
|---|---|---|---|---|
| Studio | **The Line** (thread) | — (it is the agent) | sets any key | — |
| Studio | **Answer** (a pinned answer that re-runs on context change, opt-in) | scope, window, entity | article | FTS |
| Studio | **Today** (brief, watches, blind spots, waiting on you) | — | article, scope | FTS |
| Studio | **Watch feed** | scope | article | FTS |
| Studio | **News** (live FTS stream for the context) | symbol→entity, entity, scope, window | article | FTS |
| Studio | **Entity** (key players, tone, quote) | symbol, entity | entity, symbol | FTS · FMP free end-of-day |
| Studio | **Article panel** | article | entity | FTS |
| Studio | **Screener** (natural language in, table out) | scope, window | symbol, entity | FTS · FMP free end-of-day |
| Studio | **Alerts** (price, news, regulatory; silent unless triggered) | symbol, entity, regulation | article, symbol | FTS · FMP |
| Studio | **Regulatory calendar** (add-on) | scope (jurisdiction, agency), regulation | regulation, article | FTS · Reg add-on |
| Studio | **Notebook**, **Brief**, **Newsletter draft**, **Video / Audio**, **Run record**, **Usage & balance**, **House notes**, **Approvals** | notebook: scope | article | FTS |
| ChartIQ (lower tier) | **Chart**, **Compare**, **Studies**; news markers and "why did it move?" in Phase 2. The technical-analysis desk (§4.5) uses four of the forms the server can drive (CQ-T0 §18): trend with studies and drawings, point and figure, relative performance, intraday Heikin-Ashi with VWAP | symbol, window, range (by tool call); point and figure and the intraday tape follow the symbol only | nothing today (host owns the picker); Phase 2: marker → article | ChartIQ · FMP free end-of-day · FTS (markers) |
| App | **RegEventAnalyzer** | regulation, jurisdiction, entity | regulation, article | app · FTS |
| App | **PowerIntell** | topic (maps from entity) | — | **open web · not FTS** (grey) |
| App | **Waypoint Guide** (help on the terminal itself) | the focused widget | — | Waypoint guides |
| App (partner) | **TVEyes broadcast** (TV and radio mentions) | entity, topic (maps from symbol through FTS entity resolution) | a transcript or clip as an article-like item; entity | **TVEyes · broadcast** (not FTS) |
| App | **Apollo, Apollo Pro, RegLens Pro**; later **any MCP App** the org allows | as declared | as declared | as declared |

**TVEyes broadcast** (owner, 3 Dec: the TVEyes partnership). It shows **transcripts and clip stubs by default**: clip
playback is subject to TVEyes' licensing, so the play control appears only where the user's licence allows it. Cost shape:
per transcript read and per clip, drawn by the host from the server's estimate like any other widget. Studio already has a
TVEyes-backed broadcast collection type, so the **Watch feed** can carry broadcast hits beside articles, and Studio's
watching agent can comment on a broadcast mention as it does on an article ("Bloomberg TV mentioned Coinbase at 09:14 (an invented example);
lines up with the TerraUSD ruling (BTC Wires, Nov 24)", cited to the transcript). It badges as **not FTS**,
and whether a transcript may go to a model is TVEyes' answer per source (§6.1).

**Add a widget, three ways:** (1) **ask** — "put a screener of UK banks on consumer duty next to the chart" (it opens
pinned, because you asked); (2) **palette** — `+` on the desk bar, search, drag to a slot (1C + 1 drag); (3) **pin a
passing widget** the agent opened. A widget that needs an entitlement you lack shows locked in the palette with what it
needs and who can grant it; it is never hidden.

---

## 3. One agent surface, several agents: the Line

### 3.1 Postures

```
 DOCKED (every window, default)                                      FLOATING (hotkey  `  or ⌘K, any window)
┌───────────────────────────────────────────────────────────────┐   ┌──────────────────────────────────────┐
│ ● Studio · reading 9 of 14 · 6 of ~20 cr        [ ▲ expand ]  │   │ ◎ the Line          →◆V META · 30d    │
│ [ ask, @agent, or a mnemonic…                     →◆V COIN ⏎ ] │   │ [ chart meta with fca markers      ⏎] │
└───────────────────────────────────────────────────────────────┘   │ Suggestions: why · n meta · w ukc     │
                                                                    └──────────────────────────────────────┘
 EXPANDED (right column on the focused window)          AS A WIDGET (per window; resized, moved, pinned)
┌ on the line: ◉Studio ◉Chart ◉Reg ◌PowerIntell ◉Guide ┐  same session, full height, with the activity
│ 07:00 Studio   Morning … (Today card)                │  log filter: [all] [mine] [agents] [unprompted]
│ 07:02 Reg      FCA statement: 4 obligations …        │
│ 09:14 you      why did COIN move?                    │  Phone: the Line is the home screen; widgets
│ 09:14 Studio → Chart  explain_move COIN 24 Nov       │  are cards above it, one at a time, swipeable
│ 09:15 Chart    (answer with markers + citations)     │
│ ⋮                                                     │
│ [ ask …                                    →◆V ⏎ ]   │
└───────────────────────────────────────────────────────┘
```

**Why the dock exists, and why the widget posture is per window (owner, 5 Dec).** On a workspace of several windows the
dock is the one-line handle present on every window, while the full thread lives in one place. A Line widget on every
window would be N copies of one conversation. So **As widget** (beside Dock and Float) turns the Line into a grid widget
on *that window only*: it moves, resizes and is pinned like any other widget, and the window's bottom dock shrinks to a
thin handle ("The Line is a widget on this window · Back to the dock · Float"). Every other window keeps its full dock,
and typing there lands in the same thread. The user can also drag the dock's grip onto the grid to place the widget
where it drops; "Back to the dock" or the widget's ✕ returns it. The composer moves into the widget, so a window never
has two input lines. The dock stays the default. The phone has no widget posture: there the Line is the home screen.
Choosing the posture is a layout change, so it goes in the run record like any other.

**Reachable from outside Studio**, as Grok is from outside its app: the same agents answer through Studio's MCP
connector in Claude or ChatGPT, alerts arrive as push or email with a reply that lands in the Line, and approvals can be
granted from the phone. One session, one record, wherever it was reached from.

The Line is **composer, command line and activity log at once**: what you type, what each agent says, and every action
the agents take (opened a widget, linked, changed a symbol, spent) appear in one stream, filterable. The status line
(foundations §6) is its first row.

### 3.2 Named agents, and how a request is routed

| Agent | Who builds it | Does | Colour / mark | Unprompted (Helpful) |
|---|---|---|---|---|
| **Studio** | FTS | research on FTS news, vector, regulatory, collections, watches, outputs; hosts and routes | blue orb | morning note, watch findings, margin notes that join a move to a finding |
| **Chart** | ChartIQ (the chart vendor) via its MCP server | the chart's own tools (symbols, ranges, studies, comparisons), run by Studio as an MCP client (~2 s each, no model turn); Phase 2 adds markers and "why did it move?" with FTS citations. **Not an agent of its own before Phase 3**: on the Line it is a named tool set | chart glyph | none: a note on a chart comes from Studio's watching agent, citing |
| **Reg** | RegEventAnalyzer | regulatory event analysis: obligations, deadlines, impact on named firms | gavel glyph | a line when a regulator in your scope publishes |
| **PowerIntell** | FTS (PowerIntell app) | open-web research, **labelled not FTS** (grey everywhere) | grey ring | none; only when addressed or offered |
| **Guide** | Waypoint | help on the terminal itself (Companion posture): "how do I link these?" | guide glyph | fading tips in the first week, then only when asked |
| **Your connections** | the user's own MCP servers | whatever they declare | as declared | none unless the user allows it per connection |

**Routing, in order:**
1. **You address one:** `@reg what does this mean for Lloyds?`, `@chart add RSI`. Explicit always wins.
2. **Focus:** a request about the focused widget goes to that widget's agent first ("add a 50-day average" with the chart
   focused → Chart's tools, run by Studio).
3. **Studio decides** from each agent's declared capabilities, says who it picked ("→ Reg"), and you can redirect with
   one tap. Ambiguous requests stay with Studio. **The open web is never routed to silently:** if FTS has nothing,
   Studio says so and offers "ask PowerIntell on the open web (not FTS)?" when the org allows it.

**Hand-offs are visible lines, not a hidden router:**
```
 09:20  you      who's exposed to this?
 09:20  Studio → Reg   analyse "FCA: our approach to agentic AI" (Mondo Visione, Nov 24) for firms on ◆T
                       shares: article fts:yCmy-1iF…, scope UK Conduct, window 30d · not shared: House notes
 09:21  Reg      (analysis card: 4 obligations, 1 deadline, firms named in coverage)  · 9 cr
 09:21  Reg → Studio   "Meta named in coverage (Tech Times, Nov 25)": chart it?   [Chart META on ◆V]
```
- **What crosses a hand-off:** context keys, article ids and the question. **House notes cross only to agents the user
  has allowed** (Settings › Agents › "What each agent may know"); external agents get the scoped context, never the
  whole thread.
- **Who may act:** only Studio opens or links widgets on the user's desks; other agents *ask* Studio to (a button in
  their line). That keeps one accountable actor for layout changes and one place for the record.

### 3.3 Presence: the agent comments on what is on screen

The Grok half, made safe. A **margin note** is one line under the widget it is about, in the speaking agent's colour,
with its sources and two controls:

```
┌ Chart COIN ◆V ───────────────────────────────────────────┐
│  ╱╲    ╱╲╱●                                               │
├───────────────────────────────────────────────────────────┤
│ ● Studio · The 24 Nov rise lines up with one FTS item: a  │
│   court dismissed the TerraUSD class action against        │
│   Coinbase (BTC Wires, Nov 24). FTS can't say it caused   │
│   the move.          [Why this note?] [Mute notes like this]│
└───────────────────────────────────────────────────────────┘
```
- **When it speaks** (cheap, no-model triggers first; the model only writes the line once a trigger fires): a move on a
  linked chart beyond its usual range **and** a new FTS item on that name in the window; a regulator in a watch's scope
  publishes; a deadline from the regulatory calendar falls inside the desk's window; a watch that has gone quiet for
  longer than usual; an approval waiting past its time.
- **Where:** under the widget it is about; a summary line in the docked Line; voice only if the user has voice on.
  Never a pop-up over the work.
- **How much:** an **interruption budget** set by the dial: Quiet = none (findings only appear in the Line); Helpful =
  at most one note per widget per hour and six per desk per day; Proactive = more, plus passing widgets. A **daily
  presence cap** in credits (default 30 cr/day) bounds the cost; reaching it turns notes into a single "3 more things
  happened" line.
- **Always in the record** with its trigger ("Why this note?" opens it). **Mute notes like this** writes a House notes
  exclusion the user can see and undo.
- **What it never says:** buy, sell, a price target, or "because" without a source (§4.3).

### 3.4 Mnemonics: the agent proposes them

After the third time you say much the same thing, Studio offers a short form in one line: "Type `n meta` next time
for news on Meta, 7 days. Save it?" Accepted mnemonics are listed in **House notes › Mnemonics**, editable, and shared
on team workspaces if the owner of the workspace wants a house set.

| Mnemonic | Does |
|---|---|
| `ch coin 30d` | chart COIN, 30 days, on the target group |
| `n meta` | news on Meta, 7 days |
| `why` | "why did it move?" on the focused chart's selection |
| `w ukc` | open the UK Conduct watch feed |
| `scr uk banks consumer duty` | screener |
| `al coin 5% news` | alert: COIN moves 5% with news |
| `lk v chart news ent` | link chart, news and entity on violet |
| `mk nl` | newsletter from this desk's week |
| `ok` / `no` | approve / decline the top card (never a send: sends need the card's own button) |
| `@reg …`, `@chart …`, `@pi …`, `@guide …` | address an agent |

---

## 4. The desktop's daily jobs, each done by asking

### 4.1 Counted against SD-1's baseline

Counting as SD-1 and SD-4: **T** typed input, **C** click (Enter counts as a click), **P** window or page change. Start:
signed in, a desk open with the Line docked. SD-1 baselines from `threads/SD1/current-state.md` and SD-4's tables;
Studio today has no symbol chart, screener or price alert, so those read "no path".

| Job | By asking in the Terminal | Steps | SD-1 baseline |
|---|---|---|---|
| **Monitor** | the desk is already there at 07:00, filled, linked and annotated (§4.4) | **0** | Home › Dashboard / Daily brief tabs, 1–3C, 1P |
| **Chart** | "chart COIN with news, 30 days" (or `ch coin 30d`) | **1T+1C, 0P** | no path (a dashboard chart tile; quote in entity view only) |
| **Why did it move?** | click a marker or select a range → **Why?** | **1C, 0P** | no path |
| **News** | "news on Coinbase this week"; the violet news widget follows | **1T+1C, 0P** | 1T+1C keyword / 4–7C+1T, 1P |
| **Screen** | "UK banks named in consumer-duty coverage this month" | **1T+1C, 0P** | no path |
| **Alert** | "tell me if COIN moves 5% on news" → confirm card (cap) | **1T+2C, 0P** | no path for price; news watch ≈5T+5C (interview) |
| **Research** | ask → plan card → **Run** (report opens as a passing widget; pin to keep) | **1T+2C, 0P** | impossible |
| **Share** | "share this desk with the Compliance team" → card (inside the org) | **1T+2C, 0P** | not counted by SD-1; no layout or desk sharing exists |
| **Watch** | **Watch this** on any answer or widget → card | **2C, 0P** | ≈5T+5C or ≈14C+1–2T, 3P |
| **Make · brief** | "add this desk to my morning brief" | **1T+1C, 0P** | 1C / ≈4C+1T, needs a channel |
| **Make · newsletter** | `mk nl` → draft opens as a passing widget → **Send for approval** → grant | **1T+3C, 0P** (from nothing **1T+5C**) | ≈11C+1T, 3P / ≈25C+3T, 7P |
| **Make · video / audio** | **Make ▾ › Video** on an answer + cost card / **Audio** | **3C / 2–3C, 0P** | ≈7C, 3P + key / 5C, 3P |
| **Approve** | the card in the Line or the Approvals widget; push on phone | **1C** | scattered; no single queue |
| **Link** (new) | "link the chart, news and entity" / drag a colour chip | **1T+1C** / **1 drag each** | no linking |
| **Add a widget** (new) | ask / palette | **1T+1C** / **1C+1 drag** | dashboard tile editor, ≈4C |

The pattern: every job is **one sentence and at most two confirmations, with no page change**, because the context
travels on the link group and the agent knows what is on screen. The setup chain SD-1 found (collection → recipe →
channel before anything happens) is gone; the only setup left is **Keep this desk**.

### 4.2 Morning open, 07:00 (shown end to end)

What the agent did before you sat down, in the order the record shows it:

```
 06:55  Studio   UK Conduct watch check: FTS count since 07:00 yesterday = 3 → model run → 3 findings   5 cr
 06:55  Studio   Crypto custody check: 2 new (SEC Colorado case cluster collapsed: 5 copies → 1)        4 cr
 06:55  Studio   Regional banks CRE check: 0 new → no model call                                       0 cr
 06:57  Studio   Morning brief written (5 items, cited)                                                9 cr
 06:58  Studio   FTS news markers for COIN and META, 30 days (the charts' meters run only in use)       2 cr
 06:58  Reg      FCA "Our approach to agentic AI" (Nov 24): obligation summary drafted                  9 cr
 06:59  Studio   opened in passing lane: "FCA statement + Reg summary" (why: on your UK Conduct watch)  0 cr
 06:59  Studio   newsletter "UK Conduct Weekly" drafted for approval (42 recipients)                    6 cr
 07:00  Studio   margin note on Chart COIN (trigger: a move plus a named FTS item)                      1 cr
                 overnight total 36 cr · Studio 27 · Chart 0 · Reg 9 · PowerIntell 0 · Guide 0 · cap 120/day
```

```
┌ Morning · Wed 25 Nov 2026 · desk "UK Conduct & Markets" ────────────────────────────┬ passing ─────────┐
│ ┌ Today ─────────────────────────────┐ ┌ Chart COIN ◆V ─────────────────────────┐  │╎ FCA statement  ╎│
│ │ 1 FCA sets out agentic AI approach │ │    ╱╲  ╱●                               │  │╎ + Reg summary  ╎│
│ │ 2 AI agents may need authorisation │ │ ╱╲╱  ╲╱                                 │  │╎ 4 obligations  ╎│
│ │ 3 SEC sues 8 Colorado entities     │ ├─────────────────────────────────────────┤  │╎ [Pin][Dismiss] ╎│
│ │ 4 SEC "back to basics"             │ │ ● Studio · 24 Nov rise lines up with the │  │└╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘│
│ │ 5 TerraUSD suit vs Coinbase ended  │ │   TerraUSD dismissal (BTC Wires, Nov 24) │  │                  │
│ └────────────────────────────────────┘ └─────────────────────────────────────────┘  │                  │
│ ┌ Watch feed · UK Conduct · 3 new ┐ ┌ News ◆V Coinbase ┐ ┌ Approvals (1) ──────────┐ │                  │
│ └─────────────────────────────────┘ └──────────────────┘ │ UK Conduct Weekly · 42 ▸│ │                  │
│                                                          └─────────────────────────┘ │                  │
├ ● 07:00 · 3 watches checked, 2 had news · overnight 36 cr       [ ask…        →◆V COIN ⏎ ] ───────────┤
```
The Line's first lines say the same in words: "Morning. 3 new on UK Conduct, 2 on crypto custody, CRE quiet (cost
nothing). The FCA statement is in your lane with Reg's summary. The Weekly is drafted for your approval." Nothing has
been sent; nothing pinned has moved.

### 4.3 Event: a regulator publishes, and a name on the desk moves (shown end to end)

Real FTS items (25 Nov sample) carry the scene; the price moves are invented and labelled so in the mockup.

```
 t0  FTS ingests  "UK Financial Conduct Authority Statement: Our Approach To Agentic AI" (Mondo Visione, Nov 24)
 t1  Studio   regulatory alert on UK Conduct fires (cheap check: new item from FCA in scope) ──► margin note on
              ◆T Reg calendar: "FCA published on agentic AI. On your UK Conduct watch."  [Open]  ·  0 cr so far
 t2  Studio   passing lane opens: Article panel (the statement) + offer "Reg can map obligations ≈ 8–12 cr" [Run]
              (under your 25 cr threshold → it would just run on Helpful; on Quiet it asks)
 t3  Reg      analysis card: accountability stays with the firm and senior managers (Mondo Visione, Nov 24);
              authorisation follows function: payments, credit broking, promotions, advice (Tech Times, Nov 25)
              ◆T context set: regulation = FCA agentic AI statement → Reg calendar and Article panel follow;
              the pinned RegEventAnalyzer widget is unlinked, so it stays on what it was showing
 t4  Reg → Studio  "Meta named in coverage of this (Tech Times, Nov 25). Chart it?"  [Chart META on ◆V]
 t5  you      click  ──►  ◆V context: symbol META · entity Meta Platforms
              Chart ◆V "following META…" (symbol, then window: ~4 s) → META with FTS markers (Phase 2) ·
              News ◆V → Meta · Entity ◆V → Meta · TVEyes ◆V → Meta (as entity) · PowerIntell ◆V "following
              topic Meta, open web, not FTS" · the unlinked Screener stays put
 t6  Studio   margin note on Chart META: "META's 25 Nov dip lines up with the FCA authorisation coverage (Tech Times,
              Nov 25). FTS can't say it caused the move."   [Why did it move?]   (Studio's watching agent: there is
              no chart agent before Phase 3)
 t6b Studio   margin note on TVEyes ◆V: "A business-TV segment mentioned Meta and the FCA at 11:58; lines up with
              the same coverage." cited to the transcript (broadcast hit invented in the mockup)
 t7  you      "draft a note to the Compliance team on this"
 t8  Studio   draft opens in the lane (sources attached) → approval card, drawn by Studio:
              Send "FCA on agentic AI: what it means for us" to Compliance team (42) · 0 cr ·
              [Send once] [Always for this list…] [Deny]  — the lime button is the user's
 t9  you      Send once  ──►  record: every step above, by agent, widget and credit, exportable for the desk
```
What it **asked**: nothing until the send (everything under threshold, inside the dial). What it **did not do**: move a
pinned widget, re-link the Screener, send anything, say "buy" or "sell", or claim cause. What it **recorded**: the alert
trigger, the lane opening, the hand-off with exactly what was shared, the context change and which widgets followed or
declined, both notes with triggers, the draft, the approval and the grant.

**No recommendations, for anyone.** The agents describe, explain and cite; they do not recommend trades, give price
targets or rank buys. There is no order ticket in Studio. (The irony is in the sample itself: the FCA statement says an
agent that gives advice may need authorisation.) An execution app from a regulated broker could one day be an external
widget under its own permissions; that is an owner decision (§8), not a default.

### 4.4 What the agent may do unprompted, by dial

| | Quiet | Helpful (default) | Proactive |
|---|---|---|---|
| Watches, brief, scheduled drafts | silent unless new; brief | + morning note in the Line | + pre-drafts outputs from new findings |
| Margin notes | none | ≤1 per widget per hour, ≤6 per desk per day | more, within the daily presence cap |
| Passing lane | proposes only | opens widgets in the lane | + re-links passing widgets, proposes desk changes |
| Pinned widgets | fills on context change | fills on context change | fills on context change (never moves or re-links) |
| Hand-offs between agents | when asked | when the next step is obvious, shown as a line | + offers cross-agent follow-ups |
| **Never at any setting** | the foundations §5 gates: send to people, publish or share outside the org, spend over the hard ceiling, new recurring spend, delete, open web when the org has it off; **plus** move or close a pinned widget, change a shared desk's layout or watch, place or suggest a trade | | |

### 4.5 "Build me a technical analysis desk for Coinbase" (shown as a scene, owner 5 Dec; chart set from CQ-T0 §18)

The agent proposes a passing desk: ChartIQ's pick of four charts of one name, plus Entity and News. Nothing opens and
no meter starts until the user keeps it.

| Chart | What it shows | Follows on the link group |
|---|---|---|
| A. Trend | daily candles over 1 year; 50- and 200-day moving averages and Bollinger Bands on price; volume underlay; RSI and MACD panels; one trend line and one horizontal support line drawn by the agent | symbol and window (shared with C) |
| B. Point and figure | X and O columns, 3-box reversal, library default box (Renko is the alternative if X-and-O reads as too unfamiliar) | **symbol only**: a column is a price move, not a day, so it shows the cannot-follow strip for window and crosshair; no comparison lines on it |
| C. Relative performance | 1-year line: the name against its sector fund, the index and two peers, as percent-comparison lines | symbol and window (shared with A); the axis is percent, so none of A's price drawings or overlays go on it |
| D. Intraday tape | 30-minute Heikin-Ashi over two weeks with VWAP (resetting each session) and a volume profile | symbol only; it keeps its own days-or-weeks window, because VWAP is intraday and a year of 30-minute bars is heavy |

Spare: a weekly Ichimoku cloud over five years. Not on offer because the agent cannot reach them: market depth and
order book (needs level 2), seasonality, Fibonacci and other advanced drawings.

**A new link group for the desk.** The four go on a new group, ◆M Magenta, so the desk's one-year window does not change
the Markets chart on ◆V. The Line's target moves to ◆M once the desk is built.

**Built one step at a time.** A ChartIQ open takes only a symbol and a date range; type, bar size, studies, comparison
series and drawings are follow-up commands, one at a time per chart. Keeping the desk runs four opens and 17 commands,
and the status line shows each step ("chart 1 of 4: adding RSI…"). Commands that only change a chart cost nothing beyond
its minute.

**Cost and data.** The proposal card is drawn by Studio. It shows four 0.1 cr/min meters (0.4 cr a minute for the desk
while on screen, about 24 cr an hour, summed on the desk bar), 1 cr for each agent read of chart data, what the daily
chart cap buys (100 cr is about 4 hours of this desk), and the live count after keeping it ("5 of 8"). Over 8, the extra
charts open asleep. Data is end-of-day and delayed: nothing is live and there is no order book. Each comparison symbol and
each two-symbol study loads that symbol's history against an hourly allowance of 50,000 bars per user; the four charts
fit comfortably, but five years of 30-minute bars on one chart would use most of it. **Keep this desk** pins it as a new
window; **Not now** opens nothing. Studio describes what the charts show; it does not call trades. In the mockup the four
are Canvas stand-ins, labelled as such, with invented prices, volumes, sector fund, index and missing peers.

## 5. Two users, one product

### 5.1 Institutional opening

Three windows from one workspace, "UK Conduct & Markets — Compliance" (§2.2), opened from a link or a saved
workspace; each window joins the same session, so a context change on monitor 1 reaches monitor 2 at once. The buyer
checks, before anything else:
- **Entitlements per data source, per user** (§6.1): who may see FMP real-time when it exists, who may use the open web,
  which client feeds are model-safe.
- **Team workspaces:** members, roles (viewer, editor, **approver**), a workspace owner; a workspace template the
  organisation publishes so every analyst's desk starts the same.
- **Approvals queue** as a widget; standing grants listed and revocable.
- **Budgets:** per workspace and per bound desk, set by the approver; going over asks the approver, not the member.
- **The compliance record:** "everything the UK Conduct desk did in November", across every agent and widget action,
  exportable (PDF, JSON).

### 5.2 Retail opening

One window, one desk, a default **Starter** workspace that already works on the first visit: **Today**, a **Chart** of
a name the user mentions in onboarding (linked violet with **News** and **Entity**), one **Watch feed**, and the Line
docked. Pay-as-you-go credits; balance pill always visible; the cost card for anything over threshold. The chart's
meter (0.1 cr a minute while on screen) shows on the chart, and the daily chart cap (100 cr by default) is in plain
sight in Settings › Spending, linked from the chart when it pauses.

```
 DESKTOP (one window)                                     PHONE 375 px
┌ Starter ───────────────────────── 2,400 cr ┐          ┌──────────────────────┐
│ ┌ Today ──────────┐ ┌ Chart COIN ◆V ─────┐ │          │ ◆V COIN  ‹ 2 / 5 ›   │  ← one widget at a time,
│ │ 5 items, cited  │ │  ╱╲╱●              │ │          │ ┌ Chart ───────────┐ │    swipe for the next;
│ └─────────────────┘ └────────────────────┘ │          │ │  ╱╲╱●            │ │    a colour strip shows
│ ┌ Watch: Crypto ──┐ ┌ News ◆V ───────────┐ │          │ └──────────────────┘ │    its link group
│ └─────────────────┘ └────────────────────┘ │          │ ● Studio · 24 Nov …  │
├ ● 07:00 brief ready   [ ask…   →◆V COIN ⏎ ]┤          │──────────────────────│
└────────────────────────────────────────────┘          │ the Line (thread)    │  ← home screen on phone
                                                        │ [ ask…          ⏎ ]  │
                                                        └──────────────────────┘
```
**The chart on phone is not a March requirement** (SD lead's call, 3 Dec; owner decision 8): the retail opening on a
phone is, and the desktop chart is. Until the chart's phone sizing is measured (its minimum is 375 × 340 and its height
is fixed today), the phone's chart card shows the symbol, the last price (FMP free end-of-day) and the news markers as a list, with
"Open the chart on desktop"; the swipeable chart arrives when ChartIQ's phone posture is measured.

**Phone is a serious surface:** the Line is the home screen; widgets are cards above it, one at a time, swipeable;
approvals are full-width cards with the recipients above the button; push for alerts and approvals; the link colour shows
as a strip so "the chart and the news follow each other" is visible on a small screen.

### 5.3 Where they diverge, and where they must not

| May diverge | Must not diverge |
|---|---|
| number of windows; team workspaces, roles, approver; per-desk budgets; workspace templates; org entitlement admin; real-time data tier; seat contract vs pay-as-you-go; retention of the record | source or silence; app-drawn cost and approval cards; never-relax gates; the run record (retail has it too, just personal); labelled not-FTS; the widget contract; **no trade recommendations**; the same agents and the same Line |

---

## 6. Rights, cost and trust

### 6.1 Entitlement badges, per widget

Every widget's header carries **source badges**: `FTS` · `ChartIQ` · `FMP EOD` (free end-of-day data today) · `Simulated live` ·
`EOD` · `open web` (grey) ·
`Client feed` · `Reg add-on`. Tapping one shows: what the source is, the user's permission for it, and **whether its
data may be sent to a model** (a licence question as much as a privacy one: many market-data licences restrict use in
models). If a widget's data may not go to a model, the agent says "I can see this widget is open but I'm not permitted
to read its values" and works around it. The scope chip and **What I used** list vendors, not just the FTS scope:
"Answering from: Coinbase · 30 days · FTS news + FMP end-of-day prices". Permission is per user per source, set by the org
admin on team plans. **The badge is drawn by Studio from the widget's server's answer, never by the app's frame** (an app
cannot be trusted to answer for itself). The chart server already holds, per provider, whether data may go to a model
(raw, summary or none) and the user's data tier; its quote bars are for drawing only and Studio never forwards them to a
model. TVEyes answers the same question for transcripts.

### 6.2 Cost: one balance, every agent, every desk

- The foundations cost surface stays: under threshold runs and closes with a receipt; above it, an app-drawn cost card;
  recurring spend asks for a monthly cap; not-enough-credits is said before running.
- **Per-agent spend on one balance:** the balance pill opens a split: "today 36 cr · Studio 27 · Chart 0 · Reg 9 ·
  PowerIntell 0 · Guide 0". External agents bill through Studio (ChartIQ's sign-in and credits go through Studio).
- **Workspace and desk spend:** each desk bar shows today and month against its cap ("31 / 120 cr today"); the workspace
  shows the sum.
- **What an always-on desk costs:** a desk card shows its **quiet-day** and **busy-day** estimate ("≈ 4 cr on a quiet
  day, 25–40 on a busy one; cap 120/day") built from its watches (silent unless new: a quiet check is a search credit or
  nothing), its charts' **minutes of use** (0.1 cr a minute each: two charts through a 6-hour day ≈ 72 cr), and its
  presence cap.
- Cost cards name the agent that will spend: "Reg will map obligations · ≈ 8–12 cr".
- **Every widget's cost comes from its server, drawn by Studio.** The server puts an estimate on each tool definition and
  a receipt on each tool result (units, operation, lease draw); Studio draws the card and the receipt and stays the
  system of record for the balance. Above 25 cr Studio asks first, as everywhere.
- **What a chart costs: a meter per chart (owner's price, 4 Dec).** Each chart is charged **per minute of use, from
  0.1 cr a minute**; four charts cost four times one, because multiple charts are where the value is. The design counts
  a minute of use as a minute the chart is live on a screen. **Each chart meters its own minutes, even when linked**
  (CQ-T0 confirmed, 4 Dec). The meter shows **on the chart** ("0.1 cr/min · 42 min today · 4.2 cr") and is **summed on
  the desk bar** in tenths ("charts 3 live · 0.3 cr/min · today 11.4 cr"); the receipt line in the record is per chart
  per hour. A symbol change, scrolling back or a jump in time costs nothing extra under this price.
- **The one other chart charge: 1 cr each time the assistant reads data out of a chart** (the owner's figure,
  adjustable in admin pricing). It is the faster way to spend, so it sits **next to the meter** ("reads: 1 cr each · 3
  today") and is **named in the cost card** for "why did it move?" and any agent command that reads the chart ("Why did
  it move? · 1 cr chart read + ≈ 3 cr Studio's explanation"). Commands that only drive the chart (symbol, range, study)
  read nothing and cost nothing extra.
- **Whole credits on the balance.** Account credits are whole numbers: chart fractions add up across the day and round
  up once (under 1 cr per user per day). So the desk bar may show tenths, while the balance pill moves in whole
  credits; the spend sheet says so in one line.
- **Two pauses the user sees, both drawn on the chart:**
  - **Paused: tap to resume.** A chart nobody has touched for **8 hours** pauses: no charge, no data, its last picture
    dimmed under the line. One tap resumes it and restarts the meter. *Provisional:* the 8 hours count from the user's
    last touch of that chart (the alternative is "since opened"); the owner has not confirmed which.
  - **Paused at your daily chart cap.** The cap is **the user's setting, default 100 cr a day**, changeable within the
    plan. At the cap every chart pauses with "Paused: today's chart cap (100 cr) reached · Change the cap"; the link opens
    the setting. Nothing resumes on its own until the cap is raised or the day turns. On team plans the approver can set a
    ceiling the member's cap cannot pass. *Provisional:* the cap's limits (lowest, highest per plan, the org ceiling,
    and the day turning at midnight UTC) are not yet confirmed by the owner. In the pilot, charging is recorded only and
    the cap acts only once real charging is on; the 8-hour and off-screen pauses work from the start.
- **Simulated live (undecided;** ChartIQ recommends dev and demos only): if shown, the chart moves on invented ticks
  **from made-up price levels, not the real last price**, under a fixed "Simulated live · not market data" badge on the
  chart and in its source sheet, and **the label stays on exports and saved charts**; the agent never cites it, and
  "why did it move?" is refused on it.
- **Data tier today:** **free end-of-day data** (FMP, at 0 cr). Delayed and real-time tiers wait for a provider (owner
  decision 3), and **no prices are shown for them** anywhere until they exist. The source badge says "FMP EOD".
- **Still N live charts per user,** across sessions and windows: a 9th is refused until one closes, and a closed chart
  frees its slot up to 30 seconds late, so the desk counts its own and says "a slot frees shortly" rather than refusing.
- **Hidden charts sleep; closed charts are torn down.** A chart on a desk that is not on a screen is put to sleep: Studio
  tells the chart server it is hidden (`chart_visibility` with a poll hint of **20 seconds**, the slowest the chart
  allows, so it never goes stale), its data refresh stops and **its meter stops**; it still counts toward the 8, and
  waking it is free. A chart on a **closed** desk is torn down and frees its slot; Studio keeps its layout and replays it
  when the desk opens, about 2 seconds a command ("restoring chart 2 of 3"). Studio keeps the shared session alive while
  every chart is asleep.
- **Every chart starts through the open call,** and its meter starts with it; adding a chart, linked or not, shows its
  per-minute price before it opens. Nothing else starts paid data.
- **Underneath: the data lease.** The chart server still holds one data lease per link group (keyed by user and group,
  membership confirmed by the server, 30 minutes hard, a set number of charts, never above 8) and one per unlinked chart;
  renewal is a new authorisation. Under per-minute pricing this is plumbing (credits held ahead with Studio, 10 minutes
  at a time): **renewal costs the user nothing** (CQ-T0 confirmed, 4 Dec), so Studio renews without asking while the
  daily cap has room, shows nothing on the group chip, and logs renewals in the run record.

### 6.3 The run record across agents

One record per workspace, filterable by desk, agent, widget and kind. Each entry: when, which agent, which widget,
what (searched, read, analysed, **opened, linked, changed symbol, commented, handed off**, spent, asked, approved,
sent), sources, credits, the trigger for anything unprompted, and the grant for anything approved. It answers "what was
on my screen at 11:42 and who put it there?" because layout changes are record events too. Export per workspace or per
desk; team-visible on team plans.

---

## 7. Carry-over: every paid capability keeps a home

| Capability (foundations §10, SD-1 KEEP-PAID) | Home in the Terminal | Gate |
|---|---|---|
| Collections (7 types) | **Watches**: the Watch feed widget; a desk bound to a watch; type workspaces as the advanced rule editor | Free: unlimited |
| Insight channels | **Notebooks**: Notebook widget; a bound desk's findings | Free: unlimited |
| Recipes / Workbench | a watch's "what it writes" | — |
| Daily brief, house brief | **Today** widget; house brief for users with none | as today |
| Newsletters (Builder, brief re-send, Browse) | **Make › Newsletter** (draft widget); Library | Free 3; Pro lists, personas; **My Newsletters: needs the owner** |
| Video, video schedules | **Make › Video**; a watch whose Make step is video | Pro; **schedules: needs the owner** |
| Audio | **Make › Audio**; Audio widget | as today |
| Avatar / voice | voice on the Line (talk, and presence spoken aloud if on) | Pro / trial |
| Regulatory add-on | **Regulatory calendar** widget; regulatory scope; Reg agent's analysis uses it | add-on |
| Broadcast | a watch type; Watch feed | beta |
| Distribution lists | Settings › Audiences; named in House notes; approval cards | Pro |
| Pipelines | multi-step watches ("watch → write → make → ask me") | **needs the owner** |
| Team | team workspaces, shared desks, approver role, budgets | Team plans |
| v1 API, keys, SDK, MCP | Connect and extend; names unchanged; the widget contract is public so partners can build widgets | every plan |
| Apps (Apollo, Apollo Pro, RegLens Pro, PowerIntell) | **external widgets** with their own agents where they have one | tier gates |
| Market data (entity brief today) | **Entity** and **Chart** widgets; FMP free end-of-day at launch | as today |

---

## 8. What this changes in the plan

The plan (`../STUDIO-2.0-PLAN.md`) recommends B (One thread) with A's side threads as the team path. The Terminal keeps
almost all of that work and adds a desktop around it.

**Survives unchanged:**
- **Phase 0** (ST-M1 metering integrity, ST-R1 scoped hybrid search, ST-F1 fix regardless). More important now: per-agent
  metering and a `runs` record that can hold widget actions depend on ST-M1.
- **Phase 1** (ST-A1 answer anatomy, ST-C1 cost cards, ST-K1 Make and Watch tools). The answer, cost card and approval
  card are the same objects; they render in the Line and in widgets.
- **From B:** the thread becomes **the Line**; the Today card becomes the **Today widget**; the work pane becomes the
  **passing lane**. **From A:** desks (now layouts that can be bound to a watch), shared desks, approver role, per-desk
  budgets and the per-desk record. **From C:** the feed survives as the Watch feed and News widgets.

**Changes:**
- **Phase 2 "Thread shell" becomes "Terminal shell".** ST-S1 builds the workspace / window / desk / widget host and the
  docked Line instead of a four-place shell. Library, Connect and extend, and Settings stay as places (opened as widgets
  or pages).
- **Phase 4 (side threads and teams) moves earlier:** team workspaces are what the institutional buyer checks first.

**New threads (sizes relative, models by the program's tier rules):**

| Thread | What | Size | Depends on |
|---|---|---|---|
| **ST-X1 Widget contract and host** | the manifest and its two tiers, the host messages (§2.3), MCP Apps rendering on the separate sandbox domain, host-to-server cost and entitlement calls drawn by Studio, visibility and teardown, layout save and replay, one MCP session per user for all widgets, Studio's own widgets on the full tier | L, Opus | ST-M1 |
| **ST-L1 Linking bus and workspaces** | link groups, context keys, cannot-follow handling, entity mapping, multi-window sync over the workspace session, saved workspaces, templates | L, Opus | ST-X1 |
| **ST-G1 Multi-agent routing** | agent registry, `@` addressing, focus routing, visible hand-offs, "what each agent may know", per-agent metering on one balance | L, Opus | ST-M1, ST-X1 |
| **ST-Q1 Screener** | natural language → table over FTS entities and market data | M, Opus | ST-R1, ST-E1 |
| **ST-AL1 Alerts** | price, news and regulatory triggers on the silent-unless-new gate | M, Opus | ST-W1 |
| **ST-PR1 Presence** | trigger rules, interruption budget, daily presence cap, margin notes, mute-as-exclusion | M, Opus | ST-G1, ST-H1 |
| **ST-CH1 Chart widget** | the ChartIQ chart app as the first external widget on ST-X1, at the lower tier: host-owned symbol picker, context by tool call, the 8-live cap and sleeping charts, chartstate replay | M, Opus | ChartIQ's Studio Phase 3 (March 2027), the the chart vendor licence covering the sandbox domain, §8.1 |
| **ST-TV1 TVEyes widget** | the TVEyes broadcast widget on ST-X1: transcripts and clip stubs, entity mapping, broadcast hits in the Watch feed | S–M, Sonnet | ST-X1, the TVEyes partnership terms |

**Order of work that fits the ChartIQ timeline:** Phase 0–1 as planned (they do not wait for anything); ST-X1 and ST-L1
start with Studio's own widgets (News, Entity, Watch feed, Today) so the host is proven before the first external app;
ST-CH1 lands when ChartIQ's Phase 3 does (their target March 2027), with the pilot (mid-January) as the moment to agree
the host requirements.

**New owner decisions:**
1. **D3 (Pinned and passing) as the direction**, replacing B as the opening posture?
2. **Execution:** never in Studio (recommended), or an external broker widget under its own permissions later?
3. **Delayed and real-time market data tiers** and their provider (ChartIQ project proposes one later); until then the
   chart runs on free end-of-day data and says so, with no prices shown for the tiers to come.
4. **Seat or credits for institutions:** a per-seat contract with entitlements (Bloomberg's model) beside pay-as-you-go
   credits for retail?
5. **Third-party MCP Apps:** which the org admin may allow, and who reviews them (Studio as a host carries their risk).
6. **Presence defaults:** Helpful for everyone, or Quiet for institutional workspaces until an admin opts in?
7. **Model use of licensed data:** the per-source "may go to a model" flag needs each vendor's licence read.
8. **The chart on phone is not a March requirement** (SD lead's call on design grounds, 3 Dec): the retail opening on a
   phone is; the desktop chart is; the phone chart follows once ChartIQ measures sizing. Confirm or overrule.
9. **Choose the Studio sandbox domain name** (a separate registrable domain outside fintechstudios.com, a subdomain per
   app, not "chartstudio"). A partner whose licensing is domain-bound needs the exact name early.
10. **TVEyes clip playback:** transcripts and clip stubs by default; which plans, if any, play clips depends on the
    partnership's licensing terms.
11. *(Decided 4 Dec: see below.)*

**Decided by the owner (4 Dec 2026, relayed by CQ-T0):**
- **Chart price:** per chart, per minute of use, from 0.1 cr a minute; four charts cost four times one. Supersedes the
  lease-shaped figures (open charge, per-pull charge) and open decision 11.
- **Daily chart cap:** a user setting, default **100 cr**, changeable within the plan; at the cap charts pause with a link
  to the setting.
- **Chart read charge:** 1 cr each time the assistant reads data out of a chart, adjustable in admin pricing.
- **Idle pause:** a chart untouched for 8 hours pauses ("Paused: tap to resume"; no charge, no data). *Provisional:*
  counted from the last touch.
- **Daily cap limits** *(provisional)*: lowest, highest per plan, org ceiling, day boundary at midnight UTC.
- **Data today:** free end-of-day data (FMP, 0 cr); N live charts per user unchanged. **Simulated live is undecided**
  (recommendation: dev and demos only).

## 9. Risks and what D gives up

- **Biggest build of all four treatments.** A window/desk/widget host, a linking bus, multi-window sync, multi-agent
  routing and an MCP Apps host are each real products. Mitigation: Phase 0–1 do not wait for any of it, and the host
  ships first with Studio's own widgets.
- **Dependency on ChartIQ's schedule and the chart vendor's licence** for the chart, the most "terminal" widget: it lands with their
  Phase 3 (March) and only once the partner's licensing covers the sandbox domain. Mitigation: the contract makes the chart one instance at
  the lower tier; News, Entity, TVEyes and Screener carry the desk until it lands.
- **Charts are scarce and heavy.** Each live chart is a per-minute meter, a frame and a 2-second poll, with 8 live per
  user. The design keeps charts busy only on screen, sleeps the rest with their meters stopped, shows each chart's meter
  and the desk's sum, pauses at the user's daily cap with a link to change it, and keeps the data lease out of sight
  (§6.2, §8.1).
- **Presence can become noise.** The interruption budget, daily cap and mute-as-exclusion are the defence; they need
  tuning with real users.
- **Retail and advice.** A Grok-like agent for retail traders invites "should I buy?". The answer is designed (describe,
  explain, cite; no recommendations, no order ticket), but it needs a compliance review before retail launch.
- **Data licensing** for market data in a model is unsettled per vendor.
- Gives up: the four-place simplicity of B, and a single obvious "home". Gains: a desktop institutional traders
  recognise, linked context that removes most steps, one surface for every agent including partners', and the
  strongest compliance record of any treatment (layout changes are in it).

---

**Mockup (private artifact, 3 Dec 2026):** https://claude.ai/artifact/9L5jeg61F1oYBREBwiAJt1 · source in `mockup/` · open "Walk a scene" for the morning, the event, the hand-off, building a desk, the technical-analysis desk, the Line as a widget and every daily job.

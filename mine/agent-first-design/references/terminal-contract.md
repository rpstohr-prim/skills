# The Terminal contract: a desktop of widgets driven by one agent surface

Generalised from `treatments/d-terminal.md` (the full concept, with its sketches, scenes and step counts). Use this
when the product is many functions and tools on one screen, or many screens, and the owner's analogy is
"Grok bot meets Bloomberg Terminal": the agent is the command line, the linking mechanism and the commentator at
once. Not specific to markets: the same contract fits an operations console, a research desk, a newsroom, a
support floor.

## Words

| Word | What it is | Underneath |
|---|---|---|
| **Workspace** | the saved set of windows, desks, links and widget settings; named, owned, shareable, exportable as a record | a `workspaces` record |
| **Window** | one real browser window (one per monitor); holds one desk at a time; can flip between desks | a window joined to the workspace session |
| **Desk** | a layout of widgets in a window; may be **bound** to a standing query or topic, which gives it a default scope, a findings feed, members, a budget and its own record | a `desks` record |
| **Widget** | one view: the product's own, a partner's app, or any sandboxed external app; **pinned** or **passing** | an instance of a manifest |
| **Link group** | a colour; widgets in it share a context; the agent is a member of every group it drives | the context bus |
| **The Line** | the one agent surface: command line, thread and activity log | the thread, multi-agent |

## Pinned and passing (the layout rule)

Three answers to "who composes the desk, and how much does it move under you":

- **Conjured** (the agent composes everything): zero setup, purest "bot", but muscle memory dies, "what was on
  screen at 11:42?" is hard to answer, unprompted spend is hard to bound, and the agent becomes a layout engine.
- **Launchpad** (the user composes, the agent fills): predictable, trusted, cheapest, and "a terminal with a chatbot".
- **Pinned and passing** (recommended): **pinned** widgets are the user's; the agent fills them, drives them through
  links and comments under them, but never moves, resizes, closes or re-links one unasked. **Passing** widgets are
  the agent's, in a **lane** (one or two slots, or a column): it opens one when something happens, says why it is
  there, and lets it go when it stops mattering; each has **Pin** and **Dismiss**. "Build me a desk" proposes a
  layout as a passing desk; **Keep this desk** makes it pinned. The autonomy dial sets the lane's behaviour (Quiet
  proposes only; Helpful opens in the lane; Proactive also proposes desk changes). At no setting does it touch a
  pinned widget unasked.

Why it wins: it is both "closer to desks" and "more dynamic" without trading one for the other; the dynamism
lives in a bounded place, so the layout is stable, the record can say exactly what the agent opened and when, and
an always-on desk has a cost ceiling.

## The widget manifest (one contract, three kinds, two tiers)

Every widget, the product's own included, is an instance of a manifest; a partner's app is one instance, never a
special case.

```
widget:      <id>
kind:        own | partner | app          # any sandboxed external app
follows:     [symbol, entity, topic, scope, window, article, regulation …]   # context keys it accepts
emits:       [...]                                                           # keys it can set
commands:    [...]                                                           # what the agent may send it
agent:       <name> (its own tools) · may comment unprompted: yes/no
sources:     - <source>  <what>   model: yes | summary | no   # may its data be sent to a model
entitlement: <what the user needs>
cost shape:  <per open · per pull · per command · billed on the host's balance>
sizes:       <minimum grid units; phone posture>
record:      every command the agent sends is a run-record event
```

**Two tiers.** *Lower:* the host sets context by tool call and learns events by polling or by owning the picker;
the widget's **server** returns an estimate on each tool definition and a receipt and entitlement answer on each
tool result, and the host draws them. *Full:* context and events travel as messages between host and widget frame.
A partner app starts lower and moves up as its code gains the messages; the product's own widgets start full.
**Cost and entitlement are never computed or drawn inside an app's frame**; an app cannot be trusted to answer
for itself.

**Host messages** (the host brokers; widgets never talk to each other): `context.changed` (host → widget),
`context.set` (widget → host), `context.cannot_follow {key, reason, can_map_to?}` (widget → host; the host draws
"Not following <key>" with Unlink and Follow as…), `command.invoke` (host → widget), `presence.note {text,
sources[]}` (widget agent → host; rate-limited, source-checked, recorded), `record.append`. Cost and entitlement
are host-to-server calls, drawn by the host.

**Sandboxing.** External apps render in sandboxed iframes on a **separate registrable domain** (a subdomain per
app), never on the product's own domain or a subdomain of it, because same-site cookies and trust would reach every
hosted app; communication is the host's bridge only; the app's declared connect domains are honoured and never
proxied. **Scarce widgets** (a live chart with a per-user cap and a poll, a per-session lease) are kept live only
while on screen: hidden ones **sleep** (the host tells the server, stops refresh, tears the frame down, keeps the
layout and replays it on return, "restoring 2 of 3"), and the desk states the cost of an open one.

## Linking: colour groups, and the agent as a member

- Groups are colours with letters (violet V, teal T, rose R …) so colour is never the only signal. Reserve amber
  for "needs you", the commit colour for the user, grey for "not from trusted sources".
- Link by dragging a colour chip onto a widget or by asking ("link the chart, the news and the entity card").
- **The agent is a member of every group it drives.** The composer shows its target (`→ ◆V META · 30d`). "Show me
  X" sets the group's context; every widget in the group follows; the rest stay put. The target is the focused
  widget's group, the one named, or the last used.
- A widget that does not declare a key ignores it and **says so**; if it can follow a nearby key (entity instead of
  symbol) the host maps it and says "following as <entity>".
- Context changes that take time (a partner widget applying commands one at a time) show "following…" until they land.

## The Line: one surface, four postures

**Docked** (every window, default): one line, status plus composer, like a command bar. **Expanded**: a thread
column on the focused window, with the activity-log filter (all, mine, agents, unprompted). **Floating**: a
palette on a hotkey over any window; the dock stays. **Pinned as a widget**: a monitor of its own; that window
drops its dock. One session in all four; on the phone the Line is the home screen. The split exists because of
multiple windows: a one-line handle everywhere, the full thread in one place, never N copies of the conversation.
Reachable from outside the product too (an MCP connector in a chat assistant, push with a reply that lands in the
Line, approvals from the phone): one session, one record.

**Several agents.** The host agent (the only one that changes desks), a partner's agent per partner app, external
research agents labelled by what they can see, a guide agent for help on the terminal itself, the user's own MCP
connections. Routing: @address, then the focused widget, then the host decides; hand-offs show in the thread.

**Mnemonics:** natural language first; the agent proposes a short command after the same thing has been said
three times; mnemonics are listed in the user's notes.

**Presence (the "bot" half, bounded).** The agent comments on what is on screen when something earns it: a linked
item moved and lines up with a finding; a deadline entered the window; a watch went quiet. As **margin notes**
under the widget or one line in the status line, cited, with "Why this note?" and Mute on every one; a free trigger
check before any model call; an **interruption budget** and a **daily presence cap**; mute becomes an exclusion in
memory. Never "caused by", never advice.

## Two users, one product

**Institutional:** many windows, team workspaces with viewer, editor and approver roles, entitlements per data
source per user, budgets per workspace and bound desk set by the approver, a workspace template the org
publishes, an exportable compliance record. **Individual:** one window, a **Starter** workspace that already
works on first visit, pay-as-you-go, the phone as a serious surface. What may diverge: windows, teams, budgets,
templates, entitlement admin, contract shape. What must not: source or silence, app-drawn cost and approval cards,
never-relax gates, the record, labelled not-trusted sources, the widget contract, no advice with money attached.

## Rights, cost and trust on a desktop

- **Entitlement badges** on every widget header name its sources and whether each may be sent to a model; the
  scope chip and What I used name vendors, not just scope. If a source may not go to a model, the agent says it
  can see the widget but not read its values, and works around it.
- **Cost:** per-agent spend on one balance; per-desk and per-workspace spend against caps; a quiet-day and busy-day
  estimate on every desk card built from its watches, warmed widgets and presence cap; cost cards name the agent
  that will spend; scarce widgets' open cost stated, not hidden.
- **Record:** one per workspace, filterable by desk, agent, widget and kind; layout changes are events.

## The desktop's daily jobs, each by asking

Count them against the baseline (T typed input, C click, P window or page change). The pattern to reach: every job
is one sentence and at most two confirmations with no page change, because context travels on the link group and
the agent knows what is on screen. Show two scenes end to end: the **morning open** (what the desk looks like at the
start of the day and what the agent already did) and an **event** (something publishes or moves: what the agent
does across linked widgets, what it asks, what it records).

## What it costs to build

A window/desk/widget host, a linking bus, multi-window sync, multi-agent routing and an app host are each real
products. Order of work that held: preconditions (metering, retrieval) and the answer inside today's shell first;
then the host proven on the product's own widgets before any partner app; the linking bus and workspaces; teams
earlier than you would think, because institutional buyers check them first; partner widgets as partners land, at
the lower tier.

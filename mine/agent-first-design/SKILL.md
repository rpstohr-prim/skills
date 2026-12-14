---
name: agent-first-design
description: "Design an agent-first product surface that orchestrates several functions, interfaces, tools and agents: run the research-to-mockup-to-plan exploration (current state, gap analysis, pattern research, design treatments, clickable mockups, a phased plan), and apply the design contract every agent-first surface must meet (source or silence, cost on the balance with estimates on request, never-relax gates, autonomy dial, status line and run record, one agent surface for several agents, linked widgets with a two-tier contract, pinned-and-passing layouts). Use when the user wants to redesign a product around an agent, make a 'Grok bot meets Bloomberg Terminal' style desktop of widgets driven by one agent, decide how an agent should act unprompted, design cost or approval surfaces for agent runs, write a treatment or concept, or turn a design exploration into a delivery plan. Not limited to finance."
metadata:
  version: 1.1.0
  origin: FinTech Studios Studio 2.0 design exploration, Nov–Dec 2026
---

# Agent-first design

A method and a contract for designing a product where the agent is the surface, not a chat box bolted onto
panels. It was built for a financial intelligence studio and generalises to any product that must orchestrate
across functions, interfaces, tools and several agents. Read `references/principles.md` first; it is the
contract. The rest loads when a step needs it.

## When this skill applies

- **A new agent-first product or a redesign of an existing one:** run the exploration (below) end to end.
- **One design question** (what should the agent do unprompted; how is cost shown and approved; how do several
  agents share one surface; how do widgets follow each other): apply `references/principles.md` and, for
  multi-widget desktops, `references/terminal-contract.md`.
- **A treatment or concept to write:** use `templates/concept-outline.md` and the scorecard in
  `references/treatments/comparison.md`.
- **A plan to write from a finished exploration:** use `references/plan-outline.md`.

## The exploration, in five threads

Run it as a lead session with sub-threads (one brief each, in `templates/`), each writing to its own folder and
log, each publishing outputs to a shared folder the owner can reach. The lead reads every report, relays
findings, writes the next brief, and writes the plan. `references/method.md` has the operating rules.

| Thread | Job | Output | Brief |
|---|---|---|---|
| 1 Current state | Map the product as it ships: every screen, flow and control; overlaps; where the agent already acts; step counts for the core jobs; where cost shows; a ranked simplification list with "who pays today" | `current-state.md`, `simplification-list.md` | `templates/brief-current-state.md` |
| 2 Gap matrix | Inventory a competitor or reference product, map each capability to yours (has, partial, missing), rank gaps by user value, design the agent's move for each on your own data, flag what only works with data you don't have | `gap-matrix.md` | `templates/brief-gap-matrix.md` |
| 3 Patterns | Research three or four reference products or harnesses with current sources; distil named interaction patterns worth taking and what doesn't fit | `pattern-library.md` | `templates/brief-patterns.md` |
| 4 Treatments | Two or three distinct treatments on one axis (what you see when you open the product, where the agent lives), each a ten-section concept; a comparison with a recommendation; clickable mockups of the strongest one or two, published privately | `<slug>/concept.md`, `comparison.md`, `<slug>/mockup/` | `templates/brief-treatments-mockups.md` |
| 5 Terminal (when the answer is a desktop of widgets) | A full creative pass on windows, desks, widgets, link groups, one agent surface for several agents, presence, two user types, rights and cost | `d-terminal/concept.md`, mockup | `templates/brief-terminal.md` |

Then the lead writes the plan (`references/plan-outline.md`): recommendation, information architecture, the
agent's responsibilities, gaps closed, cut/merged/kept, backend work, phased delivery as threads, risks, owner
decisions. Publish it privately and revise it as the owner decides.

**Rules that held throughout and should again:** no code changes during the exploration; read the product from
its main branch; never sign in as the owner; a small budget of paid calls for real content in mockups, logged;
subagents at most two per thread; every thread appends a dated log entry; every output mirrored to a folder the
owner reaches from anywhere; confidential inputs (partner internals, strategy conversations) stay in
conversation and out of every document.

## The contract, in one screen

From `references/principles.md`; the detail and the reasons are there.

1. **Agent first, not chat bolted on.** The agent does work unprompted within a bounded lane; the user steers with
   chips the agent pre-fills (scope, window, depth, persona), never a filter sidebar.
2. **Source or silence.** No claim without a source the user can open; "no source found" is an answer. A move
   "lines up with" a cited item, never "was caused by" it. No agent recommends an action with money attached.
3. **Cost on the balance; estimate and cost on request.** Runs charge silently against the credit balance, which
   is always visible, so the user sees it go down. No default quote, confirm step or receipt (owner rule, 14 Dec
   2026). An estimate before a run, and what a run cost after, are there whenever the user asks, from the app's
   estimate and run record, never generated text. "Not enough" is said before running, never a silent fallback
   to a worse answer. Big spending is still caught by the gates in item 4 (ceilings, new recurring spend).
4. **Gates that never relax** at any autonomy setting: sending to people, publishing outside the org, spending over
   a ceiling, new recurring spend, deleting, using sources the org has turned off. Approval cards are app-drawn
   with scoped grants: Once, This task, Always for a named thing, Deny.
5. **Autonomy dial** (Quiet, Helpful, Proactive) for everything else; silent unless new for anything scheduled; a
   cheap check before any model call.
6. **Status line and run record.** One live line under the agent; a full exportable record of every search,
   read, model call, credit, approval, delivery state, and, on a desktop, every layout change.
7. **What I used, and editable memory with a review gate.** The user can see exactly what the agent used and can
   read, correct and approve changes to what it remembers.
8. **One vocabulary**, few places, every paid capability keeps a home or is flagged for the owner.
9. **One agent surface, several agents:** named participants, visible hand-offs, routing by address, then focus,
   then the host agent decides; every agent's spend on one balance.
10. **Widgets on one contract, in two tiers** (context by tool call and polling; or message-level context and
    events); colour link groups with the agent as a member of every group it drives; **pinned and passing**: the
    user owns the layout, the agent owns a bounded lane.

## Files

- `references/principles.md`: the contract, with reasons and the anatomy of an answer, a cost card, an approval card.
- `references/terminal-contract.md`: windows, desks, widgets, link groups, the Line, multi-agent routing, presence,
  rights and cost for a desktop of widgets.
- `references/method.md`: how to run the exploration as lead and threads.
- `references/plan-outline.md`: the plan's sections and how phases become threads.
- `references/patterns.md`: the pattern library (Perplexity Finance, Hermes Agent, Meta Muse, Waypoint), Nov 2026.
- `references/case-study.md`: what the Studio exploration found and decided, at the level that transfers.
- `references/treatments/`: foundations, four concepts (Desks, One thread, Feed first, Terminal), comparison.
- `templates/`: the lead brief, five thread briefs, the concept outline.
- `mockups/`: the three clickable mockups (standalone HTML; open `index.html`; desktop and phone toggles).

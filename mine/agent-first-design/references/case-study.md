# Case study: Studio 2.0 (Nov–Dec 2026)

What the exploration found and decided, at the level that transfers. The product is FinTech Studios' Studio, a
financial news and regulatory intelligence web app; the owner's ask was to simplify it across its Discover,
Understand and Communicate zones, make it agent-first, close the gaps with a sister research product, and borrow
from Waypoint (his own training agent), Perplexity Finance, Hermes Agent and Meta Muse. Internal engineering
detail (defects, code paths, pricing tables, partner internals) is left out on purpose.

## What the current-state map found

- The core chain was long and manual: from a fresh login, "find news on X and turn it into a newsletter" took
  about 25 clicks, 3 typed inputs and 7 page changes; finding the news took 3 clicks and everything after it was
  container setup (a collection, a recipe, a channel).
- The agent could find, show and set up tracking (39 tools) but could not make anything: no tool to generate an
  insight, a brief, a newsletter, a video or audio. Its setup interview was one question at a time, five turns.
- Hand-offs between zones were broken or lossy; several schedulers and components existed but never ran or
  mounted; search was reachable from five places and one object had four names.
- Cost was mostly invisible: a balance meter, a low-credit banner, a price in a model picker, and no estimate or
  approval anywhere before an agent or automation spent.
- The lesson for any product: count the steps, name the overlaps, find where the agent already acts and where it
  cannot, and list what nothing runs. The simplification list ranks merges by user value with a "who pays today"
  note on each so nothing paid for is cut silently.

## What the gap matrix found

- The sister product's core was one answer-engine call with citations, related questions and an entity pass;
  much of its surface was flagged off or stubbed. Studio was already ahead on multi-turn memory, real index
  filters, one-step tracking, scheduled briefs, market data, exports and voice.
- The gaps that mattered were about depth, scope and what happens to an answer: a deep research run; asking
  within a bounded scope; depth and time control; follow-ups in one persistent thread; turning an answer into an
  output. Then blind-spot briefings, source quality and de-duplication (a precondition, not a feature), an entity
  view, tone, persona framing, format templates.
- Four capabilities depended on data the product did not have (open web, filing text, uncited general knowledge,
  web-wide deep research); each got a verdict (partly, not at all, substitutes on own data) and a surface that
  works whichever way the owner decides.
- The lesson: rank gaps by frequency, trust, the competitor's own stated intent, and how cheaply your own data
  closes them; design each closure as something the agent does or offers, not a new form.

## What the pattern research found

Twelve patterns, strongest where three or four of the four sources agreed: standing watches with delivery; silent
unless new; source or silence (only two sources had it, the gap to lead in); approval cards with scoped grants;
status line plus activity log; show what the agent sees; editable memory with a review gate; feed separate from
chat; work product beside the conversation; cost visible on the work (none quoted before a run); an autonomy dial;
one session in any posture. `patterns.md` has the sourced detail and what did not fit.

## The treatments

Three on one axis, "what you see when you open the product and where the agent lives": **Desks** (a roster of
topic desks, the agent inside each), **One thread** (a conversation already started, with a work pane; the zones
become chips on every answer), **Feed first** (a feed of findings with the agent as a companion). The comparison
recommended One thread with the Today card from Feed first and side threads from Desks; two mockups were built.
The owner said neither alone was it and asked for "Grok bot meets Bloomberg Terminal": multiple windows of
widgets, one agent surface with several agents, linked widgets, institutional and retail. The fourth treatment,
the **Terminal**, answered with "pinned and passing" and became the recommendation. `treatments/` has all four
and the scorecards; `mockups/` has the three clickable mockups.

## What changed between the first plan and the second

The data model, the preconditions and the first delivery phase did not change at all: metering integrity, a
retrieval primitive with de-duplication, the answer's anatomy, the cost card and the make-and-watch tools were
right under both directions. What changed was the shell: a four-place thread shell became a window, desk and
widget host with a linking bus and multi-agent routing; teams moved earlier; partner widgets became their own
phase with a two-tier contract. A design that gets the answer, the cost surface and the gates right survives a
change of shell.

## Working with a partner program in parallel

A partner's chart app arrived mid-exploration with its own lead session. What worked: the design lead relayed
numbered requirements (twelve) and the partner answered each with "lower tier today, what moves it to the full
tier, size"; the design adopted the partner's pushbacks (cost and entitlement from its server, never its frame),
recorded rulings as they came (lease per link group, pause semantics), and kept the partner's internal facts in
one file with the partner's handling line, out of every published page. The owner's own strategy conversation,
shared under a rule that it stays in conversation, shaped the direction without appearing in any document.

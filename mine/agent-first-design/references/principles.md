# The agent-first contract

What every agent-first surface must meet, generalised from the Studio 2.0 foundations
(`treatments/foundations.md` keeps the product-specific version). Each rule carries the reason it exists, because
the reasons are what transfer to a product that is not about news or markets.

## 1. One vocabulary, few places

Name the four or five things a user sees and keep the data model underneath unchanged. In Studio: **Watch** (what I
watch: a saved query plus a schedule), **Notebook** (where findings land), **Output** (brief, newsletter, video,
report), **Run** (any agent job that spends), **Answer** (one reply with its evidence set). Old names stay as
aliases in the API and in deep links. The front door changes; the records do not.

*Why:* every extra noun is a place the user must learn before the first result, and every zone is a page change
between asking and getting. The baseline product had eight zones, one object with four names, and a 25-click path
from question to newsletter.

## 2. The answer is one object everywhere

```
┌ Answering from: <scope> · <window> · <sources only> ▾ │ Depth: <brief | analysis | research> ▾ │ Framed for: <persona> ┐
│ Summary (3–5 bullets), each claim with a linked citation                                                              │
│ Analysis / Key points / What to watch (analysis depth only)                                                          │
│ Key players: [entity] [entity]        Tone: <label> (an opinion over the cited set)                                  │
│ Ask next:  • grounded follow-up questions drawn from the retrieved set                                                │
│ Do next:   [Watch this] [Make ▾] [Save to …] [Share]                                                                  │
│ N sources · N cr · What I used ›                                                                                      │
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Steering chips** (scope, window, depth, framed-for) are pre-filled by the agent from the words, the surface the
  user is on, and the last context used; the user changes them by tapping or saying. No filter sidebar.
- **Thin results say so and offer to widen.** Widening is a visible chip change, never a silent fallback.
- **Ask next** questions come from the retrieved set, never invented. **Do next** actions carry the answer's
  context forward so nothing is re-asked downstream.

## 3. Source or silence

No claim without a source the user can open in one click. The reduce step drops any sentence without one. "No
source found for that" is a complete answer, followed by an offer (widen scope, widen window, a labelled other
source if allowed). Anything not from the trusted corpus is labelled and visually distinct (grey), never mixed in.
A correlation is stated as "lines up with", never "caused by", unless a source says so.

*Why:* of four reference products studied (a finance answer engine, two agent harnesses, a training agent), two
had no citation display at all and one only on request. First-class citations are where a product for
professionals can lead.

## 4. Cost on the balance; estimate and cost on request

The owner's rule (14 December 2026): "We can provide an estimate if a user asks for it. We can tell them what it
cost if they ask, otherwise we track against their credit balance and they can see the credit balance
reduction." So there is no default quote, confirm step or receipt. One rule still holds: **the app supplies the
numbers, never the model**. They come from the estimate service and the run record, not generated text.

| Moment | What the user sees |
|---|---|
| Any run | it starts; the credit balance is always visible and goes down as it spends |
| On request, before | "What will this cost?" gives the estimate as a range, plus the balance after, from the estimate service |
| On request, after | "What did that cost?" gives the amount used and the breakdown, from the run record |
| Not enough credits | said before running, with the balance, a cheaper version and a way to top up or ask an admin |

Spending that needs a person's yes is handled by the gates in §5, not by quoting every run: spending over the
user's or org's ceiling, and creating new recurring spend. External billing (a partner's own account) is shown on
request as an honest split. Partner apps that charge the same balance follow the same rule.

*History:* earlier treatments (SD-1 to SD-4, the Studio case study) drew a quote card above a threshold and a
receipt after every run. Read those parts as superseded.

## 5. Approval cards and the autonomy dial

**Approval card** (app-drawn): the exact action, the exact recipients or audience, the cost, "See details", and
grants: **Once · This task · Always for <named thing> · Deny**. Standing grants are listed and revocable.

**Autonomy dial**, one control: **Quiet** (answers when asked; scheduled work posts only when new) · **Helpful**
(default: briefs, notes, drafts for approval) · **Proactive** (also proposes new watches and runs, pre-drafts).

**Gates that never relax** at any setting: sending to people, publishing or sharing outside the org, spending over
the user's or org's hard ceiling, creating new recurring spend, deleting anything, using a source the org has
turned off. A standing grant can cover a send, but only one the user set up by name.

*Why:* "the human commits" is the boundary that lets the agent do real work everywhere else. Approval drawn by the
app, not the model, means the agent cannot talk the user into it.

## 6. Silent unless new

A scheduled job runs a cheap, model-free check first ("anything new since last run?"); zero change costs nothing
beyond the check and produces no message. Delivery state is reported honestly: delivered, failed, unverified, with
one alert and then cooldown. Several results at once merge into one digest.

## 7. Status line and run record

- **Status line:** one line under the agent, edited in place, never a flood: "Searching Q1–Q2 · 312 candidates →
  46 kept · reading 9 of 14 · 38 of ~150 cr". The user can steer mid-run (redirect, queue, "add this after the next
  step") or stop (keeps what is done, charges only what was spent).
- **Run record:** plan steps that tick; every search (query, scope, window, engine, hits, kept); every read; every
  model call with tokens; credits per step; approvals (who, when, which grant); outputs made; delivery state. On a
  desktop: every widget opened, linked, changed, every unprompted comment and hand-off. Exportable (PDF, JSON);
  team-visible on team plans. It answers "what was on my screen at 11:42 and who put it there?".
- **What I used:** scope, window, depth, persona, the memory lines that applied, items used and dropped, vendors
  consulted; one switch to answer without the user's notes.

## 8. Editable memory with a review gate

One readable page per user (and per org): role, jurisdictions or domains, audiences, house style, exclusions,
standing grants, the dial. The agent **proposes** changes in one line and the user accepts, edits or rejects; the
page shows a diff history. No behavioural tracking; explicit interests only.

## 9. What the agent does, by default

- **Unprompted:** runs scheduled watches (silent unless new); writes the daily summary; "you may be missing" notes
  from explicit interests against what is trending; drafts scheduled outputs for approval; reports delivery state;
  proposes memory changes; on a desktop, fills, links and narrates within its lane.
- **Offers:** the next question, watch this, make an output, escalate to a longer run, widen a thin scope, the
  cheaper version, a mnemonic for something said often.
- **Never without approval:** the gates in §5. **Never at all:** recommendations with money attached, where the
  domain has them.

## 10. Carry-over

Every capability customers pay for keeps a home or is flagged in a "needs the owner" line. Nothing is cut
silently. Merges keep old API names, deep links and schedules working.

## 11. Several agents, one surface

Named participants on one surface; a request is routed by address first (`@chart`), then by the focused widget
or context, then the host agent decides; hand-offs are visible in the thread; each agent's spend shows on one
balance; only the host agent changes layout. Unprompted comments from any agent carry sources, pass through the
host's rate limit and are recorded.

## 12. Phone

The same session at phone width: one thread (or one feed), one progress bubble edited in place, approval cards full
width with recipients above the button, compact numbered citations, push for "needs you". On a desktop of widgets,
the thread is the phone's home screen and widgets are cards above it, one at a time.

## 13. Visual rules that carry meaning

Reserve one colour for the user's own commit action so that colour always means "you decide"; one for "needs you";
one for anything not from the trusted sources; link groups get their own colours with letters so colour is never
the only signal. Keep both light and dark themes.

# How to run the exploration

The operating method that produced the Studio 2.0 design in two weeks of calendar time (20 Nov to 3 Dec 2026)
with one lead session and five sub-thread sessions. It is a design program, not a code program: nothing in the
product changes while it runs.

## Shape

| Who | Owns |
|---|---|
| **Owner** | the ask, the decisions, the gates (anything confidential, any partner conversation, any spend) |
| **Lead** (one session) | the briefs, reading every report, relaying findings to whoever needs them, writing the plan, the log, the shared folder |
| **Threads** (one session each) | one job each, from brief to a report in its own folder and log |
| **Peer programs** (other leads, e.g. a partner integration) | interface facts, routed only through the lead |

The lead never does a thread's job itself; it writes the brief, waits, reads, relays. The threads never message
the owner, a peer program or each other directly; the lead relays, so every hand-off is logged once.

## Files

```
<program-dir>/               not a git repo on purpose: these files change daily and nothing deploys from them
  README.md                  what this is, where the logs are
  threads/<LEAD>-<slug>.md   the lead brief (written by the owner's lead, or by the owner)
  threads/<LEAD>/log.md      the lead's dated log
  threads/<LEAD>/drive-map.md  the shared folder's ids and the publishing rule
  threads/<Tn>-<slug>.md     each thread's brief, written by the lead
  threads/<Tn>/log.md        each thread's dated log, with a findings summary at the end
  threads/<Tn>/<outputs>     the thread's outputs (markdown, screenshots, notes)
  design/                    foundations, <slug>/concept.md, <slug>/mockup/, comparison.md, the plan
```

Every output is also mirrored to a folder the owner can reach from any device (a Drive folder with a subfolder
per thread). Local files are the working copies; the mirror is the published copy; a revision is a fresh upload
with the same title. Screenshots that carry a client's name or confidential mock data stay local.

## The order

1. **Lead brief** from the owner's words: the ask condensed, where things are (repos, docs, reference products),
   the sub-threads with their outputs and models, what the treatments must answer, the mockup rules, the final
   deliverable, the rules. `templates/lead-brief.md` is the one that ran.
2. **Threads 1–3 in parallel** (current state, gap matrix, patterns), each with a brief
   (`templates/brief-*.md`): first acts (rename the session, create the log, read the lead brief), the job in
   numbered parts, where things are, the output files, the rules. Research threads run on the cheaper model;
   ranking and design on the stronger one.
3. **Thread 4** (treatments and mockups) once 1–3 have reported, with the three reports as its reading list and
   their findings lifted into its brief as requirements. Treatments first, as a milestone; then mockups of the
   strongest one or two, published privately.
4. **The plan**, by the lead, from everything.
5. **Another pass if the owner says so** (`templates/brief-terminal.md` is the one that followed "neither mockup
   alone was it"). Treat it as a fresh creative pass with the earlier work as input, not as a revision.
6. **Revise the plan** when the direction changes; keep the same published link.

## Rules that held

- **No code changes** to the product during the exploration; read it from its main branch with `git show`, never
  the working tree.
- **Never sign in as the owner** or hunt for credentials; signed-in screenshots are requested in a list the owner
  can act on, and the map is written from code regardless.
- **Paid calls** (search APIs, model calls for real content) on a small logged budget per thread (10–15), spent only
  when sample data already on hand is not enough. Real content in mockups is tagged as real; invented content is
  tagged invented, and invented headlines never carry a real outlet's name.
- **Subagents**: at most two per thread at a time.
- **Logs**: every thread appends a dated entry at the end of every working session; the lead reads logs, not chat.
- **Confidential inputs** (a partner's internals, the owner's strategy conversation) stay in conversation: never in
  briefs, docs, logs, memory, commits or published pages. Non-confidential interface facts from a partner go in one
  file per partner, with the partner's own handling line carried on it.
- **Milestones** go to whoever needs them (the owner, a peer program) the moment a thread reports, with the file
  paths, not a summary of a summary.
- **Owner decisions** are collected as they arise and listed in the plan; the lead decides what it can on design
  grounds, says so, and marks it "owner may overrule".

## What a thread's brief contains

Role and who reads the output · first acts · why this exists (the owner's words) · the job in numbered parts ·
where things are (paths, repos, docs, what is stale) · output files with their sections · rules (no code, no
sign-in, budgets, subagents, no outbound messages, log) · how to report ("say '<Tn> reported' in your final
message"). Fifteen hundred to three thousand words; the brief is the only context the thread has.

## Counting steps

Count every job from a fresh login as T (typed inputs), C (clicks; Enter counts), P (page or window changes), the
shortest path and the typical one, and whether the agent could have done it unasked. The same count for every
treatment makes the comparison honest and gives the plan its numbers.

## Scoring treatments

Score each treatment 1–5 on the owner's own criteria (in Studio: agent-first, fewer places, gaps closed,
carry-over, cost visible, phone, teams and record, build cost, biggest risk), say the scores are judgements, and
recommend one with what it borrows from the others. `treatments/comparison.md` is the worked example.

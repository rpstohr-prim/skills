> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# Studio 2.0 — the three treatments compared, and what to mock up

SD-4, 25 Nov 2026. Concepts: `a-desks/concept.md`, `b-one-thread/concept.md`, `c-feed-first/concept.md`; shared pieces in
`foundations.md`. All three keep the data model (collections, recipes, insight channels), the v1 API and MCP names,
every paid capability, the same cost surface (estimate → approve → receipt, drawn by the app), the same trust surface
(source chips with FTS ids, scope chip, What I used, run record, House notes) and the same gates that never relax. They
differ on **what you see when you open Studio and where the agent lives**.

| | A. Desks | B. One thread | C. Feed first |
|---|---|---|---|
| **Opens on** | a roster of topic desks, needs-you inbox | a conversation already started: today's brief card, then the composer | a feed of new findings, brief, ideas; waiting-on-you pinned |
| **Agent lives** | inside each desk (scoped), plus a Front desk | as the canvas, with a work pane beside it | as an orb and a companion panel beside a card |
| **Unit of work** | the desk (watch + thread + outputs) | the answer (Ask → Watch → Make) | the card (Approve · Discuss · Make · Mute) |
| **Top-level places** | Roster, desks, Front desk, Library, Connect, Settings | Thread, Library, Connect, Settings | Today, Watches, Library, Connect, Settings |

## Against the owner's criteria

Scores 1–5 (5 best) are judgements from the concepts, not measurements.

| Criterion | A. Desks | B. One thread | C. Feed first |
|---|---|---|---|
| **Agent first, not chat bolted on** | **3** — agent-run underneath, but opening Studio is navigation (a smart dashboard); the agent is a click away | **5** — the agent is the surface; every job starts from one composer and every answer carries the next move | **3** — the agent edits the feed, but steering and asking live in a side panel: closest to "chat bolted on" |
| **Fewer places** (D/U/C as one flow) | **3** — flow is one inside a desk, but desks, watches, Front desk and House desk are more named objects | **5** — four places; D/U/C collapse into chips on every answer, no page changes in any job | **4** — three tabs, but the conversation and the drafting canvas are overlays |
| **PowerIntell gaps closed** | **5** on G2 (the desk *is* the scope), 4 elsewhere | **5** — all of G1–G11 sit on the answer; G1's plan, run and report fit the thread + pane naturally | **4** — best G6 and Ideas; G1–G4 cramped in the companion |
| **Carry-over** (every KEEP-PAID item housed) | 5 | 5 | 5 |
| **Cost visible** | **5** — per-desk month on every roster card, desk budgets for teams | **4** — inline quote at the decision point, live meter, receipt on every answer; recurring spend less visible (Library) | **4** — cost on every idea and Make card; weekly spend card |
| **Phone** | 3 | 4 | **5** |
| **Step counts** (newsletter from nothing / deep research / watch this) | 1T+8C, 1P / 1T+2C / 2C | **1T+5C, 0P / 1T+2C / 2C** | 1T+5C, 0P / 1C from an idea / 2C |
| **Teams and compliance record** | **5** — shared desks, approver role, per-desk exportable record | 3 — personal thread; sharing through side threads and notebooks | 2 |
| **Build cost beyond the shared foundations** (relative) | highest: desk model, team roles, desk budgets | lowest: work pane, Library, side threads | middle: feed ranking, materiality check, companion and canvas |
| **Biggest risk** | heavy and navigation-first; one-off questions all go to the Front desk | one long thread sprawls; scanners miss a dashboard | feed noise; ad-hoc research feels secondary |

All three cut the baseline hard: the newsletter job goes from **≈25 clicks, 3 inputs, 7 page changes** to **≈6 actions
with no page change** (B, C); a deep research run goes from impossible to **three actions**; "watch this" goes from a
five-question interview to **two taps**.

## Recommendation

**Lead with B (One thread), taking two things from the others.** It is the only treatment where agent-first is the
first thing you see rather than something underneath, it has the fewest places, every PowerIntell gap sits naturally
on the answer, and it is the cheapest to build on top of the shared foundations. It borrows:
- from **C**, the **Today card** as the thread's first message (already in B's concept): the feed's value without
  making the conversation secondary;
- from **A**, **side threads** attached to notebooks, which give a topic its own scoped conversation and are the
  path to team sharing. If customers live in side threads, B can grow into A without a redesign.

**Mock up B and A.** B because it is the recommendation. A because it is the strongest *different* answer: topic- and
team-first, with scope by default and per-desk cost and record, which is how compliance buyers (the regulatory add-on
customers) already organise work. Seeing both lets the owner decide whether Studio 2.0 opens on the conversation or on
the beats. C is not mocked: its distinctive asset (the feed) is already inside B as the Today card, and its distinctive
posture (agent as companion) scores lowest on the owner's first criterion.

## Owner decisions these treatments surface (same in all three)

1. **Opens on conversation (B) or on desks (A)?** — the choice the mockups are for.
2. **Pipelines** on the Pro 25 list: ship as multi-step watches, or stop advertising.
3. **My Newsletters** schedules: check usage before folding into the one Newsletters surface.
4. **Video schedules** (UI, no runner): let the agent be the runner, or remove with notice.
5. **Free-tier watches:** a check-frequency floor rather than a count limit?
6. **P1–P4:** open web as a labelled option or FTS-only; EDGAR adapter or not; background block or decline.
7. **Auto-approve threshold default** (proposed 25 cr) and whether quiet-watch checks are charged.
8. **Source authority policy** for de-duplication and ranking (G7) — editorial, not engineering.
9. **Metering of agent tool turns** (SD-1 item 9 / SD-2 §4.0) must be settled before any of this ships.

## Mockups

| Treatment | Folder | Private artifact |
|---|---|---|
| B. One thread | `b-one-thread/mockup/` | https://claude.ai/artifact/5Gq4B9e1zpsDn2pGDtTBEU (private) |
| A. Desks | `a-desks/mockup/` | https://claude.ai/artifact/BUnqSonDuhncc87JYRLPrg (private) |

Both mockups share one engine (`shared/`, copied into each `mockup/` folder so each stands alone): open either, pick a
job from "Walk a job", or click through from the first screen. Each has a Desktop / Phone 375 toggle and Dark / Light /
Auto. Items tagged FTS are real articles from six Studio reads on 25 Nov 2026; everything tagged INVENTED, the Regional
banks watch/desk, credit figures, recipients and the agent's wording are invented. Artifacts are private until the owner
shares them.

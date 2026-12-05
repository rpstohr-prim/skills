> Extracted from the FinTech Studios "Studio 2.0" design exploration (Nov–Dec 2026) for reuse in other agent-first products. Product-internal engineering detail, partner-internal facts and file paths were removed; partner-specific figures are illustrative.

# SD-3 pattern library: Perplexity Finance, Hermes, Meta Muse, Waypoint

Written 23 Nov 2026 by SD-3 for the SD-4 treatment designers. Web facts were read on 23 Nov 2026; anything not
confirmed is marked **UNCONFIRMED**. Reference screenshots were captured locally and are not included here (public pages only, optional cookies
declined, never signed in). Working notes: `notes-hermes.md`, `notes-muse.md` (same folder). On Drive the screenshots are not mirrored (see the log); the local `refs/` folder holds them.

Studio's jobs, used throughout: **find** news on X, **understand** it, turn it into a **brief, newsletter or
video**, with the agent doing as much as it safely can unprompted, and credits as the cost surface.

---

## 1. Summary: the 12 patterns most worth taking

| # | Pattern | One line | Seen in |
|---|---|---|---|
| 1 | **Standing watch** | A topic the user "follows" becomes a saved goal the agent works on a schedule and on events, with an editable plan. | Muse (Goals), Hermes (cron, routines), Perplexity (Tasks, Automations, Catalyst tracker) |
| 2 | **Silent unless new** | The agent decides if a background result is worth showing; nothing new means no message, and no model spend when a cheap check says nothing changed. | Hermes (`[SILENT]`, script gate), Muse (surface only if new), Waypoint (speak at the moment of risk) |
| 3 | **Source or silence** | Every claim carries its source chip; if there is no source the agent says so and stops. | Waypoint (rule 5), Perplexity (source chips). Hermes and Muse do **not** do this; Studio must |
| 4 | **Approval card with scoped grants** | Before send or publish the app (not the chat) draws a card: allow once / this task / always / deny, with the exact action and "see details". | Muse (approval cards), Hermes (approvals), Waypoint (the human commits), Perplexity (Automations pause for review) |
| 5 | **Status line plus activity log** | A one-line live caption under the agent ("reading 6 of 40 sources"), tap for the full record of what it did. | Muse, Hermes (tool feed, one editable progress bubble), Waypoint (Now card, Record) |
| 6 | **Show what the agent sees** | An always-available view of exactly what the agent used (sources, filters, memory) with one switch to limit it. | Waypoint (What I can see), Muse (System Files, Memory.md), Hermes (`/journey`) |
| 7 | **Readable, editable memory with a review gate** | House style, jurisdictions and watchlists live in files the user can open, edit and approve changes to. | Muse (Memory.md, Soul.md), Hermes (memory, skills, approve/diff), Perplexity (Memory, Brain) |
| 8 | **Feed separate from chat** | Background findings arrive in a stream of cards (follow up, thumbs up/down, remind me), keeping chat for work. | Muse (Feed, Ideas), Perplexity (Finance home, earnings hub), Hermes (bot rosters) |
| 9 | **Work product beside the conversation** | The draft memo, brief or newsletter renders in a pane or Library while the agent keeps working. | Hermes (preview pane), Muse (Artifacts, Library), Perplexity (memo output), Waypoint (canvas tabs) |
| 10 | **Cost visible on the work** | Usage shown per task and as a meter that warns before a limit; Studio should add an estimate before running. | Perplexity (per-task Usage), Hermes (status bar), Muse (meter), Waypoint (per-minute metering). None gives a pre-run estimate |
| 11 | **Autonomy as a dial** | The user sets how proactive and how autonomous the agent is; some things (warnings, publishing) never relax. | Muse (proactivity dial), Waypoint (guidance fades, warnings exempt), Hermes (approval modes), Perplexity (Effort mode) |
| 12 | **One session, any posture** | The same conversation as an orb, a side panel or a full workspace, and on the phone as one chat or messages. | Waypoint (orb, HUD, Companion, Container), Hermes (TUI, desktop, 20+ chat apps), Muse (app, WhatsApp, glasses) |

Strongest signal: patterns 2, 3, 4, 5, 6, 7 each appear in three or four of the four sources (see section 6).

---

## 2. Perplexity Finance

### 2.1 Identity and candidates

- **Perplexity Finance** is the finance section of Perplexity: ticker pages, markets home, earnings hub with
  calendar, transcripts and documents, a natural-language stock screener, price alerts that run as Tasks, research
  tab, insider holders tab. First-party sources are changelog posts dated 2025 (see 2.6). The Finance pages
  themselves (`perplexity.ai/finance`, `/finance/NVDA/earnings`, `/finance/NET`) are bot-checked in the browser
  and client-rendered for page fetches, so **the first screen could not be read first-hand: UNCONFIRMED**.
- Candidates and why this one: Perplexity Finance (the product named by the owner); **Perplexity Computer for
  professional finance** (the agent layer behind the enterprise finance page, `perplexity.ai/hub/solutions/finance`).
  Both are covered, because the agent behaviour that matters (watching, memos, citations) lives in Computer.
  No other candidate seen.
- In 2026 the Finance surface sits inside a wider agent product. Computer, Automations, Teammates, Memory and Brain
  are in the 2026 changelog (2.6). Perplexity's finance partner list changes; treat it as a snapshot.

### 2.2 What it does

| Question | Finding | Source |
|---|---|---|
| Core loop | Ask in natural language or open a ticker; Perplexity Computer plans and runs a multi-step job and returns a deliverable (memo, spreadsheet, deck). The hub demo is an NVDA post-earnings impact memo built from one prompt (results vs consensus by segment, management quotes, read-throughs to peer holdings, Excel of historicals). | Hub page, screenshot `perplexity-finance-hub-hero.png`, `...-memo-output.png` |
| Unprompted | "Monitors the book around the clock": a **Catalyst tracker** watches watchlist names for analyst actions, supply-chain updates, regulatory decisions and clinical readouts; **Post-earnings analysis** across holdings and peers. Price alerts (2025) fire at a target price or intraday move and run a customisable query, notifying by email or push. Automations (5 Oct 2026) run on a schedule or on events in connected apps, use Memory, Skills and connectors, build on earlier runs and **pause for review before consequential actions**. | Hub page; changelog 17 Jul 2025; changelog 5 Oct 2026. Screenshots `...-catalyst-tracker-data-partners.png`, `perplexity-changelog-automations-2026-10-05.png` |
| Where the user steers | Choose model and **Effort** (Light, Standard, High, Ultra); approve at the pause; manage alerts on the Tasks page; connect own data licences. | Changelog 5 Oct 2026; help centre "Effort mode" (read through a search summary) |
| First screen | **UNCONFIRMED first-hand** (bot-checked). Third-party reviews describe a markets home with index summary, heatmap, top movers, watchlist, an earnings tab and a natural-language screener; Perplexity's changelog confirms the earnings tab (calendar, call synthesis), screener tab and documents section. | Changelogs 17 Jul, 24 Jul 2025; reviews are secondary |
| Citations | Enterprise page says every answer links to the source filing, transcript or data in one click, shown as chips such as "SEC EDGAR, NVDA Form 10-Q" and "Earnings call, CFO on the Rubin ramp". Finance pages' own citation display: UNCONFIRMED first-hand. | Hub page (text read through a fetch tool) |
| Data partners | Included with a subscription: Benzinga, Coinbase, EDGAR, Fiscal.ai, FMP, Forge, MT Newswires, Polymarket, Quartr, Trading Economics, TradingView, Unusual Whales. Bring-your-own licences: Allium, AlphaCreek, Base, Canary Data, Guidepoint, IBISWorld, Interactive Brokers, Octus, OpenSea, Stocktwits, Wisesheets, Zacks and others. | Hub page (screenshot shows the lists) |
| Cost and limits | Computer uses **credits**: each task shows its own credit total in a Usage menu on that conversation; balance under Settings, Usage. Credits track work actually done, not a fixed price per task or effort level; effort is **not** a spending cap. Pro includes weekly usage; Max starts with a monthly credit allowance. Sources conflict on exact allowances. Background compaction cut credits per turn by 7% (6 Nov 2026). | Help centre "How credits work" and "Effort mode", via search summaries (full articles not opened); changelog 6 Nov 2026. Allowance figures: UNCONFIRMED |
| Follow-up and memory | Tasks and Automations "build on earlier runs"; Memory and Skills are reused by **Teammates** (ongoing jobs, 6 Nov 2026, Max on web); **Brain** (project memory) updates daily and is free in every Project. Memory and history appear in the chain of thought (July 2025). | Changelogs 6 Nov 2026, 17 Jul 2025 |
| Phone | Live earnings-call audio and an insider "Holders" tab work on web and mobile; Effort mode on iOS and Android; voice mode for Pro and Max. Finance phone layout: UNCONFIRMED. | Changelogs 16 Oct 2025, 5 Oct and 6 Nov 2026 |

### 2.3 Patterns to take

1. **Watchlist as an agent brief (Catalyst tracker).**
   - *User sees:* a saved list of names or topics, each with the events that matter (analyst action, regulatory decision) and the latest finding.
   - *Agent does:* checks on a schedule and on events, writes a short note per change, never re-reports the old.
   - *Fit:* Studio collections and insight channels become "watches" with a plain-language rule. Directly serves Discover to Understand.
   - *Source:* hub page, 23 Nov 2026.
2. **Source chips on every claim.**
   - *User sees:* a small chip after each statement naming the origin (filing, call, article) that opens it in one click.
   - *Agent does:* attaches the citation as it writes; refuses to assert without one.
   - *Fit:* our data is FTS news, regulatory and entities, so chips can name FTS articles and filings, which is the brief's "cited, the way Perplexity Finance cites". The chip must carry the FTS document id and open the article.
   - *Source:* hub page.
3. **Earnings-hub shape: calendar plus instant synthesis plus documents.** A time-ordered list of coming events, with a synthesis of each while it happens and the primary documents underneath. Maps to a **regulatory calendar** (comment deadlines, hearings, effective dates) where Studio can synthesise and list the underlying filings. *Source:* changelog 17 and 24 Jul 2025.
4. **Natural-language screener.** Type the filter, columns and sort in plain words and get a table. Maps to "show me every enforcement action against banks since March, newest first" as a table the user can then act on. *Source:* changelog 24 Jul 2025.
5. **Memo as the unit of output.** One prompt yields a structured deliverable (exec summary, highlights, estimates versus actuals, read-throughs) in Word, deck or spreadsheet. Maps to the brief/newsletter job: an agent-written brief as a first-class object with sections and an export. *Source:* hub page.
6. **Effort dial.** Light, Standard, High, Ultra trade depth and speed against credits. Maps to a visible depth setting on a research run, tied to the credit estimate. *Source:* changelog 5 Oct 2026; help centre.
7. **Per-task usage on the task itself.** The credit total sits on the conversation, not only in a settings page. *Source:* help centre (via search summary).
8. **Pause for review before consequential actions** in scheduled work. *Source:* changelog 5 Oct 2026.

### 2.4 What doesn't fit Studio

- **Market and price data.** Tickers, heatmaps, TradingView charts, Polymarket, crypto, brokerage connections and the data partners are Perplexity's, not Studio's. Anything that only works with that data is out (also flagged for SD-2).
- **Consumer and trader posture.** Price alerts, portfolio and watchlists of securities. Our watches are about news and regulation topics and entities.
- **Cost transparency is weaker than Studio's need.** Credits are measured after the work and effort is not a cap; Studio wants an estimate and approval **before** a run.
- **Bring-your-own data licences** assume the user holds them; Studio's value is its own corpus.
- **Computer-use and a general browser** are heavier than a retrieve-and-write product needs.

### 2.5 Reference screenshots

| File | Shows |
|---|---|
| `refs/perplexity-finance-hub-hero.png` | Enterprise finance page: prompt box beside a memo preview |
| `refs/perplexity-finance-hub-memo-output.png` | Post-earnings impact memo with chart cards |
| `refs/perplexity-finance-hub-catalyst-tracker-data-partners.png` | Post-earnings, Catalyst tracker, Synthesise research, and data partner lists |
| `refs/perplexity-changelog-automations-2026-10-05.png` | Automations: schedule or event, memory, pause for review |

### 2.6 Sources (all read 23 Nov 2026)

- https://www.perplexity.ai/hub/solutions/finance (undated, 2026; read in browser)
- https://www.perplexity.ai/changelog/what-we-shipped-july-18th (17 Jul 2025)
- https://www.perplexity.ai/changelog/what-we-shipped-july-25th (24 Jul 2025)
- https://www.perplexity.ai/changelog/what-we-shipped-october-17th (16 Oct 2025)
- https://www.perplexity.ai/changelog/automations-inline-visualizations-and-gpt-6-1-sol (5 Oct 2026; read in browser)
- https://www.perplexity.ai/changelog/teammates-fully-local-computer-on-mac-and-voice-mode (6 Nov 2026; via fetch tool)
- https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity and `.../20260917-effort-mode-in-perplexity-computer` (search summaries only; articles not opened)
- Third party, used only for flagged items: Finance reviews (techpoint.africa, sidsaladi.substack.com, aiwiki.ai).
- **Not confirmed:** Finance first screen, Finance citation UI, Finance phone layout, exact credit allowances (sources conflict).

---

## 3. Hermes (Hermes Agent, Nous Research)

### 3.1 Identity and candidates

| Candidate | What it is | Verdict |
|---|---|---|
| **Hermes Agent** (Nous Research) | Open-source (MIT) agent harness: terminal UI, desktop app, 20+ chat-app gateway, cron, memory, skills, hosted Cloud. Stable v0.23.3 (19 Nov 2026). GitHub API shows 265,627 stars, last push 23 Nov 2026. | **Chosen**: describes itself as a harness, has a documented loop, and a surface a user steers |
| Hermes 4 models (Nous Research) | Open-weight LLM family, Aug 2025 | Rejected: a model, not a harness |
| rkchoudary/hermes | Small developer "delivery harness", seen only in a search snippet | Rejected: unrelated, unopened |
| Third-party Hermes UIs, community mobile apps | Add-ons to Hermes Agent | Rejected: not official |
| Meta's Hermes JavaScript engine | Not an agent | Not searched in depth; no agent relevance found |

Public launch about 26 Feb 2026 (Product Hunt, secondary; primary post not found: UNCONFIRMED). Owner pricing for Nous
Portal: Free, $20, $100, $200 a month; Cloud needs a $2 minimum credit or a subscription and bills per second of running time, with
inference billed separately.

### 3.2 What it does

| Question | Finding | Source |
|---|---|---|
| Core loop | Message (CLI, desktop, chat app, cron, API) plus cached prompt of memory, skills and context; model call; tool calls run and loop; text reply ends the turn. Dangerous commands go through an approval callback. 500-iteration default budget, subagents capped at 50 each. | Developer guide (agent loop) |
| Unprompted | **Cron** jobs in natural language ("every 2h", "weekdays at 9am") deliver to the chat the user already reads; the agent can reply `[SILENT]` to send nothing; a script gate (`wakeAgent: false`) skips the model entirely when nothing changed; failures alert once with cooldown; states for delivered, failed and unverified. The agent **saves memories and creates skills on its own** after complex tasks and tells the user in one line. Proactive messages beyond cron results: UNCONFIRMED. | Cron, memory, skills docs |
| Where the user steers | Approval modes smart (default), manual, off; choices once, session, always, deny; 300 s timeout then deny; on chat apps the bot posts the command and the user replies. Mid-run: **interrupt, queue or steer** (inject after the next tool call); `/btw` asks a side question without interrupting. Learning gates: stage memory and skill writes, then approve, diff or reject; `/journey` timeline to edit. A user-editable plan view: UNCONFIRMED. | Security, CLI, memory, skills docs |
| First screen | TUI: banner (model, tools, skills) and status bar. **Desktop app: Bot Mode**, a roster of named bots, each with its own role, model, memory, skills, avatar and last-message preview, an "Active now" filter and a Routines pane. Web dashboard at localhost:9119 (status, chat, sessions, analytics, cron, logs, skills). Site hero "The Agent That Grows With You". | Bot mode, desktop README, site; screenshots `hermes-landing-hero.png`, `hermes-docs-bot-mode.png` |
| Sources and tool calls | Tool calls show as rows with arguments and elapsed time; chat apps get one editable "Working" progress bubble, tool detail off by default. Web research tools exist but **no citation display is documented: UNCONFIRMED**. | CLI and messaging docs |
| Cost and limits | TUI status bar shows model, context fill bar and estimated session cost (`n/a` when unknown, `~` marks a local estimate); `/usage` breaks cost down; dashboard Analytics shows tokens, cache hit rate and cost over 7, 30 or 90 days. | CLI and dashboard docs |
| Follow-up and memory | Two small files (about 2,200 and 1,375 characters) loaded as a snapshot at session start; full-text **session search** with summarising recall; per-profile scope; skills as plain `SKILL.md` files; user modelling named in the README (details unread). | Memory docs |
| Phone | Main route is the chat apps the user already has (Telegram tuned with the single progress bubble; voice memos transcribed). Native iOS and Android beta announced at NousCon (late Oct 2026), **waitlist only**; its features come from a third-party guide: UNCONFIRMED first-party. | Messaging docs, mobile waitlist page |

### 3.3 Patterns to take

1. **Scheduled run delivered where the user already reads.**
   - *Sees:* a morning message labelled with the task name, in their chat app or inbox.
   - *Agent:* runs a saved research request on a schedule and posts the result.
   - *Fit:* daily regulatory brief and newsletters; meets "find news on X" without opening Studio.
   - *Source:* cron docs.
2. **Silent when nothing new, with a no-model gate.** The agent returns `[SILENT]`, and a cheap script can skip the model entirely. Fit: credit-conscious watches; "tell me only if the watched topic moved". *Source:* cron docs.
3. **Honest delivery state.** Delivered, failed, unverified, with one alert then cooldown reminders. Fit: a brief that did not send is shown, never assumed. *Source:* cron docs.
4. **Named topic desks.** A roster of specialist bots (for example "Basel III", "SEC enforcement"), each with its own memory, routines and chat, an "Active now" filter and a **needs-you badge** when an approval waits. Fit: replaces zones with desks the user owns; an editor sees which desk needs sign-off. *Source:* Bot Mode docs.
5. **Interrupt, queue or steer.** The user can type while the agent works and choose redirect, wait, or inject after the next step. Fit: long research runs. *Source:* CLI and messaging docs.
6. **Learning with a review gate.** The agent proposes a skill or memory ("save this as my brief template"), the user sees a one-line notice, can require approval, and can diff, accept or reject. *Source:* skills and memory docs.
7. **One editable progress bubble on phone.** Progress updates in place rather than flooding the chat. *Source:* messaging docs.
8. **Status bar with live cost and context.** Always-visible estimate with honest `n/a`. Fit: credits remaining per run. *Source:* CLI docs.
9. **Preview pane beside chat.** The rendered page or file stays open while the agent continues. Fit: draft brief or newsletter next to the conversation. *Source:* desktop README.
10. **Recall of earlier work.** The agent searches past sessions on demand and summarises rather than keeping everything in memory. *Source:* memory docs.

### 3.4 What doesn't fit Studio

- **Developer posture.** Shell commands, file patches, sandboxes, YAML; the approval model guards dangerous commands, not editorial sign-off.
- **No documented citation display.** A regulatory product needs per-claim links; Hermes shows tool activity, not provenance of claims.
- **Tiny memory.** Fine for preferences, not a corpus (Studio's corpus lives in FTS and vector search anyway).
- **Token and per-second hosting costs** rather than credits per run; no pre-run estimate.
- **Self-made skills and model-judged "smart" approvals** have no audit guarantee; per-user single agent, thin team governance.
- **Mobile app is waitlist-only**; phone use is third-party chat apps, so the design is not under Studio's control.

### 3.5 Reference screenshots

| File | Shows |
|---|---|
| `refs/hermes-landing-hero.png` | Site hero: "The Agent That Grows With You", download and cloud buttons |
| `refs/hermes-docs-bot-mode.png` | Bot Mode doc: roster of named bots, routines pane, a bot is a profile |

### 3.6 Sources (read 23 Nov 2026)

- https://github.com/NousResearch/hermes-agent and https://api.github.com/repos/NousResearch/hermes-agent (stars, licence, push date)
- https://github.com/NousResearch/hermes-agent/releases (v0.23.3, 19 Nov 2026)
- https://hermes-agent.nousresearch.com/ and the docs: `/docs/user-guide/bot-mode`, `/security`, `/messaging`, `/features/cron`, `/features/memory`, `/features/skills`, `/features/web-dashboard`, `/docs/developer-guide/agent-loop`, `/mobile`
- https://portal.nousresearch.com/cloud (pricing)
- Third party: https://arize.com/blog/how-hermes-implements-open-source-agent-harness-architecture/ (June 2026); hermesatlas.com mobile guide (flagged items only)
- **Pages were read through a summarising fetch tool and some were truncated** (cron, dashboard); wording is paraphrased.
- **Not confirmed:** user-facing citations, proactive messages beyond cron, native mobile app features, editable plan view, public launch date.

---

## 4. Meta Muse (Muse, Meta's personal AI agent)

### 4.1 Identity and candidates

| Candidate | What it is | Verdict |
|---|---|---|
| **Muse, the personal AI agent** (Meta) | Consumer agent with its own cloud computer and browser; launched 8 Sep 2026; web, iOS, Android, WhatsApp; Meta's help pages still say "limited testing" | **Chosen**: the only agent-driven product with a user surface; Meta's security post calls its core daemon (Hatch) the "core agentic harness" |
| Muse Spark 1.1 to 1.3 | Meta Superintelligence Labs model family (Apr to Sep 2026); powers the agent | Rejected: models |
| Muse Wonder / Wonder Full | Newer agent models (12 Oct 2026), "will soon" power more of Muse | Rejected: model; whether it now powers Muse is UNCONFIRMED |
| Muse Code | Beta terminal coding agent (5 Aug 2026) with persistent background sub-agents | Rejected: developer tool (useful harness reference) |
| Muse Spark Open, Glimmer, Image/Video, Charm | Open-weight and peripheral releases | Rejected; primary sources unread or UNCONFIRMED |
| Muse headband (InteraXon), Muse (Microsoft game model), old muse.ai video host | Other companies' products | Rejected: unrelated |

Interesting cross-check: Waypoint's own design doc (checked 1 Oct 2026) already read Muse the same way (see 5.4): a visible
permission system is the good part, acting for the user and training on their material by default are the parts to refuse.

### 4.2 What it does

| Question | Finding | Source |
|---|---|---|
| Core loop | One long conversation (not strictly turn by turn); Muse may ask a clarifying question, then works on its own cloud computer (file system, terminal, Chromium) with a browser sub-agent for web tasks; pauses for approval on sensitive actions; results arrive in chat and as **Artifacts** (PDFs, spreadsheets, docs, pages, podcasts, dashboards) saved to a **Library** tab. | Help centre, design post, security post |
| Unprompted | Works in the background on a schedule and on events, and notifies only when something is "meaningfully new or needs your input"; proactive messages with a user dial (off, lower, higher); an **Ideas** tab and a **Feed** tab (feed confirmed by press, not Meta); **Goals** produce check-ins. Meta's security post says it launches swarms of sub-agents; **no user-facing sub-agent UI is documented**. | Design post, help centre, security post |
| Where the user steers | Interrupt, or queue several tasks; structured **approval cards** (Allow once, for this task, for this site, always, Deny, with "See task details"); read and write permissions are separate per connector; the user can watch and **take over the browser**; Goals can be edited directly or by chat. A separate host-side agent, **Sentinel**, is the sole authority for connector actions and network egress, and the approval dialog is drawn by the app so the agent cannot talk the user into it. | Approvals help page, security post |
| First screen | Signed out (web): headline "Muse, AI that gets it done for you", avatar, mobile number or email login. In the app it opens on **Chat**; other tabs (Feed, Ideas, Goals, Library) are named by press and the design post; only Chat, side chats and Library are confirmed by the help centre. An animated user-named avatar sits at the top with a snippet of current work. | muse.ai (screenshot `muse-signed-out-first-screen.png`), help centre |
| Sources and reasoning | **Activity log** (tap the assistant icon): chronological record of actions and permissions; live status under the avatar ("Is working", "Making something"); System Files browser. **No default inline citations: Meta says only that you can ask your Muse for the sources.** | Help centre; screenshot `muse-help-approvals-oversight.png` |
| Cost and limits | Free with an undisclosed allowance. Power $20 a month: 500M "Muse tokens" a week and 10 phone calls a day; Maximum $100 a month: 3B tokens a week and 20 calls a day. Usage meter warns before the free allowance runs out; extra tokens can be bought (iOS notes, 23 Oct). | Subscriptions help page (screenshot `muse-help-subscriptions.png`) |
| Follow-up and memory | Main chat plus **side chats per topic** that Muse stays aware across; editable **Memory.md, Soul.md, Identity.md**; "Forget" is best effort; training on interactions is on by default and can be switched off. Wonder post mentions "Active Memory" and "Active Focus". Session recall in the Hermes sense: UNCONFIRMED. | Data help page, design post |
| Phone | iOS and Android apps, iPad, a Home Screen Feed widget, Apple Watch companion, voice mode that keeps talking in the background. **First-hand phone layout: UNCONFIRMED** (App Store screenshots would not load for capture; tab-bar position is single-source). | App Store listing text, help centre |

### 4.3 Patterns to take

1. **Status line under the agent, tap for the activity log.** *Sees:* "reading 6 of 40 sources" under the agent's name; tap for a chronological record of actions and sources. *Agent:* narrates its current step, logs everything. Fit: long Discover-to-Understand runs. *Source:* help centre, design post.
2. **Goals as standing watches with an editable plan.** *Sees:* each tracked topic with its plan and stage; edit directly or by chat. *Agent:* works on a schedule or on events. Fit: "track MiCA delegated acts" with next steps. *Source:* design post.
3. **Surface only if new.** The agent judges whether a background result is worth interrupting for. Fit: alert fatigue on regulatory feeds. *Source:* design post.
4. **Feed separate from chat, and an Ideas tab.** Stream of cards with thumbs up/down and "discuss", plus agent-proposed tasks from goals and history ("brief me on this week's SEC items"). Fit: opens Studio with something to look at instead of a blank prompt. *Source:* design post (Ideas), press (Feed: Spyglass, 16 Sep 2026; secondary).
5. **Artifacts and a Library.** Outputs are saved objects (PDF, doc, dashboard, podcast) that can be edited by asking. Fit: briefs, newsletters, audio and video as saved, re-openable work. *Source:* help centre.
6. **Approval card with scoped grants, drawn by the app.** Once, this task, this site, always, deny, plus "see details" and the exact action text. Fit: every send or publish step (email a newsletter, post a video). *Source:* approvals page, security post.
7. **Interrupt and queue.** Add work while it runs. *Source:* help centre.
8. **Side chats per topic with shared awareness.** One thread per client or topic without losing context. *Source:* help centre.
9. **Readable, editable memory files.** Fit: house style, jurisdictions, watchlist, audience as a file the user can open and fix. *Source:* data help page.
10. **Proactivity dial.** Off, lower, higher; a single control instead of per-alert settings. *Source:* design post.
11. **"Generated by AI agent" note** the user can have added to anything the agent sends. Fit: newsletters and briefs sent outward. *Source:* help centre tip.
12. **Usage meter with a pre-warning** at the top of settings, resetting weekly. Fit: credits surface; use plain units. *Source:* subscriptions page, press (TechCrunch 8 Sep 2026; secondary).

### 4.4 What doesn't fit Studio

- **Consumer posture.** Errands, bookings, shopping, phone calls, family logistics.
- **Personal-data connectors** (email, calendar, social, health, banking) and the privacy record around them: TIME on hourly user "dossiers" (6 Oct 2026), shared chats found searchable and sharing suspended (Ars Technica, 20 Oct), Reuters on privacy misfires (18 Nov), Amazon blocking Muse (GeekWire, 21 Sep). These come via the press and the Wikipedia reference list; I read the TIME piece directly.
- **No default citations.** The audit trail records actions, not evidence; Studio's provenance must be stronger.
- **Opaque token cost** with no per-task estimate.
- **Per-user VM with a general browser** is heavy and was the source of incidents (a prompt-injection write-up dated 21 Nov: patch status UNCONFIRMED).
- **Training on user data by default** is incompatible with institutional clients.
- **Closed and limited availability** (US, "limited testing"; later regions reported by one search summary only): a pattern source, never a dependency.

### 4.5 Reference screenshots

| File | Shows |
|---|---|
| `refs/muse-signed-out-first-screen.png` | Signed-out first screen: headline, avatar, login |
| `refs/muse-help-approvals-oversight.png` | Help centre: "How Muse works with your guidance and approval" |
| `refs/muse-help-subscriptions.png` | Help centre: subscriptions, free with a usage limit and paid plans |

### 4.6 Sources (read 23 Nov 2026)

- Primary: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/ (8 Sep 2026, updated 10 Nov); https://muse.ai/blog/how-we-designed-muse (8 Sep 2026); https://security.muse.ai/ (8 Sep 2026); https://www.meta.com/help/superintelligence/1385290430137537/ (approvals, updated about a week before reading); https://www.meta.com/help/superintelligence/2225571704857152/ (data); https://www.meta.com/help/subscriptions/1021145227643680/ (plans, updated 4 days before reading); https://about.fb.com/news/2026/10/introducing-muse-wonder/ (12 Oct); https://apps.apple.com/us/app/muse-from-meta/id6760173601 (v16.2, 4.8 stars, 684K ratings)
- Secondary: TechCrunch 8 Sep 2026; TIME 6 Oct 2026; Spyglass 16 Sep 2026; SmartScope 26 Oct 2026; ChatPRD hands-on 16 Sep 2026; Wikipedia "Muse (AI agent)".
- **Pages blocked to the research agent:** CNN (HTTP 451), Axios (403), Android Authority (bot challenge, not bypassed).
- **Not confirmed:** inline citations, sub-agent UI, phone tab-bar layout and first-hand phone screens, free allowance size, whether Wonder now powers Muse, regional rollout dates, session recall.

---

## 5. Waypoint (local; the owner's own product)

Source: `<waypoint-repo>`, read 23 Nov 2026, read-only: `docs/02-experience-design.md`,
`docs/design/live-avatar.md`, `mockups/index.html`. Waypoint is an **instructional** agent for operations staff at a
broker-dealer: it watches the screen of a platform the user is working in and guides, warns and records. It is not an
executive agent. Its stated goal is "Make the person right, and leave a record that they were."

### 5.1 The three postures (plus orb)

One assistant, one session; a posture is how much room it takes: **Orb** (presence only), **HUD** (caption, step, warning), **Companion** (full surface beside the app), **Container** (the apps live inside the surface).

| Posture | For | Holds |
|---|---|---|
| **Companion** | learning a procedure, an unfamiliar case, anyone with screen width or a second monitor | header with persona and "Seeing: Case Detail", a **Now** card (what it recognises and the current step, two lines), the conversation with citation chips and inline cards, canvas tabs (Walkthrough, Training, Record, What I can see), composer with push-to-talk and point-to-ask |
| **Container** | a new hire's first weeks, the practice arena, work across several apps | app rail, workspace pane (with split view), assistant rail, command bar; per-app grants visible on each tile ("sees structure, points, may navigate") |
| **HUD** | experienced people at full screen | a bar (orb, one caption line, step chip, mic, expand), **Whisper** (a fading one-line nudge), **Card** (compact, for caution), **Hold** (stays until acknowledged, for stop), **Spotlight** (a ring and label on the real control), glass translucency with a scrim for contrast; collapses to the orb when idle |

### 5.2 The ten design rules

1. Don't ask what you can see. 2. Speak at the moment of risk; otherwise stay out of the way. 3. Point, don't describe.
4. Seconds of video, not minutes. 5. Always show the source; if there is none, say so and stop. 6. The human commits.
7. Show what you see (and close its eyes with one control). 8. Fade as they learn; warnings never fade. 9. One session, any posture.
10. Works when the model doesn't: steps, warnings, highlights and clips are not generated.

### 5.3 Guidance that fades, voice and avatar

- **Fading:** a new associate gets every step spoken and every control ringed; after several unaided completions a one-line step chip; the fluent get silence and **still get every warning**. The level is computed per person per procedure from what the screen verified, moves both ways, and can always be overridden. The same signal is the product's measure ("time to independent completion").
- **Voice:** push-to-talk by default, captions always (in lockstep with the speech), interruptible, written for the ear, text remains the default mode.
- **Live avatar** (design note, owner's rulings of 5 Nov 2026): a talk-only mode of the Companion (never of the HUD), off by default for the whole firm then opt-in per person, labelled "AI avatar" at every size, minimising ends the session, metered at $0.10 a minute with limits, and a connect timeout so it fails to voice rather than hanging. "Replies never wait for the picture." A later note proposes one credit system where each metered service has a unit cost.

### 5.4 Patterns, in the shared format

Waypoint's mockups are the live demonstration; screenshots are in `refs/` (Broadridge-branded mocks with invented data; see the note at the end of 5.7).

| Pattern | What the user sees | What the agent does | Fit for Studio |
|---|---|---|---|
| **Recognise ("Seeing: X")** | Header states what it is looking at; on an unapproved screen it says so once and goes quiet | Reads context from the screen instead of asking | **Transfers.** The agent reads the current collection, article, brief or entity and never asks "which one?" |
| **Warn at the moment of risk** | A card with the page, a spotlight and a clip, never generated | Deterministic tripwire on state | **Transfers** as guardrails before an irreversible step: publish, send, spend over a threshold, a brief missing citations |
| **Source or stop** | Every instruction carries its page; silence is escalated to a person, not filled | Declines outside approved content: "That isn't in the guide, so I won't guess" | **Transfers, strongly.** Studio's equivalent: no claim without an FTS document; "no source found" is an answer |
| **The human commits** | The interface says the assistant never clicks Commit | Observes, explains, points, prepares | **Transfers** to publishing and sending; the agent drafts, the person approves |
| **Prepare (draft with a blank)** | A note draft inside the character limit with a visible blank where the person's reason goes | Drafts from what it may read | **Transfers**: newsletter and brief drafts with explicit "your angle here" slots |
| **Open loops** | What is still the user's to finish stays visible until they say done | Tracks unfinished human steps | **Transfers**: "newsletter drafted, awaiting your approval, send time not set" |
| **Record** | An ordered, exportable record of steps, decisions, warnings acknowledged | Logs by default | **Transfers**: a run record for compliance clients (who approved what, which sources) |
| **What I can see** | The assistant's real view, field by field, one switch to blind it | Exposes its inputs | **Transfers**: show the filters, collections and sources an answer used |
| **Point to ask** | Crosshair, click a field, get the guide's own definition and how it reached the assistant | Answers from the field's definition | **Partly transfers**: click any entity, date or figure in a brief and ask "where is this from?" |
| **Walk (steps tick themselves)** | Numbered steps that tick when the screen shows them done | Verifies on screen | **Training-specific** as built; a lighter form (a research plan whose steps tick as the agent completes them) transfers |
| **Show me (seconds of video)** | The 25 seconds about exactly this control | Plays a clip, resumes | **Training-specific**; the echo for Studio is "show me the source passage", a snippet not the whole article |
| **Quiet / fade** | Three guidance levels set by demonstrated proficiency | Computes level per person per procedure | **Partly.** The mechanism (proficiency-driven) is training-specific; the principle, that guidance thins as the user shows mastery and warnings never fade, transfers to onboarding and to the proactivity dial |
| **Postures: orb, HUD, Companion, Container** | Same session, more or less room | Moves between them without losing state | **Transfers**: an orb on the phone and in other apps, a panel beside a brief, a full workspace; one conversation |
| **Practice arena** | The same assistant on a simulator with invented cases | Safe rehearsal | **Training-specific**; the Studio echo is a "dry run" that previews an agent run's output and cost without publishing |
| **Live avatar (talk-only)** | A face for first-run onboarding and conversation; a talk bar replaces the composer | Speaks sentences already verified, voice never goes to the avatar provider; fails to voice | **Mostly specific**; the safeguards (AI label, off by default, connect timeout, fail to voice, billed on every exit path) transfer if Studio's avatar/voice thread uses one |
| **Works when the model doesn't** | Steps and warnings are not generated | Deterministic engine first, model for phrasing | **Partly transfers**: citations, costs, approval gates and alerts should be deterministic, not model-written |

### 5.5 What transfers and what is specific to training

- **Transfers to a news-and-regulatory research product:** rules 1, 2, 5, 6, 7, 9, 10; the Recognise, Warn, Source-or-stop, Prepare, Open-loops, Record and What-I-can-see patterns; the posture ladder; the deterministic-guardrail idea; the voice rules (push-to-talk default, captions always, interruptible, text still the default).
- **Specific to training or to operating a third-party screen:** the perception of a host application's screen (atlas, extension, desktop shell), Walk-and-tick on a live procedure, the practice arena and assessment, clips cut to a control, point-to-ask on a page you do not own, and the proficiency model that drives the fade (Studio has no "procedure" and no observed completion to score).
- **Where Studio inverts Waypoint:** Waypoint is deliberately *instructional, not executive*. An agent-first Studio is allowed to **do work** (watch, retrieve, draft) but should keep Waypoint's boundary at the irreversible step: the human commits to publish, send or spend.

### 5.6 Cost and phone

- **Cost:** per-minute metering with limits (avatar $0.10 a minute; limits per person, per firm and longest session are config) and a stated future of one credit system with unit costs per service. It shows the **minutes-left pill on the avatar tile**. There is no pre-run estimate.
- **Phone:** not designed; the avatar note draws a phone Web rendering as "first round, kept for the record, not part of the build". The HUD and Companion are desktop postures. The orb and the talk bar are the pieces that suit a phone.

### 5.7 Reference screenshots

| File | Shows |
|---|---|
| `refs/waypoint-hud-caution-card.png` | HUD: bar, caution card ("Select all = this page only"), spotlight ring with label, step chip |
| `refs/waypoint-companion-warn.png` | Companion: warning with source page |
| `refs/waypoint-companion-point-to-ask.png` | Companion: field card from point-to-ask |
| `refs/waypoint-companion-what-i-can-see.png` | Companion: what the assistant can see |
| `refs/waypoint-container-resolve-warning.png` | Container: the platform inside the surface, warning before an irreversible step |
| `refs/waypoint-live-avatar-pointing.png` | Live avatar stage with the pointing chip |

These are copies of Waypoint's own mockup screenshots (read-only). **They carry the Broadridge name and the mockup page footer says
"Client-confidential", with invented data.** They are kept local only and have not been uploaded to Drive; the owner decides.

Sources (local, read 23 Nov 2026): `docs/02-experience-design.md` (checked by its author on 1 Oct 2026; section 1 compares Muse, OpenAI Dots, Codex
desktop, Claude desktop and WalkMeX), `docs/design/live-avatar.md`, `mockups/index.html` and `mockups/shots/`.
Not run: Waypoint's build or tests; the mockup pages were not opened interactively because the browser pane cannot drive local files, so interaction details come from the docs and the page source.

---

## 6. Patterns that appear in two or more sources (the strongest signal)

| Pattern | Perplexity | Hermes | Muse | Waypoint | Count | Studio reading |
|---|---|---|---|---|---|---|
| **Scheduled / standing watch with delivery** | Tasks, Automations, Catalyst tracker | Cron, routines | Goals, background work | (Open loops, not scheduled) | 3 | The Discover job becomes a watch, not a search; results reach email or chat as well as Studio |
| **Silent unless new** | Alerts fire on thresholds | `[SILENT]`, script gate | Surface only if new | Speak only at risk; interruptions are a budget | 4 | A watch interrupts only on a change; zero change costs nothing |
| **Approval or human commit before consequential action** | Automations pause for review | Approval modes, needs-you badge | Approval cards, Sentinel | The human commits | 4 | Publishing, sending, spending credits: the agent prepares, the person approves, with scoped grants |
| **Visible activity: status, log, record** | (chain of thought with memory) | tool feed, progress bubble, `/journey` | Status line, activity log | Now card, Record | 4 | One-line live status and a full run record exportable for compliance |
| **Show what the agent sees or knows** | Memory appears in reasoning | `/journey`, memory files | System Files, Memory.md | What I can see | 4 | Show the sources, filters, collections and memory a run used |
| **Editable memory / skills, changes gated** | Memory, Brain, Skills | memory, skills, approve/diff | Memory.md, Soul.md | Fade level (overridable) | 4 | House style, jurisdictions and templates the user can read and correct |
| **Autonomy or proactivity dial** | Effort mode | approval modes (smart, manual, off) | proactivity dial, permission levels | guidance fades, warnings never | 4 | One dial for how much the agent does unprompted; some gates never relax |
| **Work product beside the chat** | memo output | preview pane | Artifacts, Library | canvas tabs | 4 | Brief, newsletter or script rendered beside the conversation and saved |
| **Usage and cost shown** | per-task Usage menu | status bar, analytics | usage meter, warns before limit | minutes-left pill, metering | 4 | Show cost on each run and a balance; add an estimate and approval **before** it (nobody does) |
| **Named desks / topic threads** | Projects, Teammates | Bot Mode roster | side chats | (one session) | 3 | Topic desks replace zones; one thread per client or topic with shared awareness |
| **Phone-first or any-posture reach** | mobile apps, push | chat apps, one progress bubble | app, WhatsApp, widget, watch | orb to Container | 4 | Phone is a chat plus approvals; the orb everywhere |
| **Source or silence** | source chips on the enterprise page | **absent** | **absent** (on request only) | Rule 5 | 2 (+2 gaps) | The one place Studio should lead: citations are not optional |

**Gaps that none of the four fills, and where Studio can lead:**
1. **A cost estimate and approval before an agent run** (all four show cost during or after).
2. **Citations that are first-class and primary** (the two harnesses have none; Muse only on request).
3. **A shared, compliance-grade run record** across a team rather than one user's log.

**Cautions that recur:** the consumer posture (Muse, Dots-style "does it for you"), default training on user data, and
a general-purpose browser or shell; all are poor fits for an institutional news-and-regulatory product.

---

## 7. What this means for the treatments (SD-4 starting points)

- **Home** can be a **Feed plus Ideas** surface built from standing watches (Muse, Perplexity), not a blank prompt.
- **Discover, Understand and Communicate as one flow:** a run plan that ticks (Waypoint Walk), a status line (Muse), a brief or newsletter in a pane beside the chat (Hermes, Muse), approval cards before send or publish (Muse, Waypoint).
- **Cost:** show an estimate and the effort dial before a run (Perplexity Effort, Hermes status bar), a balance and per-run total after.
- **Trust:** source chips, "what I used" view, run record, memory the user can edit (Waypoint, Muse, Hermes).
- **Phone:** one chat, one progress bubble, approval cards, push alerts for needs-you (Hermes, Muse), the orb (Waypoint).

---

## 8. What I could not confirm

- Perplexity Finance's own first screen, citation display and phone layout (bot-checked in the browser, client-rendered for fetch tools); exact credit allowances (sources conflict).
- Hermes: user-facing citations, proactive messages beyond cron, native mobile app features, editable plan view, public launch primary source.
- Muse: inline citations, sub-agent UI, phone tab-bar layout and first-hand phone screens, free allowance size, whether Wonder now powers Muse, regional rollout dates.
- Many web pages were read through a summarising fetch tool, so wording is paraphrased; the Muse Help Center, design post and security post were read as full text, and the Perplexity hub and 5 Oct 2026 changelog were read in the browser.

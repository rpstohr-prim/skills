/* Studio 2.0 · D · Terminal — the desktop on top of the shared engine (core.js).
   Windows, desks, widgets, link groups, the Line (several agents), passing lane, presence notes, spend and record.
   Every agent reply is scripted; prices, quotes and screener rows are invented; no network calls are made. */
{
  const D = window.STUDIO_DATA, S = D.S, Studio = window.Studio, K = window.StudioKit;
  const { h, citer, stream, wait, Thread, openArticle } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app"), deskEl = $("#desk"), laneEl = $("#lane"), lineCol = $("#linecol"), dock = $("#dock"), floatEl = $("#float");
  const TAB = Math.random().toString(36).slice(2, 8);
  const fmt = (n) => Math.round(n).toLocaleString("en-GB");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- storage that may be missing */
  const LS = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { window.localStorage.removeItem(k); } catch (e) { /* no storage */ } },
    keys() { try { return Object.keys(window.localStorage); } catch (e) { return []; } }
  };

  /* ---------------------------------------------------------------- agents */
  const AG = {
    studio: { name: "Studio", sub: "research · hosts the Line", mark: "S" },
    chart: { name: "Chart", sub: "ChartIQ", mark: "C" },
    reg: { name: "Reg", sub: "RegEventAnalyzer", mark: "R" },
    pi: { name: "PowerIntell", sub: "open web · not FTS", mark: "P" },
    guide: { name: "Guide", sub: "Waypoint", mark: "G" },
    you: { name: "You", sub: "", mark: "Y" }
  };
  const ADDR = { studio: "studio", chart: "chart", reg: "reg", rea: "reg", pi: "pi", powerintell: "pi", guide: "guide", waypoint: "guide" };
  const LINKS = { V: "Violet", T: "Teal", R: "Rose", M: "Magenta" };
  const LK = () => Object.keys(LINKS).filter((g) => groups && groups[g]);

  /* ---------------------------------------------------------------- invented prices (stand-in for FMP delayed) */
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dkey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dlab = (d) => `${d.getDate()} ${MON[d.getMonth()]}`;
  const DAYS = (() => { const out = [], d = new Date(2026, 7, 24), end = new Date(2026, 10, 25); while (d <= end) { const wd = d.getDay(); if (wd > 0 && wd < 6) out.push(new Date(d)); d.setDate(d.getDate() + 1); } return out; })();
  const SYM = {
    COIN: { name: "Coinbase Global", entity: "Coinbase", ex: "NASDAQ", cur: "$", base: 248, vol: 0.026, jumps: { "2026-11-20": -0.041, "2026-11-24": 0.064 }, markers: [["2026-08-26", "cu4", 0], ["2026-11-20", "sec1", 0], ["2026-11-23", "ml1", 0], ["2026-11-24", "cb1", 1]] },
    META: { name: "Meta Platforms", entity: "Meta", ex: "NASDAQ", cur: "$", base: 604, vol: 0.015, jumps: { "2026-11-25": -0.031 }, markers: [["2026-11-24", "fca1", 0], ["2026-11-25", "fca2", 1]] },
    BARC: { name: "Barclays", entity: "Barclays", ex: "LSE", cur: "p", base: 312, vol: 0.014, jumps: {}, markers: [] },
    LLOY: { name: "Lloyds Banking Group", entity: "Lloyds", ex: "LSE", cur: "p", base: 58, vol: 0.013, jumps: {}, markers: [] },
    NWG: { name: "NatWest Group", entity: "NatWest", ex: "LSE", cur: "p", base: 421, vol: 0.014, jumps: {}, markers: [] },
    HSBA: { name: "HSBC Holdings", entity: "HSBC", ex: "LSE", cur: "p", base: 905, vol: 0.011, jumps: {}, markers: [] }
  };
  const NAMES = { coinbase: "COIN", coin: "COIN", meta: "META", facebook: "META", barclays: "BARC", barc: "BARC", lloyds: "LLOY", lloy: "LLOY", natwest: "NWG", nwg: "NWG", hsbc: "HSBA", hsba: "HSBA" };
  const NEWS = { Coinbase: ["cb1", "sec1", "ml1", "cu4", "cu3"], Meta: ["fca2", "fca3", "fca4", "fca1"], FCA: ["fca1", "fca2", "fca3", "fca4", "lex1"], SEC: ["sec1", "ml1", "cu4", "cu2", "cu1"] };
  function seedOf(s) { let x = 7; for (const ch of s) x = (x * 31 + ch.charCodeAt(0)) % 2147483647; return x || 1; }
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function symInfo(sym) {
    sym = (sym || "COIN").toUpperCase();
    if (!SYM[sym]) SYM[sym] = { name: sym, entity: sym, ex: "—", cur: "$", base: 40 + (seedOf(sym) % 300), vol: 0.018, jumps: {}, markers: [], made: true };
    return SYM[sym];
  }
  const SER = {};
  function series(sym) {
    sym = sym.toUpperCase(); if (SER[sym]) return SER[sym];
    const I = symInfo(sym), r = rng(seedOf(sym)); let p = I.base;
    SER[sym] = DAYS.map((d) => {
      const k = dkey(d), o = p, ch = (r() - 0.5) * I.vol * 1.6 + (I.jumps[k] || 0), c = o * (1 + ch);
      const hi = Math.max(o, c) * (1 + r() * I.vol * 0.5), lo = Math.min(o, c) * (1 - r() * I.vol * 0.5); p = c;
      return { d, k, o, h: hi, l: lo, c };
    });
    return SER[sym];
  }
  const WINN = { "7d": 5, "30d": 22, "90d": 66, "6m": 126, "1y": 252 };
  const sliceWin = (sym, win) => { const s = (WINN[win] || 22) > 66 ? longSeries(sym) : series(sym); return s.slice(Math.max(0, s.length - (WINN[win] || 22))); };
  const money = (I, v) => I.cur === "p" ? `${v.toFixed(1)}p` : `$${v.toFixed(2)}`;

  /* ---------------------------------------------------------------- widget catalogue (one contract) */
  const TYPES = {
    chart: { title: "Chart", kind: "chartiq", tier: "lower", follows: ["symbol", "window", "article"], src: ["ChartIQ", "FMP EOD", "FTS"], agent: "chart", desc: "ChartIQ chart app (stand-in, lower tier): Studio sets symbol and window by tool call; markers and why: Phase 2" },
    tv: { title: "TVEyes broadcast", kind: "app", follows: ["entity", "topic"], src: ["TVEyes · broadcast"], desc: "TV and radio mentions (partner): transcripts and clip stubs, not FTS" },
    news: { title: "News", follows: ["symbol", "entity", "scope", "window", "article"], src: ["FTS"], desc: "Live FTS news for the linked name or scope" },
    entity: { title: "Entity", follows: ["symbol", "entity"], src: ["FTS", "FMP EOD"], desc: "Key players, tone, delayed quote" },
    screener: { title: "Screener", follows: ["scope", "window"], src: ["FTS", "FMP EOD"], desc: "Natural language in, table out" },
    pi: { title: "PowerIntell", kind: "app", follows: ["topic"], src: ["open web"], agent: "pi", desc: "Open-web research, labelled not FTS" },
    rea: { title: "RegEventAnalyzer", kind: "app", follows: ["regulation", "jurisdiction", "entity"], src: ["app", "FTS"], agent: "reg", desc: "Regulatory event analysis: obligations, deadlines" },
    regcal: { title: "Regulatory calendar", follows: ["scope", "regulation", "jurisdiction"], src: ["FTS", "Reg add-on"], needs: "reg", desc: "Deadlines and publications in your scope (add-on)" },
    article: { title: "Article", follows: ["article"], src: ["FTS"], desc: "The linked article, with its passage" },
    today: { title: "Today", follows: [], src: ["FTS"], desc: "Brief, watches, blind spots" },
    watch: { title: "Watch feed", follows: ["scope"], src: ["FTS"], desc: "A watch's findings, silent unless new" },
    line: { title: "The Line", follows: [], src: [], desc: "The agent surface as a widget" },
    approvals: { title: "Approvals", follows: [], src: [], desc: "Everything waiting on you" },
    spend: { title: "Workspace spend", follows: [], src: [], desc: "One balance: by agent, desk, day" },
    record: { title: "Run record", follows: [], src: [], desc: "Every agent and widget action" },
    guide: { title: "Waypoint Guide", kind: "app", follows: ["focus"], src: ["app"], agent: "guide", desc: "Help on the terminal itself" },
    client: { title: "House research notes", kind: "app", follows: ["entity"], src: ["Client feed"], nomodel: true, desc: "Your firm's own feed (example) · not sent to models" },
    doc: { title: "Draft", follows: [], src: ["FTS"] }
  };
  const SRC = {
    "FTS": ["FinTech Studios news, entities and regulatory data", "Allowed", "Yes"],
    "ChartIQ": ["Chart rendering by ChartIQ (S&P) as an MCP App on Studio's sandbox domain (a separate domain, a subdomain per app). Lower tier today: Studio sets its symbol and window by tool call and owns the symbol box; the chart does not report your own changes yet. Chart availability depends on the S&P licence covering Studio's sandbox domain. Each chart costs 0.1 cr a minute while live on a screen and counts against 8 live charts per user; charts on a desk that is not on a screen sleep and stop their meter; untouched for 8 hours a chart pauses; at your daily chart cap every chart pauses. The assistant reading data out of a chart costs 1 cr each time", "Allowed · Studio sign-in", "Not applicable (it draws; data comes from the sources below)"],
    "FMP EOD": ["Free end-of-day market data from FMP (0 cr). Delayed and real-time tiers wait for a provider, so no prices are shown for them. Prices in this mockup are INVENTED", "Allowed · free end-of-day", "The chart's bars: no, they are for drawing only. Studio's own delayed quotes: if the vendor licence permits (owner decision 7)"],
    "open web": ["PowerIntell open-web results: not FTS sources, shown grey, never mixed into FTS answers", "Allowed by your org admin", "Yes, labelled as open web"],
    "Reg add-on": ["Regulatory taxonomy, jurisdictions and calendar (paid add-on)", "Allowed on this workspace", "Yes"],
    "app": ["An external app in a sandboxed frame; it declares what it follows and emits", "Allowed by your org admin", "Only what the app returns through the host"],
    "Simulated live": ["Simulated live data for dev and demos: invented ticks from made-up price levels (not the real last price), labelled on the chart, on exports and on saved charts; never market data. The agent never cites it and will not explain its moves", "Demo and dev workspaces only", "No", "Undecided: whether simulated live ships at all (ChartIQ recommends dev and demos only)."],
    "TVEyes · broadcast": ["TVEyes broadcast monitoring (partner): TV and radio transcripts and clip stubs, not FTS. Clip playback depends on TVEyes' licensing, so transcripts and stubs show by default. Mentions in this mockup are INVENTED", "Allowed on this workspace (partnership)", "TVEyes' answer per source, asked of its server and drawn by Studio"],
    "Client feed": ["Your firm's own feed, connected by your admin (example)", "Allowed for you", "No: the agent can see the widget is open but may not read its values"]
  };

  /* ---------------------------------------------------------------- state */
  let uid = 0;
  const W = (type, x, y, w, hh, link, extra) => Object.assign({ id: "w" + (++uid), type, x, y, w, h: hh, link: link || null, ctx: {} }, extra || {});
  const G0 = () => ({
    V: { symbol: "COIN", entity: "Coinbase", topic: "Coinbase", window: "30d", article: null },
    T: { regulation: "FCA statement on agentic AI", jurisdiction: "UK", entity: "FCA", article: "fca1", scope: "UK Conduct" },
    R: { scope: "UK banks · consumer duty", window: "30d", symbol: null }
  });
  function makeWS() {
    uid = 0;
    return {
      inst: { key: "inst", name: "UK Conduct & Markets", full: "UK Conduct & Markets · Compliance", plan: "Team plan · 6 members (invented) · approver: you · seat contract", agents: ["studio", "chart", "reg", "pi", "guide"], windows: [
        { n: 1, name: "Markets", cap: 60, today: 0, passing: [], widgets: [W("chart", 0, 0, 8, 5, "V", { mins: 42 }), W("entity", 8, 0, 4, 3, "V"), W("pi", 8, 3, 4, 3, "V"), W("news", 0, 5, 4, 4, "V"), W("screener", 4, 5, 4, 4, "R"), W("tv", 8, 6, 4, 3, "V")] },
        { n: 2, name: "UK Conduct", bound: "UK Conduct watch", cap: 120, today: 0, passing: [], widgets: [W("regcal", 0, 0, 4, 4, "T"), W("article", 4, 0, 5, 4, "T"), W("watch", 9, 0, 3, 8, null, { ctx: { scope: "UK Conduct" } }), W("rea", 0, 4, 5, 4, null, { ctx: { regulation: "Consumer Duty", jurisdiction: "UK", article: "lex1" } }), W("today", 5, 4, 4, 4)] },
        { n: 3, name: "Line & Make", cap: 40, today: 0, passing: [], widgets: [W("line", 0, 0, 6, 9), W("approvals", 6, 0, 6, 3), W("spend", 6, 3, 3, 6), W("record", 9, 3, 3, 6)] }
      ] },
      retail: { key: "retail", name: "Starter", full: "Starter · pay as you go", plan: "Personal · pay-as-you-go credits · no add-ons", agents: ["studio", "chart", "guide"], windows: [
        { n: 1, name: "My desk", cap: 40, today: 0, passing: [], widgets: [W("today", 0, 0, 5, 5), W("chart", 5, 0, 7, 5, "V", { mins: 18 }), W("watch", 0, 5, 5, 4, null, { ctx: { scope: "Crypto custody enforcement" } }), W("news", 5, 5, 7, 4, "V")] }
      ] }
    };
  }
  let WSS, wsKey = "inst", winIx = 0, groups, target = "V", expanded = true, dial = "Helpful", notes = {}, focusId = null, approvals = [], record = [], spend = {}, isPh = false, clock = null, sceneTok = 0;
  const ws = () => WSS[wsKey];
  const win = () => ws().windows[winIx];
  const allWidgets = () => ws().windows.flatMap((x) => x.widgets.concat(x.passing));
  const now = () => clock || (() => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; })();
  const ctxOf = (w) => (w.link ? groups[w.link] : w.ctx) || {};
  const hasType = (t) => win().widgets.some((w) => w.type === t);
  const findW = (t, any) => (any ? allWidgets() : win().widgets).find((w) => w.type === t);
  const ctxLabel = (g) => { const c = groups[g]; if (!c) return "—"; return g === "V" || g === "M" ? `${c.symbol || c.entity} · ${c.window}` : g === "T" ? (c.regulation || c.entity || "—").replace("FCA statement on ", "FCA · ") : (c.symbol || c.scope || "—"); };

  /* ---------------------------------------------------------------- the Line (one log element, moved between postures) */
  const logEl = h("div", { class: "log", role: "log", "aria-live": "polite" });
  let lastLine = "";
  function lineAdd(node) {
    logEl.append(node); logEl.scrollTop = logEl.scrollHeight;
    lastLine = (node.textContent || "").replace(/\s+/g, " ").trim().slice(0, 160);
    const pv = $(".preview", dock); if (pv) pv.textContent = lastLine;
    renderFloatRecent();
    return node;
  }
  function who(ag, o) {
    const a = AG[ag];
    return h("div", { class: "who" }, h("span", { class: "mark " + ag }, a.mark), h("b", null, a.name), a.sub ? h("span", { class: "ag" }, a.sub) : null, o && o.un ? h("span", { class: "ag" }, "· unprompted") : null, h("span", { class: "tm" }, now()));
  }
  function say(ag, kids, o) { o = o || {}; return lineAdd(h("div", { class: `lmsg ${ag}${o.un ? " un" : ""}` }, who(ag, o), ...[].concat(kids))); }
  function sayHTML(ag, html, o) { const b = h("div", { class: "answer" }); const m = say(ag, [b], o); b.innerHTML = html; return m; }
  async function sayStream(ag, html, o) { const b = h("div", { class: "answer" }); const m = say(ag, [b], o); await stream(b, html); return m; }
  function you(text) { return lineAdd(h("div", { class: "msg-user" }, text)); }
  function act(ag, html, o) { o = o || {}; const el = h("div", { class: "act" + (o.un ? " un" : "") }); el.innerHTML = `<span class="tm">${now()}</span> <b>${AG[ag].name}</b> ${html}`; return lineAdd(el); }
  function handoff(from, to, what, shares, notShared) {
    rec(from, `hand-off → ${AG[to].name}: ${what}`, null, 0, "shared: " + shares + (notShared ? " · not shared: " + notShared : ""));
    return lineAdd(h("div", { class: "handoff" }, h("div", { class: "hd" }, h("span", { class: "mark " + from }, AG[from].mark), h("b", null, AG[from].name), "→", h("span", { class: "mark " + to }, AG[to].mark), h("b", null, AG[to].name), h("span", { class: "tm", style: "margin-left:auto;font-family:var(--f-mono);font-size:10.5px;color:var(--muted)" }, now())),
      h("div", null, what), h("small", null, "Shares: " + shares + (notShared ? " · not shared: " + notShared : ""))));
  }
  function divider(text) { return lineAdd(h("div", { class: "divider" }, text)); }

  /* core Thread reused for answers, cost cards, approvals, newsletter, video, audio, research, watch */
  const T = new Thread(logEl, { agentName: "Studio", lands: ["notebook UK Conduct", "a new notebook 'PRA letters'"], researchScope: "All FTS news · FTS only" });
  T.speaker = null;
  T.add = (node) => lineAdd(node);
  T.user = (text) => you(text);
  T.agent = (...kids) => say(T.speaker || "studio", kids);
  Studio.active = T;
  Studio.pane = {
    setDraft(node) { const t = node && node.querySelector && node.querySelector("h2"); lanePut({ type: "doc", title: t ? t.textContent : "Draft", node, why: "Opened by Studio for your request" }); },
    setSources() {}, highlight() {},
    setRecord(run) { if (run && !run._rec) { run._rec = true; rec(T.speaker || "studio", `${run.kind}: ${run.name}`, null, run.cr || 0, run.who || null); } },
    show(tab) { if (tab === "record") openRecord(); }
  };

  /* spend, attributed to the agent that is speaking */
  const baseSpend = Studio.spend.bind(Studio);
  let spender = null;
  Studio.spend = (cr) => {
    baseSpend(cr); const ag = spender || T.speaker || "studio";
    spend[ag] = (spend[ag] || 0) + cr; win().today += cr; refreshLive(); bus.send("bal", { balance: Studio.balance });
  };
  function charge(ag, cr, deskIx) { if (!cr) return; spender = ag; const keep = winIx; if (deskIx != null && ws().windows[deskIx]) winIx = deskIx; Studio.spend(cr); winIx = keep; spender = null; }
  function rec(ag, what, widget, cr, why, grant) { record.unshift({ t: now(), ag, what, widget: widget || null, cr: cr || 0, why: why || null, grant: grant || null }); refreshLive(); }

  /* ---------------------------------------------------------------- two real tabs, one workspace */
  const bus = {
    send(type, payload) { LS.set("sd5-bus", JSON.stringify({ tab: TAB, ws: wsKey, type, payload, t: Date.now(), n: Math.random() })); }
  };
  window.addEventListener("storage", (e) => {
    if (e.key !== "sd5-bus" || !e.newValue) return;
    let m; try { m = JSON.parse(e.newValue); } catch (_) { return; }
    if (!m || m.tab === TAB || m.ws !== wsKey) return;
    if (m.type === "ctx") { setCtx(m.payload.g, m.payload.patch, m.payload.by, { remote: true }); lineAdd(h("div", { class: "remote" }, `From the window in another tab: ◆${m.payload.g} now ${ctxLabel(m.payload.g)}`)); }
    else if (m.type === "line") lineAdd(h("div", { class: "remote" }, `Another tab · ${m.payload.who}: ${m.payload.text}`));
    else if (m.type === "bal") { Studio.balance = m.payload.balance; Studio.changed(); }
    else if (m.type === "link") { const w = allWidgets().find((x) => x.id === m.payload.id); if (w) { w.link = m.payload.g; refreshWidget(w); } }
  });
  function beat() {
    LS.set("sd5-hb-" + TAB, String(Date.now()));
    const others = LS.keys().filter((k) => k.startsWith("sd5-hb-") && k !== "sd5-hb-" + TAB && Date.now() - Number(LS.get(k)) < 6000).length;
    const el = $("#sync"); el.textContent = others ? `In step with ${others} other tab${others > 1 ? "s" : ""}` : "One tab"; el.classList.toggle("on", !!others);
  }
  setInterval(beat, 2000);
  window.addEventListener("pagehide", () => LS.del("sd5-hb-" + TAB));

  /* ---------------------------------------------------------------- context bus and links */
  function followInfo(w) {
    const t = TYPES[w.type]; if (!w.link || !(t.kind === "app" || t.kind === "chartiq")) return null;
    const c = groups[w.link], f = w.follows || t.follows, mapped = [], cannot = []; if (!c) return null;
    if (c.symbol && !f.includes("symbol")) { if (f.includes("entity")) mapped.push(`following as entity ${symInfo(c.symbol).name}`); else if (f.includes("topic")) mapped.push(`following “${symInfo(c.symbol).name}” as a topic`); else cannot.push("symbol"); }
    else if (c.entity && !f.includes("entity") && !f.includes("symbol")) { if (f.includes("topic")) mapped.push(`following “${c.entity}” as a topic`); else cannot.push("entity"); }
    ["window", "regulation", "article"].forEach((k) => { if (c[k] && !f.includes(k)) cannot.push(k); });
    if (w.variant === "pnf") cannot.push("crosshair");
    return mapped.length || cannot.length ? { mapped, cannot, takes: f.join(", ") } : null;
  }
  function setCtx(g, patch, by, o) {
    o = o || {}; by = by || "you";
    const c = groups[g]; if (!c) return;
    if (patch.symbol) { const I = symInfo(patch.symbol); patch.symbol = patch.symbol.toUpperCase(); if (!("entity" in patch)) patch.entity = I.entity; patch.topic = patch.entity; if (!("article" in patch)) patch.article = null; }
    const symChanged = patch.symbol && patch.symbol !== c.symbol;
    Object.assign(c, patch);
    const aff = allWidgets().filter((w) => w.link === g);
    aff.forEach((w) => { if (symChanged) w.sel = null; if (symChanged && w.type === "chart") { w.following = true; setTimeout(() => { w.following = false; refreshWidget(w); }, 1800); } refreshWidget(w, true); });
    if (!o.quiet && !o.remote) {
      const names = aff.filter((w) => !followInfo(w)).map((w) => w.title || TYPES[w.type].title);
      const part = aff.filter((w) => followInfo(w)).map((w) => `${w.title || TYPES[w.type].title} (${followInfo(w).mapped[0] || "can't follow " + followInfo(w).cannot.join(", ")})`);
      const stay = win().widgets.filter((w) => w.link !== g && TYPES[w.type].follows.length).map((w) => TYPES[w.type].title);
      act(by === "you" ? "you" : by, `set <b>◆${g} ${ctxLabel(g)}</b> · followed: ${names.join(", ") || "none on this desk"}${part.length ? " · partly: " + part.join(", ") : ""}${stay.length ? " · stayed put: " + stay.slice(0, 3).join(", ") : ""}${symChanged ? " · 1 cr (Studio markers; the chart's meter covers the rest)" : ""}`);
      if (symChanged) charge("studio", 1);
      rec(by === "you" ? "you" : by, `◆${g} context: ${Object.keys(patch).filter((k) => patch[k] != null && k !== "topic").map((k) => k + " " + (k === "article" ? (S[patch[k]] ? S[patch[k]].outlet : patch[k]) : patch[k])).join(", ")}`, aff.map((w) => TYPES[w.type].title).join(", "), symChanged ? 1 : 0);
      bus.send("ctx", { g, patch, by });
    }
    renderDeskbar(); renderDock();
  }
  function setLink(w, g, by) {
    const was = w.link; if (was === g) return;
    if (!g && was) w.ctx = Object.assign({}, groups[was]);
    w.link = g || null;
    refreshWidget(w, true);
    act(by || "you", g ? `linked <b>${TYPES[w.type].title}</b> to ◆${g} (${LINKS[g]})${followInfo(w) ? " · " + (followInfo(w).mapped[0] || "") + (followInfo(w).cannot.length ? " · can't follow " + followInfo(w).cannot.join(", ") : "") : ""}` : `unlinked <b>${TYPES[w.type].title}</b> · it keeps what it shows`);
    rec(by || "you", g ? `linked to ◆${g}` : "unlinked", TYPES[w.type].title, 0);
    bus.send("link", { id: w.id, g: w.link });
    renderDeskbar();
  }

  /* ---------------------------------------------------------------- widgets */
  function badge(s) {
    const cls = s === "FTS" ? " fts" : s === "open web" || s === "TVEyes · broadcast" ? " web" : s === "Client feed" ? " no" : "";
    return h("button", { class: "bdg" + cls, title: "Source and permission", onclick: (e) => { e.stopPropagation(); openSource(s); } }, s);
  }
  function widgetEl(w, passing) {
    const t = TYPES[w.type], c = ctxOf(w);
    const el = h("article", { class: "w" + (passing ? " passing" : "") + (w.link ? " lk-" + w.link : ""), "data-wid": w.id, "aria-label": t.title });
    if (!passing && !isPh) el.style.gridArea = `${w.y + 1} / ${w.x + 1} / span ${w.h} / span ${w.w}`;
    const lk = h("button", { class: "lk", title: w.link ? `Linked: ${LINKS[w.link]}. Click to change` : "Not linked. Click to link", "aria-label": "Link group" }, w.link || "·");
    lk.onclick = (e) => { e.stopPropagation(); Studio.menu(lk, [...LK().map((g) => ({ label: `◆${g} ${LINKS[g]}`, hint: ctxLabel(g), fn: () => setLink(w, g) })), { label: "No link", hint: "stands alone", fn: () => setLink(w, null) }]); };
    const title = w.title || t.title;
    const sub = subFor(w, c);
    const hd = h("header", { class: "wh" }, t.follows.length || w.type === "doc" ? lk : null, h("b", null, title), h("span", { class: "sub" }, sub), h("span", { class: "badges" }, (w.type === "doc" ? ["FTS"] : t.src).map(badge)),
      passing ? null : h("button", { class: "ib", title: "Close widget", "aria-label": "Close widget", onclick: (e) => { e.stopPropagation(); closeWidget(w); } }, "✕"));
    el.append(hd);
    const fi = followInfo(w);
    if (fi) el.append(h("div", { class: "cf" }, fi.mapped.length ? h("b", null, fi.mapped.join(" · ")) : null, fi.cannot.length ? h("span", null, w.variant && VARIANTS[w.variant].why ? `Not following: ${fi.cannot.join(", ")} · ${VARIANTS[w.variant].why}` : `Not following: ${fi.cannot.join(", ")} · this app takes ${fi.takes}`) : null, h("button", { class: "btn small ghost", onclick: () => setLink(w, null) }, "Unlink")));
    if (passing) el.append(h("div", { class: "why" }, "Why it's here: " + (w.why || "opened by Studio")));
    const body = h("div", { class: "wb" }); el.append(body);
    try { (RENDER[w.type] || RENDER.doc)(w, c, body, el); } catch (err) { body.textContent = "Widget failed to draw in the mockup."; }
    const n = notes[w.id];
    if (n) {
      const nb = h("div", { class: "answer clamp", title: "Click to read the whole note" }); nb.innerHTML = n.html; nb.addEventListener("click", (e) => { if (!e.target.closest(".cite")) nb.classList.toggle("clamp"); });
      el.append(h("div", { class: "mn" }, who(n.ag, { un: true }), nb, h("div", { class: "ctl" },
        h("button", { onclick: () => Studio.sheet("Why this note?", [h("p", { style: "margin:0" }, n.trigger), h("dl", { class: "kv" }, h("dt", null, "Agent"), h("dd", null, AG[n.ag].name), h("dt", null, "Dial"), h("dd", null, dial + " · this note counts against today's interruption budget"), h("dt", null, "Cost"), h("dd", null, "1 cr (the trigger check is free; the model wrote one line)"), h("dt", null, "Recorded"), h("dd", null, "Yes, with its trigger"))]) }, "Why this note?"),
        h("button", { onclick: () => { delete notes[w.id]; refreshWidget(w); Studio.toast("Muted: notes like this. Saved to House notes › Exclusions (undo there)"); rec("you", "muted a kind of note", TYPES[w.type].title, 0); } }, "Mute notes like this"))));
    }
    if (passing) el.append(h("div", { class: "lanefoot" }, h("button", { class: "btn small commit", onclick: () => pinPassing(w) }, "Pin"), h("button", { class: "btn small ghost", onclick: () => dismissPassing(w) }, "Dismiss")));
    else el.append(h("span", { class: "rz", "aria-hidden": "true" }));
    el.addEventListener("pointerdown", () => { focusId = w.id; }, true);
    if (!passing) wireMove(el, hd, w);
    el.addEventListener("dragover", (e) => { if (t.follows.length) { e.preventDefault(); el.classList.add("drop"); } });
    el.addEventListener("dragleave", () => el.classList.remove("drop"));
    el.addEventListener("drop", (e) => { e.preventDefault(); el.classList.remove("drop"); const g = e.dataTransfer.getData("text/plain"); if (LINKS[g]) setLink(w, g); });
    return el;
  }
  function subFor(w, c) {
    switch (w.type) {
      case "chart": return w.variant === "pnf" ? `${(c.symbol || "COIN")} · 3-box reversal` : w.variant === "tape" ? `${(c.symbol || "COIN")} · 30 min · ${w.iwin || "2w"}` : `${(c.symbol || "COIN")} · ${c.window || "30d"}`;
      case "news": return c.symbol ? symInfo(c.symbol).name : (c.entity || c.scope || "");
      case "entity": return c.symbol ? symInfo(c.symbol).name : (c.entity || "");
      case "screener": return c.scope || "";
      case "tv": return "entity: " + ((c.symbol && symInfo(c.symbol).name) || c.entity || "—");
      case "pi": return "topic: " + (c.topic || c.entity || (c.symbol && symInfo(c.symbol).name) || "—");
      case "rea": return c.regulation || c.entity || "";
      case "regcal": return (c.jurisdiction || "UK") + " · " + (c.scope || "UK Conduct");
      case "article": return c.article && S[c.article] ? S[c.article].outlet : "";
      case "watch": return c.scope || "";
      case "today": return "brief · 07:00";
      case "line": return "same session as every window";
      case "spend": return "one balance";
      default: return "";
    }
  }
  function refreshWidget(w, flash) {
    if (w.type === "line") return;
    const old = app.querySelector(`[data-wid="${w.id}"]`); if (!old) return;
    const fresh = widgetEl(w, old.classList.contains("passing")); old.replaceWith(fresh);
    if (flash && !reduce) fresh.classList.add("flash");
  }
  function refreshLive() {
    renderHeader();
    ["spend", "record", "approvals"].forEach((t) => win().widgets.filter((w) => w.type === t).forEach((w) => refreshWidget(w)));
    const ds = $(".dspend:not(.chartsum)", $("#deskbar")); if (ds) ds.replaceWith(deskSpend());
  }

  let chartCap = 100;
  const meterText = (w) => (w.paused ? "paused" : "0.1 cr/min") + ` · ${w.mins || 0} min today · ${((w.mins || 0) * 0.1).toFixed(1)} cr · reads 1 cr each · ${w.reads || 0} today`;
  const refreshMeter = (w) => { const el = app.querySelector(`[data-wid="${w.id}"] .meterchip`); if (el) el.textContent = meterText(w); };
  const liveCharts = () => win().widgets.filter((x) => x.type === "chart" && !x.paused);
  function chartSum() {
    const all = win().widgets.filter((x) => x.type === "chart"); if (!all.length) return null;
    const lv = liveCharts().length, cr = all.reduce((a, x) => a + (x.mins || 0) * 0.1, 0);
    return h("button", { class: "dspend chartsum", title: "Charts on this desk: each 0.1 cr a minute of use, summed here. Minutes INVENTED.", onclick: openSpend }, `charts ${lv} live · ${(lv * 0.1).toFixed(1)} cr/min · today ${cr.toFixed(1)} cr`);
  }
  function openChartCap() {
    Studio.sheet("Daily chart cap", [h("p", { style: "margin:0" }, "Charts cost 0.1 cr a minute each while live on a screen. Your daily chart cap stops them all at a limit you set; at the cap they pause, and nothing resumes until you raise it or the day turns."),
      h("div", { class: "chips" }, [100, 150, 200].map((v) => h("button", { class: "chip" + (v === chartCap ? " on" : ""), onclick: () => { const was = chartCap; chartCap = v; Studio.closeSheet(); allWidgets().filter((x) => x.type === "chart" && x.paused === "cap").forEach((x) => { if (v > was) x.paused = null; refreshWidget(x, true); }); rec("you", `daily chart cap set to ${v} cr`, null, 0); act("you", `set the daily chart cap to <b>${v} cr</b>${v > was ? " · paused charts resumed" : ""}`); renderDeskbar(); } }, `${v} cr${v === 100 ? " (default)" : ""}`))),
      h("p", { class: "muted", style: "margin:0;font-size:12px" }, "Settings › Spending. On team plans the approver can set a ceiling your cap cannot pass. The owner set the default at 100 cr (4 Dec).")]);
  }
  setInterval(() => { if (!WSS) return; liveCharts().forEach((w) => { w.mins = (w.mins || 0) + 1; const el = app.querySelector(`[data-wid="${w.id}"] .meterchip`); if (el) el.textContent = meterText(w); }); const cs = $(".chartsum", $("#deskbar")); if (cs) cs.replaceWith(chartSum()); }, 60000);

  /* technical-analysis desk: ChartIQ's pick of four (CQ-T0 §18, 5 Dec). Canvas stand-ins; prices and volumes INVENTED */
  const VARIANTS = {
    trend: { title: "Chart · trend", label: "Daily candles, MA 50/200, Bollinger, volume, RSI, MACD, trend + support lines", follows: ["symbol", "window", "article"], wins: ["90d", "6m", "1y"],
      steps: [["candles", "open {S} · daily candles · 1 year"], ["ma50", "adding 50-day moving average"], ["ma200", "adding 200-day moving average"], ["boll", "adding Bollinger Bands"], ["vol", "adding volume underlay"], ["rsi", "adding RSI"], ["macd", "adding MACD"], ["trend", "drawing a trend line"], ["support", "drawing a support line"]] },
    pnf: { title: "Chart · point and figure", label: "Point and figure, 3-box reversal, library default box", follows: ["symbol"], why: "a column is a price move, not a day, so it follows the symbol only",
      steps: [["open", "open {S} · 1 year"], ["pnf", "setting type Point and Figure"]] },
    rel: { title: "Chart · relative performance", label: "1 year, percent comparison: the name vs sector fund, index, two peers", follows: ["symbol", "window"], wins: ["90d", "6m", "1y"],
      steps: [["line", "open {S} · line · 1 year"], ["sector", "comparing with the sector fund"], ["index", "comparing with the index"], ["p1", "comparing with peer 1"], ["p2", "comparing with peer 2"]] },
    tape: { title: "Chart · intraday tape", label: "30-minute Heikin-Ashi, VWAP, volume profile · delayed bars, not live", follows: ["symbol"], why: "VWAP is intraday, so it keeps its own days-or-weeks window",
      steps: [["open", "open {S} · 2 weeks"], ["m30", "setting bar size 30 minutes"], ["ha", "setting type Heikin-Ashi"], ["vwap", "adding VWAP"], ["vp", "adding volume profile"]] }
  };
  const LSER = {};
  function longSeries(sym) {
    sym = sym.toUpperCase(); if (LSER[sym]) return LSER[sym];
    const s = series(sym), I = symInfo(sym), r = rng(seedOf(sym + "L")), pre = []; let p = s[0].o, d = new Date(s[0].d);
    for (let i = 0; i < 400; i++) {
      do { d = new Date(d.getTime() - 864e5); } while (d.getDay() === 0 || d.getDay() === 6);
      const c = p, ch = (r() - 0.5) * I.vol * 1.6 + 0.0007, o = c / (1 + ch), hi = Math.max(o, c) * (1 + r() * I.vol * 0.5), lo = Math.min(o, c) * (1 - r() * I.vol * 0.5);
      pre.unshift({ d: new Date(d), k: "L" + i, o, h: hi, l: lo, c }); p = o;
    }
    return (LSER[sym] = pre.concat(s));
  }
  const walk = (key, n, vol, drift) => { const r = rng(seedOf(key)); let v = 100; return Array.from({ length: n }, (_, i) => (i ? (v *= 1 + (r() - 0.5) * vol + drift) : v)); };
  function intraday(sym, days) {
    const ds = series(sym).slice(-days), out = [];
    ds.forEach((d, di) => { const r = rng(seedOf(sym + d.k + "i")); let p = d.o; for (let j = 0; j < 13; j++) { const tgt = d.o + ((d.c - d.o) * (j + 1)) / 13, o = p, c = Math.min(d.h, Math.max(d.l, tgt + (r() - 0.5) * (d.h - d.l) * 0.5)), hi = Math.min(d.h, Math.max(o, c) + r() * (d.h - d.l) * 0.15), lo = Math.max(d.l, Math.min(o, c) - r() * (d.h - d.l) * 0.15); out.push({ day: di, o, h: hi, l: lo, c, v: 0.5 + r() + (j === 0 || j === 12 ? 1.2 : 0) }); p = c; } });
    return out;
  }
  function vColors(cv) { const cs = getComputedStyle(cv), col = (v, f) => (cs.getPropertyValue(v) || "").trim() || f; return { fg: col("--fg", "#eee"), mu: col("--muted", "#999"), ln: col("--line", "#333"), up: col("--ok", "#5c8"), dn: col("--bad", "#e56"), ag: col("--agent", "#69f"), lv: col("--lv", "#a68bff"), lt: col("--lt", "#33c7b8"), lr: col("--lr", "#ff6f9c"), lm: col("--lm", "#e05ad8") }; }
  function vCanvas(cv) { const box = cv.parentElement, Wd = Math.max(40, box.clientWidth), Ht = Math.max(40, box.clientHeight), dpr = window.devicePixelRatio || 1; cv.width = Math.round(Wd * dpr); cv.height = Math.round(Ht * dpr); const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wd, Ht); g.font = "10.5px Inter, system-ui, sans-serif"; g.textBaseline = "middle"; return { g, Wd, Ht }; }
  const ma = (arr, n) => arr.map((_, i) => { const a = arr.slice(Math.max(0, i - n + 1), i + 1); return a.reduce((x, y) => x + y, 0) / a.length; });
  const ema = (arr, n) => { const k = 2 / (n + 1); let e = arr[0]; return arr.map((v) => (e = v * k + e * (1 - k))); };
  function volOf(sym, d) { const r = rng(seedOf(sym + d.k))(); return 0.6 + Math.abs(d.c - d.o) / d.o * 30 + r * 0.8; }
  function drawVariant(cv, w, sym, win0) {
    const { g, Wd, Ht } = vCanvas(cv), C = vColors(cv), I = symInfo(sym), has = (k) => !w.steps || w.steps.includes(k);
    const hl = (x, y0, x2, col, wd) => { g.strokeStyle = col; g.lineWidth = wd || 1; g.beginPath(); g.moveTo(x, y0); g.lineTo(x2, y0); g.stroke(); g.lineWidth = 1; };
    const label = (t, x, y, col) => { g.fillStyle = col || C.mu; g.textAlign = "left"; g.fillText(t, x, y); return g.measureText(t).width; };
    const path = (arr, x, y, col, wd) => { g.strokeStyle = col; g.lineWidth = wd || 1.2; g.beginPath(); arr.forEach((v, i) => (i ? g.lineTo(x(i), y(v)) : g.moveTo(x(i), y(v)))); g.stroke(); g.lineWidth = 1; };
    const candles = (data, x, y, bw, alpha) => { g.globalAlpha = alpha || 1; data.forEach((d, i) => { const c = d.c >= d.o ? C.up : C.dn, xx = x(i); g.strokeStyle = c; g.beginPath(); g.moveTo(Math.round(xx) + 0.5, y(d.h)); g.lineTo(Math.round(xx) + 0.5, y(d.l)); g.stroke(); g.fillStyle = c; const t = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c)); g.fillRect(xx - bw / 2, t, bw, Math.max(1, b - t)); }); g.globalAlpha = 1; };
    if (w.variant === "trend") {
      const full = longSeries(sym), cl = full.map((d) => d.c), data = sliceWin(sym, win0), n = data.length, off = full.length - n;
      const m50 = ma(cl, 50).slice(off), m200 = ma(cl, 200).slice(off), m20 = ma(cl, 20), sd = cl.map((_, i) => { const a = cl.slice(Math.max(0, i - 19), i + 1), m = m20[i]; return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); }), bu = m20.map((m, i) => m + 2 * sd[i]).slice(off), bl = m20.map((m, i) => m - 2 * sd[i]).slice(off);
      const L = 6, R = 50, pw = Wd - L - R, sub = has("rsi") || has("macd"), H1 = Math.round((Ht - 14) * (sub ? 0.6 : 0.95)), T1 = 6, T2 = T1 + H1 + 6, H2 = Math.round((Ht - T2 - 18) / 2), T3 = T2 + H2 + 6, H3 = Ht - T3 - 6;
      const ext = data.map((d) => d.h).concat(data.map((d) => d.l), has("ma50") ? m50 : [], has("ma200") ? m200 : [], has("boll") ? bu.concat(bl) : []);
      let lo = Math.min(...ext), hi = Math.max(...ext); const pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
      const xw = pw / n, x = (i) => L + xw * (i + 0.5), y = (v) => T1 + ((hi - v) / (hi - lo)) * H1, bw = Math.max(1, Math.min(7, xw * 0.6));
      [lo + (hi - lo) * 0.15, lo + (hi - lo) * 0.85].forEach((v) => { hl(L, Math.round(y(v)) + 0.5, L + pw, C.ln); label(money(I, v), L + pw + 4, y(v)); });
      if (has("boll")) { g.fillStyle = C.lt; g.globalAlpha = 0.1; g.beginPath(); bu.forEach((v, i) => (i ? g.lineTo(x(i), y(v)) : g.moveTo(x(i), y(v)))); for (let i = n - 1; i >= 0; i--) g.lineTo(x(i), y(bl[i])); g.closePath(); g.fill(); g.globalAlpha = 0.6; path(bu, x, y, C.lt, 1); path(bl, x, y, C.lt, 1); g.globalAlpha = 1; }
      if (has("vol")) { const vs = data.map((d) => volOf(sym, d)), vm = Math.max(...vs); vs.forEach((v, i) => { g.fillStyle = data[i].c >= data[i].o ? C.up : C.dn; g.globalAlpha = 0.22; const hh = (v / vm) * H1 * 0.18; g.fillRect(x(i) - bw / 2, T1 + H1 - hh, bw, hh); }); g.globalAlpha = 1; }
      candles(data, x, y, bw);
      if (has("ma50")) path(m50, x, y, C.lv, 1.4); if (has("ma200")) path(m200, x, y, C.lm, 1.4);
      let lx = L + 4; [["ma50", "MA 50", C.lv], ["ma200", "MA 200", C.lm], ["boll", "Bollinger 20·2", C.lt], ["vol", "volume", C.mu]].forEach(([k, t, col]) => { if (has(k)) lx += label(t, lx, T1 + 7, col) + 10; });
      if (has("trend")) { const hlf = Math.floor(n / 2), a = data.slice(0, hlf).reduce((m, d, i) => (d.l < data[m].l ? i : m), 0), b = hlf + data.slice(hlf).reduce((m, d, i) => (d.l < data[hlf + m].l ? i : m), 0), sl = (data[b].l - data[a].l) / Math.max(1, b - a); g.setLineDash([]); g.strokeStyle = C.ag; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x(a), y(data[a].l)); g.lineTo(x(n - 1), y(data[a].l + sl * (n - 1 - a))); g.stroke(); g.lineWidth = 1; label("trend line · drawn by Chart", x(a) + 4, y(data[a].l) + 10, C.ag); }
      if (has("support")) { const sv = Math.min(...data.slice(-Math.min(n, 60)).map((d) => d.l)); g.setLineDash([5, 3]); hl(L, Math.round(y(sv)) + 0.5, L + pw, C.ag, 1.2); g.setLineDash([]); g.fillStyle = C.ag; g.textAlign = "left"; g.fillText("support " + money(I, sv), L + pw + 4, y(sv)); }
      if (has("rsi")) { const ch = cl.map((v, i) => (i ? v - cl[i - 1] : 0)), up = ema(ch.map((v) => Math.max(0, v)), 14), dn = ema(ch.map((v) => Math.max(0, -v)), 14), rsi = up.map((u, i) => 100 - 100 / (1 + u / Math.max(1e-9, dn[i]))).slice(off), yr = (v) => T2 + ((100 - v) / 100) * H2; [30, 70].forEach((v) => { hl(L, Math.round(yr(v)) + 0.5, L + pw, C.ln); label(String(v), L + pw + 4, yr(v)); }); path(rsi, x, yr, C.ag, 1); label("RSI 14", L + 4, T2 + 6); }
      if (has("macd")) { const e12 = ema(cl, 12), e26 = ema(cl, 26), macd = e12.map((v, i) => v - e26[i]), sig = ema(macd, 9), mc = macd.slice(off), sg = sig.slice(off), hs = mc.map((v, i) => v - sg[i]), mx = Math.max(...mc.map(Math.abs), ...sg.map(Math.abs), 1e-9), ym = (v) => T3 + H3 / 2 - (v / mx) * (H3 / 2); hl(L, Math.round(ym(0)) + 0.5, L + pw, C.ln); hs.forEach((v, i) => { g.fillStyle = v >= 0 ? C.up : C.dn; g.globalAlpha = 0.5; g.fillRect(x(i) - bw / 2, Math.min(ym(0), ym(v)), bw, Math.abs(ym(v) - ym(0))); g.globalAlpha = 1; }); path(mc, x, ym, C.ag, 1); path(sg, x, ym, C.lr, 1); label("MACD 12 26 9", L + 4, T3 + 6); }
      return;
    }
    if (w.variant === "rel") {
      const data = sliceWin(sym, win0), n = data.length, L = 6, R = 40, T = 20, B = 10, pw = Wd - L - R, ph = Ht - T - B, pc = (arr) => arr.map((v) => (v / arr[0] - 1) * 100);
      const peers = Object.keys(SYM).filter((k) => k !== sym && !SYM[k].made && SYM[k].cur === I.cur).slice(0, 2);
      const lines = [["line", sym, pc(data.map((d) => d.c)), C.lv, 2]];
      if (has("sector")) lines.push(["sector", "Sector fund (INVENTED)", pc(walk(sym + "sector", n, 0.016, 0.0004)), C.lt, 1.3]);
      if (has("index")) lines.push(["index", "Index (INVENTED)", pc(walk("INDEX", n, 0.01, 0.0003)), C.mu, 1.3]);
      ["p1", "p2"].forEach((k, j) => { if (has(k)) { const ps = peers[j]; lines.push([k, ps ? ps : `Peer ${j + 1} (INVENTED)`, pc(ps ? sliceWin(ps, win0).map((d) => d.c) : walk(sym + k, n, 0.02, 0)), j ? C.lm : C.lr, 1.3]); } });
      const all = lines.flatMap((l) => l[2]), lo = Math.min(...all) - 1, hi = Math.max(...all) + 1, x = (i) => L + (pw / Math.max(1, n - 1)) * i, y = (v) => T + ((hi - v) / (hi - lo)) * ph;
      hl(L, Math.round(y(0)) + 0.5, L + pw, C.ln); label("0%", L + pw + 4, y(0)); label(`${hi.toFixed(0)}%`, L + pw + 4, T + 4); label(`${lo.toFixed(0)}%`, L + pw + 4, T + ph - 4);
      lines.slice(1).concat(lines.slice(0, 1)).forEach((l) => path(l[2], x, y, l[3], l[4]));
      let lx = L + 4, ly = 8; lines.forEach((l) => { const t = `${l[1]} ${(l[2][n - 1] >= 0 ? "+" : "")}${l[2][n - 1].toFixed(1)}%`; g.font = "10.5px Inter, system-ui, sans-serif"; const tw = g.measureText(t).width; if (lx + tw > Wd - 4) { lx = L + 4; ly += 12; } label(t, lx, ly, l[3]); lx += tw + 12; });
      return;
    }
    if (w.variant === "pnf") {
      const cl = longSeries(sym).slice(-252).map((d) => d.c);
      if (!has("pnf")) { const lo = Math.min(...cl), hi = Math.max(...cl), x = (i) => 6 + ((Wd - 52) / (cl.length - 1)) * i, y = (v) => 8 + ((hi - v) / (hi - lo)) * (Ht - 24); path(cl, x, y, C.mu, 1); label("opened · setting the chart type…", 8, Ht - 7); return; }
      const rev = 3; let box, cols, q;
      for (const pct of [0.02, 0.01, 0.005]) {
        box = cl[cl.length - 1] * pct; cols = []; q = (v) => Math.floor(v / box); w._box = pct * 100 + "%";
        cl.forEach((v) => {
          if (!cols.length) { cols.push({ x: true, a: q(v), b: q(v) }); return; }
          const c = cols[cols.length - 1];
          if (c.x) { if (q(v) > c.b) c.b = q(v); else if (q(v) <= c.b - rev) cols.push({ x: false, a: c.b - 1, b: q(v) }); }
          else { if (q(v) < c.b) c.b = q(v); else if (q(v) >= c.b + rev) cols.push({ x: true, a: c.b + 1, b: q(v) }); }
        });
        if (cols.length >= 8) break;
      }
      const lo = Math.min(...cols.map((c) => Math.min(c.a, c.b))), hi = Math.max(...cols.map((c) => Math.max(c.a, c.b))), rows = hi - lo + 1, L = 6, R = 50, T = 8, B = 16, cw = Math.min(16, (Wd - L - R) / Math.max(1, cols.length)), rh = Math.min(14, (Ht - T - B) / rows);
      cols.forEach((c, i) => { const a = Math.min(c.a, c.b), b = Math.max(c.a, c.b); for (let k = a; k <= b; k++) { const cx = L + cw * (i + 0.5), cy = T + (hi - k + 0.5) * rh, s = Math.max(1.5, Math.min(cw, rh) * 0.36); g.strokeStyle = c.x ? C.up : C.dn; g.lineWidth = 1.4; g.beginPath(); if (c.x) { g.moveTo(cx - s, cy - s); g.lineTo(cx + s, cy + s); g.moveTo(cx + s, cy - s); g.lineTo(cx - s, cy + s); } else g.arc(cx, cy, s, 0, Math.PI * 2); g.stroke(); g.lineWidth = 1; } });
      label(money(I, hi * box), L + cw * cols.length + 6, T + rh / 2); label(money(I, lo * box), L + cw * cols.length + 6, T + (rows - 0.5) * rh);
      label(`box ${w._box} · ${cols.length} columns from 1 year · no dates on this axis`, L + 2, Ht - 7);
      return;
    }
    if (w.variant === "tape") {
      const days = w.iwin === "1w" ? 5 : 10, L = 6, R = 50, T = 8, B = 16, ph = Ht - T - B;
      let bars = has("m30") ? intraday(sym, days) : series(sym).slice(-days).map((d, i) => ({ day: i, o: d.o, h: d.h, l: d.l, c: d.c, v: 13 }));
      if (has("ha") && has("m30")) { let po = bars[0].o, pc0 = bars[0].c; bars = bars.map((b) => { const c = (b.o + b.h + b.l + b.c) / 4, o = (po + pc0) / 2; po = o; pc0 = c; return Object.assign({}, b, { o, c, h: Math.max(b.h, o, c), l: Math.min(b.l, o, c) }); }); }
      const n = bars.length, pw = (Wd - L - R) * (has("vp") ? 0.74 : 1); let lo = Math.min(...bars.map((b) => b.l)), hi = Math.max(...bars.map((b) => b.h)); const pad = (hi - lo) * 0.04; lo -= pad; hi += pad;
      const xw = pw / n, x = (i) => L + xw * (i + 0.5), y = (v) => T + ((hi - v) / (hi - lo)) * ph, bw = Math.max(1, Math.min(6, xw * 0.6));
      bars.forEach((b, i) => { if (i && b.day !== bars[i - 1].day) { g.strokeStyle = C.ln; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(x(i) - xw / 2, T); g.lineTo(x(i) - xw / 2, T + ph); g.stroke(); g.setLineDash([]); } });
      candles(bars, x, y, bw);
      if (has("vwap")) { let pv = 0, vv = 0, day = -1, seg = []; const flush = () => { if (seg.length > 1) { g.strokeStyle = C.lm; g.lineWidth = 1.5; g.beginPath(); seg.forEach(([i, v], k) => (k ? g.lineTo(x(i), y(v)) : g.moveTo(x(i), y(v)))); g.stroke(); g.lineWidth = 1; } seg = []; };
        bars.forEach((b, i) => { if (b.day !== day) { flush(); day = b.day; pv = 0; vv = 0; } const tp = (b.h + b.l + b.c) / 3; pv += tp * b.v; vv += b.v; seg.push([i, pv / vv]); }); flush(); label("VWAP (resets each session)", L + 4, T + 6, C.lm); }
      if (has("vp")) { const bins = 18, vb = new Array(bins).fill(0); bars.forEach((b) => { const k = Math.min(bins - 1, Math.max(0, Math.floor((((b.h + b.l) / 2 - lo) / (hi - lo)) * bins))); vb[k] += b.v; }); const vmax = Math.max(...vb), x0 = L + pw + 6, vw = Wd - R - x0, bh = ph / bins, poc = vb.indexOf(vmax);
        vb.forEach((v, k) => { g.fillStyle = k === poc ? C.lv : C.ag; g.globalAlpha = k === poc ? 0.85 : 0.35; g.fillRect(x0, T + ph - (k + 1) * bh + 1, (v / vmax) * vw, Math.max(1, bh - 2)); g.globalAlpha = 1; }); const pvv = lo + ((poc + 0.5) / bins) * (hi - lo); label("POC " + money(I, pvv), Wd - R + 2, y(pvv), C.lv); }
      label(`${has("m30") ? "30-minute" : "daily"}${has("ha") ? " Heikin-Ashi" : ""} · ${days} sessions · delayed bars, not live (INVENTED)`, L + 2, Ht - 7);
    }
  }
  function setStatusText(t) { document.querySelectorAll(".ahead .status .txt, #dock .status .txt").forEach((el) => { if (t == null) { if (el.dataset.was != null) { el.textContent = el.dataset.was; delete el.dataset.was; } } else { if (el.dataset.was == null) el.dataset.was = el.textContent; el.textContent = t; } }); }
  function taDesk(q) {
    const l = q.toLowerCase(), hit = Object.keys(NAMES).find((k) => l.includes(k)), sym = hit ? NAMES[hit] : (Object.keys(SYM).find((k) => l.includes(k.toLowerCase())) || "COIN"), I = symInfo(sym);
    const charts = [["trend", 0, 0, 6, 7], ["rel", 6, 0, 6, 7], ["pnf", 0, 7, 4, 7], ["tape", 4, 7, 5, 7]], extras = [["entity", 9, 7, 3, 3], ["news", 9, 10, 3, 4]];
    const mg = h("div", { class: "minigrid" }); charts.concat(extras).forEach(([v, x, y, ww, hh]) => { const s0 = h("span", { class: "lk-M", title: VARIANTS[v] ? VARIANTS[v].title : TYPES[v].title }, VARIANTS[v] ? VARIANTS[v].title.replace("Chart · ", "") : TYPES[v].title); s0.style.gridArea = `${y + 1} / ${x + 1} / span ${hh} / span ${ww}`; mg.append(s0); });
    const nCmd = charts.reduce((a, [v]) => a + VARIANTS[v].steps.length - 1, 0);
    const before = allWidgets().filter((x) => x.type === "chart").length, after = before + 4;
    const meters = h("div", { class: "meters" }, charts.map(([v]) => h("div", { class: "spb" }, h("span", null, VARIANTS[v].title.replace("Chart · ", "")), h("span", { class: "mono muted" }, "0.1 cr/min"))));
    const keep = h("button", { class: "btn commit" }, "Keep this desk"), no = h("button", { class: "btn ghost" }, "Not now"), prog = h("div", { class: "muted", style: "font-size:12px" });
    const card = h("div", { class: "card need" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Proposed desk · a preview until you keep it"), h("span", { class: "drawn" }, "Drawn by Studio")),
      h("h3", null, `Technical analysis · ${sym}`), mg,
      h("dl", { class: "kv" },
        h("dt", null, "Charts"), h("dd", null, "Trend: daily candles over a year, 50- and 200-day averages, Bollinger Bands, volume, RSI and MACD, with a trend line and a support line I draw. Point and figure. Relative performance against the sector fund, the index and two peers. Intraday tape: 30-minute Heikin-Ashi over two weeks with VWAP and a volume profile. ChartIQ's pick of four; a weekly Ichimoku over five years is the spare."),
        h("dt", null, "Links"), h("dd", null, `A new group, ◆M Magenta, so the year-long window doesn't change your Markets chart on ◆V. All four follow ${sym}. Trend and relative performance share the window. Point and figure follows the symbol only (no time axis). The tape keeps its own days-or-weeks window (VWAP is intraday).`),
        h("dt", null, "Building"), h("dd", null, `Four opens and ${nCmd} follow-up commands, one at a time; the status line shows each step. Commands cost nothing beyond each chart's minute.`),
        h("dt", null, "Cost"), h("dd", null, meters, h("div", null, `4 × 0.1 cr a minute = 0.4 cr a minute while on screen (≈ 24 cr an hour); each read of chart data 1 cr. At your daily chart cap of ${chartCap} cr that is about ${Math.round(chartCap / 0.4 / 60 * 10) / 10} hours. Off screen, their meters stop.`)),
        h("dt", null, "Data"), h("dd", null, "End-of-day and delayed. Nothing live, no order book."),
        h("dt", null, "Live charts"), h("dd", null, `${after} of 8 after this (you have ${before} open)${after > 8 ? ": over the limit, so the extra charts open asleep until you close some" : ""}`)),
      prog, h("div", { class: "grants" }, keep, no));
    say("studio", [h("p", { style: "margin:0" }, `Here's a technical-analysis desk for ${I.name}. It's a preview: nothing opens, and no meter starts, until you keep it. I describe what the charts show; I don't call trades.`), card]);
    rec("studio", `proposed desk · technical analysis ${sym} (4 charts, 0.4 cr/min on screen)`, null, 0);
    return new Promise((res) => { keep.onclick = () => res(true); no.onclick = () => res(false); }).then(async (r) => {
      card.classList.remove("need"); card.querySelectorAll(".grants button").forEach((b) => (b.disabled = true));
      if (!r) { card.querySelector(".eyebrow").textContent = "Not kept · nothing opened, no meter started"; rec("you", "declined the technical-analysis desk", null, 0); return; }
      card.querySelector(".eyebrow").textContent = "Kept · building it now";
      groups.M = { symbol: sym, entity: I.entity, topic: I.entity, window: "1y", article: null };
      const n = ws().windows.length + 1, x0 = { n, name: `TA · ${sym}`, cap: 60, today: 0, passing: [], widgets: extras.map(([t, x, y, ww, hh]) => W(t, x, y, ww, hh, "M")) };
      ws().windows.push(x0); rec("you", `kept desk “TA · ${sym}” on new link group ◆M`, null, 0, null, "Once"); showWin(n - 1);
      const pause = (ms) => new Promise((ok) => setTimeout(ok, reduce ? 60 : ms));
      for (let ci = 0; ci < charts.length; ci++) {
        const [v, x, y, ww, hh] = charts[ci], V = VARIANTS[v], wd = W("chart", x, y, ww, hh, "M", { variant: v, title: V.title, follows: V.follows, mins: 0, steps: [], iwin: "2w" });
        for (let si = 0; si < V.steps.length; si++) {
          const t = `chart ${ci + 1} of 4: ${V.steps[si][1].replace("{S}", sym)}…`; setStatusText(t); prog.textContent = t;
          if (si === 0) { x0.widgets.push(wd); renderDesk(); } wd.steps.push(V.steps[si][0]); refreshWidget(wd); await pause(si === 0 ? 650 : 420);
        }
        delete wd.steps; refreshWidget(wd);
      }
      setStatusText(null); target = "M"; renderDock(); placeLog(); prog.textContent = `Built: 4 charts, ${nCmd} commands, no charge beyond the meters.`; card.querySelector(".eyebrow").textContent = "Kept · it's your desk now";
      renderDeskbar();
      act("chart", `built window ${n} <b>TA · ${sym}</b> · 4 charts on ◆M · ${nCmd} commands · 0.4 cr/min while on screen`);
    });
  }
  const RENDER = {
    chart(w, c, body, el) {
      const sym = c.symbol || "COIN", I = symInfo(sym), win0 = c.window || "30d";
      const V0 = w.variant && VARIANTS[w.variant];
      const seg = w.variant === "tape" ? h("span", { class: "seg", role: "group", "aria-label": "This chart's own window" }, ["1w", "2w"].map((x) => h("button", { "aria-pressed": String(x === (w.iwin || "2w")), title: "The tape keeps its own window: VWAP is intraday", onclick: () => { w.iwin = x; rec("you", `intraday tape window ${x} (no charge beyond the minute)`, "Chart", 0); refreshWidget(w); } }, x)))
        : h("span", { class: "seg", role: "group", "aria-label": "Window" }, ((V0 && V0.wins) || ["7d", "30d", "90d"]).map((x) => h("button", { "aria-pressed": String(x === win0), onclick: () => w.link ? setCtx(w.link, { window: x }) : (w.ctx.window = x, refreshWidget(w)) }, x)));
      const why = h("button", { class: "btn small", onclick: () => whyMove(w) }, w.sel ? "Why did it move? (selection)" : "Why did it move?");
      if (w.variant && w.variant !== "trend") why.hidden = true;
      if (w.variant === "pnf") seg.hidden = true;
      body.style.padding = "0"; body.style.display = "flex"; body.style.flexDirection = "column"; body.style.overflow = "hidden";
      const cv = h("canvas", { "aria-label": `${sym} price chart with FTS news markers` }), tip = h("div", { class: "cvtip", hidden: true }), box = h("div", { class: "cv" }, cv, tip);
      const pick = h("button", { class: "sym pick", title: "Symbol box drawn by Studio: on the lower tier the chart does not report your own changes, so the host owns the picker" }, sym + " ▾");
      pick.onclick = (e) => { e.stopPropagation(); Studio.menu(pick, Object.keys(SYM).map((k) => ({ label: k, hint: symInfo(k).name, fn: () => w.link ? setCtx(w.link, { symbol: k }) : (w.ctx.symbol = k, w.ctx.entity = symInfo(k).entity, w.sel = null, refreshWidget(w)) }))); };
      const nLive = allWidgets().filter((x) => x.type === "chart").length;
      const live = h("button", { class: "standin meterchip", title: `This chart's meter: 0.1 cr a minute while it is live on a screen (owner's price, 4 Dec); four charts cost four times one. Live chart ${nLive} of 8 per user. On a desk that is not on a screen it sleeps and its meter stops; untouched for 8 hours it pauses; at your daily chart cap (default 100 cr) every chart pauses. Minutes INVENTED.`, onclick: (e) => { e.stopPropagation(); openSpend(); } }, meterText(w));
      if (w.sim) why.disabled = true, why.title = "Off on simulated data: there is no real move to explain";
      const sim = w.sim ? h("span", { class: "simb", title: "Simulated live: invented ticks for dev and demos, not market data" }, "Simulated live · not market data") : null;
      body.append(h("div", { class: "chartbar" }, pick, h("span", { class: "muted" }, `${I.name} · ${I.ex}`), seg, why, live, sim, h("span", { class: "standin", title: "A stand-in drawn with Canvas for the ChartIQ MCP App at the lower tier. News markers and why did it move? are Phase 2 behaviour. Prices are invented." }, "stand-in · ChartIQ MCP App · markers Phase 2 · prices INVENTED")), box);
      if (w.following) box.append(h("div", { class: "following" }, `following ${sym}… symbol, then window (≈ 4 s in the product)`));
      if (w.paused) {
        box.classList.add("isPaused");
        const msg = w.paused === "idle" ? ["Paused: untouched for 8 hours", "No charge, no data while paused. (8 hours from your last touch: provisional)"] : [`Paused: today's chart cap (${chartCap} cr) reached`, "Every chart pauses at your daily chart cap. Nothing resumes on its own until you raise it or the day turns."];
        const btn = w.paused === "idle" ? h("button", { class: "btn small commit", onclick: (e) => { e.stopPropagation(); w.paused = null; w.idleFrom = null; rec("you", "resumed a paused chart · meter restarted", "Chart", 0); refreshWidget(w, true); renderDeskbar(); } }, "Tap to resume")
          : h("button", { class: "btn small", onclick: (e) => { e.stopPropagation(); openChartCap(); } }, "Change the cap");
        box.append(h("div", { class: "pausedbox" }, h("b", null, msg[0]), h("span", null, msg[1]), btn));
      }
      let geo = null;
      if (w.variant) {
        const vb = body.querySelector(".chartbar .standin:last-child"); if (vb) { vb.textContent = "stand-in · ChartIQ · " + VARIANTS[w.variant].label + " · INVENTED"; vb.title = "A Canvas stand-in for a ChartIQ chart its server can drive (CQ-T0 pick of four, 5 Dec). Data is end-of-day and delayed; prices and volumes here are invented."; }
        const dv = () => drawVariant(cv, w, sym, win0); if (w._ro) w._ro.disconnect(); w._ro = new ResizeObserver(dv); w._ro.observe(box); return;
      }
      const draw = () => { geo = drawChart(cv, w, sym, win0); };
      if (w._ro) w._ro.disconnect();
      w._ro = new ResizeObserver(draw); w._ro.observe(box);
      const idxAt = (x) => geo ? Math.max(0, Math.min(geo.n - 1, Math.floor((x - geo.L) / geo.xw))) : 0;
      let down = null;
      cv.addEventListener("pointerdown", (e) => { const r = cv.getBoundingClientRect(); down = { x: e.clientX - r.left, i: idxAt(e.clientX - r.left) }; cv.setPointerCapture(e.pointerId); e.stopPropagation(); });
      cv.addEventListener("pointermove", (e) => {
        if (!geo) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        if (down && Math.abs(x - down.x) > 6) { const i = idxAt(x); w.sel = { a: Math.min(down.i, i), b: Math.max(down.i, i) }; draw(); }
        const mk = geo.marks.find((m) => Math.hypot(m.x - x, m.y - y) < 9);
        if (mk) { tip.hidden = false; tip.textContent = `${S[mk.id].outlet}, ${S[mk.id].date}: ${S[mk.id].title}`; }
        else { const i = idxAt(x), dd = geo.data[i]; if (!dd) return; tip.hidden = false; tip.textContent = `${dlab(dd.d)} · close ${money(I, dd.c)} (invented)`; }
        tip.style.left = Math.min(x + 12, r.width - 250) + "px"; tip.style.top = Math.max(4, y - 34) + "px";
      });
      cv.addEventListener("pointerleave", () => { tip.hidden = true; });
      cv.addEventListener("pointerup", (e) => {
        if (!down || !geo) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, moved = Math.abs(x - down.x) > 6; down = null;
        if (!moved) {
          const mk = geo.marks.find((m) => Math.hypot(m.x - x, m.y - y) < 10);
          if (mk) { if (w.link) setCtx(w.link, { article: mk.id }); openArticle(mk.id); }
          else if (w.sel) { w.sel = null; draw(); why.textContent = "Why did it move?"; }
        } else why.textContent = "Why did it move? (selection)";
      });
    },
    news(w, c, body) {
      const ent = c.symbol ? symInfo(c.symbol).entity : (c.entity || c.scope);
      const ids = NEWS[ent] || [];
      if (!ids.length) { body.append(h("p", { class: "muted", style: "margin:0" }, `No FTS items for ${c.symbol ? symInfo(c.symbol).name : ent} in this mockup's sample. In the product this widget searches FTS for it; it never fills the gap with anything else.`)); return; }
      const names = ids.filter((id) => (S[id].entities || []).includes(ent)).length;
      body.append(h("div", { class: "muted", style: "font-size:11px;margin-bottom:4px" }, ent === "Coinbase" ? `Names Coinbase: ${names} · related (SEC, crypto custody): ${ids.length - names}` : `${ids.length} items · ${c.window || "30d"} · syndicated copies collapsed`));
      body.append(h("ul", { class: "wl2" }, ids.map((id) => {
        const s = S[id];
        return h("li", { class: c.article === id ? "sel" : "" }, h("button", { class: "t", onclick: () => { if (w.link) setCtx(w.link, { article: id }); openArticle(id); } }, s.title),
          h("span", { class: "m" }, h("span", { class: "tagfts" }, "FTS"), h("span", null, s.outlet), h("span", null, s.date), s.cluster ? h("span", null, `+${s.cluster.length} outlets`) : null, ent === "Coinbase" && !(s.entities || []).includes("Coinbase") ? h("span", null, "related") : null));
      })));
    },
    entity(w, c, body) {
      const sym = c.symbol, I = sym ? symInfo(sym) : null, nm = I ? I.name : c.entity;
      body.append(h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "big" }, nm), sym ? h("span", { class: "tick" }, `${sym} · ${I.ex}`) : null));
      if (sym) {
        const s = series(sym), a = s[s.length - 2], b = s[s.length - 1], ch = (b.c / a.c - 1) * 100;
        body.append(h("div", { class: "row" }, h("span", { class: "big num" }, money(I, b.c)), h("span", { class: "num " + (ch >= 0 ? "up" : "dn") }, `${ch >= 0 ? "+" : ""}${ch.toFixed(1)}%`), h("span", { class: "muted", style: "font-size:11px" }, "free end-of-day · INVENTED")));
      }
      const ent = I ? I.entity : c.entity, ids = NEWS[ent] || [];
      const players = [...new Set(ids.flatMap((id) => S[id].entities || []))].slice(0, 5);
      body.append(h("dl", { class: "kvs" }, h("dt", null, "Key players"), h("dd", null, players.length ? players.map((p) => h("button", { class: "ent", style: "margin:0 4px 4px 0", onclick: () => K.openEntity(p) }, p)) : "none in this sample"),
        h("dt", null, "Tone"), h("dd", null, ids.length ? (ent === "Coinbase" ? "Mixed: litigation relief, enforcement backdrop" : "Cautionary, procedural") : "—", ids.length ? h("span", { class: "label-op" }, " opinion over cited set") : null),
        h("dt", null, "Watched in"), h("dd", null, ent === "Coinbase" ? "Crypto custody enforcement" : ent === "FCA" ? "UK Conduct" : "none yet")));
    },
    screener(w, c, body) {
      const q = h("input", { value: "UK banks named in consumer-duty coverage, 30 days", "aria-label": "Screen in plain words" });
      body.append(h("form", { class: "nlq", onsubmit: (e) => { e.preventDefault(); route("screen " + q.value); } }, q, h("button", { class: "btn small" }, "Screen")));
      const rows = [["Lloyds Banking Group", "LLOY", 4, "cautious"], ["NatWest Group", "NWG", 3, "neutral"], ["Barclays", "BARC", 2, "neutral"], ["HSBC Holdings", "HSBA", 1, "neutral"], ["Nationwide", "unlisted", 2, "cautious"]];
      body.append(h("table", { class: "tbl" }, h("thead", null, h("tr", null, h("th", null, "Name"), h("th", null, "Ticker"), h("th", { class: "n" }, "FTS items"), h("th", null, "Tone"))),
        h("tbody", null, rows.map(([n, t, k, tone]) => h("tr", { class: (t !== "unlisted" ? "pick" : "") + (c.symbol === t ? " sel" : ""), onclick: () => { if (t === "unlisted") return Studio.toast("Not listed: no symbol to send to the group"); if (w.link) setCtx(w.link, { symbol: t }); } }, h("td", null, n), h("td", { class: "tick" }, t), h("td", { class: "n" }, String(k)), h("td", null, tone))))));
      body.append(h("p", { class: "muted", style: "font-size:11px;margin:6px 0 0" }, `Rows and counts INVENTED for the mockup. Picking a row sets the symbol on ${w.link ? "◆" + w.link : "this widget only (unlinked)"}.`));
    },
    tv(w, c, body) {
      const nm = (c.symbol && symInfo(c.symbol).name) || c.entity || "—";
      const ITEMS = {
        Coinbase: [["09:14", "Business TV (INVENTED)", "Segment on the court dismissing the TerraUSD class action against Coinbase.", "cb1"]],
        Meta: [["11:58", "Business TV (INVENTED)", "Segment on the FCA's agentic AI statement; Meta named among platforms.", "fca2"], ["12:40", "Radio (INVENTED)", "Brief mention of Meta in a fintech regulation round-up.", null]]
      };
      const key = /Meta/.test(nm) ? "Meta" : /Coinbase/.test(nm) ? "Coinbase" : null;
      const list = key ? ITEMS[key] : [];
      if (!list.length) { body.append(h("p", { class: "muted", style: "margin:0" }, `No broadcast mentions of ${nm} in this mockup's sample. The widget says so rather than guessing.`)); return; }
      body.append(h("ul", { class: "tvl" }, list.map(([t, ch, txt, rel]) => h("li", null, h("div", { class: "muted", style: "font-size:11px" }, `${t} · ${ch}`), h("div", null, txt),
        h("div", { class: "row", style: "gap:6px;margin-top:3px" }, h("button", { class: "btn small ghost", onclick: () => { charge("studio", 1, winIx); rec("you", `read transcript · ${ch} ${t}`, "TVEyes broadcast", 1); Studio.toast("Transcript read · 1 cr (placeholder price) · mockup: no TVEyes call"); } }, "Read transcript · 1 cr"),
          h("span", { class: "standin", title: "Clip playback depends on TVEyes' licensing; the widget shows a stub by default" }, "clip: stub"))))));
      body.append(h("p", { class: "muted", style: "font-size:11px;margin:6px 0 0" }, "Mentions INVENTED for the mockup. Broadcast hits can also arrive in a Watch feed from the TVEyes-backed broadcast collection type."));
    },
    pi(w, c, body) {
      const topic = c.topic || c.entity || (c.symbol && symInfo(c.symbol).name) || "—";
      body.append(h("div", { class: "webbox" }, h("b", null, `Open web on “${topic}”`), h("span", null, "Results from the open web would appear here, grey, with no FTS ids, and never mixed into FTS answers."), h("span", { style: "font-size:11px" }, "Mockup: no open-web call is made."),
        h("div", null, h("button", { class: "btn small", onclick: () => route(`@pi what is being said about ${topic}?`) }, "Ask PowerIntell"))));
    },
    rea(w, c, body) {
      const cc = citer();
      if (c.regulation === "FCA statement on agentic AI") {
        const later = !!w.later || evDay2;
        body.innerHTML = `<div class="muted" style="font-size:11px">Regulatory event · UK · FCA</div><b>FCA: our approach to agentic AI</b><ul class="obl"><li>Accountability for an AI agent stays with the firm and its senior managers, including a third party's agent ${cc("fca1")}.</li>${later ? `<li>Authorisation follows function: payments, credit broking, promotions, advice ${cc("fca2", "fca3")}.</li><li>Providers and platforms are addressed; some products may need authorisation at launch ${cc("fca4")}.</li>` : ""}</ul><div class="muted" style="font-size:11px">Deadline: none in FTS sources yet.</div>`;
      } else if (c.regulation === "Consumer Duty") {
        body.innerHTML = `<div class="muted" style="font-size:11px">Regulatory topic · UK · FCA</div><b>Consumer Duty: retail banks and building societies</b><ul class="obl"><li>A practice note sets out how the Duty applies to retail banking and building-society business ${cc("lex1")}.</li></ul><div class="muted" style="font-size:11px">This widget is unlinked, so it stays here when groups change.</div>`;
      } else {
        const nm = c.symbol ? symInfo(c.symbol).name : c.entity;
        body.append(h("p", { class: "muted", style: "margin:0" }, `No regulatory events for ${nm} in this mockup's sample. RegEventAnalyzer says so rather than guessing.`));
      }
    },
    regcal(w, c, body) {
      const items = [["24 Nov", "FCA statement: our approach to agentic AI", "fca1"], ["10 Dec", "PRA consultation on model risk closes", null], ["16 Dec", "FCA feedback on agentic AI expected", null], ["31 Jan", "Consumer Duty annual board report (firm's own cycle)", null]];
      body.append(h("ul", { class: "cal" }, items.map(([d, t, id]) => h("li", { class: id && c.article === id ? "hot" : "" }, h("span", { class: "d" }, d),
        h("span", null, id ? h("button", { class: "t", style: "border:0;background:none;padding:0;color:var(--fg);text-align:left;font:inherit;cursor:pointer", onclick: () => { if (w.link) setCtx(w.link, { article: id, regulation: "FCA statement on agentic AI" }); openArticle(id); } }, t) : t, " ", id ? h("span", { class: "tagfts" }, "FTS") : h("span", { class: "taginv" }, "INVENTED"))))));
    },
    article(w, c, body) {
      const s = S[c.article];
      if (!s) { body.append(h("p", { class: "muted", style: "margin:0" }, "Click a marker, a headline or a calendar item on this group to show it here.")); return; }
      body.append(h("div", { class: "row" }, s.invented ? h("span", { class: "taginv" }, "INVENTED") : h("span", { class: "tagfts" }, "FTS"), h("span", { class: "muted" }, `${s.outlet} · ${s.date}`)),
        h("b", { style: "display:block;margin:4px 0;font-family:var(--f-disp);font-size:14px" }, s.title), h("p", { class: "muted", style: "margin:0 0 6px" }, s.summary), h("div", { class: "passage" }, s.passage),
        h("button", { class: "btn small", style: "margin-top:8px", onclick: () => openArticle(c.article) }, "Open article"));
    },
    today(w, c, body) {
      const cc = citer(); const b = h("div", { class: "answer" });
      b.innerHTML = `<ol style="margin:0;padding-left:18px"><li>FCA sets out its approach to agentic AI ${cc("fca1")}.</li><li>AI agents that pay, broker credit, promote or advise may need authorisation ${cc("fca2")}.</li><li>SEC sues eight Colorado entities over fake crypto platforms ${cc("sec1")}.</li><li>SEC enforcement goes "back to basics" ${cc("ml1")}.</li><li>TerraUSD class action against Coinbase dismissed ${cc("cb1")}.</li></ol>`;
      body.append(b, h("div", { class: "row", style: "margin-top:6px" }, h("button", { class: "btn small", onclick: () => route("read today's brief aloud") }, "▶ Listen"), h("span", { class: "muted", style: "font-size:11px" }, "9 cr at 06:57")));
    },
    watch(w, c, body) {
      const uk = /UK Conduct/.test(c.scope || "");
      const ids = uk ? (evDay2 ? ["fca1", "fca2", "fca4"] : ["fca1"]) : ["sec1", "cb1"];
      body.append(h("div", { class: "row", style: "justify-content:space-between;margin-bottom:4px" }, h("span", { class: "wl new" }, `${ids.length} new`), h("span", { class: "muted", style: "font-size:11px" }, uk ? "checked 06:55 · 5 cr" : "checked 06:55 · 4 cr")));
      body.append(h("ul", { class: "wl2" }, ids.map((id) => h("li", null, h("button", { class: "t", onclick: () => openArticle(id) }, S[id].title), h("span", { class: "m" }, h("span", { class: "tagfts" }, "FTS"), h("span", null, S[id].outlet), h("span", null, S[id].date), S[id].cluster ? h("span", null, `+${S[id].cluster.length} outlets`) : null)))));
      if (!uk && wsKey === "inst") body.append(h("p", { class: "muted", style: "font-size:11px;margin:6px 0 0" }, "Regional banks CRE: quiet since Mon · 0 cr today"));
    },
    line(w, c, body) { body.style.padding = "0"; body.style.display = "flex"; body.style.flexDirection = "column"; body.classList.add("linehost"); },
    approvals(w, c, body) {
      if (!approvals.length) { body.append(h("p", { class: "muted", style: "margin:0" }, "Nothing waiting on you.")); return; }
      body.append(h("div", { class: "appr" }, approvals.map((a) => h("button", { onclick: () => runApproval(a) }, a.title, h("small", null, a.sub)))));
    },
    spend(w, c, body) {
      const tot = Object.values(spend).reduce((a, b) => a + b, 0), mx = Math.max(10, ...Object.values(spend));
      body.append(h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "big num" }, `${fmt(tot)} cr`), h("span", { class: "muted", style: "font-size:11px" }, "today · cap 220")));
      ws().agents.forEach((ag) => body.append(h("div", { class: "spb" }, h("span", null, AG[ag].name), h("div", { class: "meter" + (ag === "pi" ? " web" : "") }, h("i", { style: `width:${((spend[ag] || 0) / mx) * 100}%` })), h("span", { class: "num mono", style: "text-align:right" }, `${spend[ag] || 0} cr`))));
      body.append(h("div", { class: "eyebrow", style: "margin-top:8px" }, "Desks today"));
      ws().windows.forEach((x) => body.append(h("div", { class: "spb" }, h("span", null, x.name), h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (x.today / x.cap) * 100)}%` })), h("span", { class: "num mono", style: "text-align:right" }, `${x.today}/${x.cap}`))));
      body.append(h("p", { class: "muted", style: "font-size:11px;margin:6px 0 0" }, "Always-on: ≈ 4 cr on a quiet day, 25–40 on a busy one. Quiet watch checks cost 0."));
    },
    record(w, c, body) {
      body.append(h("ul", { class: "recl" }, record.slice(0, 14).map((r) => h("li", null, h("span", { class: "t" }, r.t), h("span", null, h("b", null, AG[r.ag].name + " "), r.what, r.widget ? h("small", null, r.widget) : null), h("span", { class: "c" }, r.cr ? r.cr + " cr" : "")))));
      body.append(h("button", { class: "btn small", style: "margin-top:6px", onclick: openRecord }, "Open the full record"));
    },
    guide(w, c, body) {
      const f = allWidgets().find((x) => x.id === focusId);
      body.append(h("p", { style: "margin:0" }, f ? `You're on ${TYPES[f.type].title}. ${TYPES[f.type].desc}. Drag a colour chip from the desk bar onto it to link it, or ask the Line.` : "Click any widget and I'll explain it. Tips fade after your first week."));
    },
    client(w, c, body) {
      body.append(h("div", { class: "webbox", style: "color:var(--muted);border-color:var(--line)" }, h("b", { style: "color:var(--fg)" }, "3 notes on " + (c.symbol ? symInfo(c.symbol).name : c.entity || "this name")), h("span", null, "Your firm's notes show here for you. Their values are never sent to a model, so no agent can read or quote them."), h("span", { style: "font-size:11px" }, "Example widget; content not shown in the mockup.")));
    },
    doc(w, c, body) { if (w.node) body.append(w.node); else if (w.kind === "fca") body.append(fcaLaneDoc()); }
  };

  /* chart drawing (canvas) */
  function drawChart(cv, w, sym, win0) {
    const box = cv.parentElement, Wd = Math.max(40, box.clientWidth), Ht = Math.max(40, box.clientHeight), dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(Wd * dpr); cv.height = Math.round(Ht * dpr);
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wd, Ht);
    const cs = getComputedStyle(cv), col = (v, f) => (cs.getPropertyValue(v) || "").trim() || f;
    const fg = col("--fg", "#eee"), mu = col("--muted", "#999"), ln = col("--line", "#333"), up = col("--ok", "#5c8"), dn = col("--bad", "#e56"), ag = col("--agent", "#69f"), lc = col("--lc", ag), card = col("--card", "#222");
    const data = sliceWin(sym, win0), n = data.length, I = symInfo(sym);
    const L = 6, R = 52, Tp = 10, B = 40, pw = Wd - L - R, ph = Ht - Tp - B;
    let lo = Math.min(...data.map((d) => d.l)), hi = Math.max(...data.map((d) => d.h)); const pad = (hi - lo) * 0.06; lo -= pad; hi += pad;
    const y = (v) => Tp + ((hi - v) / (hi - lo)) * ph, xw = pw / n, x = (i) => L + xw * (i + 0.5);
    g.font = "11px Inter, system-ui, sans-serif"; g.textBaseline = "middle";
    for (let k = 0; k <= 3; k++) { const v = lo + ((hi - lo) * k) / 3, yy = y(v); g.strokeStyle = ln; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Math.round(yy) + 0.5); g.lineTo(L + pw, Math.round(yy) + 0.5); g.stroke(); g.fillStyle = mu; g.textAlign = "left"; g.fillText(money(I, v), L + pw + 6, yy); }
    if (w.sel) { g.fillStyle = lc; g.globalAlpha = 0.14; g.fillRect(L + xw * w.sel.a, Tp, xw * (w.sel.b - w.sel.a + 1), ph); g.globalAlpha = 1; }
    const bw = Math.max(1, Math.min(10, xw * 0.62));
    data.forEach((d, i) => { const c = d.c >= d.o ? up : dn, xx = x(i); g.strokeStyle = c; g.beginPath(); g.moveTo(Math.round(xx) + 0.5, y(d.h)); g.lineTo(Math.round(xx) + 0.5, y(d.l)); g.stroke(); g.fillStyle = c; const t = y(Math.max(d.o, d.c)), b = y(Math.min(d.o, d.c)); g.fillRect(xx - bw / 2, t, bw, Math.max(1, b - t)); });
    if (w.ma) { g.strokeStyle = lc; g.lineWidth = 1.5; g.beginPath(); data.forEach((d, i) => { const s = series(sym), j = s.length - n + i, win5 = s.slice(Math.max(0, j - 9), j + 1), m = win5.reduce((a, q) => a + q.c, 0) / win5.length; i ? g.lineTo(x(i), y(m)) : g.moveTo(x(i), y(m)); }); g.stroke(); g.lineWidth = 1; g.fillStyle = lc; g.textAlign = "left"; g.fillText("MA(10)", L + 4, Tp + 8); }
    const marks = [], my = Ht - B + 12;
    g.strokeStyle = ln; g.beginPath(); g.moveTo(L, Ht - B + 2.5); g.lineTo(L + pw, Ht - B + 2.5); g.stroke();
    I.markers.forEach(([k, id, names]) => { const i = data.findIndex((d) => d.k === k); if (i < 0) return; const xx = x(i), sel = ctxOf(w).article === id; g.beginPath(); g.arc(xx, my, sel ? 6.5 : 5, 0, Math.PI * 2); if (names) { g.fillStyle = ag; g.fill(); } else { g.fillStyle = card; g.fill(); g.strokeStyle = ag; g.lineWidth = 1.6; g.stroke(); g.lineWidth = 1; } g.strokeStyle = ag; g.globalAlpha = 0.35; g.beginPath(); g.moveTo(xx + 0.5, my - 6); g.lineTo(xx + 0.5, Tp); g.stroke(); g.globalAlpha = 1; marks.push({ x: xx, y: my, id }); });
    const step = Math.max(1, Math.ceil(56 / xw)); g.fillStyle = mu; g.textAlign = "center";
    data.forEach((d, i) => { if ((n - 1 - i) % step === 0) g.fillText(dlab(d.d), Math.min(Math.max(x(i), L + 18), L + pw - 18), Ht - 10); });
    if (!I.markers.some(([k]) => data.some((d) => d.k === k))) { g.fillStyle = mu; g.textAlign = "left"; g.fillText("No FTS news markers in this window (mockup sample)", L + 4, Ht - B + 12); }
    return { L, xw, n, data, marks };
  }

  /* move and resize on the grid */
  function wireMove(el, hd, w) {
    const metrics = () => { const cs = getComputedStyle(deskEl), gap = 8, colW = (deskEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - gap * 11) / 12; return { cx: colW + gap, cy: parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--rowh")) + gap }; };
    const drag = (e, mode) => {
      if (isPh || e.button !== 0) return; if (mode === "move" && e.target.closest("button")) return;
      e.preventDefault(); const m = metrics(), sx = e.clientX, sy = e.clientY, o = { x: w.x, y: w.y, w: w.w, h: w.h };
      el.classList.add("dragging");
      const mv = (ev) => {
        const dx = Math.round((ev.clientX - sx) / m.cx), dy = Math.round((ev.clientY - sy) / m.cy);
        if (mode === "move") { w.x = Math.max(0, Math.min(12 - w.w, o.x + dx)); w.y = Math.max(0, o.y + dy); }
        else { w.w = Math.max(2, Math.min(12 - w.x, o.w + dx)); w.h = Math.max(2, o.h + dy); }
        el.style.gridArea = `${w.y + 1} / ${w.x + 1} / span ${w.h} / span ${w.w}`;
      };
      const upf = () => {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", upf); el.classList.remove("dragging");
        if (o.x !== w.x || o.y !== w.y || o.w !== w.w || o.h !== w.h) { rec("you", mode === "move" ? "moved" : "resized", TYPES[w.type].title, 0); if (w.type === "chart" || w.type === "line") refreshWidget(w); }
      };
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", upf);
    };
    hd.addEventListener("pointerdown", (e) => drag(e, "move"));
    const rz = el.querySelector(".rz"); if (rz) rz.addEventListener("pointerdown", (e) => { e.stopPropagation(); drag(e, "resize"); });
  }
  function closeWidget(w) {
    const x = win(); x.widgets = x.widgets.filter((q) => q !== w); notes[w.id] && delete notes[w.id];
    act("you", `closed <b>${w.title || TYPES[w.type].title}</b>`); rec("you", "closed", w.title || TYPES[w.type].title, 0); if (w.type === "line") expanded = true; renderDesk(); if (w.type === "line") renderDock();
  }
  function nextY() { return win().widgets.reduce((m, w) => Math.max(m, w.y + w.h), 0); }
  function addWidget(type, opts) {
    opts = opts || {};
    const t = TYPES[type];
    if (t.needs === "reg" && wsKey === "retail") { Studio.toast("Locked: needs the Regulatory add-on. Ask your admin, or add it in Usage."); say("studio", [h("p", { style: "margin:0" }, "The regulatory calendar needs the Regulatory add-on, which this workspace doesn't have. It stays visible in the palette, locked, with what it needs.")]); return null; }
    const link = opts.link !== undefined ? opts.link : (t.follows.includes("regulation") ? "T" : t.follows.includes("symbol") || t.follows.includes("topic") ? (groups.V ? "V" : null) : null);
    const w = W(type, opts.x != null ? opts.x : 0, opts.y != null ? opts.y : nextY(), opts.w || (type === "chart" ? 8 : 4), opts.h || 4, link, { ctx: opts.ctx || {} });
    win().widgets.push(w); renderDesk();
    const el = app.querySelector(`[data-wid="${w.id}"]`); if (el) { el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" }); if (!reduce) el.classList.add("flash"); }
    act(opts.by || "you", `added <b>${t.title}</b> (pinned${link ? ", ◆" + link : ""})`); rec(opts.by || "you", "added widget (pinned)", t.title, 0);
    if (type === "line") renderDock();
    return w;
  }
  function openPalette() {
    const types = ["chart", "news", "entity", "screener", "alerts", "regcal", "article", "today", "watch", "approvals", "spend", "record", "line", "pi", "rea", "tv", "guide", "client"];
    Studio.sheet("Add a widget", [h("p", { class: "muted", style: "margin:0" }, "Or ask the Line: “put a screener next to the chart”."),
      h("div", { class: "list" }, types.filter((k) => TYPES[k]).map((k) => {
        const t = TYPES[k], locked = t.needs === "reg" && wsKey === "retail";
        return h("button", { onclick: () => { Studio.closeSheet(); addWidget(k); } }, h("span", { class: "grow" }, h("b", null, t.title + (locked ? " · locked" : "")), h("div", { class: "muted", style: "font-size:12px" }, locked ? "Needs the Regulatory add-on · ask your admin" : t.desc)),
          h("span", { class: "badges" }, t.src.map((s) => h("span", { class: "bdg" + (s === "FTS" ? " fts" : s === "open web" ? " web" : s === "Client feed" ? " no" : "") }, s))));
      }))]);
  }

  /* passing lane */
  function lanePut(o) {
    const x = win(); const ex = x.passing.find((p) => p.title === o.title);
    if (ex) { ex.node = o.node; ex.why = o.why || ex.why; ex.kind = o.kind || ex.kind; }
    else x.passing.unshift(Object.assign({ id: "p" + (++uid), type: "doc", link: null, ctx: {} }, o));
    if (x.passing.length > 3) x.passing.length = 3;
    if (isPh) renderDesk(); else renderLane();
    if (!ex) { act("studio", `opened in the passing lane: <b>${o.title}</b>`, { un: !!o.un }); rec("studio", "opened passing widget" + (o.why ? " · " + o.why : ""), o.title, 0); }
  }
  function pinPassing(p) {
    const x = win(); x.passing = x.passing.filter((q) => q !== p);
    const w = Object.assign(p, { x: 0, y: nextY(), w: 6, h: 5 }); x.widgets.push(w); renderDesk();
    act("you", `pinned <b>${p.title}</b> · it's yours now; the agent won't move it`); rec("you", "pinned a passing widget", p.title, 0);
  }
  function dismissPassing(p) { const x = win(); x.passing = x.passing.filter((q) => q !== p); renderLane(); rec("you", "dismissed a passing widget", p.title, 0); }
  function fcaLaneDoc() {
    const cc = citer(), s = S.fca1; const d = h("div", null);
    d.innerHTML = `<b style="font-family:var(--f-disp)">${s.title}</b><div class="muted" style="font-size:11px">${s.outlet} · ${s.date} · FTS</div><div class="passage" style="margin:6px 0">${s.passage}</div><div class="eyebrow" style="margin-top:6px">Reg summary</div><ul class="obl"><li>Accountability stays with the firm and senior managers ${cc("fca1")}.</li>${evDay2 ? `<li>Authorisation follows function ${cc("fca2", "fca3")}.</li><li>Providers and platforms addressed ${cc("fca4")}.</li>` : ""}</ul>`;
    return d;
  }
  let evDay2 = true;

  /* ---------------------------------------------------------------- rendering */
  function renderHeader() {
    $("#wsBtn").textContent = ws().name;
    $("#bal").textContent = `${fmt(Studio.balance)} cr`; $("#balBtn").classList.toggle("low", Studio.balance < 500);
    document.querySelectorAll("[data-apprcnt]").forEach((b) => { b.textContent = approvals.length; b.hidden = !approvals.length; });
    $("#dialBtn").textContent = "Dial: " + dial;
    const nav = $("#wins"); nav.innerHTML = "";
    ws().windows.forEach((x, i) => nav.append(h("button", { role: "tab", "aria-selected": String(i === winIx), onclick: () => showWin(i), title: `Window ${x.n} (monitor ${x.n})` }, h("span", { class: "mon" }, String(x.n)), h("span", { class: "nm" }, x.name))));
    const nt = $("#newtab"); const other = ws().windows.length > 1 ? (winIx === 1 ? 0 : 1) : 0; nt.href = "#window-" + (other + 1); nt.textContent = `Open window ${other + 1} in a new tab ↗`;
  }
  function deskSpend() {
    const x = win();
    return h("button", { class: "dspend", title: "Desk spend today against its cap", onclick: openSpend }, `${x.name}: ${x.today}/${x.cap} cr today`, h("span", { class: "meter" }, h("i", { style: `width:${Math.min(100, (x.today / x.cap) * 100)}%` })));
  }
  function renderDeskbar() {
    const bar = $("#deskbar"), x = win(); bar.innerHTML = "";
    bar.append(h("span", { class: "dname" }, x.name));
    if (x.bound) bar.append(h("span", { class: "bound", title: "This desk is bound to a watch: default scope, findings, members, budget and record" }, "bound to " + x.bound));
    LK().forEach((g) => {
      if (wsKey === "retail" && g !== "V") return;
      const chip = h("span", { class: `lkchip lk-${g}${target === g ? " target" : ""}`, draggable: "true", title: `Drag onto a widget to link it to ${LINKS[g]}. Click to make it the Line's target.` }, h("span", { class: "sw" }, g), h("span", { class: "ctx" }, ctxLabel(g)));
      chip.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", g); e.dataTransfer.effectAllowed = "link"; });
      chip.onclick = () => { target = g; renderDeskbar(); renderDock(); };
      bar.append(chip);
    });
    bar.append(h("button", { class: "btn small addw", onclick: openPalette }, "+", h("span", { class: "t" }, " Add widget")), h("span", { class: "grow" }), chartSum(), deskSpend());
    const items = deskEl.querySelectorAll(".w").length;
    bar.append(h("span", { class: "pager" }, h("button", { class: "btn small ghost", "aria-label": "Previous widget", onclick: () => pageBy(-1) }, "‹"), h("span", { id: "pgn" }, `1 / ${items}`), h("button", { class: "btn small ghost", "aria-label": "Next widget", onclick: () => pageBy(1) }, "›")));
  }
  function pageBy(d) { const ws0 = [...deskEl.querySelectorAll(":scope > .w")]; const i = Math.round(deskEl.scrollLeft / Math.max(1, deskEl.clientWidth)); const t = ws0[Math.max(0, Math.min(ws0.length - 1, i + d))]; if (t) deskEl.scrollTo({ left: t.offsetLeft - 10, behavior: reduce ? "auto" : "smooth" }); }
  deskEl.addEventListener("scroll", () => { if (!isPh) return; const n = deskEl.querySelectorAll(":scope > .w").length, i = Math.round(deskEl.scrollLeft / Math.max(1, deskEl.clientWidth)); const p = $("#pgn"); if (p) p.textContent = `${Math.min(n, i + 1)} / ${n}`; });
  deskEl.addEventListener("dragover", (e) => { if ([...e.dataTransfer.types].includes("text/x-line")) e.preventDefault(); });
  deskEl.addEventListener("drop", (e) => {
    if (![...e.dataTransfer.types].includes("text/x-line")) return; e.preventDefault(); deskEl.classList.remove("linedrop");
    const r = deskEl.getBoundingClientRect(), cs = getComputedStyle(deskEl), gap = 8, colW = (deskEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - gap * 11) / 12, rowH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--rowh")) + gap;
    const x = Math.max(0, Math.min(6, Math.floor((e.clientX - r.left - parseFloat(cs.paddingLeft)) / (colW + gap)))), y = Math.max(0, Math.floor((e.clientY - r.top + deskEl.scrollTop - parseFloat(cs.paddingTop)) / rowH));
    lineAsWidget(x, y);
  });
  function renderDesk() {
    deskEl.innerHTML = "";
    const x = win();
    const list = isPh ? x.passing.map((p) => [p, true]).concat(x.widgets.filter((w) => w.type !== "line").map((w) => [w, false])) : x.widgets.map((w) => [w, false]);
    list.forEach(([w, p]) => deskEl.append(widgetEl(w, p)));
    renderLane(); renderDeskbar(); placeLog();
  }
  function renderLane() {
    laneEl.innerHTML = ""; const x = win();
    if (isPh) { laneEl.classList.remove("has"); return; }
    laneEl.classList.toggle("has", x.passing.length > 0);
    if (x.passing.length) { laneEl.append(h("div", { class: "lanehd" }, h("span", null, "Passing lane · the agent's"), h("span", null, dial === "Quiet" ? "proposes only" : "opens here"))); x.passing.forEach((p) => laneEl.append(widgetEl(p, true))); }
  }
  function placeLog() {
    const host = !isPh && app.querySelector(".linehost");
    lineCol.innerHTML = "";
    if (host) { const old = host.querySelector("form.cmd"); if (old) old.remove(); host.append(logEl, makeComposer(true)); lineCol.classList.remove("open"); }
    else {
      const open = isPh || expanded; lineCol.classList.toggle("open", open);
      if (open) {
        const seg = h("span", { class: "seg", role: "group", "aria-label": "Filter the Line" }, [["all", "All"], ["you", "You"], ["agents", "Agents"], ["un", "Unprompted"], ["acts", "Actions"]].map(([k, l]) => h("button", { "aria-pressed": String((logEl.dataset.f || "all") === k), onclick: () => { logEl.className = "log" + (k === "all" ? "" : " f-" + k); logEl.dataset.f = k; placeLog(); } }, l)));
        lineCol.append(h("div", { class: "lchead" }, h("b", null, "The Line"), h("span", { class: "muted lbl", style: "font-size:11.5px" }, "command line · thread · activity log"), seg), logEl);
      }
    }
    logEl.scrollTop = logEl.scrollHeight;
  }
  function makeComposer(inWidget) {
    const g = groups[target] ? target : "V";
    const tgt = h("button", { class: `tgt lk-${g}`, title: "The Line's target link group: what “show me X” changes" }, "→", h("span", { class: "sw" }, g), h("span", { class: "ctx" }, ctxLabel(g)));
    tgt.onclick = () => Studio.menu(tgt, LK().filter((k) => wsKey === "inst" || k === "V" || k === "M").map((k) => ({ label: `◆${k} ${LINKS[k]}`, hint: ctxLabel(k), fn: () => { target = k; renderDock(); renderDeskbar(); placeLog(); } })));
    const inp = h("input", { id: "lineInput", placeholder: isPh || inWidget ? "Ask, @agent, or a mnemonic…" : "Ask anything, address an agent (@chart, @reg, @pi, @guide), or type a mnemonic (ch coin 30d, n meta, why)…", "aria-label": "The Line: ask or command", autocomplete: "off" });
    return h("form", { class: "cmd" + (inWidget ? " inw" : ""), onsubmit: (e) => { e.preventDefault(); const v = inp.value; inp.value = ""; route(v); } }, h("span", { class: "prompt" }, "›"), inp, tgt, h("button", { class: "send", "aria-label": "Send" }, "↑"));
  }
  function lineAsWidget(x, y) {
    if (isPh || hasType("line")) return;
    const w = W("line", x != null ? x : 0, y != null ? y : nextY(), 6, 7, null); win().widgets.push(w);
    renderDesk(); renderDock();
    requestAnimationFrame(() => { const el = app.querySelector(`[data-wid="${w.id}"]`); if (el) { el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" }); if (!reduce) el.classList.add("flash"); } });
    act("you", `put <b>the Line</b> on this desk as a widget · window ${win().n} only; other windows keep their dock`); rec("you", "the Line as a widget on this window (other windows keep the dock)", "The Line", 0);
    const i = $("#lineInput"); if (i) i.focus({ preventScroll: true });
  }
  function lineToDock() {
    const x = win(); if (!x.widgets.some((w) => w.type === "line")) return;
    x.widgets = x.widgets.filter((w) => w.type !== "line"); expanded = true;
    renderDesk(); renderDock(); act("you", "put <b>the Line</b> back in the dock on this window"); rec("you", "the Line back to the dock", "The Line", 0);
  }
  function renderDock() {
    dock.innerHTML = "";
    if (!isPh && hasType("line")) {
      dock.classList.add("handle");
      const host = app.querySelector(".linehost"), oldF = host && host.querySelector("form.cmd");
      if (oldF) { const oi = oldF.querySelector("input"), v = oi.value, had = document.activeElement === oi, nf = makeComposer(true); oldF.replaceWith(nf); const ni = nf.querySelector("input"); ni.value = v; if (had) ni.focus({ preventScroll: true }); }
      dock.append(h("div", { class: "r1" }, h("span", { class: "hgrip", "aria-hidden": "true" }, "▬"), h("span", { class: "muted" }, `The Line is a widget on this window. Other windows keep their dock; it is one conversation.`), h("span", { class: "grow" }),
        h("button", { class: "btn small ghost", onclick: lineToDock, title: "Put the Line back in the dock on this window" }, "Back to the dock"), h("button", { class: "btn small ghost", onclick: openFloat, title: "Float the Line (hotkey `)" }, "Float `")));
      return;
    }
    dock.classList.remove("handle");
    const parts = h("span", { class: "parts" }, h("span", { class: "k" }, "On the line:"), ws().agents.map((a) => h("button", { title: `${AG[a].name} · ${AG[a].sub}. Click to address`, onclick: () => { inp.value = "@" + (a === "pi" ? "pi" : a) + " "; inp.focus(); } }, h("span", { class: "mark " + a }, AG[a].mark), h("span", { class: "nm" }, AG[a].name))));
    const hostOnDesk = false;
    const grip = h("span", { class: "dgrip", draggable: "true", title: "Drag the Line onto the desk to make it a widget", "aria-hidden": "true" }, "⠿");
    grip.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/x-line", "1"); e.dataTransfer.effectAllowed = "move"; deskEl.classList.add("linedrop"); });
    grip.addEventListener("dragend", () => deskEl.classList.remove("linedrop"));
    const post = h("span", { class: "row posture", style: "gap:4px;flex:none" }, grip,
      hostOnDesk ? null : h("button", { class: "btn small ghost", onclick: () => { expanded = !expanded; placeLog(); renderDock(); }, title: expanded ? "Dock the Line to one line" : "Expand the Line into a column" }, expanded ? "Dock" : "Expand"),
      h("button", { class: "btn small ghost", onclick: () => lineAsWidget(), title: "Make the Line a widget on this desk: movable, resizable, pinned like the rest (this window only)" }, "As widget"),
      h("button", { class: "btn small ghost", onclick: openFloat, title: "Float the Line (hotkey `)" }, "Float `"));
    const st = h("button", { class: "status", "data-status": "", onclick: openRecord, title: "Status line: open the run record" }, h("span", { class: "dot" }), h("span", { class: "txt" }, $(".ahead .status .txt").textContent));
    dock.append(h("div", { class: "r1" }, st, !expanded && !isPh && !hostOnDesk ? h("span", { class: "preview" }, lastLine) : null, parts, post));
    dock.append(makeComposer(false));
  }
  function renderAll() { renderHeader(); renderDesk(); renderDock(); }
  function showWin(i) {
    if (i === winIx || !ws().windows[i]) return; winIx = i;
    try { history.replaceState(null, "", "#window-" + (i + 1)); } catch (e) { /* sandboxed */ }
    renderAll();
  }

  /* phone posture follows the app's own width */
  new ResizeObserver(() => { const p = app.clientWidth <= 760; if (p !== isPh) { isPh = p; app.classList.toggle("ph", p); renderAll(); } }).observe(app);

  /* ---------------------------------------------------------------- floating Line */
  function renderFloatRecent() {
    if (floatEl.hidden) return; const r = $(".recent", floatEl); if (!r) return;
    r.innerHTML = ""; [...logEl.children].slice(-3).forEach((n) => r.append(h("div", null, (n.textContent || "").replace(/\s+/g, " ").trim())));
  }
  function openFloat() {
    floatEl.hidden = false; floatEl.innerHTML = "";
    const inp = h("input", { placeholder: "Ask, @agent, or a mnemonic… (Esc to close)", "aria-label": "Floating Line", autocomplete: "off" });
    floatEl.append(h("div", { class: "row", style: "justify-content:space-between" }, h("b", { style: "font-family:var(--f-disp)" }, "The Line · floating"), h("span", { class: "muted", style: "font-size:11.5px" }, "same session as the dock")),
      h("form", { class: "cmd", onsubmit: (e) => { e.preventDefault(); const v = inp.value; floatEl.hidden = true; route(v); } }, h("span", { class: "prompt" }, "›"), inp),
      h("div", { class: "chips" }, ["why", "n meta", "ch coin 30d", "w ukc", "@guide how do I link widgets?"].map((s) => h("button", { class: "chip ask", onclick: () => { floatEl.hidden = true; route(s); } }, s))),
      h("div", { class: "recent" }));
    renderFloatRecent(); inp.focus();
  }
  document.addEventListener("keydown", (e) => {
    const typing = e.target.closest && e.target.closest("input, textarea, select");
    if ((e.key === "`" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); floatEl.hidden ? openFloat() : (floatEl.hidden = true); }
    if (e.key === "Escape" && !floatEl.hidden) floatEl.hidden = true;
  });

  /* ---------------------------------------------------------------- sheets: spend, record, sources, workspace, dial, approvals */
  function openSpend() {
    const tot = Object.values(spend).reduce((a, b) => a + b, 0), mx = Math.max(10, ...Object.values(spend));
    Studio.sheet("Balance and spend", [
      h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "big num" }, `${fmt(Studio.balance)} cr`), h("span", { class: "muted" }, "one balance for every agent")),
      h("div", { class: "eyebrow" }, `Today by agent · ${tot} cr`), ...ws().agents.map((a) => h("div", { class: "spb" }, h("span", null, AG[a].name), h("div", { class: "meter" + (a === "pi" ? " web" : "") }, h("i", { style: `width:${((spend[a] || 0) / mx) * 100}%` })), h("span", { class: "num mono", style: "text-align:right" }, `${spend[a] || 0} cr`))),
      h("div", { class: "eyebrow" }, "Desks today against their caps"), ...ws().windows.map((x) => h("div", { class: "spb" }, h("span", null, x.name), h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (x.today / x.cap) * 100)}%` })), h("span", { class: "num mono", style: "text-align:right" }, `${x.today}/${x.cap}`))),
      h("div", { class: "eyebrow" }, "What an always-on desk costs"),
      h("dl", { class: "kv" }, h("dt", null, "Quiet day"), h("dd", null, "≈ 4 cr plus chart minutes: watch checks find nothing (0 cr), no notes; each chart 0.1 cr a minute while on screen (one chart through a 6-hour day ≈ 36 cr)"), h("dt", null, "Busy day"), h("dd", null, "≈ 25–40 cr: watch runs with news, Reg summaries, margin notes"), h("dt", null, "Charts"), h("dd", null, `${allWidgets().filter((x) => x.type === "chart").length} live of 8 per user · 0.1 cr a minute each while live on a screen (owner, 4 Dec); four charts cost four times one. Sleeping charts (desk not on a screen) stop their meter. Untouched for 8 hours, a chart pauses: no charge, no data. Daily chart cap ${chartCap} cr (your setting; default 100): at the cap every chart pauses. Data: FMP free tier today`), h("dt", null, "Rounding"), h("dd", null, "Chart minutes add up in tenths (shown on the desk bar); your balance moves in whole credits, rounding up once a day (under 1 cr)."), h("dt", null, "Daily chart cap"), h("dd", null, h("span", { class: "provtag" }, "limits provisional"), " ", h("button", { class: "btn small ghost", onclick: () => { Studio.closeSheet(); openChartCap(); } }, `${chartCap} cr · change`)), h("dt", null, "Presence cap"), h("dd", null, "30 cr a day for unprompted notes; then one “3 more things happened” line"), h("dt", null, "Workspace cap"), h("dd", null, wsKey === "inst" ? "220 cr a day, set by the approver; going over asks the approver" : "you set it; pay as you go")),
      h("p", { class: "muted", style: "font-size:12px;margin:0" }, "Credit figures are placeholders: the owner is revisiting prices. External agents (ChartIQ, RegEventAnalyzer) bill through Studio; HeyGen video bills your HeyGen account.")]);
  }
  function openRecord() {
    let f = "all";
    const listBox = h("div");
    const draw = () => {
      listBox.innerHTML = "";
      const rows = record.filter((r) => f === "all" || r.ag === f);
      listBox.append(h("ul", { class: "rec" }, rows.map((r) => h("li", null, h("span", { class: "t" }, r.t), h("span", { class: "w" }, h("b", null, AG[r.ag].name + " · "), r.what, r.widget || r.why || r.grant ? h("small", null, [r.widget, r.why, r.grant].filter(Boolean).join(" · ")) : null), h("span", { class: "c num" }, r.cr ? r.cr + " cr" : "")))));
    };
    const seg = h("span", { class: "seg" }, ["all", ...ws().agents, "you"].map((k) => h("button", { "aria-pressed": String(k === f), onclick: (e) => { f = k; seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); draw(); } }, k === "all" ? "All" : AG[k].name)));
    draw();
    Studio.sheet("Run record · " + ws().name, [h("p", { class: "muted", style: "margin:0;font-size:12.5px" }, "Every agent and every widget action the agent took (opened, linked, changed symbol, commented, handed off), with sources, credits, triggers and grants. Answers “what was on my screen at 11:42 and who put it there?”"),
      seg, listBox, h("div", { class: "row" }, h("button", { class: "btn", onclick: () => Studio.toast("Exported the workspace record (PDF + JSON) · mockup") }, "Export workspace record"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Exported this desk's record · mockup") }, "Export this desk"))]);
  }
  const PROV = { "ChartIQ": "The 8 hours count from your last touch of the chart (or since it opened: not yet decided); the daily chart cap's limits (lowest, highest per plan, org ceiling, day turning at midnight UTC) are not yet confirmed. In the pilot, charging is recorded only." };
  function openSource(s) {
    const d = SRC[s] || ["", "", ""], pv = d[3] || PROV[s];
    Studio.sheet("Source · " + s, [h("dl", { class: "kv" }, h("dt", null, "What it is"), h("dd", null, d[0]), h("dt", null, "Your permission"), h("dd", null, d[1]), h("dt", null, "May go to a model"), h("dd", null, d[2]), pv ? h("dt", null, h("span", { class: "provtag" }, d[3] ? "undecided" : "provisional")) : null, pv ? h("dd", null, pv) : null),
      h("p", { class: "muted", style: "margin:0;font-size:12.5px" }, "Permission is per user per data source, set by your org admin on team plans. The answer comes from the source's own server and Studio draws it; an app's frame never answers for itself. The scope chip and “What I used” list vendors, not just the FTS scope.")]);
  }
  $("#wsBtn").onclick = () => Studio.sheet("Workspace", [h("h3", { style: "margin:0;font-family:var(--f-disp)" }, ws().full), h("p", { class: "muted", style: "margin:0" }, ws().plan),
    h("dl", { class: "kv" }, h("dt", null, "Windows"), h("dd", null, ws().windows.map((x) => `${x.n} ${x.name}`).join(" · ")), h("dt", null, "Link groups"), h("dd", null, LK().filter((g) => wsKey === "inst" || g === "V" || g === "M").map((g) => `◆${g} ${ctxLabel(g)}`).join(" · ")), h("dt", null, "Agents"), h("dd", null, ws().agents.map((a) => AG[a].name).join(" · ")),
      h("dt", null, "Template"), h("dd", null, wsKey === "inst" ? "Published by your organisation: every analyst starts from it" : "Starter (default): Today, a chart, a watch, the Line")),
    h("div", { class: "row" }, h("button", { class: "btn", onclick: openRecord }, "Run record"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Workspace exported (layout + links + settings) · mockup") }, "Export workspace"))]);
  $("#dialBtn").onclick = (e) => Studio.menu(e.currentTarget, [["Quiet", "proposes only; no margin notes"], ["Helpful", "opens in the lane; ≤ 6 notes a desk a day"], ["Proactive", "+ re-links passing widgets, proposes desk changes"]].map(([k, hint]) => ({ label: k, hint, fn: () => { dial = k; renderHeader(); renderLane(); act("you", `set the autonomy dial to <b>${k}</b> · gates never relax at any setting`); rec("you", "autonomy dial: " + k, null, 0); } })));
  $("#balBtn").onclick = openSpend;
  $("#statusBtn").onclick = openRecord;
  $("#apprBtn").onclick = () => Studio.sheet("Approvals", [approvals.length ? h("div", { class: "appr" }, approvals.map((a) => h("button", { onclick: () => { Studio.closeSheet(); runApproval(a); } }, a.title, h("small", null, a.sub)))) : h("p", { class: "muted" }, "Nothing waiting on you."),
    h("p", { class: "muted", style: "font-size:12px;margin:0" }, "Cards are drawn by Studio, not the model. Sends always need the card's own button; the `ok` mnemonic never sends.")]);
  function runApproval(a) { approvals = approvals.filter((x) => x !== a); refreshLive(); a.run(); }

  /* ---------------------------------------------------------------- answers and agents */
  const focusW = () => allWidgets().find((w) => w.id === focusId);
  function chartW() { const f = focusW(); if (f && f.type === "chart") return f; return win().widgets.find((w) => w.type === "chart") || findW("chart", true); }
  async function whyMove(w) {
    w = w || chartW(); if (!w) return say("studio", [h("p", { style: "margin:0" }, "There's no chart on this workspace. Ask for one: “chart COIN with news”.")]);
    const c = ctxOf(w), sym = c.symbol || "COIN", I = symInfo(sym), data = sliceWin(sym, c.window || "30d");
    let a, b;
    if (w.sel) { a = w.sel.a; b = w.sel.b; }
    else { let bi = 1, mxv = -1; for (let i = 1; i < data.length; i++) { const r = Math.abs(data[i].c / data[i - 1].c - 1); if (r > mxv) { mxv = r; bi = i; } } a = Math.max(0, bi - 1); b = Math.min(data.length - 1, bi + 1); w.sel = { a, b }; refreshWidget(w); }
    const p0 = a > 0 ? data[a - 1].c : data[a].o, p1 = data[b].c, pct = (p1 / p0 - 1) * 100;
    const inRange = I.markers.filter(([k]) => { const i = data.findIndex((d) => d.k === k); return i >= a && i <= b; });
    const spk = T.speaker; T.speaker = "chart";
    const prog = T.progress(`Chart · reading ${sym} ${dlab(data[a].d)}–${dlab(data[b].d)} and FTS news in that window`); await wait(700); prog.done("Answered · 4 cr: 1 cr chart read + 3 cr Studio's explanation"); charge("chart", 1, winIx); charge("studio", 3, winIx); w.reads = (w.reads || 0) + 1; refreshMeter(w);
    const cc = citer();
    const html = `<p>${sym} ${pct >= 0 ? "rose" : "fell"} <b class="num">${Math.abs(pct).toFixed(1)}%</b> from ${dlab(data[a].d)} to ${dlab(data[b].d)} (prices invented for the mockup).</p>` +
      (inRange.length ? `<p>FTS items in that window:</p><ul>${inRange.map(([k, id, names]) => `<li>${dlab(new Date(k + "T12:00:00"))}: ${S[id].summary} ${cc(id)}${names ? "" : " <span class='muted'>(related, doesn't name " + I.entity + ")</span>"}</li>`).join("")}</ul><p>These line up in time with the move. No FTS source says they caused it, so I won't.</p>`
        : `<p>No FTS items on ${I.name} in that window, so I won't give a reason. Widen the window or ask Studio to search wider.</p>`);
    await sayStream("chart", html);
    say("chart", [h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Do next"), inRange.length ? h("button", { class: "chip act", onclick: () => { if (w.link) setCtx(w.link, { article: inRange[inRange.length - 1][1] }, "chart"); } }, `Show on ◆${w.link || "—"}`) : null,
      h("button", { class: "chip ask", onclick: () => route("@reg is any of this regulatory?") }, "Ask Reg: is any of this regulatory?"), h("button", { class: "chip ask", onclick: () => route(`@studio analysis of ${I.entity} this month`) }, "Ask Studio for analysis")),
      h("div", { class: "receipt num" }, h("span", null, `${inRange.length} FTS sources · 4 cr (Chart) · balance ${fmt(Studio.balance)}`), h("button", { onclick: openRecord }, "Run record ›"))]);
    rec("chart", `why did it move? ${sym} ${dlab(data[a].d)}–${dlab(data[b].d)} · 1 cr chart read + 3 cr explanation`, "Chart", 4);
    T.speaker = spk;
  }
  async function chartSym(word, days) {
    const sym = NAMES[word.toLowerCase()] || word.toUpperCase();
    if (!win().widgets.some((w) => w.type === "chart") && !isPh) addWidget("chart", { by: "studio", link: target === "R" ? "R" : "V", w: 8, h: 5 });
    const g = win().widgets.find((w) => w.type === "chart" && w.link) ? win().widgets.find((w) => w.type === "chart" && w.link).link : target;
    const patch = { symbol: sym }; if (days) patch.window = WINN[days + "d"] ? days + "d" : (+days <= 7 ? "7d" : +days <= 30 ? "30d" : "90d");
    setCtx(g, patch, "studio");
    const I = symInfo(sym), mk = I.markers.length;
    say("studio", [h("p", { style: "margin:0" }, mk ? `◆${g} is on ${sym}. ${mk} FTS news marker${mk > 1 ? "s" : ""} in the data I have; click one, or select a range and ask why.` : `◆${g} is on ${sym}. No FTS items for ${I.name} in this mockup's sample, so the chart has no markers and I won't invent any.`)]);
    proposeMnemonic(`ch ${sym.toLowerCase()} ${patch.window || "30d"}`, `chart ${sym}`);
  }
  let mnemoCount = 0;
  function proposeMnemonic(m, what) {
    mnemoCount++; if (mnemoCount !== 2) return;
    const b = h("div", { class: "note prop" }, h("span", null, `Type `, h("code", null, m), ` next time for ${what}. Save it to House notes › Mnemonics?`), h("button", { class: "btn small", onclick: () => { b.replaceWith(h("p", { class: "donechip", style: "margin:0" }, "✓ Saved to House notes › Mnemonics")); rec("you", "saved mnemonic " + m, null, 0); } }, "Save"), h("button", { class: "btn small ghost", onclick: () => b.remove() }, "No"));
    say("studio", [b]);
  }
  async function newsOn(word) {
    const sym = NAMES[word.toLowerCase()];
    if (sym) { setCtx(target === "T" ? "V" : target, { symbol: sym }, "studio"); }
    else if (/fca|sec/i.test(word) && wsKey === "inst") setCtx("T", { entity: word.toUpperCase() }, "studio");
    const ent = sym ? symInfo(sym).entity : word.toUpperCase(), ids = NEWS[ent] || [];
    const prog = T.progress(`Searching FTS news on ${ent} · 7 days · keyword + semantic`); await wait(600); prog.done(`${ids.length} items · 2 cr`); charge("studio", 2, winIx);
    const cc = citer();
    if (!ids.length) return sayHTML("studio", `<p>No FTS items on ${word} in this mockup's sample. In the product I'd search FTS; if there were none I'd say so and offer to widen, never fill the gap.</p>`);
    await sayStream("studio", `<p>${ids.length} FTS items; the news widget on the group follows. Top three:</p><ul>${ids.slice(0, 3).map((id) => `<li>${S[id].summary} ${cc(id)}</li>`).join("")}</ul>`);
    proposeMnemonic(`n ${word.toLowerCase()}`, `news on ${word}, 7 days`);
  }
  async function screen(q) {
    let sw = win().widgets.find((w) => w.type === "screener");
    if (!sw) { if (wsKey === "inst" && winIx !== 0) showWin(0); sw = win().widgets.find((w) => w.type === "screener") || addWidget("screener", { by: "studio", link: "R" }); }
    const prog = T.progress("Screening · FTS entity coverage × listed UK banks · 30 days"); await wait(800); prog.done("5 rows · 6 cr"); charge("studio", 6, winIx);
    if (sw.link) setCtx(sw.link, { scope: "UK banks · consumer duty" }, "studio", { quiet: true });
    say("studio", [h("p", { style: "margin:0" }, "Screener updated: 5 names with consumer-duty coverage in 30 days, Lloyds most covered. Rows are invented for the mockup. Pick a row to send its symbol to ◆" + (sw.link || "—") + ".")]);
    rec("studio", "screener: " + (q || "UK banks · consumer duty"), "Screener", 6);
  }
  async function alertCard(q) {
    const sym = (Object.keys(NAMES).find((k) => q.toLowerCase().includes(k)) && NAMES[Object.keys(NAMES).find((k) => q.toLowerCase().includes(k))]) || groups.V.symbol || "COIN";
    const r = await T.costCard({ eyebrow: "New alert · waiting on you", title: `${sym} moves 5% or more on a day with FTS news on ${symInfo(sym).name}`, lo: 0, hi: 2, per: "per trigger · the check itself is free",
      rows: [["Checks", "price every 15 min (delayed) · FTS count for the name"], ["Tells you", "a margin note on the chart + push; silent otherwise"], ["Monthly cap", "40 cr"]], go: "Start alert" });
    if (r !== "run") return say("studio", [h("p", { class: "denied", style: "margin:0" }, "No alert created. Nothing spent.")]);
    rec("studio", `alert set: ${sym} ±5% with news`, "Alerts", 0, null, "Once");
    say("studio", [h("p", { class: "donechip", style: "margin:0" }, `✓ Alert on ${sym}. Silent until both things happen. It shows in Alerts and in the record.`)]);
  }
  async function share() {
    const g = await T.approval({ action: `Share the desk “${win().name}” with the Compliance team (inside your organisation)`, rows: [["People", "6 members of the Compliance team (invented)"], ["Role", "viewer · approver stays you"], ["Includes", "layout, links, bound watch, record from today"], ["Cost", "0 cr"]], grants: ["Share once"] });
    if (g === "Deny") return say("studio", [h("p", { class: "denied", style: "margin:0" }, "Not shared.")]);
    rec("you", `shared desk ${win().name} with Compliance team`, null, 0, null, g);
    say("studio", [h("p", { class: "donechip", style: "margin:0" }, "✓ Shared inside the organisation. Public links stay off; sharing outside the org always asks.")]);
  }
  async function regAsk(q) {
    const spk = T.speaker; T.speaker = "reg"; const cc = citer();
    const prog = T.progress("Reg · checking regulatory events for the context"); await wait(700); prog.done("Answered · 3 cr"); charge("reg", 3, winIx);
    if (/lloyds|exposed|what does this mean|firms/i.test(q)) await sayStream("reg", `<p>For firms using AI agents: accountability stays with the firm and its senior managers ${cc("fca1")}; agents that pay, broker credit, promote or advise may need authorisation ${cc("fca2", "fca3")}. No FTS source in this set names Lloyds, so I won't say how it is affected.</p>`);
    else await sayStream("reg", `<p>Two items in the window are regulatory: the SEC's enforcement roundup, "back to basics" ${cc("ml1")}, and the SEC's civil suit over fake crypto platforms ${cc("sec1")}. Neither names Coinbase. No regulatory event in FTS names Coinbase in this window.</p>`);
    rec("reg", "regulatory check: " + q.slice(0, 60), null, 3);
    T.speaker = spk;
  }
  async function piAsk(q) {
    if (wsKey === "retail") return say("studio", [h("p", { style: "margin:0" }, "PowerIntell isn't on this workspace. Add it from the palette if your plan includes it; its answers are open web, not FTS.")]);
    const spk = T.speaker; T.speaker = "pi";
    const prog = T.progress("PowerIntell · open web (not FTS)"); await wait(600); prog.done("Answered · 0 cr in the mockup");
    say("pi", [h("div", { class: "card", style: "border-style:dashed;border-color:var(--notfts)" }, h("div", { class: "eyebrow", style: "color:var(--notfts)" }, "From the open web · not FTS sources"), h("p", { style: "margin:0;color:var(--notfts)" }, `Open-web results for “${q.replace(/^what is being said about /i, "").replace(/\?$/, "")}” would appear here in grey, with grey chips and no FTS ids. They never join FTS answers.`), h("p", { class: "muted", style: "margin:0;font-size:12px" }, "Mockup: no open-web call was made."))]);
    rec("pi", "open-web question (labelled not FTS)", null, 0);
    T.speaker = spk;
  }
  function guideAsk(q) {
    const l = q.toLowerCase();
    const txt = /link/.test(l) ? "Drag a colour chip from the desk bar onto a widget, or click the small square at a widget's top-left and pick a colour. Widgets in one colour follow each other; the rest stay put. You can also just ask: “link the chart, news and entity”."
      : /mnemonic|short/.test(l) ? "Studio offers a short form after you've asked for the same thing a few times. Accepted ones live in House notes › Mnemonics."
        : /pin|lane|passing/.test(l) ? "The right-hand lane is the agent's. It opens things there when they happen. Pin keeps one (it becomes yours, and the agent won't move it); Dismiss lets it go."
          : "The Line is your command line and conversation. Ask in plain words, address an agent with @, or open the palette with + Add widget. Press ` anywhere to float the Line.";
    say("guide", [h("p", { style: "margin:0" }, txt), h("p", { class: "muted", style: "margin:0;font-size:12px" }, "Guide is Waypoint's agent: help on the terminal itself. Tips fade after your first week.")]);
    rec("guide", "help: " + q.slice(0, 50), null, 0);
  }
  async function linkByAsking(q) {
    const l = q.toLowerCase();
    const map = { chart: "chart", news: "news", entity: "entity", screener: "screener", powerintell: "pi", "power intell": "pi", regevent: "rea", "reg event": "rea", rea: "rea", calendar: "regcal", article: "article", watch: "watch", today: "today" };
    const types = [...new Set(Object.keys(map).filter((k) => l.includes(k)).map((k) => map[k]))];
    let ws0 = []; types.forEach((t) => { const w = win().widgets.find((x) => x.type === t) || allWidgets().find((x) => x.type === t); if (w) ws0.push(w); });
    if (!ws0.length) return say("studio", [h("p", { style: "margin:0" }, "Which widgets? Name them: “link the chart, news and entity”.")]);
    let g = /violet|\bv\b/.test(l) ? "V" : /teal|\bt\b/.test(l) ? "T" : /rose|\br\b/.test(l) ? "R" : (ws0.find((w) => w.link) || {}).link || target;
    if (ws0.some((w) => !win().widgets.includes(w))) { const i = ws().windows.findIndex((x) => x.widgets.includes(ws0[0])); if (i >= 0) showWin(i); }
    ws0.forEach((w) => setLink(w, g, "studio"));
    say("studio", [h("p", { style: "margin:0" }, `Linked ${ws0.map((w) => TYPES[w.type].title).join(", ")} on ◆${g} (${LINKS[g]}). ` + (ws0.some((w) => followInfo(w)) ? "One of them can't follow every key; it says so on its own strip." : "They now follow each other."))]);
  }
  function addByAsking(q) {
    const l = q.toLowerCase();
    const pick = [["screener", "screener"], ["calendar", "regcal"], ["news", "news"], ["chart", "chart"], ["entity", "entity"], ["article", "article"], ["today", "today"], ["watch", "watch"], ["powerintell", "pi"], ["regevent", "rea"], ["tveyes", "tv"], ["broadcast", "tv"], ["record", "record"], ["approvals", "approvals"], ["spend", "spend"], ["guide", "guide"], ["house research", "client"], ["client", "client"], ["research notes", "client"]].find(([k]) => l.includes(k));
    if (!pick) return say("studio", [h("p", { style: "margin:0" }, "I can add: chart, news, entity, screener, calendar, article, today, watch, PowerIntell, RegEventAnalyzer, record, approvals, spend, guide.")]);
    const nextTo = /next to/.test(l) && win().widgets.find((w) => w.type === "chart");
    const w = addWidget(pick[1], { by: "studio" });
    if (w) say("studio", [h("p", { style: "margin:0" }, `Added ${TYPES[w.type].title}${w.link ? ` on ◆${w.link}, because it follows ${TYPES[w.type].follows.includes("regulation") ? "regulation" : "the name"}` : ""}. ${nextTo ? "The space next to the chart is taken by pinned widgets, and I don't move those unless you ask, so it's below. Drag it by its title bar to where you want it." : "It's pinned: you asked for it, so it's yours."}`)]);
  }
  async function buildDesk(q) {
    const plan = [["screener", 0, 0, 6, 4, "R"], ["entity", 6, 0, 3, 4, "R"], ["news", 9, 0, 3, 4, "R"], ["regcal", 0, 4, 6, 4, "T"], ["chart", 6, 4, 6, 4, "R"]];
    const mg = h("div", { class: "minigrid" }); plan.forEach(([t, x, y, w, hh, g]) => { const s = h("span", { class: "lk-" + g, title: TYPES[t].title }, TYPES[t].title); s.style.gridArea = `${y + 1} / ${x + 1} / span ${hh} / span ${w}`; mg.append(s); });
    const keep = h("button", { class: "btn commit" }, "Keep this desk"), no = h("button", { class: "btn ghost" }, "Not now");
    const card = h("div", { class: "card need" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Proposed desk · a preview until you keep it"), h("span", { class: "drawn" }, "Drawn by Studio")), h("h3", null, "UK bank conduct"), mg,
      h("dl", { class: "kv" }, h("dt", null, "Links"), h("dd", null, "◆R a bank picked in the screener drives entity, news and chart · ◆T regulation"), h("dt", null, "Binds"), h("dd", null, "a new watch “UK banks · conduct” (daily 07:00, silent unless new, cap 80 cr/month)"), h("dt", null, "Always-on cost"), h("dd", null, "≈ 3 cr a quiet day · 15–25 busy")),
      h("div", { class: "grants" }, keep, no));
    say("studio", [h("p", { style: "margin:0" }, "Here's a desk for UK bank conduct. It's a preview: nothing is created until you keep it, and after that it changes only when you change it."), card]);
    const r = await new Promise((res) => { keep.onclick = () => res(true); no.onclick = () => res(false); });
    card.classList.remove("need"); card.querySelectorAll(".grants button").forEach((b) => (b.disabled = true));
    if (!r) { card.querySelector(".eyebrow").textContent = "Not kept · nothing created"; return; }
    card.querySelector(".eyebrow").textContent = "Kept · it's your desk now";
    if (wsKey !== "inst") { switchWS("inst"); }
    const n = ws().windows.length + 1;
    ws().windows.push({ n, name: "UK bank conduct", bound: "UK banks · conduct", cap: 80, today: 0, passing: [], widgets: plan.map(([t, x, y, w, hh, g]) => W(t, x, y, w, hh, g)) });
    groups.R.symbol = groups.R.symbol || "LLOY";
    rec("you", "kept proposed desk “UK bank conduct” · new watch created", null, 0, null, "Once");
    showWin(n - 1);
    act("studio", `opened window ${n} <b>UK bank conduct</b> · watch “UK banks · conduct” starts tomorrow 07:00`);
  }
  async function noModel() {
    let cw = allWidgets().find((w) => w.type === "client");
    if (!cw) { if (wsKey === "inst" && winIx !== 0) showWin(0); cw = addWidget("client", { by: "you", link: "V", w: 4, h: 3 }); }
    await wait(300);
    you("What do my house research notes say about " + symInfo(groups.V.symbol || "COIN").name + "?");
    say("studio", [h("p", { style: "margin:0" }, "I can see your House research notes widget is open on ◆V, but its source is marked “not sent to models”, so I can't read or quote it. I can answer from FTS news instead."), h("div", { class: "chips" }, h("button", { class: "chip ask", onclick: () => route("news on " + (symInfo(groups.V.symbol || "COIN").entity)) }, "Answer from FTS news"), h("button", { class: "chip", onclick: () => openSource("Client feed") }, "Why can't you read it?"))]);
    rec("studio", "declined to read a no-model source", "House research notes", 0);
  }
  function noAdvice() {
    say("studio", [h("p", { style: "margin:0" }, "I don't recommend trades, rank buys or give price targets, for anyone. I can show what FTS covered, what the chart did and what regulators said, with sources."), h("div", { class: "chips" }, h("button", { class: "chip ask", onclick: () => whyMove() }, "Why did it move?"), h("button", { class: "chip ask", onclick: () => route("news on " + (groups.V.entity || "Coinbase")) }, "News on it"))]);
    rec("studio", "declined a trade recommendation", null, 0);
  }

  /* ---------------------------------------------------------------- the router */
  async function route(raw, o) {
    o = o || {};
    let q = (raw || "").trim(); if (!q) return;
    if (!isPh && !hasType("line") && !expanded) { expanded = true; placeLog(); renderDock(); }
    if (!o.silent) { you(q); bus.send("line", { who: "you", text: q }); }
    let ag = null; const m = q.match(/^@(\w+)\s*(.*)$/);
    if (m && ADDR[m[1].toLowerCase()]) { ag = ADDR[m[1].toLowerCase()]; q = m[2] || ""; }
    const l = q.toLowerCase(); let mm;
    if (ag === "reg") return regAsk(q);
    if (ag === "pi") return piAsk(q);
    if (ag === "guide") return guideAsk(q);
    if (ag === "chart" || (!ag && focusW() && focusW().type === "chart" && /\b(rsi|average|study|studies|compare|ma\b|moving)/.test(l))) {
      const cw = chartW(); if (/average|ma\b|moving|study|rsi/.test(l) && cw) { cw.ma = true; refreshWidget(cw); say("chart", [h("p", { style: "margin:0" }, /rsi/.test(l) ? "RSI opens as a lower panel in the product; the stand-in draws a 10-day moving average instead." : "Added a 10-day moving average to the chart.")]); rec("chart", "add_study MA(10)", "Chart", 0); return; }
      if (/why/.test(l) || !l) return whyMove();
    }
    if (/^ok$/.test(l)) { const a = approvals[0]; if (a) return runApproval(a); return say("studio", [h("p", { style: "margin:0" }, "Nothing waiting on you.")]); }
    if (/^no$/.test(l)) return say("studio", [h("p", { style: "margin:0" }, "Noted. Nothing changed.")]);
    if (/\b(should i|buy|sell|price target|go long|short it)\b/.test(l)) return noAdvice();
    if (/^why\b|why did|why .*(move|rise|fall|drop|jump)/.test(l)) {
      if (!ag && !(focusW() && focusW().type === "chart")) { handoff("studio", "chart", "explain_move on the chart in view", `symbol ${groups.V.symbol}, window ${groups.V.window}`, "House notes"); await wait(300); }
      return whyMove();
    }
    if ((mm = l.match(/^n\s+([a-z]+)/)) || (mm = l.match(/news (?:on|about|for)\s+([a-z]+)/))) return newsOn(mm[1]);
    if (/^w\s+ukc|uk conduct watch/.test(l)) { if (wsKey === "inst") showWin(1); return say("studio", [h("p", { style: "margin:0" }, "UK Conduct watch is on window 2: 3 new this morning, checked 06:55, 5 cr.")]); }
    if (/^scr\b|screen|screener/.test(l) && !/^(add|put|open)/.test(l)) return screen(q.replace(/^scr\s*|^screen\s*/i, ""));
    if (/^al\b|alert|tell me if|notify me if/.test(l)) return alertCard(q);
    if (/^unlink\b/.test(l)) { const w = allWidgets().find((x) => l.includes(TYPES[x.type].title.toLowerCase())); if (w) return setLink(w, null, "studio"); }
    if (/^lk\b|^link\b/.test(l)) return linkByAsking(l.replace(/^lk\b/, "link").replace(/\bent\b/, "entity"));
    if (/technical[- ]analysis|\bta desk\b/.test(l)) return taDesk(q);
    if (/build me a desk|desk for|new desk/.test(l)) return buildDesk(q);
    if (/^(add|put|open|give me)\b/.test(l) && /(screener|calendar|news|chart|entity|article|today|watch|powerintell|regevent|record|approvals|spend|guide|house research|client|research notes)/.test(l)) return addByAsking(q);
    if ((mm = l.match(/^ch\s+([a-z.]+)(?:\s+(\d+)d)?/)) || (mm = l.match(/^(?:chart|show me|switch to|on violet,? show me)\s+([a-z.]+)(?:.*?(\d+)\s*(?:d\b|days))?/))) return chartSym(mm[1], mm[2]);
    if (/house research|research notes|client feed/.test(l)) return noModel();
    if (/research|since 20\d\d|evolv|who'?s next|deep dive/.test(l)) { T.speaker = "studio"; return T.researchPlan(q); }
    if (/^share|share (this|the) desk/.test(l)) return share();
    if (/mk nl|newsletter|draft a note|note to (the )?compliance/.test(l)) { T.speaker = "studio"; return evNote ? eventNote() : T.newsletter(); }
    if (/video/.test(l)) { T.speaker = "studio"; return T.video(); }
    if (/audio|podcast|aloud|listen/.test(l)) { T.speaker = "studio"; return T.audio(); }
    if (/brief/.test(l)) { act("studio", `added <b>${win().name}</b> to tomorrow's 07:00 brief · no cost now`); rec("studio", `desk ${win().name} added to the morning brief`, null, 0); return say("studio", [h("p", { class: "donechip", style: "margin:0" }, `✓ ${win().name} joins your 07:00 brief from tomorrow, with its sources. No cost now; it's part of the brief's run.`)]); }
    if (/^watch|keep an eye|watch this/.test(l)) { T.speaker = "studio"; return T.watchCard({ topic: /pra|dear ceo/.test(l) ? "PRA Dear CEO letters and supervisory statements" : undefined }); }
    if (/spend|credits|cost|balance/.test(l)) { openSpend(); const tot = Object.values(spend).reduce((a, b) => a + b, 0); return sayHTML("studio", `<p>Today: <b class="num">${tot} cr</b> across ${ws().agents.map((a) => `${AG[a].name} ${spend[a] || 0}`).join(" · ")}. Balance <b class="num">${fmt(Studio.balance)} cr</b>.</p>`); }
    if (/how do i|how to|help|what is the line/.test(l)) return guideAsk(q);
    if (/exposed|what does this mean/.test(l)) { handoff("studio", "reg", "impact of the FCA agentic AI statement for firms on ◆T", "article fca1 · scope UK Conduct · window 30d", "House notes"); return regAsk(q); }
    if (/consumer duty|in my|uk conduct/.test(l)) { T.speaker = "studio"; return T.answer("scope"); }
    if (/fca|agentic|ai agent/.test(l)) { T.speaker = "studio"; return T.answer("fca"); }
    if (/analysis of|analyse|analyze/.test(l)) { T.speaker = "studio"; return T.answer("analysis"); }
    say("studio", [h("p", { style: "margin:0" }, "This mockup scripts a set of requests, so I can't do that one here. In the product I'd answer from FTS with sources, or say none were found."),
      h("div", { class: "chips" }, ["chart META with news, 30 days", "why did COIN move?", "news on Coinbase", "screen UK banks on consumer duty", "link the chart, news and entity", "@reg what does this mean for Lloyds?", "build me a desk for UK bank conduct"].map((s) => h("button", { class: "chip ask", onclick: () => route(s) }, s)))]);
  }

  /* ---------------------------------------------------------------- morning state and scenes */
  function notesMorning() {
    const cw = allWidgets().find((w) => w.type === "chart" && w.link === "V");
    if (cw) notes[cw.id] = { ag: "studio", html: `The 24 Nov rise lines up with one FTS item naming Coinbase: a court dismissed the TerraUSD class action ${citer()("cb1")}. FTS can't say it caused the move.`, trigger: "Trigger: COIN closed +6.4% on 24 Nov, beyond its usual daily range (about ±2.6%), and an FTS item names Coinbase that day. The check is free; the model wrote one line (1 cr). Price move invented for the mockup." };
  }
  const MORNING = [
    { t: "06:55", ag: "studio", d: 1, cr: 5, inst: 1, txt: "UK Conduct watch: FTS count since yesterday 07:00 = 3 → model run → <b>3 findings</b>", rec: "UK Conduct watch check · 3 new" },
    { t: "06:55", ag: "studio", d: 0, cr: 4, txt: "Crypto custody watch: <b>2 new</b> (SEC Colorado case: 5 copies collapsed to 1)", rec: "Crypto custody watch check · 2 new" },
    { t: "06:55", ag: "studio", d: 0, cr: 0, inst: 1, txt: "Regional banks CRE watch: 0 new → no model call · 0 cr", rec: "Regional banks CRE check · quiet" },
    { t: "06:57", ag: "studio", d: 1, cr: 9, txt: "Morning brief written · 5 items, cited", rec: "Morning brief" },
    { t: "06:58", ag: "studio", d: 0, cr: 2, txt: "FTS news markers for COIN and META, 30 days (markers are Phase 2; the charts' meters run only in use)", rec: "news markers: COIN, META" },
    { t: "06:58", ag: "reg", d: 1, cr: 9, inst: 1, txt: "FCA “Our approach to agentic AI” (24 Nov): obligation summary drafted", rec: "obligation summary: FCA agentic AI statement" },
    { t: "06:59", ag: "studio", d: 1, cr: 0, inst: 1, txt: "opened in the passing lane on UK Conduct: <b>FCA statement + Reg summary</b> · why: new on your UK Conduct watch", rec: "opened passing widget · new on UK Conduct watch", lane: 1 },
    { t: "06:59", ag: "studio", d: 1, cr: 6, inst: 1, txt: "drafted <b>UK Conduct Weekly</b> for your approval · 42 recipients", rec: "newsletter draft: UK Conduct Weekly" },
    { t: "07:00", ag: "studio", d: 0, cr: 1, txt: "margin note on <b>Chart COIN</b> · move lines up with an FTS item", rec: "margin note · Chart COIN (trigger: move + named item)", note: 1 }
  ];
  function setApprovals() {
    approvals = wsKey === "inst" ? [
      { title: "UK Conduct Weekly · 42 recipients", sub: "Newsletter draft ready since 06:59 · send needs you", run: () => { T.speaker = "studio"; T.nlSend(); } },
      { title: "Research plan: crypto custody since 2024", sub: "≈ 110–160 cr · proposed by Studio", run: () => { T.speaker = "studio"; T.researchPlan("How has enforcement against crypto custodians evolved since 2024, and who's next?"); } }
    ] : [{ title: "Research plan: crypto custody since 2024", sub: "≈ 110–160 cr · proposed by Studio", run: () => { T.speaker = "studio"; T.researchPlan("How has enforcement against crypto custodians evolved since 2024, and who's next?"); } }];
  }
  function morningMessage() {
    const inst = wsKey === "inst";
    const tot = Object.values(spend).reduce((a, b) => a + b, 0);
    const b = h("div", { class: "answer" });
    b.innerHTML = inst ? `<p>Morning. 3 new on UK Conduct, 2 on crypto custody, Regional banks CRE quiet (it cost nothing). The FCA statement is in your lane on window 2 with Reg's summary. UK Conduct Weekly is drafted for your approval. Overnight ${tot} cr: ${ws().agents.filter((a) => spend[a]).map((a) => `${AG[a].name} ${spend[a]}`).join(" · ")}. Nothing sent; nothing pinned moved.</p>`
      : `<p>Morning. 2 new on your crypto custody watch, and your brief is on the left. COIN's 24 Nov rise lines up with one FTS item; the note is under the chart. Overnight ${tot} cr. Nothing pinned moved.</p>`;
    say("studio", [b, h("div", { class: "chips" }, inst ? h("button", { class: "chip act", onclick: () => showWin(1) }, "Open window 2") : null, inst ? h("button", { class: "chip act", onclick: () => runApproval(approvals[0]) }, "Review the Weekly") : null, h("button", { class: "chip ask", onclick: () => route("why did COIN move?") }, "Why did COIN move?"), h("button", { class: "chip ask", onclick: () => route("@guide how do I link widgets?") }, "How do I link widgets?"))], { un: true });
  }
  async function runMorning(animated, tok) {
    const inst = wsKey === "inst";
    divider(inst ? "Wed 25 Nov 2026 · before you sat down" : "Wed 25 Nov 2026 · overnight");
    for (const s of MORNING) {
      if (s.inst && !inst) continue;
      if (tok != null && tok !== sceneTok) return;
      clock = s.t;
      const cr = !inst && s.ag === "chart" ? 1 : s.cr;
      const txt = !inst && s.ag === "chart" ? "COIN warmed · FTS news markers for 30 days" : s.txt;
      act(s.ag, txt + (cr ? ` · ${cr} cr` : ""), { un: true });
      rec(s.ag, s.rec, null, cr, "scheduled · " + s.t);
      charge(s.ag, cr, inst ? s.d : 0);
      if (s.lane) ws().windows[1].passing = [{ id: "pfca", type: "doc", kind: "fca", title: "FCA statement + Reg summary", why: "new on your UK Conduct watch", link: null, ctx: {} }];
      if (s.note) { notesMorning(); const cw = allWidgets().find((w) => w.type === "chart" && w.link === "V"); if (cw) refreshWidget(cw, true); }
      if (animated) { renderLane(); await wait(520); }
    }
    clock = "07:00";
    const tot0 = Object.values(spend).reduce((x, y) => x + y, 0);
    Studio.status(inst ? `07:00 · 3 watches checked, 2 had news · overnight ${tot0} cr` : `07:00 · brief ready · 1 watch had news · overnight ${tot0} cr`, false);
    morningMessage();
    clock = null;
  }
  function resetAll(keepWS, fromScene) {
    if (!fromScene) sceneTok++;
    evNote = false; evDay2 = true;
    WSS = makeWS(); if (!keepWS) wsKey = wsKey || "inst";
    groups = G0(); target = "V"; notes = {}; record = []; spend = {}; focusId = null; clock = null; mnemoCount = 0;
    Studio.balance = 2400; Studio.listeners = []; Studio.on(() => refreshLive());
    T.nlShort = false; T.nlSec = false; T.busy = false; T.speaker = null;
    logEl.innerHTML = ""; logEl.className = "log"; logEl.dataset.f = "all";
    const hw = location.hash.match(/^#window-(\d)$/); winIx = hw && wsKey === "inst" ? Math.min(+hw[1] - 1, ws().windows.length - 1) : 0;
    setApprovals();
    renderAll();
  }
  function switchWS(k) {
    if (k === wsKey && WSS) return;
    wsKey = k; document.querySelectorAll("[data-ws]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ws === k)));
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* sandboxed */ }
    resetAll(true); runMorning(false);
    renderAll();
  }

  async function typeInto(text, tok) {
    const inp = $("#lineInput"); if (!inp) return route(text);
    inp.focus({ preventScroll: true }); inp.value = "";
    if (!reduce) for (let i = 0; i < text.length; i += 2) { if (tok !== sceneTok) return; inp.value = text.slice(0, i + 2); await wait(16); }
    inp.value = ""; if (tok !== sceneTok) return;
    return route(text);
  }
  function waitClick(btn, hintText) {
    btn.classList.add("hint"); if (hintText) Studio.toast(hintText);
    return new Promise((res) => btn.addEventListener("click", () => { btn.classList.remove("hint"); res(); }, { once: true }));
  }

  let evNote = false;
  async function eventNote() {
    const prog = T.progress("Drafting a note from the FCA items on ◆T · house style"); await wait(800); prog.done("Draft ready · 3 cr"); charge("studio", 3, winIx); rec("studio", "note draft from 4 FCA items", null, 3);
    const cc = citer();
    const doc = h("div", { class: "doc" }, h("div", { class: "eyebrow" }, "Note draft · not sent"), h("h2", null, "FCA on agentic AI: what it means for us"));
    const body = h("div"); body.innerHTML = `<p>The FCA says a firm stays responsible for any AI agent it builds, deploys or relies on, including one from a third party, and its senior managers answer for it ${cc("fca1")}.</p><p>Coverage the next day added that agents which pay, broker credit, promote or advise may need authorisation, judged on what the agent does ${cc("fca2", "fca3")}; providers and platforms are addressed too ${cc("fca4")}.</p><p class="muted" style="font-size:12px">Prepared with Studio's agent from FTS sources · reviewed by ________</p>`;
    doc.append(body);
    lanePut({ type: "doc", title: "FCA on agentic AI: what it means for us", node: doc, why: "you asked for a note to Compliance" });
    say("studio", [h("p", { style: "margin:0" }, "Drafted from the four FCA items, in your house style. It's in the passing lane.")]);
    const g = await T.approval({ action: "Send “FCA on agentic AI: what it means for us” to Compliance team", rows: [["Recipients", "42 people · Compliance team list"], ["Cost", "0 cr (email included)"], ["Sources", "FTS only · 4 articles cited"]], grants: ["Send once", "Always for this list…"], details: () => {} });
    if (g === "Deny") { rec("you", "denied send", null, 0); return say("studio", [h("p", { class: "denied", style: "margin:0" }, "Not sent. The draft stays in the lane.")]); }
    const p2 = T.progress("Sending to 42"); await wait(500); p2.done("Delivered 42 of 42 · 0 failed");
    rec("you", "approved send: FCA note to Compliance team (42)", null, 0, null, g);
    say("studio", [h("p", { class: "donechip", style: "margin:0" }, "✓ Sent. 42 delivered, 0 failed."), h("div", { class: "receipt" }, h("span", null, "Everything above is in the record: the alert trigger, the lane, the hand-off and what it shared, the context change and who followed, both notes, the draft, the approval."), h("button", { onclick: openRecord }, "Run record ›"))]);
    evNote = false;
  }

  function showWinOf(w) { const i = ws().windows.findIndex((x) => x.widgets.includes(w)); if (i >= 0 && i !== winIx) showWin(i); }
  function pauseScene(kind) {
    const cw = chartW(); if (!cw) return; showWinOf(cw); cw.sim = false;
    if (kind === "idle") { cw.paused = "idle"; act("studio", "<b>Chart</b> paused: untouched for 8 hours · no charge, no data", { un: true }); rec("studio", "chart paused · untouched 8 hours", "Chart", 0, "idle rule (owner, 4 Dec)"); }
    else { win().widgets.filter((x) => x.type === "chart").forEach((x) => { x.paused = "cap"; }); cw.mins = Math.max(cw.mins || 0, 1000); act("studio", `charts paused · today's chart cap (${chartCap} cr) reached`, { un: true }); rec("studio", `charts paused at the daily chart cap (${chartCap} cr)`, "Chart", 0, "your setting"); say("studio", [h("p", { style: "margin:0" }, `Your charts reached today's chart cap of ${chartCap} cr and are paused. Nothing else stops: news, watches and the Line carry on. You can raise the cap, or they resume tomorrow.`), h("button", { class: "btn small", onclick: openChartCap }, "Change the cap")]); }
    refreshWidget(cw, true); renderDeskbar();
  }
  const SCENES = {
    async morning(tok) { resetAll(true, true); logEl.innerHTML = ""; record = []; spend = {}; Studio.balance = 2400; ws().windows.forEach((x) => (x.today = 0)); notes = {}; if (wsKey === "inst") showWin(0); renderAll(); await runMorning(true, tok); },
    async event(tok) {
      if (wsKey !== "inst") { wsKey = "inst"; document.querySelectorAll("[data-ws]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ws === "inst"))); }
      resetAll(true, true); runMorning(false); logEl.innerHTML = ""; evDay2 = false; record = []; spend = {}; ws().windows.forEach((x) => (x.today = 0));
      ws().windows[1].passing = []; notes = {}; showWin(1); groups.T.article = null; groups.T.regulation = null;
      renderAll();
      divider("Replay · Tue 24 Nov 2026, 11:42 · a regulator publishes");
      clock = "11:42"; await wait(500); if (tok !== sceneTok) return;
      act("studio", "regulatory alert fired: new FCA publication in UK Conduct scope · cheap check, no model · 0 cr", { un: true });
      rec("studio", "regulatory alert: new FCA item in scope", null, 0, "alert · UK Conduct");
      const rc = win().widgets.find((w) => w.type === "regcal");
      if (rc) { notes[rc.id] = { ag: "studio", html: `FCA published “Our approach to agentic AI”. It's on your UK Conduct watch ${citer()("fca1")}.`, trigger: "Trigger: a new FCA publication matched the UK Conduct watch's regulatory scope (cheap count check, no model). One line written (1 cr)." }; charge("studio", 1, 1); refreshWidget(rc, true); rec("studio", "margin note · Regulatory calendar (trigger: new FCA item in scope)", "Regulatory calendar", 1, "alert · UK Conduct"); }
      await wait(900); if (tok !== sceneTok) return;
      if (dial === "Quiet") {
        const ob = h("button", { class: "btn small" }, "Open it");
        say("studio", [h("p", { style: "margin:0" }, "Your dial is on Quiet, so I'm proposing rather than opening: the FCA statement, with Reg's obligation map (≈ 8–12 cr)."), ob], { un: true });
        await waitClick(ob, "Dial is Quiet: click “Open it”"); if (tok !== sceneTok) return;
      }
      lanePut({ type: "doc", kind: "fca", title: "FCA statement + Reg summary", why: "new FCA publication on your UK Conduct watch", un: true });
      await wait(700); if (tok !== sceneTok) return;
      handoff("studio", "reg", "map obligations in “FCA: our approach to agentic AI” (Mondo Visione, Nov 24) for firms on ◆T", "article fts:yCmy-1iF… · scope UK Conduct · window 30d", "House notes");
      T.speaker = "reg"; const p = T.progress("Reg · mapping obligations · ≈ 8–12 cr, under your 25 cr threshold"); await wait(900); p.done("Done · 9 cr"); charge("reg", 9, 1); T.speaker = null;
      const cc = citer();
      await sayStream("reg", `<p>One obligation so far: accountability for an AI agent stays with the firm and its senior managers, including agents a third party supplies ${cc("fca1")}. Whether authorisation is needed isn't covered by this item. No deadline in FTS sources.</p>`);
      rec("reg", "obligation map: FCA agentic AI statement", "passing lane", 9);
      setCtx("T", { regulation: "FCA statement on agentic AI", article: "fca1", entity: "FCA" }, "reg");
      await wait(900); if (tok !== sceneTok) return;
      divider("Next morning · Wed 25 Nov, 08:10 · coverage arrives, a name moves");
      clock = "08:10"; evDay2 = true; allWidgets().filter((w) => w.type === "watch" || w.type === "rea").forEach((w) => refreshWidget(w, true));
      act("studio", "UK Conduct watch: 3 new items on the FCA statement (Tech Times, FinanceFeeds, The Paypers)", { un: true }); charge("studio", 5, 1); rec("studio", "watch check · 3 new on FCA statement", null, 5, "scheduled");
      lanePut({ type: "doc", kind: "fca", title: "FCA statement + Reg summary", why: "updated with today's coverage" }); renderLane();
      const cc2 = citer();
      const chartBtn = h("button", { class: "btn small commit" }, "Chart META on ◆V");
      say("reg", [h("div", { class: "answer", html: `<p>Updated: authorisation follows function, covering payments, credit broking, promotions and advice ${cc2("fca2", "fca3")}; providers and platforms are addressed ${cc2("fca4")}.</p>` }), h("p", { style: "margin:0" }, "Meta is named in this coverage (Tech Times, Nov 25). Only Studio changes your desks; Reg can ask:")]);
      handoff("reg", "studio", "“Meta named in coverage of the FCA statement. Chart it?”", "entity Meta · article fca2", null);
      say("studio", [h("p", { style: "margin:0" }, "Reg suggests charting Meta on ◆V. That changes your violet group (Chart, News, Entity, TVEyes, PowerIntell follow; the Screener on rose stays)."), chartBtn]);
      await waitClick(chartBtn, "Click “Chart META on ◆V”"); if (tok !== sceneTok) return;
      showWin(0); await wait(300);
      setCtx("V", { symbol: "META", article: "fca2" }, "studio");
      await wait(900); if (tok !== sceneTok) return;
      const cw = win().widgets.find((w) => w.type === "chart" && w.link === "V");
      if (cw) { notes[cw.id] = { ag: "studio", html: `META's 25 Nov dip lines up with the FCA authorisation coverage that names Meta ${citer()("fca2")}. FTS can't say it caused the move.`, trigger: "Trigger: META fell 3.1% on 25 Nov, beyond its usual daily range, and an FTS item names Meta that day. One line written by Studio's watching agent (1 cr): there is no chart agent before Phase 3. Price move invented for the mockup." }; charge("studio", 1, 0); refreshWidget(cw, true); act("studio", "margin note on <b>Chart META</b>", { un: true }); rec("studio", "margin note · Chart META (trigger: move + named item)", "Chart", 1); }
      await wait(2000); if (tok !== sceneTok) return;
      const tvw = win().widgets.find((w) => w.type === "tv" && w.link === "V");
      if (tvw) { notes[tvw.id] = { ag: "studio", html: `A business-TV segment at 11:58 mentioned Meta and the FCA statement (transcript, TVEyes; INVENTED for the mockup); it lines up with the same coverage ${citer()("fca2")}.`, trigger: "Trigger: a broadcast hit names an entity on ◆V on a day it moved. One line written by Studio's watching agent (1 cr), cited to the transcript. The broadcast hit is invented for the mockup." }; charge("studio", 1, 0); refreshWidget(tvw, true); act("studio", "margin note on <b>TVEyes broadcast</b> · cited to the transcript", { un: true }); rec("studio", "margin note · TVEyes (trigger: broadcast hit + move)", "TVEyes broadcast", 1); }
      await wait(1100); if (tok !== sceneTok) return;
      evNote = true;
      await typeInto("draft a note to the Compliance team on this", tok);
      clock = null;
    },
    async handoff(tok) {
      if (wsKey === "inst") showWin(0);
      focusId = null;
      await typeInto("why did COIN move on 24 Nov?", tok); if (tok !== sceneTok) return;
      await wait(900); await typeInto("@reg is any of this regulatory?", tok); if (tok !== sceneTok) return;
      await wait(900); await typeInto("@pi what is being said about Coinbase?", tok);
    },
    async build(tok) { await typeInto("build me a desk for UK bank conduct", tok); },
    async ta(tok) { await typeInto("build me a technical analysis desk for Coinbase", tok); },
    async linewidget() { if (isPh) { say("studio", [h("p", { style: "margin:0" }, "On a phone the Line is the home screen, so it has no widget posture.")]); return; } if (wsKey === "inst" && winIx === 2) showWin(0); lineAsWidget(); say("guide", [h("p", { style: "margin:0" }, "The Line is now a widget on this window: drag its header to move it, its corner to resize, ✕ or “Back to the dock” to return it. The other windows keep their dock, because it is one conversation; a Line widget on every window would be copies of the same thread.")]); },
    async monitor() { resetAll(true, true); runMorning(false); if (wsKey === "inst") showWin(0); say("studio", [h("p", { style: "margin:0" }, "Monitor takes 0 steps: everything on these windows was filled, linked and annotated by 07:00. Flip windows with the tabs at the top (or open window 2 in another tab).")]); },
    async chart(tok) { if (wsKey === "inst") showWin(0); await typeInto("chart META with news, 30 days", tok); },
    async why(tok) { if (wsKey === "inst") showWin(0); const cw = chartW(); if (cw) { focusId = cw.id; cw.sel = null; } await typeInto("why", tok); },
    async news(tok) { if (wsKey === "inst") showWin(0); await typeInto("news on Coinbase this week", tok); },
    async screen(tok) { if (wsKey === "inst") showWin(0); else { Studio.toast("The screener isn't on the Starter desk; Studio adds it"); } await typeInto("screen UK banks named in consumer-duty coverage this month", tok); },
    async alert(tok) { await typeInto("tell me if COIN moves 5% on news", tok); },
    async research(tok) { await typeInto("How has enforcement against crypto custodians evolved since 2024, and who's next?", tok); },
    async share(tok) { await typeInto("share this desk with the Compliance team", tok); },
    async watch(tok) { await typeInto("watch the PRA's Dear CEO letters", tok); },
    async brief(tok) { await typeInto("add this desk to my morning brief", tok); },
    async newsletter(tok) { if (wsKey === "inst") showWin(1); await typeInto("mk nl", tok); },
    async video(tok) { await typeInto("make a 60-second video on the FCA statement", tok); },
    async audio(tok) { await typeInto("read today's brief aloud", tok); },
    async approve() { $("#apprBtn").click(); },
    async link(tok) { if (wsKey === "inst") { showWin(1); await typeInto("link RegEventAnalyzer to teal", tok); } else await typeInto("link the chart and news on violet", tok); },
    async add(tok) { if (wsKey === "inst") showWin(0); await typeInto(wsKey === "inst" ? "put a regulatory calendar next to the chart" : "add a regulatory calendar", tok); },
    async nomodel() { await noModel(); },
    async chartidle() { pauseScene("idle"); },
    async chartcap() { pauseScene("cap"); },
    async simlive() { const cw = chartW(); if (!cw) return; showWinOf(cw); cw.sim = true; cw.paused = null; refreshWidget(cw, true); say("studio", [h("p", { style: "margin:0" }, "This chart is in simulated live mode for the demo: invented ticks under a fixed badge. I won't cite it or explain its moves; “why did it move?” is off until it shows market data again.")]); rec("you", "chart set to simulated live (demo)", "Chart", 0); },
    async low(tok) { Studio.balance = 60; Studio.changed(); await typeInto("How has enforcement against crypto custodians evolved since 2024, and who's next?", tok); }
  };

  /* ---------------------------------------------------------------- mockup bar */
  $("#scenes").onchange = async (e) => {
    const k = e.target.value; e.target.value = ""; if (!SCENES[k]) return;
    const tok = ++sceneTok; Studio.closeSheet && !$("#overlay").hidden && Studio.closeSheet();
    try { await SCENES[k](tok); } catch (err) { console.error(err); }
  };
  document.querySelectorAll("[data-ws]").forEach((b) => (b.onclick = () => switchWS(b.dataset.ws)));
  document.querySelectorAll("[data-width]").forEach((b) => (b.onclick = () => { $("#stage").classList.toggle("phone", b.dataset.width === "phone"); document.querySelectorAll("[data-width]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
  document.querySelectorAll("[data-theme-set]").forEach((b) => (b.onclick = () => {
    const v = b.dataset.themeSet; if (v === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", v);
    document.querySelectorAll("[data-theme-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    allWidgets().filter((w) => w.type === "chart").forEach((w) => refreshWidget(w));
  }));
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => allWidgets().filter((w) => w.type === "chart").forEach((w) => refreshWidget(w)));
  $("#reset").onclick = () => { resetAll(true); runMorning(false); renderAll(); };
  window.addEventListener("hashchange", () => { const m = location.hash.match(/^#window-(\d)$/); if (m && wsKey === "inst") showWin(+m[1] - 1); });

  /* boot: opens mid-use, at 07:00 with the morning already done */
  wsKey = "inst";
  resetAll(true);
  runMorning(false);
  renderAll();
  beat();
}

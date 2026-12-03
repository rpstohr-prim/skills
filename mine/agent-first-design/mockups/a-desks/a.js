/* Treatment A — Desks. Roster home, desk pages (findings | desk thread | work pane), Front desk, Library views. */
(function () {
  const { h, Thread, Pane, srcCard, citer, openArticle } = window.StudioKit;
  const D = window.STUDIO_DATA, S = D.S;
  const $ = (s) => document.querySelector(s);

  const DESKS = [
    { id: "uk", name: "UK Conduct", g: "◆", isNew: 3, need: "UK Conduct Weekly is drafted", findings: ["fca1", "fca2", "fca4", "lex1", "ins1"], newIds: ["fca1", "fca2", "fca4"], latest: "fca1",
      watches: ["FCA and PRA statements, guidance and enforcement on conduct, Consumer Duty and AI", "PRA Dear CEO letters (added 3 Nov)"], outputs: ["Morning note · weekdays 07:00", "UK Conduct Weekly · Mondays 09:00 · Compliance team (42)"],
      month: 46, cap: 150, members: ["You", "M", "P"], scope: "UK Conduct desk · 30 days · FTS only", dial: "Helpful",
      notes: ["Audience: Compliance team (42)", "Jurisdictions: UK FCA, PRA", "Prefer primary regulator releases over commentary", "Open web: off for this desk"],
      suggest: ["What changed on consumer duty this month?", "What did the FCA say about AI agents this week?", "Make this week's newsletter"] },
    { id: "crypto", name: "Crypto custody enforcement", g: "◇", isNew: 2, need: "Research plan waiting", findings: ["sec1", "ml1", "cb1", "cu4", "cu3"], newIds: ["sec1", "ml1"], latest: "sec1",
      watches: ["SEC, CFTC and FINRA actions and guidance on crypto custody and fake platforms"], outputs: ["Monthly brief · 1st of the month"],
      month: 31, cap: 100, members: ["You"], scope: "Crypto custody desk · 90 days · FTS only", dial: "Quiet",
      notes: ["Audience: just me", "Jurisdictions: US (SEC, FINRA, CFTC)", "Flag syndicated copies, keep one"],
      suggest: ["How has enforcement against crypto custodians evolved since 2024, and who's next?", "What did the SEC do this week?"] },
    { id: "cre", name: "Regional banks CRE", g: "○", isNew: 0, invented: true, findings: ["cre1", "cre2"], newIds: [], latest: "cre1",
      watches: ["US regional and mid-size banks' commercial real estate exposure, reserves and supervision"], outputs: ["Weekly note · Fridays"],
      month: 6, cap: 80, members: ["You", "M"], scope: "Regional banks desk · 30 days · FTS only", dial: "Helpful",
      notes: ["Audience: Credit risk team", "Invented desk for the mockup"], suggest: ["Anything new on CRE reserves?"] }
  ];

  /* ---------- pane (moved into whichever desk view is showing) ---------- */
  const paneEl = h("aside", { class: "pane", id: "pane", "aria-label": "Work pane" });
  let viewGrid = null;
  const pane = new Pane(paneEl, {
    reveal: () => { paneEl.classList.add("open"); viewGrid && viewGrid.classList.remove("nopane"); },
    close: () => { paneEl.classList.remove("open"); viewGrid && viewGrid.classList.add("nopane"); }
  });
  Studio.pane = pane;

  /* ---------- threads: one per desk + the Front desk ---------- */
  const threads = {};
  function threadFor(id) {
    if (threads[id]) return threads[id];
    const el = h("div", { class: "thread", "aria-live": "polite" });
    const d = DESKS.find((x) => x.id === id);
    const t = id === "front"
      ? new Thread(el, { agentName: "Studio", where: "Front desk", scope: "All FTS news · 7 days", saveLabel: "desk",
          lands: ["desk UK Conduct", "desk Crypto custody enforcement", "a new desk 'AI agents'"], onWatch: onWatch })
      : new Thread(el, { agentName: "Studio", where: d.name + " desk", scopeName: "the " + d.name + " desk", scope: d.scope, inScope: d.scope, researchScope: d.scope, saveLabel: "desk",
          notebook: "desk " + d.name, lands: ["desk " + d.name, "a new desk"], onWatch: onWatch });
    if (id === "front") el.append(h("div", { class: "divider" }, "Front desk · questions that belong to no desk yet"));
    else el.append(h("div", { class: "divider" }, `${d.name} desk · answers come from this desk's sources unless you widen`));
    threads[id] = t; return t;
  }
  function onWatch(w) {
    if (/new desk/.test(w.lands)) {
      const nd = { id: "d" + Date.now(), name: (w.lands.match(/'(.+)'/) || [0, w.name])[1], g: "◇", isNew: 0, findings: [], newIds: [], latest: null, watches: [w.rule], outputs: [], month: 0, cap: w.cap, members: ["You"], scope: "", dial: "Helpful", notes: [], suggest: [], fresh: true };
      nd.scope = nd.name + " desk · 30 days · FTS only";
      DESKS.splice(DESKS.length, 0, nd); paintRail();
      Studio.toast(`New desk "${nd.name}" is on your roster`);
    } else Studio.toast("Watch added to the desk");
  }

  /* ---------- header ---------- */
  function paintHeader() {
    $("#bal").textContent = Studio.balance.toLocaleString() + " cr";
    $("#bal").parentElement.classList.toggle("low", Studio.balance < 500);
    const needs = needItems().length;
    document.querySelectorAll("[data-needcnt]").forEach((b) => (b.textContent = needs));
  }
  Studio.on(paintHeader);
  $("#bal").parentElement.onclick = () => go("usage");
  $("#bell").onclick = () => go("needs");
  $("#openpane").onclick = () => pane.show();
  $("#statusBtn").onclick = () => pane.show("record");
  const front = $("#frontAsk");
  front.addEventListener("keydown", (e) => { if (e.key === "Enter" && front.value.trim()) { const q = front.value; front.value = ""; go("front"); threadFor("front").ask(q); } });

  /* ---------- rail ---------- */
  function paintRail() {
    const rail = $("#rail"); rail.innerHTML = "";
    const b = (v, p, g, label, extra) => h("button", { "data-v": v, "data-p": p || "", onclick: () => go(v, p) }, g, h("span", { class: "t" }, label), extra || null);
    rail.append(b("roster", null, h("span", { class: "g" }, "▦"), "Roster"), b("front", null, h("span", { class: "g" }, "◎"), "Front desk"), h("div", { class: "lbl" }, "Desks"));
    DESKS.forEach((d) => rail.append(b("desk", d.id, h("span", { class: "sd " + (d.need ? "need" : d.isNew ? "new" : "") }), d.name, d.need ? h("span", { class: "cnt need" }, "needs you") : d.isNew ? h("span", { class: "cnt" }, d.isNew + " new") : null)));
    rail.append(b("house", null, h("span", { class: "g" }, "⌂"), "House desk (FTS)"), h("button", { onclick: newDesk }, h("span", { class: "g" }, "+"), h("span", { class: "t" }, "New desk")),
      h("div", { class: "lbl" }, "Library"), b("outputs", null, h("span", { class: "g" }, "⬚"), "Outputs"), b("runs", null, h("span", { class: "g" }, "↻"), "Runs"),
      h("div", { class: "sep" }), b("connect", null, h("span", { class: "g" }, "⌁"), "Connect and extend"), b("house-notes", null, h("span", { class: "g" }, "✎"), "House notes"), b("usage", null, h("span", { class: "g" }, "◔"), "Usage"));
    markRail();
  }
  function markRail() {
    document.querySelectorAll("#rail [data-v]").forEach((x) => x.setAttribute("aria-current", x.dataset.v === cur.v && (x.dataset.p || "") === (cur.p || "") ? "page" : "false"));
    document.querySelectorAll(".tabbar [data-tab]").forEach((x) => x.setAttribute("aria-current", x.dataset.tab === (cur.v === "desk" || cur.v === "house" ? "roster" : ["outputs", "runs", "connect", "house-notes", "usage"].includes(cur.v) ? "outputs" : cur.v) ? "page" : "false"));
  }
  function newDesk() { go("front"); threadFor("front").user("Set up a new desk"); threadFor("front").watchCard({ topic: "a topic you name, e.g. 'ESMA MiCA guidance'" }); }

  /* ---------- navigation ---------- */
  const stack = []; let cur = { v: "roster" };
  function go(v, p, isBack) {
    if (!isBack) stack.push(cur);
    cur = { v, p };
    $("#app").classList.toggle("has-back", v !== "roster");
    const main = $("#main"); main.innerHTML = ""; viewGrid = null;
    main.append(VIEWS[v](p));
    markRail();
  }
  $("#back").onclick = () => { const prev = stack.pop() || { v: "roster" }; go(prev.v, prev.p, true); };
  document.querySelectorAll(".tabbar [data-tab]").forEach((b) => (b.onclick = () => go(b.dataset.tab)));

  /* ---------- needs-you and changed-today ---------- */
  function needItems() {
    const out = [];
    const uk = DESKS.find((d) => d.id === "uk"), cr = DESKS.find((d) => d.id === "crypto");
    if (uk.need) out.push({ desk: uk, title: "UK Conduct Weekly is drafted", sub: "42 recipients · Mondays 09:00 · review and approve", act: "Review", fn: () => { go("desk", "uk"); threadFor("uk").user("Show me this week's newsletter"); threadFor("uk").newsletter().then(() => { uk.need = null; paintRail(); paintHeader(); }); } });
    if (cr.need) out.push({ desk: cr, title: "Research plan: crypto custody since 2024", sub: "≈ 110–160 cr · proposed by the desk (Proactive ideas are off; you asked for it on Friday)", act: "Open plan", fn: () => { go("desk", "crypto"); cr.need = null; paintRail(); paintHeader(); threadFor("crypto").ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"); } });
    return out;
  }
  function needsList() {
    const items = needItems();
    return h("div", { style: "display:flex;flex-direction:column;gap:8px" }, items.length ? items.map((n) => h("div", { class: "needitem" }, h("span", { class: "eyebrow", style: "color:var(--need)" }, n.desk.name), h("b", null, n.title), h("span", { class: "muted", style: "font-size:12px" }, n.sub), h("button", { class: "btn small", style: "align-self:flex-start", onclick: n.fn }, n.act)))
      : h("p", { class: "muted", style: "margin:0" }, "Nothing waiting on you."));
  }
  function changedToday() {
    const T = D.TRENDING;
    return h("ul", { class: "changed" },
      h("li", null, h("span", { class: "tm" }, "07:02"), "UK Conduct · 3 new findings"),
      h("li", null, h("span", { class: "tm" }, "07:01"), "Crypto custody enforcement · 2 new"),
      h("li", null, h("span", { class: "tm" }, "07:00"), "Regional banks CRE · quiet (0 cr)"),
      h("li", null, h("span", { class: "tm" }, "07:00"), "House brief ready"),
      h("li", null, h("div", null, h("span", { class: "tm" }, "06:55"), "Not on any desk: ", h("b", null, T.name), h("span", { class: "muted" }, ` · trend ${T.score} (${T.note})`)),
        h("div", { class: "row", style: "margin-top:4px" }, h("button", { class: "btn small", onclick: () => { go("front"); threadFor("front").watchCard({ topic: "news and actions involving the US Trade Representative" }); } }, "+ desk"),
          h("button", { class: "btn small ghost", onclick: (e) => { Studio.exclusions.push(T.name); e.currentTarget.parentElement.replaceWith(h("span", { class: "muted" }, "Noted: not relevant (House notes › Exclusions)")); } }, "Not relevant"))));
  }

  /* ---------- views ---------- */
  const avs = (m) => h("span", { class: "avs" }, m.map((x, i) => h("i", { style: `background:${["var(--commit)", "#9fb6ff", "#f2c27a"][i % 3]}`, title: x }, x === "You" ? "Y" : x)));
  const VIEWS = {
    roster: () => h("section", { class: "rosterwrap" }, h("div", { class: "roster" },
      h("div", { class: "left" },
        h("div", { class: "row", style: "justify-content:space-between" }, h("h2", null, "Your desks"), h("span", { class: "muted", style: "font-size:12.5px" }, "Tue 25 Nov · checked 07:00")),
        h("div", { class: "desks" }, DESKS.map((d) => h("button", { class: "desk-tile" + (d.need ? " need" : ""), onclick: () => go("desk", d.id) },
          h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "t" }, d.name), d.need ? h("span", { class: "state need" }, "needs you") : d.isNew ? h("span", { class: "state new" }, d.isNew + " new") : h("span", { class: "state quiet" }, d.fresh ? "just started" : "quiet since Mon")),
          d.latest ? h("span", { class: "latest" }, S[d.latest].title, " ", h("span", { class: "muted" }, `(${S[d.latest].outlet}, ${S[d.latest].date})`)) : h("span", { class: "latest muted" }, "First check tomorrow 07:00"),
          h("span", { class: "m" }, d.outputs.join(" · ") || "No outputs yet"),
          h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "m num" }, `${d.month} of ${d.cap} cr this month`), avs(d.members)),
          h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (d.month / d.cap) * 100)}%` })),
          d.invented ? h("span", { class: "taginv", style: "align-self:flex-start" }, "INVENTED DESK") : null)),
          h("button", { class: "desk-tile", onclick: () => go("house") }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "t" }, "House desk"), h("span", { class: "state" }, "FTS · read only")),
            h("span", { class: "latest" }, "Today's house brief: 5 points, each cited"), h("span", { class: "m" }, "Every user has this one, so a new roster is never empty")),
          h("button", { class: "desk-tile", style: "border-style:dashed;justify-content:center;align-items:center;color:var(--muted)", onclick: newDesk }, "+ New desk · say what to cover")),
        h("p", { class: "muted", style: "font-size:12.5px;margin:0" }, "A desk is a standing watch, its own conversation, its findings and its outputs. Quiet desks cost nothing beyond the check.")),
      h("div", { class: "right" }, h("span", { class: "eyebrow", style: "color:var(--need)" }, `Needs you (${needItems().length})`), needsList(), h("span", { class: "eyebrow" }, "Changed today"), changedToday()))),

    needs: () => h("section", { class: "view" }, h("div", { class: "in" }, h("h2", null, "Needs you"), needsList(), h("div", { class: "eyebrow" }, "Changed today"), changedToday())),

    house: () => {
      const c = citer();
      return h("section", { class: "view" }, h("div", { class: "in" }, h("div", { class: "eyebrow" }, "House desk · FTS · read only"), h("h2", null, "Today's house brief"),
        h("div", { class: "card" }, h("div", { class: "answer", html: `<ol><li>The FCA set out its approach to agentic AI: firms stay responsible for agents they build, deploy or rely on ${c("fca1")}.</li><li>AI agents that pay, broker credit, promote or advise may need FCA authorisation ${c("fca2")}.</li><li>The SEC sued eight Colorado entities over fake crypto platforms ${c("sec1")}.</li><li>SEC enforcement is going "back to basics" ${c("ml1")}.</li><li>A court dismissed the TerraUSD class action against Coinbase ${c("cb1")}.</li></ol>` }),
          h("div", { class: "row" }, h("button", { class: "btn small", onclick: () => Studio.toast("Playback in the product (mockup)") }, "▶ Listen"), h("button", { class: "btn small ghost", onclick: () => { go("front"); threadFor("front").ask("What did the FCA say about AI agents this week?"); } }, "Ask about this at the Front desk"))),
        h("p", { class: "muted" }, "Rebuilt every 6 hours for everyone. Your own morning brief is composed from the desks you choose (Outputs › Briefs).")));
    },

    front: () => {
      const t = threadFor("front"); Studio.active = t;
      const grid = h("section", { class: "deskview front nopane" }, h("div", { class: "deskcol" },
        h("div", { class: "deskhead" }, h("h2", null, "Front desk"), h("span", { class: "muted", style: "font-size:12.5px" }, "Unscoped questions. Any answer can become a desk.")),
        t.el, composer(t, ["What did the FCA say about AI agents this week?", "Find coverage like 'AI agents acting for customers need authorisation'", "How has enforcement against crypto custodians evolved since 2024, and who's next?"], "All FTS news · 7 days")), paneEl);
      viewGrid = grid; if (paneEl.classList.contains("open") || pane.draft || pane.record) grid.classList.remove("nopane");
      requestAnimationFrame(() => (t.el.scrollTop = t.el.scrollHeight));
      return grid;
    },

    desk: (id) => {
      const d = DESKS.find((x) => x.id === id); const t = threadFor(id); Studio.active = t;
      const fl = d.findings.map((k) => { const c = srcCard(k); if (d.newIds.includes(k)) c.classList.add("isnew"); return c; });
      const grid = h("section", { class: "deskview nopane" },
        h("div", { class: "findings" }, h("span", { class: "eyebrow" }, `Findings · ${d.isNew ? d.isNew + " new" : "quiet"}`), fl.length ? fl : h("p", { class: "muted", style: "font-size:12.5px" }, "No findings yet. The first check runs tomorrow at 07:00."),
          h("p", { class: "muted", style: "font-size:11.5px;margin:0" }, "Silent unless new: quiet days cost 0.")),
        h("div", { class: "deskcol" },
          h("div", { class: "deskhead" }, h("h2", null, d.name), d.isNew ? h("span", { class: "state new" }, d.isNew + " new") : h("span", { class: "state quiet" }, "quiet"), avs(d.members),
            h("span", { class: "muted num", style: "font-size:12px" }, `${d.month}/${d.cap} cr`), h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (d.month / d.cap) * 100)}%` })),
            h("span", { style: "flex:1" }), h("button", { class: "btn small ghost", onclick: () => deskRecord(d) }, "Record"), h("button", { class: "btn small", onclick: () => deskSettings(d) }, "Desk settings")),
          h("div", { class: "fstrip" }, d.findings.map((k) => srcCard(k))),
          t.el, composer(t, d.suggest, d.scope, d)), paneEl);
      viewGrid = grid; if (paneEl.classList.contains("open") || pane.draft || pane.record) grid.classList.remove("nopane");
      requestAnimationFrame(() => (t.el.scrollTop = t.el.scrollHeight));
      return grid;
    },

    outputs: () => lib([h("h2", null, "Outputs"), h("p", { class: "lede" }, "Everything your desks made. Newsletters are one surface: built editions, brief re-sends (was My Newsletters), FTS subscriptions (was Browse)."),
      h("div", { class: "tablist show-phone" }, [["runs", "Runs"], ["connect", "Connect and extend"], ["house-notes", "House notes"], ["usage", "Usage"]].map(([v, l]) => h("button", { class: "chip", onclick: () => go(v) }, l))),
      ["Brief", "Newsletter", "Video", "Audio", "Report"].map((k) => [h("div", { class: "eyebrow" }, k + "s"), h("div", { class: "list" }, D.OUTPUTS.filter((o) => o.kind === k).map((o) => h("button", { onclick: () => Studio.toast("Opens in the work pane (mockup)") }, h("span", { class: "grow" }, h("b", null, o.name), h("div", { class: "muted", style: "font-size:12px" }, o.detail)), h("span", { class: "muted", style: "font-size:12px" }, o.when))))])]),
    runs: () => lib([h("h2", null, "Runs"), h("p", { class: "lede" }, "Every job that spent, across desks, with its estimate. Each desk also keeps its own record."),
      h("div", { class: "list" }, Studio.runs.map((r) => h("button", { onclick: () => { go("front"); pane.setRecord(r.steps ? r : Object.assign({}, r, { steps: [{ t: "07:00", w: r.name, d: "kept for 400 days", cr: r.cr }] }), true); } }, h("span", { class: "k" }, r.kind), h("span", { class: "grow" }, h("b", null, r.name), h("div", { class: "muted", style: "font-size:12px" }, r.when + (r.est ? " · estimate " + r.est + " cr" : ""))), h("span", { class: "num mono" }, (r.cr || 0) + " cr"))))]),
    connect: () => lib([h("h2", null, "Connect and extend"), h("p", { class: "lede" }, "Build, Integrate and Market in one place. API names unchanged (collections, insight_channels); a desk is an insight channel plus its collections and thread."),
      h("div", { class: "grid" }, sect("API & SDK", "Keys, playground, docs, Swagger. Every plan.", ["2 active keys", "Playground", "Docs", "Swagger"]), sect("MCP", "Studio connector. New tools mirror the agent.", ["Setup guide", "research, ask-in-scope, entity brief"]),
        sect("Connections", "Keys Studio uses for you.", ["HeyGen · your key · connected", "ElevenLabs · platform key", "Open web (Brave) · per desk", "SEC EDGAR · not built (owner decision)"]), sect("Apps", "Tier-gated apps, unchanged.", ["Apollo", "Apollo Pro", "RegLens Pro", "PowerIntell"])) ]),
    "house-notes": () => lib([h("h2", null, "House notes"), h("p", { class: "lede" }, "What Studio remembers about you, under every desk's own notes. Changes wait for your OK."),
      h("div", { class: "srclist" }, Studio.houseNotes.map((n) => h("div", { class: "note" }, h("span", { style: "flex:1", contenteditable: "true" }, n)))),
      h("div", { class: "eyebrow" }, "Standing grants"), h("div", { class: "list" }, Studio.grants.map((g) => h("div", null, h("span", { class: "grow" }, g.what, h("div", { class: "muted", style: "font-size:12px" }, g.scope)), h("button", { class: "btn small ghost", onclick: (e) => { e.currentTarget.closest("div").remove(); Studio.toast("Grant revoked"); } }, "Revoke")))),
      h("p", { class: "muted", style: "font-size:12.5px" }, "Autonomy is set per desk (Desk settings). Never relaxed anywhere: sending to people, sharing outside your org, spending over your ceiling, new recurring spend, deleting, changing a shared desk without its approver.")]),
    usage: () => lib([h("h2", null, "Usage"), h("p", { class: "lede" }, "Spend by desk, so recurring cost is visible where it happens. Prices are placeholders."),
      h("div", { class: "bars" }, DESKS.map((d) => h("div", { class: "b" }, h("span", null, d.name), h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (d.month / d.cap) * 100)}%` })), h("span", { class: "num mono" }, `${d.month}/${d.cap}`)))),
      h("div", { class: "item" }, h("span", { class: "m" }, "Balance"), h("span", { class: "t num", style: "font-size:24px" }, Studio.balance.toLocaleString() + " cr"), h("span", { class: "m" }, "Team plans: a desk's approver can set its budget; going over asks the approver.")),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: () => { Studio.balance = 120; Studio.changed(); go("desk", "crypto"); threadFor("crypto").ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"); } }, "Simulate a low balance"))])
  };
  function lib(kids) { return h("section", { class: "view" }, h("div", { class: "in" }, kids)); }
  function sect(title, lede, items) { return h("div", { class: "item" }, h("span", { class: "t" }, title), h("span", { class: "m" }, lede), h("ul", { style: "margin:4px 0 0;padding-left:18px;font-size:12.5px" }, items.map((i) => h("li", null, i)))); }

  function composer(t, suggest, scope, desk) {
    const ta = h("textarea", { rows: "1", placeholder: desk ? `Ask the ${desk.name} desk…` : "Ask anything, or tell me to watch something…", "aria-label": "Ask" });
    const scopeTxt = h("span", null, scope);
    const scopeBtn = h("button", { class: "chip scope" }, h("span", { class: "k" }, "Answering from:"), scopeTxt, " ▾");
    scopeBtn.onclick = () => Studio.menu(scopeBtn, (desk ? [{ label: scope, fn: () => { t.opts.scope = scope; scopeTxt.textContent = scope; scopeBtn.classList.remove("out"); } }] : []).concat([
      { label: "All FTS news · 30 days" + (desk ? " — outside this desk" : ""), fn: () => { t.opts.scope = "All FTS news · 30 days" + (desk ? " — outside this desk" : ""); scopeTxt.textContent = t.opts.scope; scopeBtn.classList.toggle("out", !!desk); } }]));
    const send = () => { const q = ta.value.trim(); if (!q) return; ta.value = ""; ask(t, q, desk); };
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
    return h("div", { class: "composer" },
      h("div", { class: "suggest" }, suggest.map((s) => h("button", { class: "chip ask", onclick: () => ask(t, s, desk) }, s))),
      h("div", { class: "row" }, scopeBtn),
      h("div", { class: "inbox" }, ta, h("button", { class: "iconbtn", "aria-label": "Push to talk", onclick: () => Studio.toast("Push-to-talk (mockup)") }, "🎤"), h("button", { class: "send", "aria-label": "Send", onclick: send }, "➤")));
  }
  function ask(t, q, desk) {
    if (desk && desk.id === "cre" && !/evolv|since 20|newsletter|video|audio|watch/i.test(q)) {
      t.user(q);
      t.agent(h("div", { class: "answer", html: `<p>Nothing new on this desk since Monday's check, so there is nothing to add. The two latest findings are ${citer()("cre1", "cre2")} (both invented for the mockup).</p><p class="muted">Quiet days cost 0: the cheap check found no new articles and the model was not called.</p>` }));
      return;
    }
    if (desk && /make this week'?s newsletter/i.test(q)) { t.user(q); return t.newsletter(); }
    t.ask(q);
  }

  function deskSettings(d) {
    const dial = h("div", { class: "dial" }, ["Quiet", "Helpful", "Proactive"].map((k) => h("button", { "aria-pressed": String(d.dial === k), onclick: (e) => { d.dial = k; e.currentTarget.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); } }, h("b", null, k))));
    Studio.sheet(d.name + " · desk settings", [
      h("div", { class: "eyebrow" }, "Watches (what this desk watches)"), h("div", { class: "list" }, d.watches.map((w) => h("div", null, h("span", { class: "grow" }, w), h("button", { class: "btn small ghost", onclick: () => Studio.toast("Opens the advanced rule editor (Studio 1.x workspace)") }, "Edit")))),
      h("button", { class: "btn small", style: "align-self:flex-start", onclick: () => { Studio.closeSheet(); threadFor(d.id).user("Also watch the PRA's Dear CEO letters"); threadFor(d.id).watchCard({ topic: "PRA Dear CEO letters" }); } }, "+ Add a watch by asking"),
      h("div", { class: "eyebrow" }, "Outputs"), h("ul", { style: "margin:0;padding-left:18px" }, d.outputs.map((o) => h("li", null, o))),
      h("div", { class: "eyebrow" }, "Desk notes (on top of your House notes)"), h("div", { class: "srclist" }, d.notes.map((n) => h("div", { class: "note" }, h("span", { contenteditable: "true", style: "flex:1" }, n)))),
      h("div", { class: "eyebrow" }, "Autonomy for this desk"), dial,
      h("div", { class: "eyebrow" }, "Members and roles"), h("div", { class: "list" }, d.members.map((m, i) => h("div", null, h("span", { class: "grow" }, m === "You" ? "You" : "Member " + m + " (invented)"), h("span", { class: "muted", style: "font-size:12px" }, i === 0 ? "approver" : "editor")))),
      h("div", { class: "eyebrow" }, "Budget"), h("p", { style: "margin:0" }, `${d.cap} cr a month · ${d.month} used. Going over asks the approver.`),
      h("p", { class: "muted", style: "font-size:12px;margin:0" }, "Changing a shared desk's watches or audience needs its approver.")]);
  }
  function deskRecord(d) {
    pane.setRecord({ name: d.name + " · November", kind: "Desk", est: null, who: "Shared with desk members. Export gives everything this desk did this month, for a reviewer.",
      steps: [{ t: "25 Nov", w: "Watch check · " + (d.isNew ? d.isNew + " new" : "quiet"), d: "07:00", cr: d.isNew ? 5 : 0 }, { t: "24 Nov", w: "Morning note sent", d: "delivered 1 · 0 failed", cr: 6 }, { t: "18 Nov", w: "Weekly edition approved by you", d: "grant: once · 42 delivered", cr: 3 }, { t: "12 Nov", w: "Research run", d: "41 sources · estimate 110–160", cr: d.id === "uk" ? 0 : 0 }, { t: "1–24 Nov", w: "Other checks and notes", d: "18 quiet days cost 0", cr: Math.max(0, d.month - 14) }] }, true);
  }

  /* ---------- mockup bar ---------- */
  document.querySelectorAll("[data-width]").forEach((b) => (b.onclick = () => { $("#stage").classList.toggle("phone", b.dataset.width === "phone"); document.querySelectorAll("[data-width]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
  document.querySelectorAll("[data-theme-set]").forEach((b) => (b.onclick = () => { const v = b.dataset.themeSet; if (v === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", v); document.querySelectorAll("[data-theme-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
  const inUK = async () => { go("desk", "uk"); const t = threadFor("uk"); if (!t.last) { t.user("What did the FCA say about AI agents this week?"); await t.answer("fca"); } return t; };
  const JOBS = {
    j1: () => { go("front"); threadFor("front").ask("What did the FCA say about AI agents this week?"); },
    j1s: () => { go("front"); threadFor("front").ask("Find coverage like 'AI agents acting for customers need authorisation'"); },
    j1c: () => { go("desk", "uk"); threadFor("uk").ask("What changed on consumer duty this month?"); },
    j2: async () => { const t = await inUK(); t.user("Go deeper"); t.answer("analysis"); },
    j3: async () => { const t = await inUK(); t.user("Send me a desk morning note every weekday at 7"); t.briefRecurring(); },
    j4: () => { go("desk", "uk"); const t = threadFor("uk"); t.user("Make this week's newsletter"); t.newsletter(); },
    j5: async () => { const t = await inUK(); t.video(); },
    j5a: async () => { const t = await inUK(); t.audio(); },
    j6: () => { go("desk", "crypto"); threadFor("crypto").ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"); },
    j7: async () => { go("front"); const t = threadFor("front"); if (!t.last) { t.user("What did the FCA say about AI agents this week?"); await t.answer("fca"); } t.watchCard({}); },
    low: () => { Studio.balance = 120; Studio.changed(); go("desk", "crypto"); threadFor("crypto").ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"); }
  };
  $("#jobs").onchange = (e) => { const k = e.target.value; e.target.value = ""; if (k) JOBS[k](); };
  $("#reset").onclick = () => location.reload();

  paintRail(); paintHeader(); go("roster", null, true);
})();

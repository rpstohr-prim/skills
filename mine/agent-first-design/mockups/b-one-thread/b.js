/* Treatment B — One thread. Shell, Library views and the job walker. */
(function () {
  const { h, Thread, Pane, todayCard, srcCard, recordView } = window.StudioKit;
  const D = window.STUDIO_DATA, S = D.S;
  const $ = (s) => document.querySelector(s);

  const bmain = $("#bmain"), paneEl = $("#pane"), rail = $("#rail");
  const pane = new Pane(paneEl, {
    reveal: () => { paneEl.classList.add("open"); bmain.classList.remove("nopane"); },
    close: () => { paneEl.classList.remove("open"); bmain.classList.add("nopane"); }
  });
  Studio.pane = pane;

  /* ---------- thread ---------- */
  const threadEl = $("#thread");
  const t = new Thread(threadEl, { agentName: "Studio" });
  Studio.active = t;
  threadEl.append(h("div", { class: "divider" }, "Tue 25 Nov"));
  threadEl.append(todayCard(t, { openWatch: (w) => go("watch", w.id) }));

  const input = $("#q");
  const send = () => { const v = input.value; input.value = ""; autosize(); t.ask(v); };
  $("#send").onclick = send;
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
  const autosize = () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; };
  input.addEventListener("input", autosize);
  $("#mic").onclick = () => Studio.toast("Push-to-talk: hold to speak, captions always on (mockup)");
  $("#scopeBtn").onclick = (e) => Studio.menu(e.currentTarget, [
    { label: "All FTS news · 7 days", fn: () => setScope("All FTS news · 7 days") },
    { label: "UK Conduct (watch) · 30 days", fn: () => setScope("UK Conduct (watch) · 30 days · FTS only") },
    { label: "Crypto custody (watch) · 90 days", fn: () => setScope("Crypto custody (watch) · 90 days · FTS only") },
    { label: "Regulatory: UK FCA + PRA", hint: "add-on", fn: () => setScope("Regulatory: UK FCA + PRA · 30 days") }]);
  function setScope(s) { t.opts.scope = s; t.opts.inScope = /watch|Regulatory/.test(s) ? s : null; $("#scopeTxt").textContent = s; Studio.toast("Next question answers from: " + s); }
  document.querySelectorAll("[data-ask]").forEach((b) => (b.onclick = () => { goThread(); t.ask(b.dataset.ask); }));

  /* ---------- header ---------- */
  function paintHeader() {
    const p = $("#bal"); p.textContent = Studio.balance.toLocaleString() + " cr"; p.parentElement.classList.toggle("low", Studio.balance < 500);
    $("#runsCnt").textContent = Studio.runs.length; $("#watchCnt").textContent = Studio.watches.reduce((a, w) => a + (w.isNew || 0), 0) + " new";
  }
  Studio.on(paintHeader); paintHeader();
  $("#bal").parentElement.onclick = () => go("usage");
  $("#bell").onclick = () => { goThread(); threadEl.scrollTop = 0; Studio.toast("1 waiting on you: UK Conduct Weekly draft"); };
  $("#menubtn").onclick = () => rail.classList.toggle("open");
  $("#openpane").onclick = () => pane.show();
  $("#statusBtn").onclick = () => pane.show("record");

  /* ---------- navigation ---------- */
  const stack = []; let cur = { v: "thread" };
  function go(v, p, isBack) {
    if (!isBack) stack.push(cur);
    cur = { v, p };
    rail.classList.remove("open");
    document.querySelectorAll("#rail [data-go]").forEach((b) => b.setAttribute("aria-current", b.dataset.go === v || (v === "watch" && b.dataset.go === "watches") || (v === "notebook" && b.dataset.go === "notebooks") ? "page" : "false"));
    $("#app").classList.toggle("has-back", v !== "thread");
    $("#threadView").hidden = v !== "thread";
    const lib = $("#libView"); lib.hidden = v === "thread";
    if (v !== "thread") { lib.innerHTML = ""; lib.append(h("div", { class: "in" }, VIEWS[v](p))); lib.scrollTop = 0; }
  }
  function goThread() { if (cur.v !== "thread") go("thread"); }
  $("#back").onclick = () => { const prev = stack.pop() || { v: "thread" }; go(prev.v, prev.p, true); };
  document.querySelectorAll("#rail [data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));

  /* ---------- library views ---------- */
  const findings = { "w-uk": ["fca1", "fca2", "lex1"], "w-crypto": ["sec1", "ml1", "cb1"], "w-cre": ["cre1", "cre2"] };
  const VIEWS = {
    watches: () => [h("h2", null, "Watches"), h("p", { class: "lede" }, "What Studio watches for you. Each is one plain-language rule; quiet ones cost nothing and never post. Underneath: collections and recipes, unchanged for the API and MCP."),
      h("div", { class: "grid" }, Studio.watches.map((w) => h("button", { class: "item", onclick: () => go("watch", w.id) },
        h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "t" }, w.name), w.isNew ? h("span", { class: "chip scope" }, w.isNew + " new") : h("span", { class: "chip" }, w.fresh ? "just started" : "quiet")),
        h("span", { class: "m" }, w.rule), h("span", { class: "m" }, `${w.schedule} · lands in ${w.lands}${w.invented ? " · invented" : ""}`),
        h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (w.month / w.cap) * 100)}%` })), h("span", { class: "m num" }, `${w.month} of ${w.cap} cr this month · ${w.quiet} quiet days cost 0`)))),
      h("button", { class: "btn", style: "align-self:flex-start", onclick: () => { goThread(); t.ask("Watch this"); } }, "+ New watch (just say it in the thread)")],
    watch: (id) => {
      const w = Studio.watches.find((x) => x.id === id) || Studio.watches[0];
      return [h("div", { class: "eyebrow" }, "Watch · " + w.type), h("h2", null, w.name),
        h("div", { class: "card" }, h("div", { class: "rule" }, "Tell me when FTS news covers ", h("b", null, w.rule), `; check ${w.schedule}; quiet unless something is new; findings land in notebook ${w.lands}; cap ${w.cap} cr a month.`),
          h("div", { class: "row" }, h("button", { class: "btn small", onclick: () => Studio.toast("Edit by asking, or in this one form (mockup)") }, "Edit rule"), h("button", { class: "btn small ghost", onclick: () => Studio.toast(`Opens the advanced editor: the ${w.type} workspace from Studio 1.x`) }, "Advanced rule editor"),
            h("button", { class: "btn small ghost", onclick: () => Studio.toast("Checked now: nothing new since 07:00 · 1 cr") }, "Check now · ≈ 1 cr"), h("button", { class: "btn small ghost", onclick: () => Studio.toast("Paused. Nothing runs or spends until you resume.") }, "Pause"))),
        h("div", { class: "card" }, h("span", { class: "eyebrow" }, "What it writes"), h("p", { style: "margin:0" }, "A short cited note per new finding, brief depth, house style · model per depth from Settings › Advanced · feeds your morning brief and UK Conduct Weekly.")),
        h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Latest findings"), h("button", { class: "btn small", onclick: () => { setScope(`${w.name} (watch) · 30 days · FTS only`); goThread(); t.ask(w.id === "w-uk" ? "What changed on consumer duty this month in my UK Conduct watch?" : "What did the FCA say about AI agents this week?"); } }, "Ask inside this watch")),
        h("div", { class: "srclist" }, (findings[w.id] || []).map(srcCard)),
        h("p", { class: "muted", style: "font-size:12px" }, `This month: ${w.month} of ${w.cap} cr · ${w.quiet} quiet days cost 0 · run records in Runs.`)];
    },
    notebooks: () => [h("h2", null, "Notebooks"), h("p", { class: "lede" }, "Where findings and saved answers land (insight channels underneath). Each notebook has a side thread you can share with your team."),
      h("div", { class: "grid" }, D.NOTEBOOKS.map((n) => h("button", { class: "item", onclick: () => go("notebook", n.id) }, h("span", { class: "t" }, n.name), h("span", { class: "m" }, `${n.items} items · shared with ${n.members}${n.invented ? " · invented" : ""}`), h("span", { class: "m" }, "Latest: " + S[n.last].title))))],
    notebook: (id) => {
      const n = D.NOTEBOOKS.find((x) => x.id === id);
      const ids = id === "n-uk" ? ["fca1", "fca4", "lex1", "ins1"] : id === "n-crypto" ? ["sec1", "ml1", "cu4", "cb1"] : ["cre1", "cre2"];
      return [h("div", { class: "eyebrow" }, "Notebook"), h("h2", null, n.name),
        h("div", { class: "card" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, `Side thread · shared with ${n.members}`), h("span", { class: "chip scope" }, h("span", { class: "k" }, "Answering from:"), n.name + " notebook")),
          h("div", { class: "msg-user", style: "font-size:13px" }, "Any firm deadlines this quarter?"),
          h("p", { style: "margin:0;font-size:13px" }, "No source in this notebook gives Q1 deadlines yet, so I won't guess. I'll tell you when one lands."),
          h("button", { class: "btn small", style: "align-self:flex-start", onclick: () => Studio.toast("Side threads stay aware of the main thread (mockup)") }, "Continue in side thread")),
        h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Findings"), h("button", { class: "btn small", onclick: () => { goThread(); t.newsletter(); } }, "Make newsletter from this notebook")),
        h("div", { class: "srclist" }, ids.map(srcCard))];
    },
    outputs: () => {
      const kinds = ["Brief", "Newsletter", "Video", "Audio", "Report"];
      return [h("h2", null, "Outputs"), h("p", { class: "lede" }, "Everything Studio made for you. Newsletters are one surface now: built editions, brief re-sends (was My Newsletters) and FTS subscriptions (was Browse)."),
        kinds.map((k) => [h("div", { class: "eyebrow" }, k + (k === "Newsletter" ? "s" : "s")), h("div", { class: "list" }, D.OUTPUTS.filter((o) => o.kind === k).map((o) => h("button", { onclick: () => Studio.toast("Opens in the work pane (mockup)") }, h("span", { class: "grow" }, h("b", null, o.name), h("div", { class: "muted", style: "font-size:12px" }, o.detail)), h("span", { class: "muted", style: "font-size:12px" }, o.when))))])];
    },
    runs: () => [h("h2", null, "Runs"), h("p", { class: "lede" }, "Every agent job that spent, with its estimate and what it used. Tap one for its run record."),
      h("div", { class: "list" }, Studio.runs.map((r) => h("button", { onclick: () => { pane.setRecord(r.steps ? r : synth(r), true); } }, h("span", { class: "k" }, r.kind), h("span", { class: "grow" }, h("b", null, r.name), h("div", { class: "muted", style: "font-size:12px" }, r.when + (r.est ? " · estimate " + r.est + " cr" : ""))), h("span", { class: "num mono" }, (r.cr || 0) + " cr"))))],
    connect: () => [h("h2", null, "Connect and extend"), h("p", { class: "lede" }, "Build, Integrate and Market in one place, out of the main path. API names are unchanged (collections, insight_channels)."),
      h("div", { class: "grid" },
        sect("API & SDK", "Keys, playground, docs, Swagger. On every plan.", ["2 active keys", "Playground", "Docs", "Swagger"]),
        sect("MCP", "Studio connector for Claude, ChatGPT and others. New tools mirror the agent: research runs, ask-in-scope, entity brief.", ["Setup guide", "17 tools"]),
        sect("Connections", "Keys Studio uses for you.", ["HeyGen · your key · connected", "ElevenLabs · platform key", "Open web (Brave) · off for your org", "SEC EDGAR · not built (owner decision)"]),
        sect("Apps", "Tier-gated apps, unchanged.", ["Apollo", "Apollo Pro", "RegLens Pro", "PowerIntell · open-web search until research parity"]))],
    "house-notes": () => {
      const list = h("div", { class: "srclist" });
      const paint = () => { list.innerHTML = ""; Studio.houseNotes.forEach((n) => list.append(h("div", { class: "note" }, h("span", { style: "flex:1", contenteditable: "true" }, n), h("span", { class: "muted", style: "font-size:11px" }, "edit")))); };
      paint();
      const prop = h("div", { class: "note prop" }, h("div", { style: "flex:1" }, h("div", { class: "eyebrow", style: "color:var(--need)" }, "Proposed by Studio · from your edit to the newsletter"), "Save “one-sentence intros in newsletters” as house style?"),
        h("div", { class: "row" }, h("button", { class: "btn small commit", onclick: () => { Studio.houseNotes.push("Newsletters: one-sentence intros"); prop.remove(); paint(); } }, "Accept"), h("button", { class: "btn small ghost", onclick: () => prop.remove() }, "Reject")));
      const dial = h("div", { class: "dial" }, [["Quiet", "answers when asked; watches post only when new"], ["Helpful", "daily brief, blind spots, drafts for approval"], ["Proactive", "also proposes watches and research"]].map(([k, d]) =>
        h("button", { "aria-pressed": String(Studio.dial === k), onclick: (e) => { Studio.dial = k; e.currentTarget.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); } }, h("b", null, k), d)));
      return [h("h2", null, "House notes"), h("p", { class: "lede" }, "What Studio remembers about you and your firm. Readable, editable, and changes wait for your OK. No behavioural tracking."),
        list, prop,
        h("div", { class: "eyebrow" }, "Autonomy"), dial,
        h("p", { class: "muted", style: "font-size:12.5px;margin:0" }, "Never relaxed at any setting: sending to people, sharing outside your org, spending over your ceiling, new recurring spend, deleting, using the open web when your org has it off."),
        h("div", { class: "row" }, h("span", { class: "eyebrow" }, "Ask me before any run over"), h("select", { id: "thr", onchange: (e) => { Studio.threshold = +e.target.value; } }, [10, 25, 50, 100].map((v) => h("option", { value: v, selected: v === Studio.threshold }, v + " cr")))),
        h("div", { class: "eyebrow" }, "Standing grants"), h("div", { class: "list" }, Studio.grants.map((g) => h("div", null, h("span", { class: "grow" }, g.what, h("div", { class: "muted", style: "font-size:12px" }, g.scope)), h("button", { class: "btn small ghost", onclick: (e) => { e.currentTarget.closest("div").remove(); Studio.toast("Grant revoked"); } }, "Revoke")))),
        Studio.exclusions.length ? [h("div", { class: "eyebrow" }, "Exclusions"), h("p", { style: "margin:0" }, Studio.exclusions.join(", "))] : null];
    },
    usage: () => {
      const by = {}; Studio.runs.forEach((r) => (by[r.kind] = (by[r.kind] || 0) + (r.cr || 0)));
      const max = Math.max(1, ...Object.values(by));
      return [h("h2", null, "Usage"), h("p", { class: "lede" }, "Prices are placeholders; the owner is revisiting billing. The surface stays the same for any price list."),
        h("div", { class: "grid" }, h("div", { class: "item" }, h("span", { class: "m" }, "Balance"), h("span", { class: "t num", style: "font-size:24px" }, Studio.balance.toLocaleString() + " cr"), h("span", { class: "m" }, "Pro 25 · 2,500 a month · resets 1 Dec")),
          h("div", { class: "item" }, h("span", { class: "m" }, "Ask me before runs over"), h("span", { class: "t num", style: "font-size:24px" }, Studio.threshold + " cr"), h("span", { class: "m" }, "Under 500 cr this drops to 0: every run asks"))),
        h("div", { class: "eyebrow" }, "This month by kind"), h("div", { class: "bars" }, Object.entries(by).map(([k, v]) => h("div", { class: "b" }, h("span", null, k), h("div", { class: "meter" }, h("i", { style: `width:${(v / max) * 100}%` })), h("span", { class: "num mono" }, v + " cr")))),
        h("div", { class: "row" }, h("button", { class: "btn", onclick: () => { Studio.balance = 120; Studio.threshold = 0; Studio.changed(); Studio.toast("Balance set to 120 cr. Try a research run."); go("thread"); } }, "Simulate a low balance"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Opens checkout (mockup)") }, "Top up"))];
    }
  };
  function sect(title, lede, items) { return h("div", { class: "item" }, h("span", { class: "t" }, title), h("span", { class: "m" }, lede), h("ul", { style: "margin:4px 0 0;padding-left:18px;font-size:12.5px" }, items.map((i) => h("li", null, i)))); }
  function synth(r) {
    const steps = r.kind === "Watch" ? [{ t: "07:00", w: "Cheap check: FTS count since last run", d: r.cr ? "3 new" : "0 new: stopped here", cr: r.cr ? 1 : 0 }].concat(r.cr ? [{ t: "07:01", w: "Wrote 3 cited notes", d: "brief depth", cr: r.cr - 1 }, { t: "07:01", w: "Posted to Today", d: "silent unless new" }] : [])
      : [{ t: "07:00", w: r.kind === "Research" ? "Research run (archived)" : "Built " + r.name, d: "sources and steps kept for 400 days", cr: r.cr }];
    return Object.assign({}, r, { steps });
  }

  /* ---------- mockup bar: width, theme, jobs ---------- */
  document.querySelectorAll("[data-width]").forEach((b) => (b.onclick = () => {
    $("#stage").classList.toggle("phone", b.dataset.width === "phone");
    document.querySelectorAll("[data-width]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  document.querySelectorAll("[data-theme-set]").forEach((b) => (b.onclick = () => {
    const v = b.dataset.themeSet; if (v === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", v);
    document.querySelectorAll("[data-theme-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  const ensure = async () => { if (!t.last) { t.user("What did the FCA say about AI agents this week?"); await t.answer("fca"); } };
  const JOBS = {
    j1: () => t.ask("What did the FCA say about AI agents this week?"),
    j1s: () => t.ask("Find coverage like 'AI agents acting for customers need authorisation'"),
    j1c: () => t.ask("What changed on consumer duty this month in my UK Conduct watch?"),
    j2: async () => { await ensure(); t.user("Go deeper"); t.answer("analysis"); },
    j3: async () => { await ensure(); t.user("Brief me on this every weekday at 7"); t.briefRecurring(); },
    j4: async () => { await ensure(); t.newsletter(); },
    j5: async () => { await ensure(); t.video(); },
    j5a: async () => { await ensure(); t.audio(); },
    j6: () => t.ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"),
    j7: async () => { await ensure(); t.watchCard({}); },
    low: () => { Studio.balance = 120; Studio.changed(); t.ask("How has enforcement against crypto custodians evolved since 2024, and who's next?"); }
  };
  $("#jobs").onchange = (e) => { const k = e.target.value; e.target.value = ""; if (!k) return; goThread(); if (t.busy) return Studio.toast("Wait for the current step to finish"); JOBS[k](); };
  $("#reset").onclick = () => location.reload();
})();

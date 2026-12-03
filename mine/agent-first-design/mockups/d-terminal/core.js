/* Studio 2.0 mockups — shared engine: thread, scripted agent, cost and approval cards, work pane, article panel.
   Every agent reply is scripted. Numbers are placeholders; no network calls are made. */
(function () {
  const D = window.STUDIO_DATA, S = D.S;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }

  /* citations: linked (Outlet, Mon DD, YYYY); numbered [n] in compact (phone) mode */
  function citer() {
    const order = [];
    const c = (...ids) => ids.map((id) => {
      if (!order.includes(id)) order.push(id);
      const s = S[id], n = order.indexOf(id) + 1;
      return `<a class="cite${s.invented ? " nf" : ""}" data-src="${id}" tabindex="0"><span class="l">(${s.outlet}, ${s.date})</span><span class="n">[${n}]</span></a>`;
    }).join(" ");
    c.order = order;
    return c;
  }

  async function stream(el, html) {
    el.innerHTML = html;
    if (reduce) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while ((n = walker.nextNode())) { nodes.push([n, n.nodeValue]); n.nodeValue = ""; }
    for (const [node, text] of nodes) {
      for (let i = 0; i < text.length; i += 4) { node.nodeValue = text.slice(0, i + 4); if (i % 24 === 0) await wait(14); }
    }
  }

  /* ------------------------------------------------------------------ Studio (app-wide state) */
  const Studio = {
    balance: 2400, threshold: 25, runs: D.RUNS.slice(), watches: D.WATCHES.slice(), grants: [
      { what: "Send 'Brief re-send to Board pack list' daily 09:00", scope: "Always · this newsletter" }],
    exclusions: [], dial: "Helpful", houseNotes: [
      "Role: Compliance lead, UK and US coverage", "Jurisdictions: UK (FCA, PRA), US (SEC, FINRA, CFTC)", "House style: UK spelling, short paragraphs, no adjectives in headlines",
      "Audiences: Compliance team (42), Board pack list (9)", "Video: template Briefing · avatar Anna · voice Roger"],
    listeners: [],
    on(fn) { this.listeners.push(fn); },
    changed() { this.listeners.forEach((f) => f()); },
    spend(cr) { this.balance = Math.max(0, this.balance - cr); this.changed(); },
    addRun(run) { this.runs.unshift(run); this.changed(); return run; },
    status(text, live) {
      document.querySelectorAll("[data-status]").forEach((el) => {
        el.classList.toggle("live", !!live);
        const t = el.querySelector(".txt"); if (t) t.textContent = text;
      });
    },
    toast(text) {
      const app = document.querySelector(".app");
      const t = h("div", { class: "toast", role: "status" }, text);
      app.append(t); setTimeout(() => t.remove(), 2600);
    },
    sheet(title, body, onClose) {
      const ov = document.getElementById("overlay");
      ov.innerHTML = "";
      const close = () => { ov.hidden = true; ov.innerHTML = ""; onClose && onClose(); };
      const sheet = h("div", { class: "sheet", role: "dialog", "aria-label": title },
        h("header", null, h("button", { class: "iconbtn", "aria-label": "Back", onclick: close }, "←"), h("h3", null, title), h("button", { class: "iconbtn", "aria-label": "Close", onclick: close }, "✕")),
        h("div", { class: "body" }, body));
      ov.append(sheet); ov.hidden = false;
      ov.onclick = (e) => { if (e.target === ov) close(); };
      Studio.closeSheet = close;
      return sheet;
    },
    menu(anchor, items) {
      document.querySelectorAll(".menu").forEach((m) => m.remove());
      const app = document.querySelector(".app"), ar = anchor.getBoundingClientRect(), pr = app.getBoundingClientRect();
      const m = h("div", { class: "menu", role: "menu" }, items.map((it) => h("button", { role: "menuitem", onclick: () => { m.remove(); it.fn(); } }, h("span", null, it.label), it.hint ? h("small", null, it.hint) : null)));
      app.append(m);
      const left = Math.min(ar.left - pr.left, pr.width - 230), below = ar.bottom - pr.top + 4;
      m.style.left = Math.max(8, left) + "px";
      if (below + 260 > pr.height) m.style.bottom = (pr.bottom - ar.top + 4) + "px"; else m.style.top = below + "px";
      setTimeout(() => document.addEventListener("click", function off(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener("click", off); } }), 0);
    }
  };

  /* ------------------------------------------------------------------ article panel, entity brief, what I used */
  function openArticle(id) {
    const s = S[id]; if (!s) return;
    const cl = (s.cluster || []).map((k) => S[k]);
    Studio.pane && Studio.pane.highlight(id);
    Studio.sheet(s.outlet, [
      h("div", { class: "row" }, s.invented ? h("span", { class: "taginv" }, "INVENTED") : h("span", { class: "tagfts" }, "FTS"), h("span", { class: "muted" }, s.date)),
      h("h3", { style: "margin:0;font-family:var(--f-disp);font-size:17px;text-wrap:balance" }, s.title),
      h("p", { class: "muted", style: "margin:0" }, s.summary),
      h("div", null, h("div", { class: "eyebrow", style: "margin-bottom:4px" }, "Supporting passage"), h("div", { class: "passage" }, s.passage),
        h("div", { class: "muted", style: "font-size:11px;margin-top:4px" }, "Paraphrased for the mockup; the product shows the article's own passage.")),
      h("dl", { class: "kv" }, h("dt", null, "Outlet"), h("dd", null, s.outlet + (s.rawOutlet ? `  (feed label: ${s.rawOutlet})` : "")),
        h("dt", null, "FTS id"), h("dd", { class: "mono" }, s.id ? s.id.slice(0, 22) + "…" : "n/a (invented)"),
        s.entities && s.entities.length ? [h("dt", null, "Entities"), h("dd", null, s.entities.join(" · "))] : null,
        s.dupOf ? [h("dt", null, "Duplicates"), h("dd", null, s.dupOf)] : null),
      cl.length ? h("div", null, h("div", { class: "eyebrow" }, `Same story · +${cl.length} outlets (collapsed)`),
        h("ul", { style: "margin:6px 0 0;padding-left:18px;font-size:12.5px" }, cl.map((c) => h("li", null, `${c.outlet}, ${c.date}${c.syndicated ? " · syndicated copy" : ""}`)))) : null,
      s.url ? h("a", { href: s.url, target: "_blank", rel: "noopener", class: "btn", style: "align-self:flex-start;text-decoration:none" }, "Open original ↗") : null
    ]);
  }
  function openEntity(name) {
    const inSet = Object.keys(S).filter((k) => (S[k].entities || []).includes(name));
    const watches = name === "FCA" ? "UK Conduct" : name === "SEC" || name === "FINRA" ? "Crypto custody enforcement" : "none yet";
    const c = citer();
    Studio.sheet(name, [
      h("div", { class: "eyebrow" }, "Entity brief · ≈ 6 cr in the product"),
      h("dl", { class: "kv" }, h("dt", null, "Watched in"), h("dd", null, watches), h("dt", null, "Trend"), h("dd", null, name === "FCA" || name === "SEC" ? "Not in today's top-10 agencies (FTS trending, 25 Nov)" : "Not fetched in the mockup")),
      h("div", { class: "eyebrow" }, "Latest in FTS (from this mockup's sample)"),
      h("div", { class: "answer", html: "<ul>" + inSet.slice(0, 4).map((k) => `<li>${S[k].title} ${c(k)}</li>`).join("") + "</ul>" }),
      name === "Meta" || name === "Coinbase" ? h("p", { class: "muted" }, "Listed company: the quote, fundamentals and 'explain this move' from Studio's market data appear here (not fetched in the mockup).") : null,
      h("div", { class: "row" }, h("button", { class: "btn small", onclick: () => { Studio.closeSheet(); Studio.active && Studio.active.watchCard({ topic: `news and actions involving ${name}` }); } }, "Watch " + name))
    ]);
  }
  function openUsed(a) {
    Studio.sheet("What I used", [
      h("dl", { class: "kv" }, h("dt", null, "Scope"), h("dd", null, a.scope), h("dt", null, "Depth"), h("dd", null, a.depth), h("dt", null, "Framed for"), h("dd", null, "Compliance (House notes)"),
        h("dt", null, "Engines"), h("dd", null, "Keyword + semantic, blended; syndicated copies collapsed"), h("dt", null, "Model"), h("dd", null, a.depth === "Analysis" ? "Sonnet-class (analysis)" : "Haiku-class (brief)")),
      h("div", { class: "eyebrow" }, "House notes that applied"), h("ul", { style: "margin:0;padding-left:18px" }, h("li", null, "UK spelling, short paragraphs"), h("li", null, "Framed for Compliance: obligations and deadlines first")),
      h("div", { class: "eyebrow" }, `Articles used (${a.sources.length})`),
      h("div", { class: "srclist" }, a.sources.map((id) => srcCard(id))),
      a.dropped ? [h("div", { class: "eyebrow" }, "Dropped"), h("p", { style: "margin:0;font-size:12.5px" }, a.dropped)] : null,
      h("label", { class: "row", style: "font-size:12.5px" }, h("input", { type: "checkbox", id: "noNotes" }), "Answer again without my House notes")
    ]);
  }
  function srcCard(id) {
    const s = S[id];
    return h("button", { class: "src", "data-src-card": id, onclick: () => openArticle(id) },
      h("span", { class: "t" }, s.title),
      h("span", { class: "m" }, s.invented ? h("span", { class: "taginv" }, "INVENTED") : h("span", { class: "tagfts" }, "FTS"), h("span", null, s.outlet), h("span", null, s.date), s.cluster ? h("span", null, `+${s.cluster.length} outlets`) : null));
  }
  document.addEventListener("click", (e) => { const c = e.target.closest(".cite"); if (c) { e.preventDefault(); openArticle(c.dataset.src); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter") { const c = e.target.closest && e.target.closest(".cite"); if (c) openArticle(c.dataset.src); } if (e.key === "Escape" && Studio.closeSheet) Studio.closeSheet(); });

  /* ------------------------------------------------------------------ work pane */
  function Pane(el, hooks) {
    this.el = el; this.hooks = hooks || {}; this.tab = "draft"; this.draft = null; this.sources = []; this.record = null;
    this.render();
  }
  Pane.prototype.render = function () {
    const tabs = [["draft", "Draft"], ["sources", "Sources"], ["record", "Record"]];
    this.el.innerHTML = "";
    const bar = h("div", { class: "tabs", role: "tablist" }, tabs.map(([k, l]) => h("button", { role: "tab", "aria-selected": String(this.tab === k), onclick: () => { this.tab = k; this.render(); } }, l)),
      h("button", { class: "iconbtn x", "aria-label": "Close pane", onclick: () => this.hooks.close && this.hooks.close() }, "✕"));
    const body = h("div", { class: "body" });
    if (this.tab === "draft") body.append(this.draft || h("div", { class: "empty" }, h("div", { class: "big" }, "Drafts and reports open here"), "while the conversation keeps going. Try Make ▾ on an answer, or a research question."));
    if (this.tab === "sources") body.append(this.sources.length ? h("div", { class: "srclist" }, this.sources.map(srcCard)) : h("div", { class: "empty" }, "Sources for the current answer appear here, with hover highlighting from the citations."));
    if (this.tab === "record") body.append(this.record ? recordView(this.record) : h("div", { class: "empty" }, h("div", { class: "big" }, "Run record"), "Every search, read, model call, approval and credit for a run. Exportable."));
    this.el.append(bar, body);
  };
  Pane.prototype.show = function (tab) { if (tab) this.tab = tab; this.render(); this.hooks.reveal && this.hooks.reveal(); };
  Pane.prototype.setDraft = function (node, open) { this.draft = node; if (open) this.show("draft"); else if (this.tab === "draft") this.render(); };
  Pane.prototype.setSources = function (ids) { this.sources = ids.slice(); if (this.tab === "sources") this.render(); };
  Pane.prototype.setRecord = function (run, open) { this.record = run; if (open) this.show("record"); else if (this.tab === "record") this.render(); };
  Pane.prototype.highlight = function (id) {
    this.el.querySelectorAll("[data-src-card]").forEach((c) => c.classList.toggle("lit", c.dataset.srcCard === id));
  };
  function recordView(run) {
    const total = run.steps.reduce((a, s) => a + (s.cr || 0), 0);
    return h("div", null,
      h("div", { class: "row", style: "justify-content:space-between;margin-bottom:6px" }, h("div", null, h("div", { class: "eyebrow" }, run.kind + " · run record"), h("div", { style: "font-family:var(--f-disp);font-weight:600" }, run.name)),
        h("button", { class: "btn small", onclick: () => Studio.toast("Exported run record (PDF + JSON) — mockup") }, "Export")),
      h("ul", { class: "rec" }, run.steps.map((s) => h("li", null, h("span", { class: "t" }, s.t), h("span", { class: "w" }, s.w, s.d ? h("small", null, s.d) : null), h("span", { class: "c num" }, s.cr == null ? "" : s.cr + " cr")))),
      h("div", { class: "rectot num" }, h("span", null, run.est ? `Estimate ${run.est} cr` : "Total"), h("span", null, `Used ${total} cr`)),
      run.who ? h("p", { class: "muted", style: "font-size:12px;margin:0" }, run.who) : null);
  }

  /* ------------------------------------------------------------------ scripted content */
  function fcaBrief(c) {
    return `<ul><li>The FCA set out its approach to agentic AI on 24 November: where a firm builds, deploys or relies on an AI agent, responsibility for its regulatory obligations stays with the firm and its senior managers ${c("fca1")}.</li>
<li>Agents that make payments, arrange credit, issue financial promotions or give advice may need FCA authorisation. The test is what the agent does, not what the provider calls it ${c("fca2", "fca3")}.</li>
<li>The guidance also covers technology providers and social media platforms; some products may need authorisation at launch ${c("fca4")}.</li></ul>`;
  }
  function fcaAnalysis(c) {
    return `<h4>Summary</h4><ul><li>Accountability for an AI agent stays with the regulated firm and its senior managers, including when a third party supplies it ${c("fca1")}.</li><li>Authorisation follows function: payments, credit broking, promotions and advice ${c("fca2", "fca3")}.</li><li>Providers and platforms are in scope as well as firms ${c("fca4")}.</li></ul>
<h4>Analysis</h4><p>The statement applies existing permissions to a new kind of product rather than adding rules. Firms answer for what an agent does on their behalf ${c("fca1")}. For providers, the trigger is the regulated activity performed: an agent that initiates payments or brokers credit is assessed as a payment or credit service ${c("fca2", "fca3")}.</p><p>The audience is wide: regulated firms, technology providers and social media platforms are all addressed, and some products may need authorisation before launch ${c("fca4")}. Coverage linked the statement to consumer agents arriving in the UK ${c("fca2")}.</p>
<h4>What to watch</h4><ul><li>Whether consumer-agent providers apply for authorisation at launch, as the guidance anticipates ${c("fca4")}.</li><li>How firms record senior-manager responsibility for agents bought from third parties ${c("fca1")}.</li></ul>`;
  }
  const SHORT = {
    "Which activities trigger authorisation?": (c) => `<p>Four named in coverage: payment initiation, credit broking, issuing financial promotions and giving financial advice. The provider's label does not decide it; the activity does ${c("fca2", "fca3")}.</p>`,
    "How does this connect to the Consumer Duty?": (c) => `<p>No FTS source in this set links the agentic AI statement to the Consumer Duty directly, so I won't draw the link. The closest item in your scope is a practice note on applying the Duty to retail banks and building societies ${c("lex1")}.</p><p class="muted">Source or silence: the answer stops where the sources stop.</p>`,
    "Who has commented so far?": (c) => `<p>In this set: trade and specialist outlets (Tech Times, FinanceFeeds, The Paypers) and the full statement via Mondo Visione ${c("fca2", "fca3", "fca4", "fca1")}. No FTS source in the set quotes a named firm's response yet.</p>`
  };

  /* ------------------------------------------------------------------ Thread */
  function Thread(el, opts) {
    this.el = el; this.opts = opts || {}; this.last = null; this.busy = false; this.nlDraft = null; this.nlShort = false; this.nlSec = false;
    let stick = true;
    el.addEventListener("scroll", () => { stick = el.scrollHeight - el.scrollTop - el.clientHeight < 120; });
    new MutationObserver(() => { if (stick) el.scrollTop = el.scrollHeight; }).observe(el, { childList: true, subtree: true, characterData: true });
  }
  Thread.prototype.scope = function () { return this.opts.scope || "All FTS news · 7 days"; };
  Thread.prototype.add = function (node) { this.el.append(node); this.el.scrollTop = this.el.scrollHeight; return node; };
  Thread.prototype.user = function (text) { return this.add(h("div", { class: "msg-user" }, text)); };
  Thread.prototype.agent = function (...kids) { return this.add(h("div", { class: "msg-agent" }, h("div", { class: "who" }, h("span", { class: "orb" }), h("b", null, this.opts.agentName || "Studio"), this.opts.where ? h("span", null, "· " + this.opts.where) : null), ...kids)); };
  Thread.prototype.progress = function (title) {
    const txt = h("div", null, title), bar = h("div", { class: "bar" }, h("i")), box = h("div", { class: "progress" }, h("span", { class: "orb" }), h("div", { style: "flex:1;min-width:0" }, txt, bar));
    this.add(box); Studio.status(title, true);
    return {
      step: (t, pct) => { txt.textContent = t; bar.firstChild.style.width = pct + "%"; Studio.status(t, true); this.el.scrollTop = this.el.scrollHeight; },
      done: (t) => { txt.textContent = t; bar.firstChild.style.width = "100%"; box.classList.add("done"); Studio.status(t, false); }
    };
  };

  Thread.prototype.ask = async function (text) {
    if (this.busy) { Studio.toast("Queued: I'll take that after this step"); return; }
    const q = text.trim(); if (!q) return;
    const l = q.toLowerCase();
    this.user(q);
    if (/evolv|since 20|deep research|research run|who'?s next/.test(l)) return this.researchPlan(q);
    if (/brief me/.test(l)) return this.briefRecurring();
    if (/shorter/.test(l)) return this.nlEdit("short");
    if (/sec item|add the sec/.test(l)) return this.nlEdit("sec");
    if (/newsletter/.test(l)) return this.newsletter();
    if (/video/.test(l)) return this.video();
    if (/audio|podcast|read.*aloud/.test(l)) return this.audio();
    if (/^watch|watch this|keep an eye/.test(l)) return this.watchCard({});
    if (/spend|credits|cost me/.test(l)) return this.usageAnswer();
    if (/in my|consumer duty|uk conduct/.test(l)) return this.answer("scope");
    if (SHORT[q]) return this.short(q);
    if (/fca|agent|ai\b|artificial/.test(l)) return this.answer("fca");
    this.agent(h("div", { class: "answer", html: `<p>This mockup scripts a handful of questions, so I can't search for that here. In the product I would search FTS news for it and answer with sources, or say that none were found.</p>` }),
      h("div", { class: "chips" }, ["What did the FCA say about AI agents this week?", "What changed on consumer duty this month in my UK Conduct watch?", "How has enforcement against crypto custodians evolved since 2024, and who's next?"].map((s) => h("button", { class: "chip ask", onclick: () => this.ask(s) }, s))));
  };

  /* answers: kind = fca | scope | widen | analysis */
  Thread.prototype.answer = async function (kind) {
    this.busy = true;
    const c = citer();
    const A = {
      fca: { scope: this.scope(), depth: "Brief", html: fcaBrief(c), cr: 4, ask: Object.keys(SHORT), dropped: "2 off-topic items (an Insurance Business survey published twice under two URLs: one duplicate collapsed)", steps: ["Searching FTS news · keyword + semantic · 7 days", "14 candidates → 4 kept · 2 copies collapsed"] },
      analysis: { scope: this.scope(), depth: "Analysis", html: fcaAnalysis(c), cr: 12, ask: Object.keys(SHORT), ents: ["FCA", "Meta"], tone: "Cautionary and procedural", steps: ["Re-reading the same 4 sources at analysis depth"] },
      scope: { scope: this.opts.inScope || "UK Conduct (watch) · 30 days · FTS only", depth: "Brief", cr: 3, thin: true,
        html: `<p>Only <b>2 articles</b> in ${this.opts.scopeName || "your UK Conduct watch"} match the Consumer Duty in the last 30 days:</p><ul><li>A practice note on how the Consumer Duty applies to retail banks and building societies ${c("lex1")}.</li><li>The FCA's statement on agentic AI, which keeps responsibility for regulatory obligations with the regulated firm and its senior managers ${c("fca1")}.</li></ul>`,
        ask: ["How does this connect to the Consumer Duty?"], steps: ["Searching inside UK Conduct · its regulatory stages · 30 days", "2 articles in scope"] },
      widen: { scope: "All FTS news · 30 days — outside " + (this.opts.scopeName ? "this desk" : "your watch"), out: true, depth: "Brief", cr: 4,
        html: `<p>Widened to all FTS news. Beyond the two in-scope items ${c("lex1", "fca1")}, coverage this month includes the agentic AI authorisation question ${c("fca2")} and a survey finding that 47% of UK adults think large businesses act responsibly ${c("ins1")}.</p>`,
        ask: ["Which activities trigger authorisation?"], dropped: "1 duplicate URL (Insurance Business)", steps: ["Widening scope to all FTS news · 30 days", "31 candidates → 4 kept"] }
    }[kind];
    const prog = this.progress(A.steps[0]);
    await wait(700); if (A.steps[1]) { prog.step(A.steps[1], 60); await wait(600); }
    prog.done(`Answered · ${A.cr} cr`);
    Studio.spend(A.cr);
    const body = h("div", { class: "answer" });
    const scopeChip = h("button", { class: "chip scope" + (A.out ? " out" : ""), title: "Change what I answer from" }, h("span", { class: "k" }, "Answering from:"), A.scope, " ▾");
    const depthChip = h("button", { class: "chip" }, h("span", { class: "k" }, "Depth:"), A.depth, " ▾");
    const msg = this.agent(h("div", { class: "chips" }, scopeChip, depthChip, h("span", { class: "chip" }, h("span", { class: "k" }, "Framed for:"), "Compliance")), body);
    await stream(body, A.html);
    scopeChip.onclick = () => Studio.menu(scopeChip, [
      { label: "All FTS news · 7 days", fn: () => { this.user("Answer from all FTS news"); this.answer("fca"); } },
      { label: "UK Conduct (watch) · 30 days", fn: () => { this.user("Only from my UK Conduct watch"); this.answer("scope"); } },
      { label: "Regulatory: UK FCA + PRA · doc types", hint: "add-on", fn: () => { this.user("Only regulator publications"); this.answer("scope"); } },
      { label: "+ Open web (not FTS)", hint: "if your org allows", fn: () => this.openWeb() }]);
    depthChip.onclick = () => Studio.menu(depthChip, [
      { label: "Brief", hint: "≤250 words", fn: () => { this.user("Shorter"); this.answer("fca"); } },
      { label: "Analysis", hint: "≈ 12 cr", fn: () => { this.user("Go deeper"); this.answer("analysis"); } },
      { label: "Research run", hint: "plan + quote", fn: () => this.researchPlan("How has the FCA's approach to AI in financial services evolved since 2024?") }]);
    if (A.ents) msg.append(h("div", { class: "strip" }, h("span", { class: "rowlabel" }, "Key players"), A.ents.map((e) => h("button", { class: "ent", onclick: () => openEntity(e) }, e)),
      h("span", { class: "rowlabel", style: "margin-left:8px" }, "Tone"), h("span", null, A.tone), h("span", { class: "label-op" }, "an opinion over the cited set")));
    if (A.thin) msg.append(h("div", { class: "card need", style: "padding:10px 12px" }, h("div", { class: "row" }, h("span", null, "Only 2 articles in scope."), h("button", { class: "btn small", onclick: () => { this.user("Widen to all FTS news"); this.answer("widen"); } }, "Widen to all FTS news"), h("span", { class: "muted", style: "font-size:12px" }, "Widening is always your call: I never fall back silently."))));
    msg.append(h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Ask next"), A.ask.map((s) => h("button", { class: "chip ask", onclick: () => { this.user(s); this.short(s); } }, s))));
    msg.append(this.doNext());
    const ans = { scope: A.scope, depth: A.depth, sources: c.order.slice(), dropped: A.dropped, kind };
    msg.append(h("div", { class: "receipt num" }, h("span", null, `${ans.sources.length} sources · ${A.cr} cr · balance ${Studio.balance.toLocaleString()}`), h("button", { onclick: () => openUsed(ans) }, "What I used ›"),
      h("button", { class: "show-phone", onclick: () => Studio.pane.show("sources") }, "Sources ›")));
    this.last = ans; Studio.active = this;
    Studio.pane.setSources(ans.sources);
    this.busy = false;
    return msg;
  };
  Thread.prototype.short = async function (q) {
    const c = citer();
    const prog = this.progress("Re-ranking the articles already retrieved"); await wait(500); prog.done("Answered from the same set · 2 cr"); Studio.spend(2);
    const body = h("div", { class: "answer" }); const msg = this.agent(body); await stream(body, SHORT[q](c));
    msg.append(h("div", { class: "receipt num" }, h("span", null, `${c.order.length} sources · 2 cr`)));
  };
  Thread.prototype.openWeb = function () {
    this.user("Include the open web");
    this.agent(h("div", { class: "card", style: "border-style:dashed;border-color:var(--notfts)" }, h("div", { class: "eyebrow", style: "color:var(--notfts)" }, "From the open web · not FTS sources"),
      h("p", { style: "margin:0;color:var(--notfts)" }, "Results from the labelled open-web source would appear here, in grey, with grey chips and no FTS id. They are never mixed into in-scope answers. If your organisation is FTS-only, this option is not shown."),
      h("p", { class: "muted", style: "margin:0;font-size:12px" }, "Mockup: no open-web call was made.")));
  };
  Thread.prototype.doNext = function () {
    const make = h("button", { class: "chip act" }, "Make ▾");
    make.onclick = () => Studio.menu(make, [
      { label: "Add to my brief", hint: "tomorrow 07:00", fn: () => { Studio.toast("Added to tomorrow's 07:00 brief"); this.agent(h("p", { class: "donechip", style: "margin:0" }, "✓ Added to tomorrow's brief, with its 4 sources. No cost now; it's part of the brief's run.")); } },
      { label: "Brief me on this every weekday", fn: () => { this.user("Brief me on this every weekday at 7"); this.briefRecurring(); } },
      { label: "Newsletter", fn: () => this.newsletter() },
      { label: "Video", hint: "HeyGen", fn: () => this.video() },
      { label: "Audio", fn: () => this.audio() },
      { label: "Report · risk assessment", hint: "≈ 5 cr", fn: () => this.report() }]);
    return h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Do next"),
      h("button", { class: "chip act", onclick: () => this.watchCard({}) }, "◎ Watch this"), make,
      h("button", { class: "chip", onclick: () => { Studio.toast(`Saved to ${this.opts.notebook || "notebook UK Conduct"} with its sources`); } }, "Save to " + (this.opts.saveLabel || "notebook")),
      h("button", { class: "chip", onclick: () => Studio.toast("Team link copied: only people signed in to your org can open it. Public links are off.") }, "Share"));
  };

  /* --- cost card (drawn by the app) */
  Thread.prototype.costCard = function (o) {
    const low = Studio.balance < o.hi;
    const runBtn = h("button", { class: "btn commit", disabled: low }, o.go || "Run");
    const card = h("div", { class: "card costcard need" },
      h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, o.eyebrow || "Quote · waiting on you"), h("span", { class: "drawn" }, "Drawn by Studio, not the model")),
      o.title ? h("h3", null, o.title) : null,
      o.plan ? o.plan : null,
      h("div", { class: "row", style: "align-items:baseline;gap:14px" }, h("span", { class: "figure num" }, o.lo === o.hi ? `≈ ${o.lo} cr` : `≈ ${o.lo}–${o.hi} cr`), o.per ? h("span", { class: "muted" }, o.per) : null),
      h("dl", null, (o.rows || []).map(([k, v]) => [h("dt", null, k), h("dd", null, v)]), h("dt", null, "Balance after"), h("dd", { class: "num" }, `≈ ${(Studio.balance - o.hi).toLocaleString()} cr (now ${Studio.balance.toLocaleString()})`)),
      low ? h("div", { class: "alt", style: "border-color:var(--bad);color:var(--fg)" }, `Not enough credits for this run. Nothing has been spent. `, h("button", { class: "btn small", onclick: () => Studio.toast("Opens Usage › Top up (mockup)") }, "Top up"), " ", h("button", { class: "btn small ghost", onclick: () => Studio.toast("Request sent to your admin (mockup)") }, "Ask your admin")) : null,
      o.alt ? h("div", { class: "alt" }, "Cheaper version: " + o.alt) : null,
      h("div", { class: "grants" }, runBtn, o.alt ? h("button", { class: "btn", "data-k": "cheap" }, "Cheaper version") : null, o.edit ? h("button", { class: "btn ghost", "data-k": "edit" }, "Edit plan") : null, h("button", { class: "btn ghost", "data-k": "no" }, "Not now")));
    return new Promise((resolve) => {
      runBtn.onclick = () => { card.querySelectorAll(".grants button").forEach((b) => (b.disabled = true)); card.classList.remove("need"); card.querySelector(".eyebrow").textContent = "Approved · once"; resolve("run"); };
      card.querySelectorAll(".grants [data-k]").forEach((b) => b.onclick = () => {
        if (b.dataset.k === "edit") return o.edit(card);
        card.querySelectorAll(".grants button").forEach((x) => (x.disabled = true)); card.classList.remove("need");
        card.querySelector(".eyebrow").textContent = b.dataset.k === "no" ? "Not run · nothing spent" : "Cheaper version chosen"; resolve(b.dataset.k);
      });
      this.agent(o.lead ? h("p", { style: "margin:0" }, o.lead) : null, card);
    });
  };

  /* --- approval card (send / publish) */
  Thread.prototype.approval = function (o) {
    const card = h("div", { class: "card need" },
      h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Approval needed · the human commits"), h("span", { class: "drawn" }, "Drawn by Studio, not the model")),
      h("h3", null, o.action),
      h("dl", { class: "kv" }, o.rows.map(([k, v]) => [h("dt", null, k), h("dd", null, v)])),
      h("button", { class: "btn small ghost", style: "align-self:flex-start", onclick: () => o.details && o.details() }, "See details"),
      h("div", { class: "grants" }, o.grants.map((g, i) => h("button", { class: "btn" + (i === 0 ? " commit" : ""), "data-g": g }, g)), h("button", { class: "btn ghost", "data-g": "Deny" }, "Deny")));
    return new Promise((resolve) => {
      card.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => {
        card.querySelectorAll("[data-g]").forEach((x) => (x.disabled = true)); card.classList.remove("need");
        card.querySelector(".eyebrow").textContent = b.dataset.g === "Deny" ? "Denied · nothing sent" : "Approved · " + b.dataset.g;
        resolve(b.dataset.g);
      });
      this.agent(card);
    });
  };

  /* --- Job 3: recurring brief */
  Thread.prototype.briefRecurring = async function () {
    const r = await this.costCard({ eyebrow: "New recurring spend · waiting on you", title: "Brief: FCA and AI agents · weekdays 07:00", lo: 6, hi: 6, per: "per day with news · 0 on quiet days",
      rows: [["Delivers", "Email + listen, in your house style"], ["Monthly cap", "120 cr (stops and asks if reached)"], ["Scope", "All FTS news · 24 h"]], go: "Start brief" });
    if (r !== "run") return this.agent(h("p", { class: "denied", style: "margin:0" }, "No brief created. Nothing spent."));
    Studio.addRun({ id: "r-nb", name: "Brief: FCA and AI agents (set up)", kind: "Brief", when: "Now", cr: 0, est: "≈ 6/day" });
    this.agent(h("p", { class: "donechip", style: "margin:0" }, "✓ Brief created. First one tomorrow at 07:00; it appears in Today and your inbox. Change it any time by asking."));
  };

  /* --- Job 4: newsletter */
  Thread.prototype.nlDoc = function () {
    const c = citer();
    const intro = this.nlShort ? "The FCA set out how it expects firms to handle AI agents." : "This week the FCA set out how it expects firms to handle AI agents, and a new practice note covers how the Consumer Duty applies to retail banks and building societies.";
    const sec = this.nlSec ? `<h5>Also this week · US</h5><p>The SEC sued eight Colorado-registered entities over fake crypto trading platforms that allegedly took more than $37 million from U.S. investors ${c("sec1")}.</p>` : "";
    const doc = h("div", { class: "doc" },
      h("div", { class: "eyebrow" }, "Newsletter draft · not sent"), h("h2", null, "UK Conduct Weekly"), h("div", { class: "muted", style: "font-size:12px" }, "Edition of 25 Nov 2026"),
      h("div", { class: "docchips" }, h("button", { class: "chip", onclick: (e) => Studio.menu(e.currentTarget, [{ label: "Compliance team", hint: "42", fn: () => {} }, { label: "Board pack list", hint: "9", fn: () => {} }, { label: "Just me", fn: () => {} }]) }, h("span", { class: "k" }, "Audience:"), "Compliance team (42) ▾"),
        h("span", { class: "chip" }, h("span", { class: "k" }, "Schedule:"), "Mondays 09:00"), h("span", { class: "chip" }, h("span", { class: "k" }, "Style:"), "House style"), h("span", { class: "chip" }, h("span", { class: "k" }, "Sources:"), "FTS only")),
      h("div", { html: `<p class="hl">${intro}</p>
<h5>AI agents: responsibility stays with the firm</h5><p>Where a firm builds, deploys or relies on an AI agent, including one supplied by a third party, responsibility for its regulatory obligations remains with the firm and its senior managers ${c("fca1")}.</p>
<h5>Authorisation follows function</h5><p>Agents that make payments, arrange credit, issue financial promotions or give advice may need authorisation; what the agent does decides it ${c("fca2", "fca3")}. Technology providers and social platforms are also addressed ${c("fca4")}.</p>
<h5>Consumer Duty</h5><p>A new practice note covers the Duty's application to retail banks and building societies ${c("lex1")}.</p>${sec}
<p class="muted" style="font-size:12px;border-top:1px solid var(--line);padding-top:8px">Prepared with Studio's agent from FTS sources · reviewed by ________ (your name goes here before sending)</p>` }),
      h("div", { class: "row" }, h("button", { class: "btn commit", onclick: () => this.nlSend() }, "Send for approval"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Exported as HTML and PDF (mockup)") }, "Export")));
    Studio.pane.setSources(c.order);
    return doc;
  };
  Thread.prototype.newsletter = async function () {
    const prog = this.progress("Drafting from this answer and its sources · house style");
    await wait(900); prog.done("Draft ready · 3 cr"); Studio.spend(3);
    Studio.pane.setDraft(this.nlDoc(), true);
    const msg = this.agent(h("p", { style: "margin:0" }, "Drafted UK Conduct Weekly from this answer and 4 FTS sources, in your house style. Audience and schedule come from your last edition. Edit it in the pane, or tell me what to change."),
      h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Change"), h("button", { class: "chip ask", onclick: () => { this.user("Shorter intro"); this.nlEdit("short"); } }, "Shorter intro"), h("button", { class: "chip ask", onclick: () => { this.user("Add the SEC item"); this.nlEdit("sec"); } }, "Add the SEC item"),
        h("button", { class: "chip show-phone", onclick: () => Studio.pane.show("draft") }, "Open draft ›"), h("button", { class: "chip act", onclick: () => this.nlSend() }, "Send for approval")));
    return msg;
  };
  Thread.prototype.nlEdit = async function (k) {
    if (k === "short") this.nlShort = true; else this.nlSec = true;
    const prog = this.progress("Editing the draft"); await wait(500); prog.done("Draft updated · 1 cr"); Studio.spend(1);
    Studio.pane.setDraft(this.nlDoc(), true);
    this.agent(h("p", { style: "margin:0" }, k === "short" ? "Intro cut to one sentence." : "Added the SEC case as 'Also this week · US', with its source (5 outlets carried it; one is cited)."));
  };
  Thread.prototype.nlSend = async function () {
    const g = await this.approval({ action: "Send 'UK Conduct Weekly' to Compliance team now, then every Monday at 09:00",
      rows: [["Recipients", "42 people · Compliance team list"], ["Cost", "0 cr (email included in your plan)"], ["Sources", "FTS only · 4–5 articles cited"], ["Note added", "Prepared with Studio's agent"]],
      grants: ["Once", "Always for this newsletter"], details: () => Studio.pane.show("draft") });
    if (g === "Deny") return this.agent(h("p", { class: "denied", style: "margin:0" }, "Not sent. The draft stays in Outputs › Newsletters."));
    const prog = this.progress("Sending to 42 recipients"); await wait(500); prog.step("Delivered 30 of 42", 70); await wait(500); prog.done("Delivered 42 of 42 · 0 failed");
    const run = Studio.addRun({ id: "r-nl", name: "UK Conduct Weekly · 25 Nov", kind: "Newsletter", when: "Now", cr: 3, est: "≈ 3",
      steps: [{ t: "00:00", w: "Draft from answer + 4 sources", d: "house style", cr: 3 }, { t: "00:41", w: "Approved by you", d: "grant: " + g }, { t: "00:42", w: "Sent to Compliance team", d: "42 delivered · 0 failed · 0 unverified", cr: 0 }],
      who: g === "Always for this newsletter" ? "Standing grant saved: future Monday editions send without asking. Revoke in House notes › Grants." : null });
    if (g !== "Once") Studio.grants.push({ what: "Send 'UK Conduct Weekly' to Compliance team, Mondays 09:00", scope: "Always · this newsletter" });
    Studio.pane.setRecord(run);
    this.agent(h("p", { class: "donechip", style: "margin:0" }, "✓ Sent. 42 delivered, 0 failed."), h("div", { class: "receipt" }, h("span", null, "3 cr for the draft · balance " + Studio.balance.toLocaleString()), h("button", { onclick: () => Studio.pane.show("record") }, "Run record ›")));
  };

  /* --- Job 5: video and audio */
  Thread.prototype.video = async function () {
    const r = await this.costCard({ title: "60-second video of this answer", lo: 4, hi: 4, per: "Studio part (script)", go: "Make video",
      rows: [["Template", "Briefing · avatar Anna · voice Roger (House notes)"], ["Rendering", "Billed by HeyGen to your account, not Studio credits"], ["Ready in", "2–5 minutes · link lasts 7 days"]] });
    if (r !== "run") return this.agent(h("p", { class: "denied", style: "margin:0" }, "No video made. Nothing spent."));
    const prog = this.progress("Writing a 60-second script from the answer"); await wait(700); prog.step("Sent to HeyGen · rendering", 45); await wait(1200); prog.step("Rendering · 80%", 80); await wait(700); prog.done("Video ready · 0:58 · 4 cr"); Studio.spend(4);
    const c = citer();
    const doc = h("div", { class: "doc" }, h("div", { class: "eyebrow" }, "Video · rendered by HeyGen"), h("h2", null, "FCA on AI agents, in 60 seconds"),
      h("div", { class: "video", style: "margin:10px 0" }, h("div", { class: "play" }, "▶"), h("span", { class: "cap" }, "AI avatar · 0:58 · placeholder")),
      h("h5", null, "Script"), h("div", { html: `<p>The FCA says firms stay responsible for AI agents they use ${c("fca1")}. Agents that pay, broker credit, promote or advise may need authorisation ${c("fca2")}. Providers and platforms are covered too ${c("fca4")}.</p>` }),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: () => this.approval({ action: "Email this video to Compliance team", rows: [["Recipients", "42 people"], ["Cost", "0 cr"]], grants: ["Once"] }) }, "Email…"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Download starts in the product (mockup)") }, "Download")));
    Studio.pane.setDraft(doc, true);
    this.agent(h("p", { style: "margin:0" }, "Video ready (0:58). It's in the pane and in Outputs › Video; the link expires in 7 days."), h("button", { class: "chip show-phone", onclick: () => Studio.pane.show("draft") }, "Open video ›"));
  };
  Thread.prototype.audio = async function () {
    const prog = this.progress("Under your 25 cr threshold, so starting · writing for the ear"); await wait(700); prog.step("Voicing · Roger", 60); await wait(800); prog.done("Audio ready · 1:12 · 3 cr"); Studio.spend(3);
    const player = h("div", { class: "audio" }, h("button", { class: "pb", "aria-label": "Play", onclick: () => Studio.toast("Playback in the product (mockup)") }, "▶"), h("div", { class: "wave" }), h("span", { class: "num muted" }, "1:12"));
    Studio.pane.setDraft(h("div", { class: "doc" }, h("div", { class: "eyebrow" }, "Audio · ElevenLabs voice Roger"), h("h2", null, "FCA on AI agents"), player.cloneNode(true), h("p", { class: "muted" }, "Kept for 24 hours; emailed to you as well.")));
    this.agent(player, h("div", { class: "receipt" }, h("span", null, "3 cr · ran without asking because it was under your 25 cr threshold")));
  };
  Thread.prototype.report = async function () {
    const prog = this.progress("Reformatting as a risk assessment · same sources"); await wait(800); prog.done("Report ready · 5 cr"); Studio.spend(5);
    const c = citer();
    Studio.pane.setDraft(h("div", { class: "doc" }, h("div", { class: "eyebrow" }, "Report · style: Risk assessment"), h("h2", null, "Agentic AI: conduct risk assessment"),
      h("div", { html: `<h5>Risk</h5><p>Unauthorised regulated activity by an AI agent used or offered by the firm ${c("fca2", "fca3")}.</p><h5>Accountability</h5><p>Remains with the firm and senior managers, including for third-party agents ${c("fca1")}.</p><h5>Exposure</h5><p>Payments, credit broking, financial promotions, advice ${c("fca2")}.</p><h5>Next review</h5><p>When providers' authorisation decisions are reported ${c("fca4")}.</p>` })), true);
    this.agent(h("p", { style: "margin:0" }, "Same four sources, risk-assessment style (one of your 12 formats). It's in the pane."));
  };

  /* --- Job 7: watch this */
  Thread.prototype.watchCard = async function (o) {
    const topic = o.topic || "FCA statements, guidance and enforcement on AI agents in financial services";
    const opts = { check: ["daily at 07:00", "weekdays at 07:00", "every 6 hours"], lands: this.opts.lands || ["notebook UK Conduct", "a new notebook 'AI agents'"], cap: ["100 cr", "50 cr", "200 cr"] };
    const st = { check: 0, lands: 0, cap: 0 };
    const part = (k) => { const b = h("button", { title: "Tap to change" }, opts[k][0]); b.onclick = () => { st[k] = (st[k] + 1) % opts[k].length; b.textContent = opts[k][st[k]]; }; return b; };
    const rule = h("div", { class: "rule" }, "Tell me when FTS news covers ", h("b", null, topic), "; check ", part("check"), "; ", h("b", null, "quiet unless something is new"), "; findings land in ", part("lands"), "; cap ", part("cap"), " a month.");
    const go = h("button", { class: "btn commit" }, "Start watching"), no = h("button", { class: "btn ghost" }, "Not now");
    const card = h("div", { class: "card need" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "New watch · waiting on you"), h("span", { class: "drawn" }, "Drawn by Studio")), rule,
      h("div", { class: "muted", style: "font-size:12.5px" }, "≈ 1 cr per check, ≈ 5 cr when something is new, 0 when the cheap check finds nothing. Underneath: a collection + a recipe + where findings land, as today."),
      h("div", { class: "grants" }, go, no));
    this.agent(card);
    go.onclick = () => {
      card.classList.remove("need"); card.querySelectorAll(".grants button").forEach((b) => (b.disabled = true)); card.querySelector(".eyebrow").textContent = "Watching";
      const w = { id: "w-new" + Date.now(), name: o.topic ? o.topic.replace(/^news and actions involving /, "") : "AI agents (FCA)", rule: topic, schedule: opts.check[st.check], isNew: 0, month: 0, cap: parseInt(opts.cap[st.cap]), quiet: 0, lands: opts.lands[st.lands].replace(/^notebook |^desk /, ""), type: "Global news", fresh: true };
      Studio.watches.unshift(w); Studio.changed(); this.opts.onWatch && this.opts.onWatch(w);
      this.agent(h("p", { class: "donechip", style: "margin:0" }, `✓ Watching. First check ${opts.check[st.check].replace("daily at ", "tomorrow at ")}. You'll hear from me only when something is new.`));
    };
    no.onclick = () => { card.classList.remove("need"); card.querySelectorAll(".grants button").forEach((b) => (b.disabled = true)); card.querySelector(".eyebrow").textContent = "Not created"; };
  };

  Thread.prototype.usageAnswer = function () {
    const tot = Studio.runs.reduce((a, r) => a + (r.cr || 0), 0);
    this.agent(h("div", { class: "answer", html: `<p>This week: <b class="num">${tot} cr</b> across ${Studio.runs.length} runs. Balance <b class="num">${Studio.balance.toLocaleString()} cr</b>. The biggest was a research run (141 cr). Quiet watch checks cost 0.</p>` }));
  };

  /* --- Job 6: research run */
  Thread.prototype.researchPlan = async function (q) {
    this.busy = true;
    const prog = this.progress("Planning a research run"); await wait(800); prog.done("Plan ready · waiting on you"); this.busy = false;
    const subs = ["What did the SEC change on crypto custody guidance in 2025–26?", "Which enforcement actions involved custody or fake platforms?", "How has the SEC's enforcement posture shifted under current leadership?", "What have courts decided in related exchange cases?", "Which custody rule changes are pending?", "Who is likely to be next? (FTS sources may not say)"];
    let lo = 110, hi = 160;
    const list = h("ol", { class: "plan" }, subs.map((s) => h("li", null, s)));
    const plan = h("div", null, h("div", { class: "eyebrow", style: "margin-bottom:4px" }, "Sub-questions"), list,
      h("dl", { class: "kv", style: "margin-top:8px" }, h("dt", null, "Window"), h("dd", null, "Jan 2024 – 25 Nov 2026 · split into 12 quarterly slices"), h("dt", null, "Scope"), h("dd", null, this.opts.researchScope || "All FTS news · FTS only"),
        h("dt", null, "Report"), h("dd", null, "Summary · Timeline · Sections · Key players · What to watch · Open questions")));
    const r = await this.costCard({ eyebrow: "Research plan · waiting on you", title: q.length > 90 ? q.slice(0, 88) + "…" : q, plan, lo, hi, per: "runs in the background · 3–6 min",
      rows: [["Reads", "≈ 40–80 articles, full text of the top 12"], ["Model", "Sonnet-class synthesis"]], alt: "Analysis depth over 12 months ≈ 22 cr", edit: (card) => {
        list.querySelectorAll("li").forEach((li) => { if (li.querySelector("button")) return; const x = h("button", { class: "btn small ghost", style: "margin-left:6px", "aria-label": "Remove" }, "×"); x.onclick = () => { li.remove(); lo -= 15; hi -= 15; card.querySelector(".figure").textContent = `≈ ${lo}–${hi} cr`; }; li.append(x); });
        Studio.toast("Remove sub-questions to lower the estimate, or type changes");
      } });
    if (r === "no") return this.agent(h("p", { class: "denied", style: "margin:0" }, "Not run. The plan is saved as a draft in Runs. Nothing spent."));
    if (r === "cheap") { this.user("Do the cheaper version"); return this.answer("analysis"); }
    return this.research(lo, hi);
  };
  Thread.prototype.research = async function (lo, hi) {
    this.busy = true;
    const run = Studio.addRun({ id: "r-res", name: "Crypto custody enforcement since 2024", kind: "Research", when: "Now", cr: 0, est: `${lo}–${hi}`, steps: [] });
    const steps = [
      { t: "00:00", w: "Plan approved", d: "grant: once · estimate " + lo + "–" + hi + " cr", cr: 1 },
      { t: "00:04", w: "Keyword search × 12 quarterly slices", d: "scope All FTS news · 212 hits (one long-window query returned 0, so the window is sliced)", cr: 36 },
      { t: "00:19", w: "Semantic search × 6 sub-questions", d: "topK 50 each · 300 candidates", cr: 6 },
      { t: "00:31", w: "Collapse syndicated copies", d: "512 → 58 unique · 7 clusters, e.g. Newstarget / NaturalNews", cr: 0 },
      { t: "00:33", w: "Full text × 12 top articles", d: "fair-use excerpts kept", cr: 24 },
      { t: "00:58", w: "Resolve entities × 9", d: "SEC, FINRA, Paul Atkins, David Woodcock, Coinbase …", cr: 5 },
      { t: "01:10", w: "Notes per sub-question", d: "every claim tied to an FTS id", cr: 34 },
      { t: "01:52", w: "Write report", d: "3 sentences dropped: no source", cr: 26 },
      { t: "02:05", w: "Saved to Outputs › Reports", d: "push sent", cr: 0 }];
    run.steps = []; Studio.pane.setRecord(run, true);
    const prog = this.progress("Research run started");
    let used = 0;
    for (let i = 0; i < steps.length; i++) {
      await wait(i === 0 ? 300 : 900);
      run.steps.push(steps[i]); used += steps[i].cr; run.cr = used;
      prog.step(`${steps[i].w} · ${used} of ~${hi} cr`, Math.round(((i + 1) / steps.length) * 100));
      Studio.pane.setRecord(run); Studio.changed();
      if (i === 5) Studio.pane.setDraft(this.reportDoc(true), false);
    }
    Studio.spend(used);
    prog.done(`Research run finished · used ${used} of ${lo}–${hi} cr`);
    Studio.pane.setDraft(this.reportDoc(false), true);
    this.busy = false;
    const msg = this.agent(h("p", { style: "margin:0" }, "The report is in the pane: 4 summary points, a timeline of 6 dated events, key players and open questions. Every sentence carries an FTS source; I dropped three that had none."),
      h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Ask next"), ["Which of these cases involved custody specifically?", "Compare the SEC's posture with the FCA's"].map((s) => h("button", { class: "chip ask", onclick: () => { this.user(s); this.agent(h("p", { class: "muted", style: "margin:0" }, "Scripted mockup: follow-ups re-rank the run's 58 articles first, then search only if needed.")); } }, s))),
      h("div", { class: "chips" }, h("span", { class: "rowlabel" }, "Do next"), h("button", { class: "chip act", onclick: () => this.newsletter() }, "Newsletter from this"), h("button", { class: "chip act", onclick: () => this.watchCard({ topic: "crypto custody enforcement and guidance (re-run this research monthly)" }) }, "Re-run monthly"), h("button", { class: "chip show-phone", onclick: () => Studio.pane.show("draft") }, "Open report ›")),
      h("div", { class: "receipt num" }, h("span", null, `58 sources · ${used} cr (estimate ${lo}–${hi}) · balance ${Studio.balance.toLocaleString()}`), h("button", { onclick: () => Studio.pane.show("record") }, "Run record ›")));
    return msg;
  };
  Thread.prototype.reportDoc = function (partial) {
    const c = citer();
    const html = `<h5>Summary</h5><ul><li>Through 2025 the SEC moved custody policy from enforcement towards guidance: a Crypto Task Force roundtable in April ${c("cu1")}, withdrawal of the joint SEC–FINRA broker-dealer custody statement with new FAQs in May ${c("cu2")}, and staff guidance in October ${c("cu3")}.</li>
<li>In August 2026 the SEC sent a custody modernisation proposal for White House review while a Clarity Act vote stalled ${c("cu4")}.</li>
<li>Enforcement now centres on fraud: the enforcement director describes a "back to basics" approach ${c("ml1")}, and the November case against eight Colorado entities alleges more than $37 million taken through fake platforms ${c("sec1")}.</li>
<li>Private litigation is narrowing too: a court dismissed the TerraUSD class action against Coinbase without leave to amend ${c("cb1")}.</li></ul>` + (partial ? `<p class="muted">Writing… sections fill in as the run continues.</p>` : `
<h5>Timeline</h5><ul class="timeline"><li><span class="d">30 Apr 2025</span>SEC Crypto Task Force roundtable on custody ${c("cu1")}</li><li><span class="d">16 May 2025</span>SEC and FINRA rescind broker-dealer custody statement; FAQs issued ${c("cu2")}</li><li><span class="d">6 Oct 2025</span>SEC staff guidance on crypto custody ${c("cu3")}</li><li><span class="d">26 Aug 2026</span>Custody proposal sent to the White House ${c("cu4")}</li><li><span class="d">Oct 2026</span>Enforcement "back to basics" under Director Woodcock ${c("ml1")}</li><li><span class="d">19 Nov 2026</span>SEC sues eight Colorado entities over fake crypto platforms ${c("sec1")}</li></ul>
<h5>Key players</h5><p>SEC (Chairman Paul Atkins; Enforcement Director David Woodcock) ${c("ml1")}, FINRA ${c("cu2")}, Coinbase ${c("cb1")}.</p>
<h5>What to watch</h5><ul><li>Progress of the custody proposal under White House review ${c("cu4")}.</li><li>More fraud cases built like the Colorado complaint ${c("sec1")}.</li></ul>
<h5>Open questions · not covered by FTS sources</h5><ul><li>No FTS source in this run names custodians under investigation, so "who's next" is not answered.</li><li>2024 coverage was thin in this run; a wider 2024 slice would cost ≈ 20 cr more.</li></ul>`);
    const doc = h("div", { class: "doc" }, h("div", { class: "eyebrow" }, partial ? "Research report · writing" : "Research report · 58 sources · FTS only"), h("h2", null, "Crypto custody enforcement since 2024"),
      h("div", { class: "muted", style: "font-size:12px" }, "Scripted for the mockup over real FTS articles (25 Nov 2026 sample)"), h("div", { html }),
      partial ? null : h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn", onclick: () => this.newsletter() }, "Make newsletter"), h("button", { class: "btn ghost", onclick: () => Studio.toast("Exported MD / HTML / PDF (mockup)") }, "Export")));
    Studio.pane.setSources(c.order);
    return doc;
  };

  /* ------------------------------------------------------------------ Today card (B) and shared bits */
  function todayCard(t, hooks) {
    const c = citer();
    const brief = `<ol><li>The FCA set out its approach to agentic AI: firms stay responsible for agents they build, deploy or rely on ${c("fca1")}.</li>
<li>AI agents that pay, broker credit, promote or advise may need FCA authorisation ${c("fca2")}.</li>
<li>The SEC sued eight Colorado entities over fake crypto platforms; more than $37 million allegedly taken ${c("sec1")}.</li>
<li>SEC enforcement is going "back to basics" under Director Woodcock ${c("ml1")}.</li>
<li>A court dismissed the TerraUSD class action against Coinbase without leave to amend ${c("cb1")}.</li></ol>`;
    const T = D.TRENDING;
    const card = h("div", { class: "card today" },
      h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, "Today · your brief · 07:00"), h("div", { class: "row" }, h("button", { class: "btn small ghost", onclick: () => t.audio() }, "▶ Listen"), h("span", { class: "muted", style: "font-size:12px" }, "9 cr"))),
      h("div", { class: "answer", html: brief }),
      h("div", { class: "sec" }, h("span", { class: "eyebrow" }, "Your watches"), h("div", { class: "wline" }, Studio.watches.map((w) => h("button", { class: "wl " + (w.isNew ? "new" : "quiet"), onclick: () => hooks.openWatch(w) }, `${w.name} · ${w.isNew ? w.isNew + " new" : "quiet since Mon"}`)))),
      h("div", { class: "sec" }, h("span", { class: "eyebrow" }, "You may be missing"),
        h("div", null, h("b", null, T.name), h("span", { class: "muted" }, ` · trend score ${T.score} (${T.note}) · not on any of your watches`)),
        h("div", { class: "row" }, h("button", { class: "btn small", onclick: () => { t.user("Brief me on " + T.name); t.agent(h("div", { class: "answer", html: "<p>In the product this runs a 72-hour search on the USTR and writes 120–200 words with sources (≈ 8 cr). The mockup did not fetch USTR articles, so I stop here rather than write it without sources.</p>" })); } }, "Brief me · ≈ 8 cr"),
          h("button", { class: "btn small", onclick: () => t.watchCard({ topic: "news and actions involving the US Trade Representative" }) }, "Watch"),
          h("button", { class: "btn small ghost", onclick: (e) => { Studio.exclusions.push(T.name); e.currentTarget.parentElement.replaceWith(h("div", { class: "muted", style: "font-size:12.5px" }, "Noted: not relevant. Saved to House notes › Exclusions. ", h("button", { class: "btn small ghost", onclick: () => Studio.toast("Undone") }, "Undo"))); } }, "Not relevant"))),
      h("div", { class: "sec need", style: "margin:4px -16px -14px;padding:10px 16px 14px;border-radius:0 0 12px 12px" }, h("span", { class: "eyebrow" }, "Waiting on you"),
        h("div", { class: "row", style: "justify-content:space-between" }, h("span", null, h("b", null, "UK Conduct Weekly"), h("span", { class: "muted" }, " · draft ready · 42 recipients")), h("button", { class: "btn small", onclick: () => { t.user("Show me the newsletter draft"); t.newsletter(); } }, "Review"))));
    return card;
  }

  window.Studio = Studio;
  window.StudioKit = { h, citer, stream, wait, Thread, Pane, todayCard, openArticle, openEntity, openUsed, srcCard, recordView };
})();

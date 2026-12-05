/* Studio 2.0 mockups — content.
   FTS items: real articles from six Studio MCP reads on 25 Nov 2026 (titles, outlets, dates, URLs, FTS ids as returned, cut to their first 100 characters;
   outlet names normalised the way G7 proposes). Summaries and "supporting passage" lines are short paraphrases written
   for the mockup, not quotations. Items marked invented:true are made up, with made-up outlets. */
window.STUDIO_DATA = (function () {
  const S = {
    fca1: { fts: true, title: "UK Financial Conduct Authority Statement: Our Approach To Agentic AI", outlet: "Mondo Visione", rawOutlet: "mondovisione.com", date: "Nov 24, 2026",
      url: "https://mondovisione.com/media-and-resources/news/uk-financial-conduct-authority-statement-our-approach-to-agentic-ai-20261124/",
      id: "yCmy-1iF8uUIDfZKG7esu9l_NnYDzJR8W3tK2ZMUS7tDO_8tkMFAj5kx9gaNgBuotUfRpYlWqkOzY3R9e6WwJDWptrmZ",
      summary: "The FCA's statement for firms that build, deploy or rely on agentic AI.",
      passage: "Where a firm uses agentic AI, including through a third-party provider, responsibility for its regulatory obligations stays with the firm and its senior managers.",
      entities: ["FCA"] },
    fca2: { fts: true, title: "FCA AI Agent Warning: Payments, Credit Broking or Advice May Need Authorization as Meta Muse Hits UK", outlet: "Tech Times", date: "Nov 25, 2026",
      url: "https://www.techtimes.com/articles/331473/20261125/fca-ai-agent-warning-payments-credit-broking-advice-may-need-authorization-meta-muse-hits-uk.htm",
      id: "fV9qXadvyRf9Tig56BLtrJUjxDGxSan-d3HyydguErX5z9UVDA-ICGlylf0_MQdB43GhLSh_bocOXpk8Fw8W8eTR1OWdfjdig",
      summary: "AI agents that make payments, arrange borrowing, issue promotions or give advice may need FCA authorisation.",
      passage: "The test is what the agent does (payment initiation, credit broking, advice), not how the provider labels it.",
      entities: ["FCA", "Meta"], cluster: ["fca3"] },
    fca3: { fts: true, title: "FCA Agentic AI Statement: Who Answers When an Agent Pays?", outlet: "FinanceFeeds", date: "Nov 25, 2026",
      url: "https://financefeeds.com/when-an-ai-agent-moves-money-who-answers-to-the-fca/",
      id: "wAKKs96w3r3YZhvd8ArvoMqcf4v-h3VItnFDo5E1YLPWQJ9hdI3JgU6p1iAAkEB0P9CDr3o6pqWI5hj9K6LCrb3g7czdNtteyN9",
      summary: "Providers should assess the activities their agents actually carry out.",
      passage: "Questions include whether the service issues financial promotions, provides payment services or engages in credit broking.",
      entities: ["FCA"] },
    fca4: { fts: true, title: "FCA outlines agentic AI expectations for UK firms", outlet: "The Paypers", rawOutlet: "thepaypers.com", date: "Nov 25, 2026",
      url: "https://thepaypers.com/regulations/news/fca-sets-out-expectations-for-agentic-ai-in-financial-services",
      id: "mb4ye50xQ352i0E2Op8hOTVx8hdftv208Ko0n_yTucZcUw-Vikiy8nY4kJEzf5YZjYlrm0MoYnGQzV7p4EqJxsFC8zPY0klVh1K",
      summary: "Guidance covers regulated firms, technology providers and social media platforms deploying agents.",
      passage: "Some agentic products may need authorisation at launch, the regulator noted.",
      entities: ["FCA"] },
    lex1: { fts: true, title: "The FCA Consumer Duty—application to retail banks and building societies", outlet: "Lexis+", rawOutlet: "Lexis+ | Financial Services | Practice Notes", date: "Nov 25, 2026",
      url: "https://www.lexisnexis.co.uk/legal/guidance/the-fca-consumer-duty-application-to-retail-banks-building-societies",
      id: "rBqqgTb6rAWynLqi9S9-5zplj1mjm9gsZkXRx_2nUcmzkoGJg5NByyPB_2c8MH-rpQWrhNS7-ALR9UCO5WUBX60ezrlMQdHD",
      summary: "Practice note on how the Consumer Duty applies to retail banks and building societies.",
      passage: "Covers the Duty's application to retail banking and building-society business.",
      entities: ["FCA"] },
    ins1: { fts: true, title: "UK public confidence in responsible business falls to new low", outlet: "Insurance Business", date: "Nov 25, 2026",
      url: "https://www.insurancebusinessmag.com/uk/news/business-resilience/uk-public-confidence-in-responsible-business-falls-to-new-low-598757.aspx",
      id: "XlrGvx2tnIqG5sNBzoQpXkhAefQEC2BLiaTyJUMkExwbRguhvAkIz0G0LjroMDUi2p13D6MAG76x9l3kmo6gpDzcMA4ThlhUS9",
      summary: "Survey: 73% say responsible conduct matters; 47% think large businesses act responsibly.",
      passage: "A 26-point gap between what the public expects and how they think business behaves.",
      entities: [], dupOf: "Same story published twice by the outlet under two URLs; one copy kept." },
    sec1: { fts: true, title: "SEC Sues Eight Colorado Shell Firms Over $37 Million Fake Crypto Platform Scheme", outlet: "BigGo Finance", date: "Nov 20, 2026",
      url: "https://finance.biggo.com/news/278c0615-16f8-4a3f-91a9-f2abef883986",
      id: "DL6Hy0OXpX4c_aQWhGoTNRk1QzIoJuJXqm84fw8G7GmB9Gc4yg996H4QgBBpQAtThu4kgi6pQeevEWpQD4H2hPeAYSaHCS9C",
      summary: "The SEC alleges eight Colorado-registered entities ran fake adviser credentials and sham crypto platforms.",
      passage: "The regulator says the scheme took more than $37 million from U.S. investors.",
      entities: ["SEC"], cluster: ["sec2", "sec3", "sec4", "sec5"] },
    sec2: { fts: true, title: "SEC: 8 Fake Crypto Exchanges, $37M+ Alleged Fraud", outlet: "shattered.io", date: "Nov 22, 2026",
      url: "https://shattered.io/sec-fake-crypto-exchanges-37-million-eight-colorado-entities/",
      id: "YcojDcpJRvxxv47vHGYLq3YMGdWSJmpLlvsUblDuFvrS6RT4UqD3WXgepQ9br_Y6rLB4R_oF4O6g1OPST-L5RWYu4nGFpQtt",
      summary: "Complaint filed 19 Nov 2026 in the District of Colorado.", passage: "The complaint was filed on November 19, 2026.", entities: ["SEC"] },
    sec3: { fts: true, title: "SEC Charges 8 Fake Crypto Exchanges in $37M Fraud Explained", outlet: "BTC Wires", date: "Nov 21, 2026",
      url: "https://btcwires.com/opinion-analysis/sec-charges-fake-crypto-exchanges-37m-colorado-fraud-explained/",
      id: "2uuZ26MnTmZRe-ttJ3k4vo3xSpawy5l5N-fK-DQKdK-Ce5kt9ndFuW1pjiuGpIs98ElXjyX7ErPKI_4K9rdoPLL9Xh141vns", summary: "Analysis of the SEC's civil fraud suit.", passage: "Describes the case as a cross-border syndicate.", entities: ["SEC"] },
    sec4: { fts: true, title: "SEC Exposes $37 Million Crypto Scam: Fake Trading Platforms Allegedly Fleeced Over 1,500 Investors", outlet: "Newstarget.com", date: "Nov 23, 2026",
      url: "https://www.newstarget.com/2026-11-22-sec-exposes-crypto-scam-fake-trading-platforms.html",
      id: "f2I86n8XpCDQv3vWd2KArERYuXrGWRiNKilTXMPu9QyhmLCMRKF_OiuKHyfzhl15exs6fGjEKyJcHmFQRlD2M-AxvF2kcJV6", summary: "Syndicated copy.", passage: "More than 1,500 investors, August 2024 to May 2026.", entities: ["SEC"], syndicated: true },
    sec5: { fts: true, title: "SEC Exposes $37 Million Crypto Scam: Fake Trading Platforms Allegedly Fleeced Over 1,500 Investors - NaturalNews.com", outlet: "NaturalNews.com", date: "Nov 23, 2026",
      url: "https://www.naturalnews.com/2026-11-22-sec-exposes-crypto-scam-fake-trading-platforms.html",
      id: "PSw7bqTk0EcOkb5T3un7Pk4-AWUJRkopug58K6ioe-BapNaYWYqqBT5wAyaxFye_qc_yZKSBf0y15SqtH9s2sFbjEs1io15O", summary: "Syndicated copy of the Newstarget story.", passage: "Identical text to the Newstarget copy.", entities: ["SEC"], syndicated: true },
    ml1: { fts: true, title: "Securities Enforcement Roundup - October 2026", outlet: "Morgan Lewis", rawOutlet: "morganlewis.com", date: "Nov 23, 2026",
      url: "https://www.morganlewis.com/pubs/2026/11/securities-enforcement-roundup-october-2026",
      id: "fTXQm4IorGx2QEtuywMsvXVo1AEEQRowwDOzyrb8qNdUssYubxWVDocJanrfDNNgoKBAqw57klPF8_Qa_WnC8n11X8mbXvhZ",
      summary: "Monthly roundup; leads with the SEC enforcement director's 'back to basics' approach.",
      passage: "Enforcement Director David Woodcock discussed a 'back to basics' approach with Chairman Paul Atkins.",
      entities: ["SEC", "David Woodcock", "Paul Atkins"] },
    cb1: { fts: true, title: "Coinbase TerraUSD Lawsuit Dismissed by Court Explained", outlet: "BTC Wires", date: "Nov 24, 2026",
      url: "https://btcwires.com/crypto-regulations-law/coinbase-terrausd-lawsuit-terminated-california-court-explained/",
      id: "qtSkW4xuWeY93f6xvSqPxo5LZzkm4DOrNElQXiivF8gDwmSBrJ0Vaxp3kpW7LlZOLhX9NrPOlzDSghGYWgr45Zxkiv5cM1tP",
      summary: "A California federal court dismissed the TerraUSD class action against Coinbase without leave to amend.",
      passage: "The court ended the multi-year class action permanently.", entities: ["Coinbase"] },
    cu1: { fts: true, title: "SEC Crypto Task Force Holds Roundtable on Crypto Custody", outlet: "JD Supra", rawOutlet: "JD Supra | Science, Computers & Technology Updates", date: "Apr 30, 2025",
      url: "https://www.jdsupra.com/legalnews/sec-crypto-task-force-holds-roundtable-9954183/",
      id: "qbjRcdZFHI2I4XSL99L28oFoNbuO7HISri9mDVUt0YIXoJbs1Plyqz4hKNUBlZbG8FVNeH6xw1lxWClsoZoFYVBCL56XF4d3",
      summary: "The SEC's Crypto Task Force held a roundtable on custody.", passage: "Roundtable on crypto custody held by the SEC Crypto Task Force.", entities: ["SEC"] },
    cu2: { fts: true, title: "SEC, FINRA Rescind Statement on Broker/Dealer Crypto Custody", outlet: "WealthManagement.com", rawOutlet: "National Real Estate Investor | Podcasts", date: "May 16, 2025",
      url: "https://www.wealthmanagement.com/regulation-compliance/sec-and-finra-rescind-statement-on-broker-dealer-crypto-custody",
      id: "Dx74gZDy1MBvDEF2HlUodKAlAVrpT3DBF7rryH9D1-bU9M7OzTX1UsCO9bpBcYb5LKR7tFFDPMIWkJg2mWjrpkwV_kHHycvay5",
      summary: "The SEC and FINRA withdrew their joint broker-dealer custody statement and issued FAQs.",
      passage: "The withdrawal came with FAQs on custodying digital assets.", entities: ["SEC", "FINRA"] },
    cu3: { fts: true, title: "SEC Staff Provides Guidance on Crypto Custody", outlet: "The National Law Review", rawOutlet: "The National Law Review | What's Trending", date: "Oct 6, 2025",
      url: "https://natlawreview.com/article/sec-staff-provides-guidance-crypto-custody",
      id: "ID6i_GXSqXeNTwGCdtrJekd3_ukyTxqZVpQdFNfN11gUK_k0Xk2u7OW-q0avwOk07kCsT0P0JGICuQrdpwyppVjgn1G6wliiP",
      summary: "SEC staff guidance on crypto custody.", passage: "Staff-level guidance on how custody of crypto assets is treated.", entities: ["SEC"] },
    cu4: { fts: true, title: "SEC Sends Proposal to White House To Modernize Crypto Custody", outlet: "Bitcoin Magazine", rawOutlet: "Bitcoin Magazine | News", date: "Aug 26, 2026",
      url: "https://bitcoinmagazine.com/news/sec-sends-crypto-custody-proposal",
      id: "RliCaerMewaJwuiX2sSmztIDfBrS4HM9ptPV4pgIrdiDe1so0Y0a1TLZyMkKx6mIi3LzcADsAYbrcfaehatQtINd7HqdJIxjl",
      summary: "The SEC sent a custody modernisation proposal for White House review while a Clarity Act vote stalled.",
      passage: "Regulators are pressing ahead with custody policy despite the stalled vote.", entities: ["SEC", "Paul Atkins"] },
    /* invented */
    cre1: { invented: true, title: "Regional lenders lift office-loan reserves again in third-quarter filings", outlet: "Kestrel Banking Review (invented)", date: "Nov 17, 2026",
      summary: "Invented example for the quiet Regional banks CRE watch.", passage: "Invented passage.", entities: [] },
    cre2: { invented: true, title: "Examiners press mid-size banks on CRE concentration limits", outlet: "Northgate Wire (invented)", date: "Nov 14, 2026",
      summary: "Invented example.", passage: "Invented passage.", entities: [] }
  };

  const TRENDING = { name: "Office of the United States Trade Representative", group: "agency", score: 21.52, note: "FTS trending, agencies, 25 Nov 2026" };

  const WATCHES = [
    { id: "w-uk", name: "UK Conduct", rule: "FCA and PRA statements, guidance and enforcement on conduct, Consumer Duty and AI in financial services", schedule: "daily 07:00", isNew: 3, month: 46, cap: 150, quiet: 9, lands: "UK Conduct", type: "Regulatory scanning" },
    { id: "w-crypto", name: "Crypto custody enforcement", rule: "SEC, CFTC and FINRA actions and guidance on crypto custody and fake platforms", schedule: "daily 07:00", isNew: 2, month: 31, cap: 100, quiet: 12, lands: "Crypto custody", type: "Global news" },
    { id: "w-cre", name: "Regional banks CRE", rule: "US regional and mid-size banks' commercial real estate exposure, reserves and supervision", schedule: "weekdays 07:00", isNew: 0, month: 6, cap: 80, quiet: 18, lands: "Regional banks", type: "Global news", invented: true }
  ];

  const NOTEBOOKS = [
    { id: "n-uk", name: "UK Conduct", items: 38, last: "fca1", members: 3 },
    { id: "n-crypto", name: "Crypto custody", items: 24, last: "sec1", members: 1 },
    { id: "n-cre", name: "Regional banks", items: 11, last: "cre1", members: 2, invented: true }
  ];

  const OUTPUTS = [
    { kind: "Brief", name: "Morning brief", detail: "Weekdays 07:00 · email + listen", when: "Today 07:00" },
    { kind: "Newsletter", name: "UK Conduct Weekly", detail: "Built · Compliance team (42) · Mondays 09:00", when: "Draft waiting" },
    { kind: "Newsletter", name: "Brief re-send to Board pack list", detail: "Brief re-send (was My Newsletters) · daily 09:00", when: "Sent 09:00" },
    { kind: "Newsletter", name: "FTS RegWatch", detail: "Subscription (curated by FTS)", when: "Fridays" },
    { kind: "Video", name: "SEC fake-exchange case in 60 seconds", detail: "HeyGen · link expires in 5 days", when: "Nov 21" },
    { kind: "Audio", name: "Today's brief, read aloud", detail: "1:52 · voice Roger · expires in 24 h", when: "Today 07:01" },
    { kind: "Report", name: "MiCA stablecoin rules: one year in", detail: "Research run · 41 sources", when: "Nov 12" }
  ];

  const RUNS = [
    { id: "r-brief", name: "Morning brief", kind: "Brief", when: "Today 07:00", cr: 9, est: "≈ 6–12" },
    { id: "r-uk", name: "UK Conduct check", kind: "Watch", when: "Today 07:00", cr: 5, est: "≈ 1–6" },
    { id: "r-cre", name: "Regional banks CRE check (quiet)", kind: "Watch", when: "Today 07:00", cr: 0, est: "0 when quiet" },
    { id: "r-mica", name: "MiCA stablecoin rules: one year in", kind: "Research", when: "Nov 12", cr: 141, est: "110–160" }
  ];

  return { S, TRENDING, WATCHES, NOTEBOOKS, OUTPUTS, RUNS };
})();

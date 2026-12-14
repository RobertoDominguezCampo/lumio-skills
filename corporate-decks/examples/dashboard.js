// Deck type: PRESENT A DASHBOARD (10 min, 8 slides). For a demo or handover of a report to its users.
// Story: the question it answers -> a tour of the page -> the KPIs and how to read them -> one insight -> where to find it -> what comes next.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Dashboard.pptx", { short: "Sales Performance  ·  Dashboard", sections: ["Why", "Tour", "KPIs", "Insight", "Access", "Next"] });

(async () => {
  D.add({ ...R.statement(D, { kicker: "NEW DASHBOARD  ·  SALES PERFORMANCE", lines: ["Built for the", "Monday sales review."] }),
    notes: "This page has one job: the Monday sales review. Everything on it answers a question that comes up in that meeting." });

  D.add({ head: "It answers three questions.", nav: 0, ...R.agenda(D, { items: [
      [Fi.FiTarget, "Results", "Are we on target?"], [Fi.FiLayers, "Drivers", "What's driving it?"], [Fi.FiZap, "Actions", "Who do we call?"]], note: "Same order as the page" }),
    notes: "Three questions, in the same order as the page. Results at the top, drivers in the middle, actions at the bottom." });

  D.add({ head: "A quick tour.", nav: 1, ...R.spotlight(D, { name: "Sales Performance  ·  Overview", callouts: [
      { title: "Results vs target", text: "Four KPIs against target", at: [.14, .19] },
      { title: "Weekly trend", text: "Shows when it changed", at: [.32, .58] },
      { title: "Top accounts", text: "Who moves the number", at: [.83, .45] },
      { title: "Filters", text: "Region and team", at: [.94, .07] }] }),
    notes: "Paste a screenshot of the real page on top of the window, then send it back so the numbers sit on top. Walk through 1 to 4." });

  D.add({ head: "Four numbers, always against target.", nav: 2, ...R.kpis(D, { items: [
      { label: "Revenue", value: "4.2", unit: "M", delta: "+6% vs target", good: true, trend: [3.1, 3.3, 3.4, 3.6, 3.8, 4, 4.2] },
      { label: "Margin", value: "31", unit: "%", delta: "-2 pts vs target", good: false, trend: [34, 33, 33, 32, 32, 31, 31] },
      { label: "Win rate", value: "24", unit: "%", delta: "on target", trend: [22, 23, 23, 24, 23, 24, 24] },
      { label: "Pipeline", value: "9.8", unit: "M", delta: "+12%", good: true, trend: [7.9, 8.2, 8.6, 8.8, 9.1, 9.5, 9.8] }] }),
    notes: "Green and red always mean against target, never against last year. Margin is the one to watch." });

  D.add({ head: "North explains half the gap.", nav: 3, ...R.bars(D, { items: [["North", 410], ["South", 190], ["East", 120], ["West", 80]], highlight: 0, tone: "bad", fmt: v => v + "k",
      callout: { value: "-410k", label: "North vs target", sub: "half of the total gap" }, note: "Gap to target by region, year to date" }),
    notes: "One example of what the page tells you in seconds: North explains half of the gap. That is the first call on Monday." });

  D.add({ head: "Same app, one new page.", nav: 4, ...R.windows(D, { names: ["Desktop", "Mobile"], caption: "Same filters on both", chip: "Your current access works",
      info: [{ t: "The old Excel stays until " }, { t: "31 March", wt: 700, fill: D.K.W }], cta: "Open the dashboard" }),
    notes: "Paste a desktop and a phone screenshot. No new access needed." });

  D.add({ head: "What's coming next.", nav: 5, ...R.roadmap(D, { today: 0.5, phases: [
      { name: "Version 1", when: "Now", items: ["Overview page", "4 KPIs vs target"] },
      { name: "Version 1.1", when: "April", items: ["Account detail", "Export to Excel"] },
      { name: "Version 2", when: "Q3", items: ["Forecast", "Alerts by email"] }] }),
    notes: "Version 1 is live today. Tell us what you miss, it goes into 1.1." });

  D.add({ ...R.closing(D, { title: "Try it this Monday.", todo: true, checks: ["Open it before the review", "Start with the four numbers", "Tell us what's missing"], footer: `${footer}  ·  Sales Performance` }),
    notes: "Ask them to use it in the very next meeting. That is the real launch." });

  await finish("Sales Performance Dashboard");
})();

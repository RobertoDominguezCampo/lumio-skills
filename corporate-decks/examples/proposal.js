// Deck type: PROPOSAL (8 min, 7 slides).
// Story: the pain in one line -> what it costs -> the options -> where else it pays off -> what changes -> the plan -> the ask.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Proposal.pptx", { short: "Reporting Automation  ·  Proposal", sections: ["Problem", "Cost", "Options", "Reach", "Impact", "Plan"] });

(async () => {
  D.add({ ...R.statement(D, { kicker: "PROPOSAL  ·  REPORTING AUTOMATION", lines: ["Every Monday, three analysts", "rebuild the same numbers."] }),
    notes: "Open with the pain, not with us. Every Monday, three analysts rebuild the same numbers by hand." });

  D.add({ head: "That's twelve days a month.", nav: 1, ...R.bigNumber(D, { panelLabel: "EVERY MONTH", items: 3, itemLabel: "Analyst", tags: ["Manual exports", "Copy-paste"], tagNote: "4 days each",
      rule: "The same work every month, by hand.", tone: "bad", value: "12", label: "days a month", sub: "more than half a person, full time",
      rowLabel: "WHAT IT CAUSES", rowBad: ["Late numbers", "Copy errors"], rowGood: [[Fi.FiCheck, "The data already exists"]] }),
    notes: "Three analysts, four days each. Twelve days a month. And the data is already there, we only move it by hand." });

  D.add({ head: "Two options. B pays for itself by May.", nav: 2, ...R.compare(D, {
      left: { label: "Option A", title: "Keep patching", points: ["No upfront cost", "12 days lost every month", "Errors stay"] },
      right: { label: "Option B  ·  Recommended", title: "Automate the pipeline", points: ["One-time build, 6 weeks", "1 day a month to check", "Same numbers every time"] },
      verdict: "We recommend option B" }),
    notes: "Be fair with option A: it costs nothing today. It costs twelve days every month, forever." });

  D.add({ head: "And it doesn't stop at Finance.", nav: 3, ...R.matrix(D, {
      rowsLabel: "Teams", colsLabel: "reports", totalLabel: "Per report",
      cols: [{ name: "Monthly close", sub: "Excel → automated" }, { name: "Weekly pack", sub: "PDF → live report" }, { name: "Forecast", sub: "Manual → daily" }],
      rows: [{ name: "Finance", tag: "Excel + ERP" }, { name: "Sales", tag: "CRM + Excel" }, { name: "Operations", tag: "ERP" }, { name: "Marketing", tag: "Ads + Excel" }, { name: "HR", tag: "HR system" }],
      cells: ["xxx", "xxo", "x.x", ".x.", "o.."],
      hero: { label: "places to reuse it", sub: "with the same pipeline", extra: { label: "Pilot cost", value: "€8,000" } } }),
    notes: "Each filled dot is a report another team builds by hand today. The big number is the real count, not five times three. Hollow dots are for later." });

  D.add({ head: "What changes for the team.", nav: 4, ...R.kpis(D, { items: [
      { label: "Days per month", value: "1", delta: "-11 days", good: true, note: "from 12" },
      { label: "Refresh", value: "Daily", delta: "was monthly", good: true },
      { label: "Payback", value: "5", unit: "months", note: "then it's savings" }] }),
    notes: "Eleven days back every month, daily numbers instead of monthly, and it pays for itself in five months." });

  D.add({ head: "Start with a 4-week pilot.", nav: 5, ...R.roadmap(D, { phases: [
      { name: "Pilot", when: "4 weeks", items: ["Finance only", "Daily refresh", "Go / no-go"] },
      { name: "Scale", when: "6 weeks", items: ["Sales & Ops", "Data checks"] },
      { name: "Hand over", when: "2 weeks", items: ["Training", "Runbook"] }] }),
    notes: "Low risk: a four-week pilot with one team. If it does not deliver, we stop there." });

  D.add({ ...R.closing(D, { title: "Can we start the pilot?", todo: true, checks: ["4 weeks, one team", "Go / no-go at the end", "Kick off on 2 March"], qa: "Go?", qaSub: "Decision today, pilot in 2 weeks", footer: `${footer}  ·  Proposal` }),
    notes: "Ask for the decision. Make it easy to say yes: small, short, reversible." });

  await finish("Reporting Automation Proposal");
})();

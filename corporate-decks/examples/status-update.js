// Deck type: STATUS UPDATE (8 min, 6 slides).
// Story: where we are -> the numbers -> the plan with today -> each workstream -> what's next -> decisions needed.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Status_Update.pptx", { short: "Sales Analytics  ·  Status", sections: ["Summary", "Plan", "Streams", "Next"] });

(async () => {
  D.add({ ...R.cover(D, { eyebrow: "STATUS UPDATE  ·  WEEK 6", title: "Sales Analytics", subtitle: "On track, one risk", tagline: "Where we are and what we need from you.", n: 6, unit: "of 10 weeks done", date: "Status  ·  12 March", footer: `${footer}  ·  Steering` }),
    notes: "Headline first: on track overall, one risk that needs a decision today." });

  D.add({ head: "On track, with one risk to watch.", nav: 0, ...R.kpis(D, { items: [
      { label: "Progress", value: "62", unit: "%", delta: "+14 pts", good: true, note: "vs last update", trend: [8, 15, 24, 33, 41, 48, 62] },
      { label: "Budget used", value: "55", unit: "%", delta: "on plan", trend: [6, 14, 22, 30, 38, 46, 55] },
      { label: "Open risks", value: "3", delta: "+1", good: false, note: "new: data access" },
      { label: "Next milestone", value: "UAT", note: "starts 23 March" }] }),
    notes: "Progress ahead of budget burn, which is good. Risks went from two to three." });

  D.add({ head: "We are in Build, on schedule.", nav: 1, ...R.roadmap(D, { today: 2.4, phases: [
      { name: "Discover", when: "Weeks 1-2", items: ["Workshops", "KPI definitions"] },
      { name: "Model", when: "Weeks 3-4", items: ["Sales model", "Data checks"] },
      { name: "Build", when: "Weeks 5-7", items: ["3 core reports", "Key user tests"] },
      { name: "Test", when: "Weeks 8-9", items: ["UAT", "Fixes"] },
      { name: "Roll out", when: "Week 10", items: ["Training", "Go live"] }] }),
    notes: "Discover and Model are closed. We are halfway through Build." });

  D.add({ head: "Five workstreams. One needs help.", nav: 2, ...R.status(D, { note: "Data access for the CRM is the one risk that can move the date.", rows: [
      { name: "Sales model", owner: "Data team", progress: 1, state: "done", note: "Validated with Finance" },
      { name: "Core reports", owner: "BI team", progress: .7, state: "on", note: "2 of 3 ready for review" },
      { name: "CRM data", owner: "IT  ·  CRM", progress: .35, state: "risk", note: "Access still pending" },
      { name: "Key user tests", owner: "Sales ops", progress: .5, state: "on", note: "Every Thursday" },
      { name: "Training", owner: "BI team", progress: .1, state: "on", note: "Material in draft" }] }),
    notes: "Only CRM data is at risk. Everything else is on track or done." });

  D.add({ nav: 3, ...R.week(D, { bigAccent: "23", big: " March", sub: "Monday  ·  UAT starts", note: "We need the 5 key users booked for these dates.",
      days: [["MON", "23", "MAR", "UAT starts", "g"], ["TUE", "24", "MAR", "", ""], ["WED", "25", "MAR", "Fix round", "f"], ["THU", "26", "MAR", "Check-in", "f"], ["FRI", "27", "MAR", "UAT sign-off", "f"], ["SAT", "28", "MAR", "", "w"], ["SUN", "29", "MAR", "", "w"]] }),
    notes: "Next big date. UAT week needs the key users booked now." });

  D.add({ ...R.closing(D, { title: "Two decisions for today.", todo: true, checks: ["Escalate CRM access to IT", "Book 5 key users for UAT"], footer: `${footer}  ·  Steering` }),
    notes: "End with the asks. Two decisions and we stay on track." });

  await finish("Sales Analytics Status");
})();

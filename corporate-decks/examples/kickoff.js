// Deck type: PROJECT KICKOFF (10 min, 9 slides).
// Story: why we do this -> what good looks like -> what's in -> the plan -> who's who -> the first week -> agreements.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Kickoff.pptx", { short: "Sales Analytics  ·  Kickoff", sections: ["Why", "Goal", "Scope", "Plan", "Team", "Start"] });

(async () => {
  D.add({ ...R.cover(D, { eyebrow: "PROJECT KICKOFF", title: "Sales Analytics", subtitle: "One sales model", tagline: "What we're building and how we'll work.", n: 8, unit: "weeks to first release", date: "Starts Monday  ·  2 February", footer: `${footer}  ·  Kickoff` }),
    notes: "Welcome. Eight weeks from Monday, the sales team has its first release. Today we agree why, what and how." });

  D.add({ head: "Today one question gets three answers.", nav: 0, ...R.kpis(D, { hero: -1, items: [
      { label: "Sales reports", value: "62", delta: "+14 this year", good: false, trend: [40, 44, 48, 51, 55, 58, 62] },
      { label: "Versions of revenue", value: "3", delta: "should be 1", good: false },
      { label: "Time to answer", value: "2", unit: "days", delta: "+1 day", good: false, note: "per ad-hoc question", trend: [1, 1, 1.2, 1.4, 1.6, 1.8, 2] }] }),
    notes: "This is why we are here. Too many reports, three numbers for revenue, and two days to answer a simple question." });

  D.add({ head: "Where we want to be in 8 weeks.", nav: 1, ...R.compare(D, {
      left: { label: "Today", title: "Report per request", points: ["62 reports", "3 numbers for revenue", "2 days per question"] },
      right: { label: "Goal", title: "One sales model", points: ["Under 20 reports", "1 number per KPI", "Answers the same day"] },
      verdict: "This is how we'll measure it" }),
    notes: "Three targets we can measure. If we hit them, the project worked." });

  D.add({ head: "Two sources into one model.", nav: 2, ...R.merge(D, {
      sources: [[Fi.FiShoppingCart, "ERP", "Orders & Invoices", "Every sale, every line"], [Fi.FiUsers, "CRM", "Pipeline & Accounts", "Deals before they close", ["Opportunities", "Accounts"]]],
      hero: ["Sales model", "In scope for release 1"], foot: "Out of scope: forecasting, commissions" }),
    notes: "In scope: ERP and CRM into one model. Out of scope for now: forecasting and commissions. We say it today so nobody is surprised later." });

  D.add({ head: "Four phases. First release in week 8.", nav: 3, ...R.roadmap(D, { today: 0.15, phases: [
      { name: "Discover", when: "Weeks 1-2", items: ["Workshops", "KPI definitions", "Data access"] },
      { name: "Model", when: "Weeks 3-4", items: ["Sales model", "Data checks"] },
      { name: "Build", when: "Weeks 5-7", items: ["3 core reports", "Key user tests"] },
      { name: "Roll out", when: "Week 8", items: ["Training", "Go live"] }] }),
    notes: "We are at the very start of Discover. Every phase ends with something you can see." });

  D.add({ head: "Who does what.", nav: 4, ...R.agenda(D, { items: [
      [Fi.FiAward, "Sponsor", "Unblocks decisions"], [Fi.FiCompass, "Owner", "Sets priorities"], [Fi.FiDatabase, "Data", "Builds the model"],
      [Fi.FiBarChart2, "BI", "Builds the reports"], [Fi.FiUsers, "Key users", "Test every week"]], note: "Weekly 30 min check-in  ·  Thursdays" }),
    notes: "Say the names out loud here. The key users matter most: they test every week, so release 1 is already theirs." });

  D.add({ nav: 5, ...R.week(D, { bigAccent: "2", big: " February", sub: "Monday  ·  first workshop", note: "Invites go out today.",
      days: [["MON", "2", "FEB", "Workshop 1", "g"], ["TUE", "3", "FEB", "Data access", "f"], ["WED", "4", "FEB", "", ""], ["THU", "5", "FEB", "Check-in", "f"], ["FRI", "6", "FEB", "Workshop 2", "f"], ["SAT", "7", "FEB", "", "w"], ["SUN", "8", "FEB", "", "w"]] }),
    notes: "The first week is about access and definitions. Without data access on Tuesday, week 2 slips." });

  D.add({ ...R.closing(D, { title: "Three things to agree today.", todo: true, checks: ["The goal and how we measure it", "What's in and what's out", "Who joins the workshops"], footer: `${footer}  ·  Kickoff` }),
    notes: "Close by getting a yes on these three things in the room." });

  await finish("Sales Analytics Kickoff");
})();

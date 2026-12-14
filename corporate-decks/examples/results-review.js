// Deck type: RESULTS REVIEW (8 min, 6 slides). Quarterly or monthly review of what a team delivered.
// Story: the headline -> the numbers -> where it comes from -> the decision -> the plan -> recap.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Results_Review.pptx", { short: "Q4 Review  ·  Data Team", sections: ["Results", "Where", "Choice", "Next"] });

(async () => {
  D.add({ ...R.statement(D, { kicker: "Q4 REVIEW", lines: ["Fewer reports,", "and people use them more."] }),
    notes: "One line to open. We cut the number of reports and people use them more. The rest of the deck shows how." });

  D.add({ head: "More people use it, and it's faster.", nav: 0, ...R.kpis(D, { items: [
      { label: "Weekly users", value: "1,240", delta: "+31%", good: true, note: "vs Q3", trend: [610, 700, 760, 820, 930, 1080, 1240] },
      { label: "Reports", value: "24", delta: "-38 retired", good: true, note: "from 62", trend: [62, 58, 51, 44, 36, 29, 24] },
      { label: "Refresh time", value: "4", unit: "min", delta: "-6 min", good: true, trend: [11, 10, 9, 8, 6, 5, 4] },
      { label: "Open tickets", value: "17", delta: "+5", good: false, note: "after go-live", trend: [9, 8, 10, 12, 15, 16, 17] }] }),
    notes: "Three good numbers and one to watch. Tickets went up after go-live, mostly access requests. They are already going down this week." });

  D.add({ head: "Sales uses it the most.", nav: 1, ...R.bars(D, {
      items: [["Sales", 412], ["Finance", 268], ["Operations", 231], ["Marketing", 164], ["HR", 98], ["Legal", 41]],
      highlight: 0, callout: { value: "33%", label: "of all weekly users", sub: "412 people every week" }, note: "Weekly active users by department, December" }),
    notes: "Sales is a third of all users. Legal barely uses it, and that is fine: they need two reports a month." });

  D.add({ head: "Our proposal: one shared model.", nav: 2, ...R.compare(D, {
      left: { label: "Today", title: "A report per request", points: ["62 reports to maintain", "Same KPI, three numbers", "Every change, many fixes"] },
      right: { label: "Proposal", title: "One shared model", points: ["24 reports, one source", "One number per KPI", "Fix once, fixed everywhere"] },
      verdict: "We'd like a yes today" }),
    notes: "This is the decision for today. Keep building one report per request, or move everything to one shared model." });

  D.add({ head: "Two tracks for Q1.", nav: 3, ...R.tracks(D, { note: "You set the priorities for track 2.", tracks: [
      { label: "TRACK 1", title: "Shared model", steps: ["Design", "Migrate", "Retire old"], hi: -1 },
      { label: "TRACK 2", title: "Your requests", steps: ["Collect", "Size", "You set priorities", "Deliver"], hi: 2 }] }),
    notes: "Track one is ours. Track two needs you." });

  D.add({ ...R.closing(D, { title: "Thank you.", checks: ["Adoption up 31%", "38 reports retired", "Refresh in 4 minutes"], footer }),
    notes: "Recap the three things and open the floor." });

  await finish("Q4 Review");
})();

// Deck type: GO-LIVE BRIEFING (10 min, 10 slides). For users of something that changes on a date.
// Story: countdown -> agenda -> what changes -> how it counts -> where to find it -> why numbers move -> when -> why it's safe -> what's next -> recap.
const { start } = require("./_start.js");
const { D, R, Fi, footer, finish } = start("Go_Live.pptx", { short: "Sales Reporting  ·  Go Live", sections: ["What", "Where", "Why", "When", "Safety", "Next"] });

(async () => {
  D.add({ ...R.cover(D, { eyebrow: "SALES REPORTING  ·  NEW PLATFORM", title: "Sales Reporting", subtitle: "Go Live Explained", tagline: "What changes, where to find it, and when.", n: 5, unit: "days to Go Live", date: "Monday  ·  12 January", footer: `${footer}  ·  Go Live briefing` }),
    notes: "Open with the date. Five days from now the new reports are live. In ten minutes you will know what changes, where to find it and what to do." });

  D.add({ head: "Six answers in ten minutes.", nav: -1, ...R.agenda(D, { items: [
    [Fi.FiLayers, "What", "What's new?"], [Fi.FiMonitor, "Where", "Where do I find it?"], [Fi.FiTrendingUp, "Why", "Why numbers move"],
    [Fi.FiCalendar, "When", "When does it start?"], [Fi.FiShield, "Safety", "What keeps it safe?"], [Fi.FiArrowRight, "Next", "What comes next?"]],
    note: "~10 min  +  Q&A" }), notes: "Six questions, one slide each. Questions at the end." });

  D.add({ head: "One model. Every report.", nav: 0, ...R.oneToMany(D, {}),
    notes: "Before, each request became its own report with its own logic. Now one shared data model feeds every report, so a fix lands everywhere at once." });

  D.add({ head: "Three reports to test, not six.", nav: 0, ...R.bigNumber(D, { rowLabel: "WHAT WE CHECK IN EVERY REPORT", rowBad: ["Totals drift", "Missing rows"], rowGood: [[Fi.FiCheck, "Same KPIs & logic"]] }),
    notes: "Two changes touching three reports means three reports to test, not six. Each one is checked against the old totals." });

  D.add({ head: "Same app. Same link. Three new reports.", nav: 1, ...R.windows(D, { names: ["Sales Overview", "Pipeline", "Margin by Region"], chip: "Same access, same saved link",
    info: [{ t: "History stays in " }, { t: "Sales | Legacy", wt: 700, fill: D.K.W }], cta: "Open Legacy report" }),
    notes: "Paste a screenshot of each new report on top of the windows. Nothing to install, the link you saved still works." });

  D.add({ head: "New system. New baseline.", nav: 2, ...R.baseline(D, { reasons: [[Fi.FiShare2, "New structure"], [Fi.FiServer, "New system"], [Fi.FiFilter, "Cleaner rules"]] }),
    notes: "The new reports start counting on go-live day. Old history stays in the legacy report, so do not compare the two lines one to one." });

  D.add({ nav: 3, ...R.week(D, { bigAccent: "12", big: " January", sub: "Monday  ·  data flows from day one", note: "Weekend refresh runs as usual.",
    days: [["MON", "12", "JAN", "Go Live", "g"], ["TUE", "13", "JAN", "First refresh", "f"], ["WED", "14", "JAN", "", ""], ["THU", "15", "JAN", "", ""], ["FRI", "16", "JAN", "Check-in", "f"], ["SAT", "17", "JAN", "", "w"], ["SUN", "18", "JAN", "", "w"]] }),
    notes: "Monday is go live. Tuesday morning you see the first full refresh. Friday we meet for 15 minutes to review anything odd." });

  D.add({ head: "Two sources keep numbers reliable.", nav: 4, ...R.merge(D, { risk: "A brand-new pipeline can miss edge cases in week one.",
    sources: [[Fi.FiCloud, "CLOUD  ·  NEW", "Sales Orders", "New, built where the ERP lives"], [Fi.FiDatabase, "ON-PREM  ·  VALIDATED", "Finance & Targets", "Already tested, 100% reliable", ["Budget", "Targets"]]],
    foot: "Two weeks of hypercare cover edge cases" }),
    notes: "Only the new data comes from the new pipeline. Finance and targets keep coming from the source you already trust." });

  D.add({ head: "Two tracks from Monday.", nav: 5, ...R.tracks(D, { note: "You set the priorities for track 2.", tracks: [
    { label: "TRACK 1", title: "Hypercare", steps: ["Monitor", "Fix", "Close"], hi: -1, badge: "No impact for you" },
    { label: "TRACK 2", title: "Your requests", steps: ["Collect", "Size", "You set priorities", "Deliver"], hi: 2 }] }),
    notes: "Track one runs in the background. Track two needs you: send requests, we size them, you decide the order." });

  D.add({ ...R.closing(D, { checks: ["Same access", "Same link", "Nothing changes in your day-to-day"], footer: "Sales Reporting  ·  Go Live briefing" }),
    notes: "Three things to remember. Then open the floor." });

  await finish("Sales Reporting Go Live");
})();

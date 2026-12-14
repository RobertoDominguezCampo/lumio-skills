# Storylines: ready-made decks by meeting type

Pick the type that matches the meeting, then adapt. Each type has a working example in `examples/`, so copy it and change the content instead of starting from zero.

Rules for all of them:
- Count about 1 minute per slide. Trim the middle, never the opening or the ask.
- Every title is a short statement people can repeat ("North explains half the gap"), not a topic ("Regional analysis"). See Writing in SKILL.md.
- The last slide always says what you need from the room.

If the meeting doesn't fit any type, mix them: the slide patterns are the same.

---

## 1. Present a dashboard
`examples/dashboard.js` · 8 slides · demo or handover of a report to the people who will use it.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | The question it answers | `statement` | One line: what meeting or decision this page is for |
| 2 | Three questions | `agenda` | The questions the page answers, in the order of the page |
| 3 | Tour of the page | `spotlight` | Screenshot with 3-4 numbered callouts |
| 4 | The KPIs | `kpis` | Each KPI, what it compares against, the trend |
| 5 | One real insight | `bars` | Show the page working: one finding in seconds (`tone: "bad"` if it's a gap) |
| 6 | Where to find it | `windows` | Desktop / mobile screenshots + the link |
| 7 | What comes next | `roadmap` | Version 1 now, what's coming |
| 8 | Ask | `closing` (`todo: true`) | Use it in the next meeting, send feedback |

Ask the user for: who uses it, the meeting it serves, the 3-4 KPIs, one finding they'd show live.

## 2. Project kickoff
`examples/kickoff.js` · 8 slides · first meeting with sponsor, team and key users.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | Cover with countdown | `cover` | Project name, promise, weeks to first release |
| 2 | Why now | `kpis` (`hero: -1`, deltas `good: false`) | The pain in numbers |
| 3 | What good looks like | `compare` | Today vs goal, with measurable targets |
| 4 | Scope | `merge` | Sources into one result; out of scope in the footnote |
| 5 | The plan | `roadmap` (`today` near 0) | Phases with what each delivers |
| 6 | Who's who | `agenda` | Roles and what each one does |
| 7 | The first week | `week` | Workshops and dates |
| 8 | Agreements | `closing` (`todo: true`) | What the room says yes to today |

Ask the user for: the goal in one sentence, how success is measured, phases and dates, roles.

## 3. Proposal
`examples/proposal.js` · 7 slides · selling an idea, a project or a budget to a decision maker.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | The pain in one line | `statement` | Their problem, not your solution |
| 2 | What it costs | `bigNumber` (`tone: "bad"`) | The cost made concrete, worked out on the slide |
| 3 | The options | `compare` | Be fair with the alternative, recommend one |
| 4 | Where else it pays off | `matrix` | Who else could use it: rows × use cases, the real count in the hero |
| 5 | What changes | `kpis` | The impact: time, money, payback |
| 6 | Low-risk plan | `roadmap` | Pilot first, then scale |
| 7 | The ask | `closing` (`todo: true`, `qa: "Go?"`) | A decision that is small, short and easy to say yes to |

Ask the user for: who decides, the pain and its cost, the options, where else it applies, the price or effort, what they need approved.

## 4. Status update
`examples/status-update.js` · 6 slides · weekly or monthly steering, project follow-up.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | Headline | `cover` | Week N of M, the status in 3-4 words |
| 2 | The numbers | `kpis` | Progress, budget, risks, next milestone |
| 3 | Where we are | `roadmap` (`today` = current position) | Done phases checked, today marker |
| 4 | Workstreams | `status` | One row each: progress, on track / at risk / late / done |
| 5 | Next big date | `week` | The next milestone and what it needs |
| 6 | Decisions needed | `closing` (`todo: true`) | The asks, nothing else |

Ask the user for: phases and where they are, workstreams with owner and status, risks, decisions needed.
For a recurring status, keep the same deck and only change the numbers: people learn to read it.

## 5. Go-live briefing
`examples/go-live.js` · 10 slides · telling users that something changes on a date.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | Countdown | `cover` | Days to go live |
| 2 | Six answers | `agenda` | What, where, why, when, safety, next |
| 3 | What changes | `oneToMany` | How it's structured now |
| 4 | How it counts | `bigNumber` | A worked example of the new logic |
| 5 | Where to find it | `windows` | Screenshots + link |
| 6 | Why numbers move | `baseline` | Old vs new split by the date |
| 7 | When | `week` | Go-live week |
| 8 | Why it's safe | `merge` | Risk + what protects them |
| 9 | What's next | `tracks` | What runs in the background, where they decide |
| 10 | Recap | `closing` | What doesn't change for them |

Ask the user for: the date, what changes, where to find it, what doesn't change.

## 6. Results review
`examples/results-review.js` · 6 slides · quarterly or monthly review of what a team delivered.

| # | Slide | Recipe | What it does |
|---|---|---|---|
| 1 | Headline | `statement` | The quarter in one line |
| 2 | The numbers | `kpis` | 3-4 KPIs with trend, honest about the bad one |
| 3 | Where it comes from | `bars` | One breakdown that explains the result |
| 4 | The decision | `compare` | What you want approved next |
| 5 | Plan | `tracks` or `roadmap` | Next quarter |
| 6 | Recap | `closing` | Three things to remember |

Ask the user for: the KPIs with last period, one breakdown, what they want approved.

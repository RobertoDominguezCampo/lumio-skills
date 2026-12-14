# corporate-decks

A Claude skill to make presentations that look like a keynote, not like a wall of bullet points. In your company's colors, with your logo, as a normal PowerPoint file you can edit.

![Project kickoff deck](assets/preview/kickoff.png)

## What it is

You tell Claude what the meeting is about and Claude makes the deck: one idea per slide, a big visual on each one, very little text, and the details in the speaker notes.

The file is a normal .pptx. The visuals are images, but all the text is real PowerPoint text, so you can change any word yourself. If you want, the slides come with animations that start on their own.

## How it works

**The first time, Claude asks you four things:**

1. Your company name and colors. Or just your logo, or your website. It takes the colors from there.
2. Light or dark.
3. Animated, static, or both.
4. Save it for all your projects or only this one.

Then it shows you a preview in your style:

![Style preview](assets/preview/setup-preview.png)

If you like it, that's it. **It never asks again.** From then on you just ask:

> Make a kickoff deck for our new sales analytics project. 8 weeks, starts on 2 February.

If you ever want to change something, say "change my deck style" or "use dark from now on".

## Six decks ready to go

You don't start from a blank page. Claude picks the storyline that fits your meeting and adapts it.

**Present a dashboard.** A demo or handover of a report to the people who will use it.
![Present a dashboard](assets/preview/dashboard.png)

**Project kickoff.** Why, the goal, scope, plan, who's who, and the first week.
![Project kickoff](assets/preview/kickoff.png)

**Proposal.** The pain, what it costs, the options, where else it pays off, and the ask.
![Proposal](assets/preview/proposal.png)

**Status update.** The numbers, where you are in the plan, each workstream, and the decisions you need.
![Status update](assets/preview/status-update.png)

**Go-live briefing.** What changes for users, where to find it, and when.
![Go-live briefing](assets/preview/go-live.png)

**Results review.** What the team delivered this quarter and what's next.
![Results review](assets/preview/results-review.png)

All the companies and numbers in the examples are made up.

## What you need

- Claude Code, or Claude with code execution. That's where it builds the file.
- PowerPoint to open it. Microsoft 365 is best, because the font (Aptos) comes with it.

## How to install it

1. Download this repo. Click the green Code button, then Download ZIP.
2. Copy the `corporate-decks` folder.
3. Paste it in `.claude/skills/` inside your project. If you want it in all your projects, paste it in `~/.claude/skills/`.

## Examples of what to ask

The simple way:

> Make a 10-minute deck to present our new sales dashboard to the sales managers.

With your notes:

> Here are my notes from this week. Turn them into a status update for the steering meeting on Thursday.

For a decision:

> I need a proposal to automate the monthly close. Three analysts spend 4 days a month on it. I want approval for a 4-week pilot.

When you want to change something:

> Slide 4 has too much text. Keep only the big number and move the rest to the notes.

## How to get more out of it

- **Say what people must remember when they leave.** That one sentence decides the whole deck.
- **Give real numbers.** If you don't have one, Claude leaves a visible `[n]` instead of making it up.
- **Say how long you have.** Claude counts about one minute per slide.
- **Paste your screenshots** where it says "Drop screenshot here". The dashboard slides are made for that.
- **On Teams, share with PowerPoint Live**, not your screen. It looks sharper and only you see the notes.

## What is inside

```
corporate-decks/
  SKILL.md                 the rules Claude follows
  scripts/
    setup.js               saves your style once, and shows a preview
    profile.js             loads your saved style
    engine.js              builds the .pptx: images for visuals, real text, animations
    recipes.js             18 slide patterns
    qa.sh                  renders every slide and checks the file before delivery
  references/
    storylines.md          the six deck types, slide by slide
  examples/                one working deck per type
  assets/preview/          what they look like
```

The 18 slide patterns: cover with countdown, statement, agenda, KPI cards, big number, ranking bars, comparison, opportunity matrix, one to many, merge, dashboard spotlight, report windows, baseline, roadmap, status board, week, tracks and closing. Claude can make new ones with the same rules when your story needs it.

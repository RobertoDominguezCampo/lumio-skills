---
name: corporate-decks
description: Builds keynote-style presentations as editable PowerPoint files in the user's own brand - one idea per slide, very visual, speaker notes, optional animations. Ready-made storylines for dashboard demos, project kickoffs, proposals, status updates, go-live briefings and results reviews. Use for any deck, slides or presentation.
---

# Corporate Decks

Presentations in keynote style: one idea per slide, very visual, little text, built to support what the presenter says.

Output is a **hybrid .pptx**: visuals (backgrounds, cards, curves, icons, charts) are crisp PNG layers and **all text is native PowerPoint text**, so anyone can edit it. Animations are optional and start on their own when the slide opens.

The skill works in two moments:
1. **First time only: setup.** Four quick questions save the user's style (brand, logo, theme, animations). Never asked again.
2. **Every deck after that: just ask.** "Make a kickoff deck for X" is enough.

`SKILL_DIR` below means the folder this file is in.

## Step 0. Environment (once per session)
```bash
npm ls -g --depth=0 | grep -E "pptxgenjs|react-icons|sharp|jszip" || npm install -g pptxgenjs react react-dom react-icons sharp jszip
export NODE_PATH=$(npm root -g)
# Preview only: Aptos isn't on Linux, map it to Inter for LibreOffice.
mkdir -p ~/.config/fontconfig && cat > ~/.config/fontconfig/fonts.conf <<'XML'
<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
 <alias binding="same"><family>Aptos</family><prefer><family>Inter</family></prefer></alias>
 <alias binding="same"><family>Aptos Display</family><prefer><family>Inter Display</family></prefer></alias>
 <alias binding="same"><family>Aptos SemiBold</family><prefer><family>Inter SemiBold</family></prefer></alias>
 <alias binding="same"><family>Aptos Light</family><prefer><family>Inter Light</family></prefer></alias>
</fontconfig>
XML
fc-cache -f >/dev/null 2>&1
node "$SKILL_DIR/scripts/profile.js"   # says if a style is saved, and which one
```

## Step 1. Setup (only if no style is saved)
If `profile.js` says a style is saved, **skip this step entirely**. Don't ask about brand, theme or animations again.

Otherwise ask these four together, in one go (use the question tool if there is one, short plain text if not):
1. **Brand.** "What's your company name, and your colors or logo? A website works too. Or say 'neutral'."
2. **Theme.** Light (recommended: Teams and Zoom compress dark slides badly) or Dark (stage, own screen).
3. **Animations.** Animated, static, or both copies every time.
4. **Save it for** all my projects (recommended) or only this project.

Then:
- **Logo file:** pass it with `--logo`. Colors are read from it if they gave none. If it's a dark logo and they want the dark theme, ask for a white version (`--logo-dark`); otherwise it goes on a white chip.
- **Website:** fetch it, take the two main brand colors from the CSS or the logo, and say which ones you picked.
- **Only one color:** pass it, the partner color is derived.
- **Neutral:** no colors, default blue.

```bash
node "$SKILL_DIR/scripts/setup.js" --name "Northpeak" --primary "#1F4FD8" --vibrant "#3BA4F7" \
  [--logo ./logo.png] [--logo-dark ./logo-white.png] --theme light --animated yes|no|both \
  [--language English] [--footer "Northpeak  ·  Internal"] --scope global|project
```
It checks contrast (darkens the primary if white text on it would be hard to read), saves `corporate-decks.json` and renders `corporate-decks-preview.png` (cover, KPIs, closing in their style). **Show the preview** and ask "Does this look like you?". Adjust and run again with only the flags that change. Then say one line: "Saved. From now on just ask for a deck."

Later, if the user says "change my deck style", "use dark from now on", "new logo"... run `setup.js` again with only what changes. A one-off ("this one in dark") goes into that deck only, not into the saved style.

## Step 2. Every deck
1. **Pick the storyline.** Read `references/storylines.md` and match the meeting to a type: present a dashboard, kickoff, proposal, status update, go-live, results review. Infer it from the request. Ask only if it's really unclear. Mixed meetings mix slides from several types.
2. **Get the content in one round.** Each storyline lists what to ask. Ask only what's missing, all together. If something is still missing, use a visible placeholder like `[Report name]` and keep going.
3. **Structure in the chat, before building:** one compact table with title (a statement), visual and what the presenter says. ~1 min per slide. Wait for the OK, unless the user said "just build it".
4. **Build.** Copy `examples/_start.js` and the matching `examples/<type>.js` into a `deck/` folder next to the user's files, and replace the content of `<type>.js` (titles, numbers, notes). The saved style loads on its own. Run:
   ```bash
   CORPORATE_DECKS_DIR="$SKILL_DIR" node deck/<type>.js Deck.pptx
   ```
   If the style says both, you get `Deck.pptx` and `Deck_Static.pptx`. A build takes about a minute for 10 slides.
5. **QA** (see below) and fix before delivering.
6. **Deliver** the .pptx with one line on what's in it, plus the presenting tips at the end of this file the first time.

## Defaults
- Slide language: the saved `language` (English if none), whatever language the chat is in.
- Speaker notes on every slide, in the slide language.
- Font: Aptos (ships with Microsoft 365, nothing to install).

## Writing (less is more)
The slides are for the room, not for reading. Every line must be something the presenter would actually say out loud.

- **Titles:** a short statement in plain words, max ~8 words. "North explains half the gap." Not a topic ("Regional analysis") and not a slogan.
- **Sound like a person.** Read each title out loud. If nobody would say it in a meeting, rewrite it. Concrete beats clever: "Every Monday, three analysts rebuild the same numbers" beats "Unlock the power of automation".
- **Real numbers over adjectives.** "12 days a month", not "significant time savings". If the number isn't known, use a visible placeholder `[n]`, never an invented one.
- **Few words on the slide.** Labels of 1-4 words, notes in cards of max ~6 words, 3 bullets max. Everything else goes to the speaker notes.
- **Two-beat titles ("One model. Every report.") are strong but use them once or twice per deck,** not on every slide.
- **Banned:** unlock, leverage, seamless, empower, journey, game-changer, cutting-edge, robust, synergy, "in today's fast-paced world", rhetorical questions as titles, emojis, exclamation marks, long dashes.
- **Speaker notes:** 2-3 short sentences in spoken style, the way the presenter would say them. Start with the point.
- **Be honest with numbers:** a maximum is "up to", a real count is the count. Show the bad number too; it's what makes the good ones believable.

## Design rules (learned the hard way)
- **One idea per slide.** The title is a statement ("One model. Every report."), not a topic ("Data model").
- **Little text.** The visual explains, the presenter tells. Detail goes in the speaker notes.
- **Every slide has one visual hero:** ring with a count-up, one-to-many tree, giant number, report windows, a chart split by a date, a week calendar, a flow that converges, tracks with milestones.
- **Color has meaning:**
  - Brand colors are the accent: hero blocks, curves, key numbers with a gradient.
  - Red only for bad things (risks, defects, failing KPIs).
  - Amber only for "at risk".
  - Green only for "this is fine" (checks, "no impact", on track). Never as a base color.
  - A bad number is red, even when it's the hero of the slide (`tone: "bad"`).
- **Light theme:**
  - Flat grey background, white light top-left, a soft brand tint only in the bottom-right corner.
  - **Never** put tinted veils or blurred blobs behind content. They make it dirty and hard to read.
  - No halos, no dot grids.
  - White cards with a soft neutral shadow. Gradients only where they mean something (hero blocks, the example panel).
- **Dark theme:** glows are fine, but **never under text**. Big text like the Q&A goes in solid white, with no blurred copy behind.
- **Readability:** secondary greys no lighter than `#7B879E` on light.
- **PNG, never JPEG.** JPEG shows artifacts on light backgrounds.
- **Never stroke a horizontal or vertical `<line>` with a gradient.** It doesn't render (the box has zero height). Use `hbar()`.
- **Text always goes through `T()` / `TR()`, never `<text>` in the SVG.** That's what keeps it native and editable.
- **Gradient text:** `fill: "url(#accH)"` (horizontal) or `"url(#acc)"` (diagonal). The engine turns it into a native PowerPoint gradient.
- **Screenshot placeholders:** windows that say "Drop screenshot here". The user pastes their screenshot on top.
- **Type:** Aptos. Big text (60 px and up on the canvas) uses Aptos Display, the rest Aptos, Aptos Light or Aptos SemiBold by weight. Never Segoe UI, it kills the finish.

## How a deck is put together
Canvas is 1920×1080 px.
- **Margins:** x 108-1812.
- **Title:** `head`, native text at y≈98-160.
- **Content:** y≈300-960.
- **Footer:** brand name and page number at y=1030, automatic when `nav` is not `null`.

`createDeck({ ...P, short, sections })` takes the saved style plus the deck's short name (top-left) and section names (top bar).

`D.add()` takes:
- `head`: editable slide title.
- `nav`: index of the active section in the top bar. `-1` = bar with nothing active. `null` = no bar and no footer (cover and closing).
- `focus`: `[cx, cy, r]`, where the glow goes in the dark theme.
- `body`: SVG made with the helpers.
- `anim`: `[[layer, effect, delayMs, durMs], ...]`.
- `notes`: speaker notes.

Helpers from `createDeck`:
- `T(x, y, text, {size, wt, fill, anchor, ls})`: (x, y) is the baseline, like SVG. `anchor` = start, middle or end. `wt` = 300/400/600/700.
- `TR(x, y, [{t, wt, fill}], opts)`: one line with runs of different weight or color.
- `M("name")`: everything after it, until the next `M`, is one animatable layer (image + its texts).
- `card`, `panel`, `block` (brand hero block), `hbar`, `curve`, `pill`, `icon(Fi.X, x, y, size, color)`.
- Colors in `D.K`: W (main text), T2, MUT, DIM, VIB, ACC, ICE (accent that reads on the theme), ON (text on a hero block), SOFT (secondary text on a hero block), RED, AMBER, GREEN, LINE, TINT.
- `D.mix(a, b, t)` blends two hex colors, if a new pattern needs its own tint.

Animation effects:
- `fade`, `wipeL` (from the left, for lines and charts), `wipeT` (from the top, for branches), `wipeB`, `wheel` (for rings).
- `appear` and `hide` (instant, for counters).
- They all start on slide entry (After Previous), each with its own delay. Keep each slide at 1-3 s of animation.

Count-up (0→N): one digit per layer, each with an opaque background in the ring's color, alternating `appear` and `hide`. At rest only the final number shows. The `cover` recipe already does it.

```js
const SKILL_DIR = "/path/to/corporate-decks"; // the folder of this SKILL.md
const { createDeck } = require(SKILL_DIR + "/scripts/engine.js");
const R = require(SKILL_DIR + "/scripts/recipes.js");
const P = require(SKILL_DIR + "/scripts/profile.js").load(); // saved style
const Fi = require("react-icons/fi");
(async () => {
  const D = createDeck({ ...P,
    short: "Sales Reporting  ·  Go Live", sections: ["What", "Where", "Why", "When", "Safety", "Next"] });
  D.add({ ...R.cover(D, { eyebrow: "SALES REPORTING", title: "Sales Reporting", subtitle: "Go Live Explained", tagline: "What changes, where to find it, and when.", n: 5, unit: "days to Go Live", date: "Monday  ·  12 January", footer: "Northpeak  ·  Go Live briefing" }), notes: "..." });
  D.add({ head: "Six answers in ten minutes.", nav: -1, ...R.agenda(D, { items: [[Fi.FiLayers, "What", "What's new?"], [Fi.FiMonitor, "Where", "Where do I find it?"]], note: "~10 min  +  Q&A" }), notes: "..." });
  D.add({ head: "One model. Every report.", nav: 0, ...R.oneToMany(D, {}), notes: "..." });
  D.add({ ...R.closing(D, { checks: ["Same access", "Same link"], footer: "Sales Reporting  ·  Go Live briefing" }), notes: "..." });
  await D.build("Deck.pptx", { title: "Sales Reporting Go Live" }); // animated or not comes from the style
})();
```

The `examples/` folder has one full deck per storyline. Read the matching one before writing a new deck.

## Recipes
| Recipe | Visual hero | Good for |
|---|---|---|
| `cover` | Ring + count-up (0-9) | Opening with a countdown or "week N of M" |
| `statement` | One big sentence, last line in gradient | Opening line, the pain, a quote (`by`) |
| `agenda` | Track of icon nodes | Agenda, questions, roles |
| `kpis` | 2-4 KPI cards, sparkline, colored delta | The numbers (`hero` card in brand, `-1` for none) |
| `bigNumber` | Worked example = one giant number | How something is counted, what it costs (`tone: "bad"`) |
| `bars` | Ranked bars + highlight callout | One breakdown with one finding (`tone: "bad"` for a gap) |
| `compare` | Two cards, the winner in brand | Today vs goal, option A vs B |
| `matrix` | Rows × columns of dots, totals counted, result in a hero block | Opportunities: clients × offers, teams × use cases |
| `oneToMany` | Before/now with a branching tree | How it's structured now |
| `merge` | Two sources into a hero block (+ risk strip) | Scope, why it's safe |
| `spotlight` | Big dashboard window + numbered callouts | Tour of a dashboard or screen |
| `windows` | Report windows for screenshots + action bar | Where to find things |
| `baseline` | Old vs new line split by a date | Why numbers change |
| `roadmap` | Phases + TODAY marker | Plan, where we are |
| `status` | Workstream rows: progress + on track / at risk / late / done | Status board |
| `week` | Giant date + week strip | When things happen |
| `tracks` | Parallel tracks with milestones | What's next, who decides |
| `closing` | Checks (or next steps with `todo: true`) + Q&A | Ending, the ask |

Every option is documented in the comment above each recipe in `scripts/recipes.js`. For a new pattern, copy the shape of a recipe: SVG with the helpers, one `M()` per layer, `anim` to match. Different coordinates, same rules.

## QA (always, before delivering)
```bash
bash scripts/qa.sh Deck.pptx
```
It validates the XML, renders every slide, makes `Deck_qa/contact-sheet.png` and counts the animations PowerPoint will play. Open the contact sheet (and single slides at full size for dense ones) and look for:
- text that overflows or overlaps;
- pills where the text doesn't fit;
- low contrast, especially a dark brand color on the dark theme (use `K.ICE` there);
- stains or halos on light;
- the final state being identical in the animated and the static build.

## Presenting tips (tell the user)
- **On Teams, share with PowerPoint Live**, not the screen. It shows at full resolution and only you see the notes. Turn off private viewing (the eye icon) and do one test run of the animations.
- **Screenshots:** paste each one on top of its "Drop screenshot here" window and bring it to front. If it should appear with the window, give it a Fade "With Previous".
- **Font:** Aptos comes with Microsoft 365 (also on Mac and PowerPoint for the web). Only an old Office without Microsoft 365, like Office 2019, would swap it. Previews here use Inter, so text can look slightly different in PowerPoint.
- To send a read-only copy, export to PDF from PowerPoint. To let others edit, send the .pptx.

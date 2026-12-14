// recipes.js: proven slide patterns. Each returns { body, anim } for D.add({...}).
const Fi = require("react-icons/fi");

const R = {
  // Cover: title left, ring + count-up on the right. n = final number (0..9).
  cover(D, { eyebrow, title, subtitle, tagline, n = 3, unit = "days to go", date = "", footer = "" }) {
    const { K, T, M } = D, cx = 1480, cy = 520, r = 220, C = 2 * Math.PI * r, face = D.dark ? "#0B1234" : "#FFFFFF";
    const digits = Array.from({ length: n + 1 }, (_, i) => String(i));
    const step = 1500 / Math.max(n, 1);
    const anim = [["ring", "wheel", 300, 1500]];
    digits.forEach((d, i) => { anim.push(["d" + d, "appear", 300 + i * step]); if (i < n) anim.push(["d" + d, "hide", 300 + (i + 1) * step]); });
    return {
      focus: [1480, 520, 440],
      body: T(108, 300, eyebrow, { size: 20, wt: 600, fill: K.VIB, ls: 4 }) + T(108, 430, title, { size: 92, wt: 700 })
        + T(108, 545, subtitle, { size: 92, wt: 300, fill: "url(#accH)" }) + T(112, 630, tagline, { size: 30, fill: K.MUT })
        + `<circle cx="${cx}" cy="${cy}" r="${r - 12}" fill="${face}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K.LINE}" stroke-opacity=".08" stroke-width="24"/>`
        + T(cx, cy + 130, unit, { size: 30, fill: K.MUT, anchor: "middle" }) + T(cx, 840, date, { size: 26, wt: 600, fill: K.T2, anchor: "middle" })
        + T(108, 1000, footer, { size: 18, fill: K.DIM })
        + M("ring") + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#acc)" stroke-width="24" stroke-dasharray="${C * .9} ${C}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>`
        + digits.map(d => M("d" + d) + `<rect x="${cx - 100}" y="${cy - 110}" width="200" height="196" fill="${face}"/>` + T(cx, cy + 70, d, { size: 230, wt: 700, anchor: "middle" })).join(""),
      anim,
    };
  },

  // Agenda: connected node track. items = [[FiIcon, "Word", "Question?"], ...] (up to 6)
  agenda(D, { items, note }) {
    const { K, T, M, icon, hbar, pill } = D, y = 560, n = items.length, step = 1420 / Math.max(n - 1, 1), x0 = 960 - step * (n - 1) / 2;
    let body = "";
    if (note) { const w = pill(0, 880, note, { size: 20, h: 50 }).w; body += pill(960 - w / 2, 880, note, { size: 20, h: 50 }).svg; }
    body += M("line") + hbar(x0, y, step * (n - 1));
    items.forEach(([ic, w, q], i) => {
      const x = x0 + i * step;
      body += M("n" + i) + `<circle cx="${x}" cy="${y}" r="66" fill="${D.dark ? "#0C1336" : "#FFFFFF"}"/><circle cx="${x}" cy="${y}" r="66" fill="url(#card)" stroke="${K.LINE}" stroke-opacity=".18" stroke-width="1.5"/>`
        + icon(ic, x - 26, y - 26, 52, K.ICE, 1.75) + T(x, y - 104, String(i + 1).padStart(2, "0"), { size: 18, wt: 600, fill: K.VIB, anchor: "middle", ls: 2 })
        + T(x, y + 140, w, { size: 44, wt: 700, anchor: "middle" }) + T(x, y + 184, q, { size: 21, fill: K.MUT, anchor: "middle" });
    });
    return { body, anim: [["line", "wipeL", 0, 900], ...items.map((_, i) => ["n" + i, "fade", 150 + i * 130, 450])] };
  },

  // Before/after: left = old 1:1 mapping (dimmed); right = hero block branching to N cards + a band below.
  // bandColor: pass K.RED only when the band is bad news (risk, defect); default is the brand accent.
  oneToMany(D, { before = ["Request", "Report"], beforeNote = "1 request = 1 report", hero = "Data model", heroIcon = Fi.FiDatabase, child = "Report", childIcon = Fi.FiFileText, n = 4, band = ["One change", "reaches every report built on it"], bandIcon = Fi.FiZap, bandColor }) {
    const { K, T, TR, M, icon, card, block, curve } = D;
    let body = T(108, 330, "BEFORE", { size: 17, wt: 600, fill: K.DIM, ls: 4 });
    [390, 480, 570].forEach(y => {
      body += card(108, y, 150, 62, 14) + T(183, y + 39, before[0], { size: 21, fill: K.T2, anchor: "middle" })
        + `<line x1="266" y1="${y + 31}" x2="300" y2="${y + 31}" stroke="${K.DIM}" stroke-width="2"/><path d="M300 ${y + 25} L310 ${y + 31} L300 ${y + 37}Z" fill="${K.DIM}"/>`
        + card(318, y, 210, 62, 14) + icon(childIcon, 338, y + 19, 24, K.MUT) + T(374, y + 39, before[1], { size: 21, fill: K.T2 });
    });
    body += T(108, 700, beforeNote, { size: 22, fill: K.DIM }) + `<rect x="586" y="320" width="2" height="620" fill="url(#fadeV)"/>` + T(662, 330, "NOW", { size: 17, wt: 600, fill: K.VIB, ls: 4 });
    const cx = 1237, gap = (1150 - n * 250) / Math.max(n - 1, 1), xs = Array.from({ length: n }, (_, i) => 662 + 125 + i * (250 + gap));
    body += M("curves") + xs.map(x => curve(`M${cx} 468 C${cx} 540, ${x} 520, ${x} 600`)).join("");
    body += M("box") + block(cx - 200, 364, 400, 104) + icon(heroIcon, cx - 128, 396, 40, K.ON, 2.25) + T(cx - 72, 430, hero, { size: 38, wt: 700, fill: K.ON });
    xs.forEach((x, i) => {
      body += M("card" + i) + card(x - 125, 600, 250, 150) + icon(childIcon, x - 22, 628, 44, K.ICE, 1.75) + T(x, 712, child, { size: 24, wt: 600, anchor: "middle" })
        + `<line x1="${x}" y1="752" x2="${x}" y2="800" stroke="${K.VIB}" stroke-opacity=".7" stroke-width="2" stroke-dasharray="6 6"/>`;
    });
    body += M("band") + `<rect x="662" y="800" width="1150" height="112" rx="18" fill="${K.VIB}" fill-opacity=".12" stroke="${K.VIB}" stroke-opacity=".5" stroke-width="1.5"/>`
      + icon(bandIcon, 702, 838, 36, bandColor || K.ICE, 2) + TR(764, 867, [{ t: band[0], wt: 700 }, { t: "  " + band[1], fill: K.T2 }], { size: 30 });
    return { focus: [1300, 560, 520], body, anim: [["box", "fade", 0, 400], ["curves", "wipeT", 350, 600], ...xs.map((_, i) => ["card" + i, "fade", 800 + i * 120, 400]), ["band", "wipeL", 1400, 600]] };
  },

  // Worked example = big number. Left panel with N items, right "= N" hero number.
  bigNumber(D, { panelLabel = "ONE RELEASE", items = 3, itemLabel = "Report", tags = ["Change A", "Change B"], tagNote = "touch all 3 reports", rule = "Each report counts once, however many changes.", value = "3", label = "reports to test", sub = "not 6  ·  not 1", rowLabel, rowBad = [], rowGood = [], tone }) {
    // tone: "bad" when the big number is bad news (a cost, a loss): it goes red instead of brand.
    const { K, T, M, icon, panel, card, pill } = D;
    let body = panel(108, 320, 860, 470) + T(148, 372, panelLabel, { size: 17, wt: 600, fill: K.DIM, ls: 4 });
    const w = (780 - (items - 1) * 30) / items;
    for (let i = 0; i < items; i++) {
      const x = 148 + i * (w + 30);
      body += card(x, 400, w, 150) + icon(Fi.FiFileText, x + w / 2 - 22, 428, 44, K.ICE, 1.75) + T(x + w / 2, 512, itemLabel, { size: 24, wt: 600, anchor: "middle" }) + `<circle cx="${x + w - 28}" cy="428" r="9" fill="${K.RED}"/>`;
    }
    let px = 148;
    tags.forEach(d => { const p = pill(px, 600, d, { size: 21, h: 54, ic: Fi.FiAlertTriangle, icColor: K.RED }); body += p.svg; px += p.w + 16; });
    body += T(px + 10, 636, tagNote, { size: 22, fill: K.MUT }) + T(148, 730, rule, { size: 22, fill: K.T2 });
    body += M("eq") + T(1048, 610, "=", { size: 120, wt: 300, fill: K.DIM, anchor: "middle" });
    body += M("num") + T(1330, 690, value, { size: Math.min(380, 700 / Math.max(String(value).length * .6, 1)), wt: 700, fill: tone === "bad" ? K.RED : "url(#acc)", anchor: "middle" }) + T(1330, 775, label, { size: 38, wt: 600, anchor: "middle" }) + T(1330, 828, sub, { size: 26, fill: K.DIM, anchor: "middle" });
    const anim = [["eq", "fade", 200, 300], ["num", "fade", 400, 600]];
    if (rowLabel) {
      body += M("row") + T(108, 878, rowLabel, { size: 16, wt: 600, fill: K.DIM, ls: 3 });
      px = 108; rowBad.forEach(k => { const p = pill(px, 900, k, { size: 22, h: 58, dot: K.RED }); body += p.svg; px += p.w + 14; });
      px = Math.max(px + 60, 1220); rowGood.forEach(([ic, k]) => { const p = pill(px, 900, k, { size: 22, h: 58, ic, icColor: K.VIB }); body += p.svg; px += p.w + 14; });
      anim.push(["row", "fade", 1100, 500]);
    }
    return { focus: [1330, 560, 420], body, anim };
  },

  // Where to find it: browser-window placeholders (paste screenshots on top) + bottom bar with CTA button.
  windows(D, { names, caption = "Replaces your current report", chip, chipIcon = Fi.FiLink, info = [], cta, ctaIcon = Fi.FiExternalLink }) {
    const { K, T, TR, M, icon, pill } = D, n = names.length, w = (1704 - (n - 1) * 57) / n, h = 330, y = 318;
    let body = "";
    names.forEach((nm, i) => {
      const x = 108 + i * (w + 57), cx0 = x + 22, cy0 = y + 64, cw = w - 44;
      body += M("win" + i) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${D.dark ? "#0D1438" : "#FFFFFF"}" stroke="${K.LINE}" stroke-opacity=".16" stroke-width="1.5" filter="url(#sh)"/>`
        + `<path d="M${x + 16} ${y}h${w - 32}a16 16 0 0 1 16 16v28h-${w}v-28a16 16 0 0 1 16-16z" fill="${K.LINE}" fill-opacity=".05"/>`
        + [26, 46, 66].map(d => `<circle cx="${x + d}" cy="${y + 22}" r="6" fill="${K.LINE}" fill-opacity=".22"/>`).join("")
        + `<rect x="${x + 96}" y="${y + 13}" width="${w - 130}" height="18" rx="9" fill="${K.LINE}" fill-opacity=".07"/>`
        + [0, 1, 2].map(k => `<rect x="${cx0 + k * (cw / 3)}" y="${cy0}" width="${cw / 3 - 12}" height="54" rx="8" fill="${K.LINE}" fill-opacity=".05"/>`).join("")
        + [.45, .7, .55, .85, .6, .95, .75, .5, .8, .65].map((v, k, a) => { const bw = (cw - 20) / a.length, bh = 130 * v; return `<rect x="${cx0 + 10 + k * bw}" y="${cy0 + 214 - bh}" width="${bw - 10}" height="${bh}" rx="4" fill="url(#acc)" fill-opacity=".28"/>`; }).join("")
        + `<rect x="${x + w / 2 - 150}" y="${y + 176}" width="300" height="46" rx="23" fill="${D.dark ? "#0D1438" : "#FFFFFF"}" stroke="${K.LINE}" stroke-opacity=".18"/>` + icon(Fi.FiImage, x + w / 2 - 126, y + 188, 22, K.ICE) + T(x + w / 2 + 14, y + 206, "Drop screenshot here", { size: 19, wt: 600, fill: K.T2, anchor: "middle" })
        + T(x, y + h + 62, nm, { size: 36, wt: 600 }) + T(x, y + h + 98, caption, { size: 19, fill: K.MUT });
    });
    body += M("bar");
    let lx = 108;
    if (chip) { const a = pill(108, 810, chip, { size: 23, h: 70, ic: chipIcon, icColor: K.VIB }); body += a.svg; lx += a.w + 24; }
    const ctaW = cta ? 380 : 0;
    if (info.length) {
      body += `<rect x="${lx}" y="810" width="${1812 - lx - ctaW - (cta ? 20 : 0)}" height="70" rx="35" fill="url(#card)" stroke="${K.LINE}" stroke-opacity=".14" stroke-width="1.5"/>` + icon(Fi.FiArchive, lx + 28, 832, 26, K.MUT)
        + TR(lx + 70, 853, info, { size: 23, fill: K.T2 });
    }
    if (cta) body += `<rect x="1432" y="810" width="380" height="70" rx="35" fill="url(#accH)" filter="url(#sh)"/>` + icon(ctaIcon, 1470, 832, 26, K.ON, 2.25) + T(1512, 854, cta, { size: 23, wt: 700, fill: K.ON });
    return { focus: [960, 520, 560], body, anim: [...names.map((_, i) => ["win" + i, "fade", i * 180, 500]), ["bar", "fade", 800, 500]] };
  },

  // Old vs new baseline: dim legacy line | beam at the cut-over date | new curve rising from zero | reason chips.
  baseline(D, { oldLabel = ["OLD SYSTEM", "History stays here"], newLabel = ["NEW SYSTEM", "Starts from zero"], cut = "GO LIVE", reasons = [] }) {
    const { K, T, M, pill } = D, base = 770;
    let body = `<line x1="108" y1="${base}" x2="1812" y2="${base}" stroke="${K.LINE}" stroke-opacity=".12" stroke-width="1.5"/>`;
    const pts = [[108, 560], [190, 520], [270, 590], [350, 540], [430, 600], [510, 530], [590, 575], [670, 505], [750, 560], [830, 520], [910, 570], [952, 545]];
    const line = pts.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join(" ");
    body += M("legacy") + `<path d="${line} L952 ${base} L108 ${base}Z" fill="url(#hatch)"/><path d="${line} L952 ${base} L108 ${base}Z" fill="url(#areaG)"/><path d="${line}" fill="none" stroke="${K.DIM}" stroke-width="3"/>`
      + T(140, 380, oldLabel[0], { size: 17, wt: 600, fill: K.DIM, ls: 4 }) + T(140, 420, oldLabel[1], { size: 28, wt: 600, fill: K.MUT });
    const nd = `M968 ${base} C1180 ${base - 10}, 1350 ${base - 120}, 1500 ${base - 190} S1720 ${base - 300}, 1812 ${base - 340}`;
    body += M("newc") + `<path d="${nd} L1812 ${base} L968 ${base}Z" fill="url(#areaB)"/>` + (D.dark ? `<path d="${nd}" fill="none" stroke="${K.VIB}" stroke-width="8" opacity=".6" filter="url(#b8)"/>` : "") + `<path d="${nd}" fill="none" stroke="url(#accH)" stroke-width="4"/>`
      + `<circle cx="968" cy="${base}" r="10" fill="${K.ON}" stroke="${K.ACC}" stroke-width="4"/>` + T(1000, 380, newLabel[0], { size: 17, wt: 600, fill: K.VIB, ls: 4 }) + T(1000, 420, newLabel[1], { size: 28, wt: 600 });
    body += M("beam") + `<rect x="958" y="330" width="4" height="${base - 330}" fill="${D.dark ? "#FFFFFF" : K.ACC}"/><rect x="845" y="300" width="230" height="46" rx="23" fill="url(#accH)" filter="url(#sh)"/>` + T(960, 331, cut, { size: 18, wt: 700, anchor: "middle", ls: 2, fill: K.ON });
    const anim = [["legacy", "wipeL", 0, 900], ["beam", "fade", 900, 400], ["newc", "wipeL", 1300, 1200]];
    if (reasons.length) {
      body += M("why");
      const ws = reasons.map(([ic, l]) => pill(0, 860, l, { size: 24, h: 66, ic, icColor: K.VIB }).w);
      let x = 960 - (ws.reduce((a, b) => a + b, 0) + 30 * (ws.length - 1)) / 2;
      reasons.forEach(([ic, l], k) => { body += pill(x, 860, l, { size: 24, h: 66, ic, icColor: K.VIB }).svg; x += ws[k] + 30; });
      anim.push(["why", "fade", 2600, 500]);
    }
    return { focus: [1500, 700, 520], body, anim };
  },

  // Date hero + week strip. days = [[wd, day, mon, label, kind]] kind: "g" hero day, "f" follow-up, "w" weekend (dim), "" normal
  week(D, { big, bigAccent = "", sub, days, note }) {
    const { K, T, TR, M, card } = D;
    let body = TR(100, 410, [{ t: bigAccent, fill: "url(#accH)" }, { t: big }], { size: 200, wt: 700 }) + T(112, 480, sub, { size: 32, fill: K.MUT });
    if (note) body += T(108, 960, note, { size: 22, fill: K.DIM });
    const n = days.length, tw7 = 222, gap = (1704 - n * tw7) / (n - 1), y = 580, h = 310;
    days.forEach(([wd, d, mo, lab, k], i) => {
      const x = 108 + i * (tw7 + gap), cx = x + tw7 / 2;
      body += M("day" + i);
      if (k === "g") body += D.block(x, y, tw7, h, 22);
      else if (k === "f") body += `<rect x="${x}" y="${y}" width="${tw7}" height="${h}" rx="22" fill="${K.VIB}" fill-opacity=".10" stroke="${K.VIB}" stroke-width="2"/>`;
      else body += card(x, y, tw7, h, 22);
      const sub2 = k === "g" ? K.SOFT : K.DIM, main = k === "w" ? K.DIM : k === "g" ? K.ON : K.W;
      body += T(cx, y + 58, wd, { size: 18, wt: 600, fill: sub2, anchor: "middle", ls: 3 }) + T(cx, y + 168, d, { size: 100, wt: 700, fill: main, anchor: "middle" }) + T(cx, y + 208, mo, { size: 18, wt: 600, fill: sub2, anchor: "middle", ls: 3 });
      if (lab) body += T(cx, y + 268, lab, { size: 21, wt: 600, anchor: "middle", fill: k === "g" ? K.ON : k === "f" ? (D.dark ? K.ICE : K.ACC) : K.MUT });
    });
    return { focus: [1000, 760, 520], body, anim: days.map((_, i) => ["day" + i, "fade", i * 110, 400]) };
  },

  // Two sources merging into a hero card, with a risk strip on top and a footnote chip.
  merge(D, { risk, sources, hero = ["Your reports", "Reliable numbers from day one"], heroIcon = Fi.FiBarChart2, foot, footIcon = Fi.FiLifeBuoy }) {
    const { K, T, M, icon, card, block, curve, hbar, pill } = D;
    let body = "";
    if (risk) body += `<rect x="108" y="296" width="1340" height="52" rx="26" fill="${K.RED}" fill-opacity=".08" stroke="${K.RED}" stroke-opacity=".45" stroke-width="1.5"/><circle cx="140" cy="322" r="7" fill="${K.RED}"/>`
      + T(160, 328, "RISK", { size: 17, wt: 700, fill: K.RED, ls: 3 }) + T(230, 330, risk, { size: 22, fill: K.T2 });
    const ys = [[400, 190], [635, 240]], mx = 1110, my = 640;
    sources.forEach(([ic, lab, main, sub, tags], i) => {
      const [y, h] = ys[i];
      body += M("s" + (i + 1)) + card(108, y, 720, tags ? 240 : 190, 22) + `<circle cx="176" cy="${y + 92}" r="44" fill="${K.VIB}" fill-opacity=".15"/>` + icon(ic, 154, y + 70, 44, K.VIB, 1.75)
        + T(246, y + 62, lab, { size: 16, wt: 600, fill: K.DIM, ls: 3 }) + T(246, y + 104, main, { size: 32, wt: 700 }) + T(246, y + 142, sub, { size: 21, fill: K.MUT });
      if (tags) { let tx = 246; tags.forEach(t => { const p = pill(tx, y + 168, t, { size: 15, wt: 600, h: 36, fill: K.TINT, textFill: D.dark ? K.ICE : K.ACC }); body += p.svg; tx += p.w + 8; }); }
    });
    body += M("flow") + [495, 752].map(sy => curve(`M828 ${sy} C990 ${sy}, 990 ${my}, ${mx} ${my}`)).join("") + hbar(mx, my, 1190 - mx)
      + `<circle cx="${mx}" cy="${my}" r="13" fill="${K.ON}" stroke="${K.ACC}" stroke-width="5"/>`;
    body += M("hero") + block(1190, 470, 622, 340, 26) + icon(heroIcon, 1240, 520, 60, K.ON, 2.25) + T(1240, 690, hero[0], { size: 54, wt: 700, fill: K.ON }) + T(1240, 742, hero[1], { size: 25, fill: K.ON, op: .9 });
    const anim = [["s1", "fade", 0, 400], ["s2", "fade", 200, 400], ["flow", "wipeL", 700, 800], ["hero", "fade", 1500, 500]];
    if (foot) { body += M("foot") + pill(108, 920, foot, { size: 21, h: 58, ic: footIcon, icColor: K.VIB }).svg; anim.push(["foot", "fade", 2000, 400]); }
    return { focus: [1500, 640, 480], body, anim };
  },

  // Parallel tracks with milestones. tracks = [{ label, title, steps:[...], hi: index|-1, badge? }]
  tracks(D, { tracks, note }) {
    const { K, T, M, icon, hbar } = D;
    let body = note ? T(108, 950, note, { size: 22, fill: K.MUT }) : "";
    const anim = []; let t0 = 0;
    tracks.forEach((tr, ti) => {
      const y = 430 + ti * 320, id = ti + 1, x0 = 640, x1 = 1640, n = tr.steps.length;
      body += M("tt" + id) + T(108, y - 48, tr.label, { size: 17, wt: 600, fill: K.VIB, ls: 4 }) + T(108, y + 6, tr.title, { size: 34, wt: 700 });
      if (tr.badge) body += `<rect x="108" y="${y + 34}" width="250" height="44" rx="22" fill="${K.GREEN}" fill-opacity=".10" stroke="${K.GREEN}" stroke-opacity=".6" stroke-width="1.5"/>` + icon(Fi.FiCheck, 128, y + 45, 22, K.GREEN, 2.5) + T(160, y + 63, tr.badge, { size: 18, wt: 600, fill: K.GREEN });
      body += M("tl" + id) + `<line x1="${x0 - 40}" y1="${y}" x2="${x1 + 40}" y2="${y}" stroke="${K.LINE}" stroke-opacity=".1" stroke-width="6" stroke-linecap="round"/>` + hbar(x0, y, x1 - x0);
      anim.push(["tt" + id, "fade", t0, 400], ["tl" + id, "wipeL", t0 + 200, 800]);
      tr.steps.forEach((st, i) => {
        const x = x0 + i * (x1 - x0) / (n - 1), on = i === tr.hi;
        body += M(`n${id}_${i}`);
        if (on) body += `<circle cx="${x}" cy="${y}" r="28" fill="url(#acc)" filter="url(#sh)"/>` + icon(Fi.FiStar, x - 13, y - 13, 26, K.ON, 2.25) + T(x, y - 60, "YOUR CALL", { size: 17, wt: 700, fill: K.VIB, anchor: "middle", ls: 3 }) + T(x, y + 80, st, { size: 30, wt: 700, anchor: "middle" });
        else body += `<circle cx="${x}" cy="${y}" r="17" fill="${D.dark ? "#0B1234" : "#FFFFFF"}" stroke="${K.VIB}" stroke-width="3"/>` + T(x, y - 46, String(i + 1).padStart(2, "0"), { size: 19, wt: 600, fill: K.DIM, anchor: "middle", ls: 2 }) + T(x, y + 70, st, { size: 27, wt: 600, anchor: "middle", fill: K.T2 });
        anim.push([`n${id}_${i}`, "fade", t0 + 300 + i * 240, 350]);
      });
      t0 += 1300;
    });
    return { focus: [1200, 760, 480], body, anim };
  },

  // Closing: statement + green checks + Q&A.
  closing(D, { title = "You're all set.", checks = [], todo = false, qa = "Q&A", qaSub = "Questions welcome", footer = "" }) {
    // todo: true = the list is next steps (arrows in brand color), not done things (green checks)
    const { K, T, M, pill } = D;
    let body = T(100, 420, title, { size: Math.min(130, 1650 / Math.max(title.length * .56, 1)), wt: 700 }) + T(108, 1000, footer, { size: 18, fill: K.DIM });
    checks.forEach((c, i) => { body += M("c" + i) + pill(108, 500 + i * 92, c, { size: 30, h: 74, ic: todo ? Fi.FiArrowRight : Fi.FiCheck, icColor: todo ? K.VIB : K.GREEN }).svg; });
    body += M("qa") + `<rect x="1120" y="470" width="2" height="300" fill="url(#fadeV)"/>`
      + (D.dark ? `<rect x="1300" y="770" width="400" height="6" rx="3" fill="url(#accH)"/>` + T(1500, 650, qa, { size: 220, wt: 700, anchor: "middle" })
        : T(1500, 650, qa, { size: 220, wt: 700, fill: "url(#accH)", anchor: "middle" }))
      + T(1500, 725, qaSub, { size: 30, fill: D.dark ? K.T2 : K.MUT, anchor: "middle" });
    return { focus: [1500, 560, 460], body, anim: [...checks.map((_, i) => ["c" + i, "fade", 200 + i * 180, 400]), ["qa", "fade", 800, 600]] };
  },
  // Statement: one big sentence that carries the slide. lines = ["First line", "second line"], accent = index of the gradient line.
  // Optional kicker (small caps above) and by (author / source below, for a quote).
  statement(D, { kicker, lines, accent = lines.length - 1, by, size = 104 }) {
    const { K, T, M, hbar } = D, lh = size * 1.18, y0 = 540 - (lines.length - 1) * lh / 2 + size * .3;
    let body = kicker ? T(108, y0 - size - 40, kicker, { size: 20, wt: 600, fill: K.VIB, ls: 4 }) : "";
    const anim = [];
    lines.forEach((l, i) => { body += M("l" + i) + T(100, y0 + i * lh, l, { size, wt: i === accent ? 300 : 700, fill: i === accent ? "url(#accH)" : K.W }); anim.push(["l" + i, "fade", i * 350, 600]); });
    if (by) { const y = y0 + (lines.length - 1) * lh + 110; body += M("by") + hbar(108, y - 8, 64, 4) + T(196, y, by, { size: 26, fill: K.MUT }); anim.push(["by", "fade", lines.length * 350 + 200, 500]); }
    return { focus: [1500, 700, 520], body, anim };
  },

  // KPI cards (2-4). items = [{ label, value, unit?, delta?, good?, note?, trend?: [numbers] }]. hero = index of the card in brand color
  // (if that item has good: false, the hero card goes red instead: bad news never wears the brand color).
  // delta is colored by meaning: good: true = green, good: false = red, undefined = neutral. The arrow follows the sign (+/-).
  kpis(D, { items, hero = 0, note }) {
    const { K, T, M, icon, card, block, pill } = D, n = items.length, gap = 40, w = (1704 - gap * (n - 1)) / n, y = 330, h = 470;
    let body = note ? T(108, 900, note, { size: 22, fill: K.MUT }) : "";
    const anim = [];
    items.forEach((it, i) => {
      const x = 108 + i * (w + gap), on = i === hero, fg = on ? K.ON : K.W, sub = on ? K.SOFT : K.MUT;
      const badHero = on && it.good === false; // a bad number never gets the brand hero: it goes red
      body += M("k" + i) + (badHero ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${K.RED}" filter="url(#sh)"/>` : on ? block(x, y, w, h, 26) : card(x, y, w, h, 26));
      body += T(x + 44, y + 70, it.label.toUpperCase(), { size: 18, wt: 600, fill: on ? K.SOFT : K.DIM, ls: 3 });
      const vlen = String(it.value).length * .62 + (it.unit ? (String(it.unit).length + (/^[A-Za-z]{2,}/.test(it.unit) ? 1 : 0)) * .5 : 0), vs = Math.min(150, (w - 88) / Math.max(vlen, 1));
      body += TRv(x + 44, it.trend ? y + 70 + vs + 30 : y + h / 2 + vs * .32, it.value, it.unit, vs, on ? K.ON : "url(#acc)", sub);
      if (it.trend && it.trend.length > 1) {
        const tr = it.trend, mn = Math.min(...tr), mx = Math.max(...tr), sx = (w - 88) / (tr.length - 1), top = y + h - 170, hh = 70;
        const pts = tr.map((v, k) => [x + 44 + k * sx, top + hh - (mx === mn ? .5 : (v - mn) / (mx - mn)) * hh]);
        const d = pts.map((p, k) => (k ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
        body += `<path d="${d} L${pts[pts.length - 1][0]} ${top + hh + 10} L${pts[0][0]} ${top + hh + 10}Z" fill="${on ? "#FFFFFF" : K.VIB}" fill-opacity="${on ? .14 : .12}"/>`
          + `<path d="${d}" fill="none" stroke="${on ? "#FFFFFF" : "url(#accH)"}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`
          + `<circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="7" fill="${on ? "#FFFFFF" : K.ACC}"/>`;
      }
      if (it.delta) {
        const c = it.good === true ? K.GREEN : it.good === false ? K.RED : (on ? K.ON : K.MUT);
        const down = /^[-−–]/.test(String(it.delta).trim()), flat = !/^[-−–+]/.test(String(it.delta).trim());
        const ic = flat ? Fi.FiMinus : down ? Fi.FiArrowDownRight : Fi.FiArrowUpRight;
        body += pill(x + 44, y + h - 76, it.delta, { size: 19, h: 46, ic, icColor: on ? K.ON : c, textFill: on ? K.ON : c, fill: on ? D.mix(badHero ? K.RED : K.ACC, "#FFFFFF", .16) : D.mix(D.dark ? "#0B1236" : "#FFFFFF", c, .1), stroke: on ? D.mix(badHero ? K.RED : K.ACC, "#FFFFFF", .45) : c }).svg;
        if (it.note) body += T(x + 44 + pill(0, 0, it.delta, { size: 19, h: 46, ic }).w + 16, y + h - 46, it.note, { size: 19, fill: sub });
      } else if (it.note) body += T(x + 44, y + h - 46, it.note, { size: 19, fill: sub });
      anim.push(["k" + i, "fade", i * 160, 450]);
    });
    return { focus: [960, 560, 560], body, anim };
    function TRv(x, yb, v, unit, s, fill, uf) { return D.TR(x, yb, [{ t: String(v), fill }, ...(unit ? [{ t: (/^[A-Za-z]{2,}/.test(unit) ? " " : "") + unit, wt: 400, fill: uf }] : [])], { size: s, wt: 700 }); }
  },

  // Compare two options or before/after. left/right = { label, title, points: [...] }. win = "right" | "left" | null.
  // The winning side gets the brand border and check icons; the other is dimmed with neutral dots.
  compare(D, { left, right, win = "right", verdict, verdictIcon = Fi.FiArrowRight }) {
    const { K, T, M, icon, card, pill } = D, np = Math.min(4, Math.max(left.points.length, right.points.length)), h = 236 + np * 72 + 30, y = 300 + (520 - h) / 2, w = 760;
    const side = (s, x, on, name) => {
      let o = M(name) + card(x, y, w, h, 26);
      if (on) o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="none" stroke="url(#acc)" stroke-width="3"/><rect x="${x + 40}" y="${y}" width="${w - 80}" height="6" rx="3" fill="url(#accH)"/>`;
      o += T(x + 52, y + 78, s.label.toUpperCase(), { size: 18, wt: 600, fill: on ? K.VIB : K.DIM, ls: 4 }) + T(x + 52, y + 146, s.title, { size: 46, wt: 700, fill: on ? K.W : K.T2 });
      s.points.slice(0, 4).forEach((p, i) => {
        const py = y + 236 + i * 72;
        o += on ? `<circle cx="${x + 68}" cy="${py - 8}" r="17" fill="${K.VIB}" fill-opacity=".14"/>` + icon(Fi.FiCheck, x + 56, py - 20, 24, D.dark ? K.ICE : K.ACC, 2.5)
          : `<circle cx="${x + 68}" cy="${py - 8}" r="6" fill="${K.DIM}"/>`;
        o += T(x + 104, py, p, { size: 26, wt: on ? 600 : 400, fill: on ? K.W : K.MUT });
      });
      return o;
    };
    let body = side(left, 108, win === "left", "a") + side(right, 1052, win === "right", "b")
      + `<circle cx="960" cy="${y + h / 2}" r="44" fill="${D.dark ? "#0B1234" : "#FFFFFF"}" stroke="${K.LINE}" stroke-opacity=".12" stroke-width="1.5" filter="url(#sh)"/>` + T(960, y + h / 2 + 10, "vs", { size: 28, wt: 600, fill: K.MUT, anchor: "middle" });
    const anim = [["a", "fade", 0, 450], ["b", "fade", 450, 450]];
    if (verdict) { const pw = pill(0, 0, verdict, { size: 24, h: 66, ic: verdictIcon }).w; body += M("v") + pill(960 - pw / 2, 890, verdict, { size: 24, h: 66, ic: verdictIcon, icColor: K.VIB }).svg; anim.push(["v", "fade", 1100, 450]); }
    return { focus: [1430, 580, 480], body, anim };
  },

  // Ranking bars with one highlighted item and a callout. items = [["Label", value], ...] (sorted for you, up to 7).
  // fmt = value formatter, callout = { value, label, sub } for the highlighted item (defaults to its value).
  bars(D, { items, highlight = 0, fmt = v => String(v), callout, note, tone }) {
    // tone: "bad" when the highlighted item is bad news (a gap, a loss): highlight and callout go red.
    const { K, T, M, block } = D, rows = [...items].map((r, i) => [...r, i]).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const mx = Math.max(...rows.map(r => r[1])), x0 = 420, x1 = 1220, rh = 86, y0 = 330 + (7 - rows.length) * rh / 2;
    let body = note ? T(108, 960, note, { size: 22, fill: K.MUT }) : "";
    const anim = [];
    rows.forEach(([lab, v, orig], i) => {
      const y = y0 + i * rh, on = orig === highlight, bw = Math.max(8, (x1 - x0) * v / mx);
      body += T(x0 - 28, y + 38, lab, { size: 26, wt: on ? 700 : 400, fill: on ? K.W : K.T2, anchor: "end" })
        + `<rect x="${x0}" y="${y + 12}" width="${x1 - x0}" height="40" rx="10" fill="${K.LINE}" fill-opacity=".04"/>`
        + M("b" + i) + `<rect x="${x0}" y="${y + 12}" width="${bw}" height="40" rx="10" fill="${on ? (tone === "bad" ? K.RED : "url(#accH)") : D.dark ? D.mix("#0B1236", "#FFFFFF", .16) : D.mix("#E3E8EF", K.ACC, .18)}"/>`
        + T(x0 + bw + 18, y + 41, fmt(v), { size: 24, wt: on ? 700 : 600, fill: on ? K.W : K.MUT });
      anim.push(["b" + i, "wipeL", i * 110, 600]);
    });
    const h = items[highlight], c = { value: fmt(h[1]), label: h[0], ...(callout || {}) };
    body += M("call") + (tone === "bad" ? `<rect x="1400" y="380" width="412" height="400" rx="26" fill="${K.RED}" filter="url(#sh)"/>` : block(1400, 380, 412, 400, 26)) + T(1444, 450, tone === "bad" ? "WATCH" : "HIGHLIGHT", { size: 18, wt: 600, fill: tone === "bad" ? "#FFE4E6" : K.SOFT, ls: 4 })
      + T(1444, 600, c.value, { size: Math.min(130, 330 / Math.max(String(c.value).length * .62, 1)), wt: 700, fill: K.ON }) + T(1444, 660, c.label, { size: 30, wt: 600, fill: K.ON })
      + (c.sub ? T(1444, 708, c.sub, { size: 22, fill: tone === "bad" ? "#FFE4E6" : K.SOFT }) : "");
    anim.push(["call", "fade", rows.length * 110 + 300, 500]);
    return { focus: [1600, 580, 420], body, anim };
  },
  // Dashboard spotlight: one big window for a dashboard screenshot + numbered callouts that explain it.
  // callouts = [{ title, text, at: [fx, fy] }] (2-4). at = where the number sits on the window, 0..1 of its width/height.
  spotlight(D, { name, callouts }) {
    const { K, T, M, icon, card } = D, x = 108, y = 300, w = 1130, h = 640, n = callouts.length;
    const face = D.dark ? "#0D1438" : "#FFFFFF";
    let body = M("win") + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${face}" stroke="${K.LINE}" stroke-opacity=".16" stroke-width="1.5" filter="url(#sh)"/>`
      + `<path d="M${x + 18} ${y}h${w - 36}a18 18 0 0 1 18 18v28h-${w}v-28a18 18 0 0 1 18-18z" fill="${K.LINE}" fill-opacity=".05"/>`
      + [28, 50, 72].map(d => `<circle cx="${x + d}" cy="${y + 23}" r="6.5" fill="${K.LINE}" fill-opacity=".22"/>`).join("")
      + `<rect x="${x + 104}" y="${y + 13}" width="${w - 140}" height="20" rx="10" fill="${K.LINE}" fill-opacity=".07"/>`;
    // skeleton dashboard: KPI row, big chart, side list (so the slide still reads before the screenshot is pasted)
    const ix = x + 28, iy = y + 70, iw = w - 56;
    body += [0, 1, 2, 3].map(k => `<rect x="${ix + k * (iw / 4)}" y="${iy}" width="${iw / 4 - 16}" height="96" rx="10" fill="${K.LINE}" fill-opacity=".045"/>`).join("")
      + `<rect x="${ix}" y="${iy + 116}" width="${iw * .64}" height="${h - 220}" rx="10" fill="${K.LINE}" fill-opacity=".035"/>`
      + [.42, .55, .5, .68, .62, .8, .74, .9].map((v, k, a) => { const bw = (iw * .64 - 40) / a.length, bh = (h - 280) * v; return `<rect x="${ix + 20 + k * bw}" y="${iy + 116 + h - 240 - bh}" width="${bw - 14}" height="${bh}" rx="5" fill="url(#acc)" fill-opacity=".22"/>`; }).join("")
      + [0, 1, 2, 3, 4].map(k => `<rect x="${ix + iw * .66}" y="${iy + 116 + k * ((h - 220) / 5)}" width="${iw * .34}" height="${(h - 220) / 5 - 12}" rx="8" fill="${K.LINE}" fill-opacity=".04"/>`).join("")
      + `<rect x="${x + w / 2 - 160}" y="${y + h / 2 - 24}" width="320" height="48" rx="24" fill="${face}" stroke="${K.LINE}" stroke-opacity=".18"/>` + icon(Fi.FiImage, x + w / 2 - 134, y + h / 2 - 12, 24, K.ICE) + T(x + w / 2 + 14, y + h / 2 + 8, "Drop screenshot here", { size: 20, wt: 600, fill: K.T2, anchor: "middle" });
    if (name) body += T(x, y - 26, name, { size: 22, wt: 600, fill: K.MUT });
    const anim = [["win", "fade", 0, 500]], cy0 = 300, ch = Math.min(150, (640 - 20 * (n - 1)) / n);
    callouts.forEach((c, i) => {
      const [fx, fy] = c.at || [.2 + i * .2, .35], mx = x + fx * w, my = y + fy * h, cy = cy0 + i * (ch + 20);
      body += M("c" + i) + `<circle cx="${mx}" cy="${my}" r="30" fill="url(#acc)" stroke="${face}" stroke-width="5" filter="url(#sh)"/>` + T(mx, my + 10, String(i + 1), { size: 28, wt: 700, fill: K.ON, anchor: "middle" })
        + card(1290, cy, 522, ch, 20) + `<circle cx="1340" cy="${cy + 50}" r="22" fill="${K.VIB}" fill-opacity=".14"/>` + T(1340, cy + 58, String(i + 1), { size: 22, wt: 700, fill: D.dark ? K.ICE : K.ACC, anchor: "middle" })
        + T(1384, cy + 58, c.title, { size: 27, wt: 700 }) + (c.text ? T(1384, cy + 98, c.text, { size: 20, fill: K.MUT }) : "");
      anim.push(["c" + i, "fade", 500 + i * 350, 400]);
    });
    return { focus: [700, 620, 560], body, anim };
  },

  // Roadmap: phases on one line with a TODAY marker. phases = [{ name, when, items: [...] }] (3-5).
  // today = position in phases (1.5 = halfway through phase 2), null = no marker. Phases before it read as done.
  roadmap(D, { phases, today = null, todayLabel = "TODAY" }) {
    const { K, T, M, icon, card, block } = D, n = phases.length, gap = 16, w = (1704 - gap * (n - 1)) / n;
    const ni = Math.min(4, Math.max(1, ...phases.map(p => (p.items || []).length))), chh = 60 + ni * 68;
    const y = Math.round(300 + (660 - (188 + chh)) / 2 + 128); // block centred in the content area
    let body = "";
    const anim = [];
    phases.forEach((p, i) => {
      const x = 108 + i * (w + gap), done = today !== null && i + 1 <= today, now = today !== null && i <= today && today < i + 1;
      body += M("p" + i) + T(x, y - 128, p.when ? p.when.toUpperCase() : `PHASE ${i + 1}`, { size: 17, wt: 600, fill: now ? K.VIB : K.DIM, ls: 3 })
        + T(x, y - 80, p.name, { size: 34, wt: 700, fill: done ? K.MUT : K.W });
      body += now ? block(x, y, w, 22, 11) : `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${done ? D.mix(D.dark ? "#0B1236" : "#EEF2F7", K.VIB, .35) : (D.dark ? "#FFFFFF" : K.LINE)}" fill-opacity="${done ? 1 : .08}"/>`;
      if (done) body += `<circle cx="${x + w - 11}" cy="${y + 11}" r="18" fill="${D.dark ? "#0B1234" : "#FFFFFF"}" stroke="${K.GREEN}" stroke-width="2"/>` + icon(Fi.FiCheck, x + w - 22, y, 22, K.GREEN, 3);
      body += card(x, y + 60, w, chh, 20);
      (p.items || []).slice(0, 4).forEach((it, k) => { body += `<circle cx="${x + 34}" cy="${y + 120 + k * 68}" r="5" fill="${now ? K.VIB : K.DIM}"/>` + T(x + 56, y + 128 + k * 68, it, { size: 23, wt: now ? 600 : 400, fill: done ? K.MUT : K.T2 }); });
      anim.push(["p" + i, "fade", i * 200, 450]);
    });
    if (today !== null) {
      const i = Math.min(n - 1, Math.floor(today)), tx = 108 + i * (w + gap) + (today - i) * w;
      body += M("today") + `<rect x="${tx - 2}" y="${y - 14}" width="4" height="50" fill="${D.dark ? "#FFFFFF" : K.W}"/>`
        + `<rect x="${tx - 60}" y="${y - 52}" width="120" height="36" rx="18" fill="${D.dark ? "#FFFFFF" : K.W}"/>` + T(tx, y - 28, todayLabel, { size: 16, wt: 700, fill: D.dark ? "#0B1234" : "#FFFFFF", anchor: "middle", ls: 2 });
      anim.push(["today", "fade", n * 200 + 200, 400]);
    }
    return { focus: [960, 620, 560], body, anim };
  },

  // Status board: one row per workstream. rows = [{ name, owner?, progress: 0..1, state: "on" | "risk" | "late" | "done", note? }] (up to 6).
  // Colors by meaning: on track = green, at risk = amber, late = red, done = brand.
  status(D, { rows, note }) {
    const { K, T, M, icon, card, pill } = D, n = Math.min(rows.length, 6), rh = Math.min(104, 600 / n), y0 = 320;
    const ST = { on: ["On track", K.GREEN, Fi.FiCheckCircle], risk: ["At risk", K.AMBER, Fi.FiAlertCircle], late: ["Late", K.RED, Fi.FiAlertTriangle], done: ["Done", D.dark ? K.ICE : K.ACC, Fi.FiCheck] };
    let body = T(108, y0 - 18, "WORKSTREAM", { size: 16, wt: 600, fill: K.DIM, ls: 3 }) + T(700, y0 - 18, "PROGRESS", { size: 16, wt: 600, fill: K.DIM, ls: 3 })
      + T(1290, y0 - 18, "STATUS", { size: 16, wt: 600, fill: K.DIM, ls: 3 }) + T(1520, y0 - 18, "NOTE", { size: 16, wt: 600, fill: K.DIM, ls: 3 });
    body += note ? T(108, 980, note, { size: 22, fill: K.MUT }) : "";
    const anim = [];
    rows.slice(0, 6).forEach((r, i) => {
      const y = y0 + i * rh, [lab, col, ic] = ST[r.state] || ST.on, pw = 440 * Math.max(0, Math.min(1, r.progress));
      body += M("r" + i) + card(108, y, 1704, rh - 14, 18)
        + T(144, y + (r.owner ? rh / 2 - 6 : rh / 2 + 3), r.name, { size: 27, wt: 700 }) + (r.owner ? T(144, y + rh / 2 + 24, r.owner, { size: 19, fill: K.MUT }) : "")
        + `<rect x="700" y="${y + rh / 2 - 6}" width="440" height="12" rx="6" fill="${K.LINE}" fill-opacity=".08"/>`
        + `<rect x="700" y="${y + rh / 2 - 6}" width="${Math.max(12, pw)}" height="12" rx="6" fill="${r.state === "done" ? "url(#accH)" : r.state === "on" ? "url(#accH)" : col}"/>`
        + T(1240, y + rh / 2 + 7, Math.round(r.progress * 100) + "%", { size: 20, wt: 600, fill: K.MUT, anchor: "end" })
        + pill(1290, y + rh / 2 - 31, lab, { size: 19, h: 48, ic, icColor: col, textFill: col, fill: D.mix(D.dark ? "#0B1236" : "#FFFFFF", col, .1), stroke: col }).svg
        + (r.note ? T(1520, y + rh / 2 + 2, r.note, { size: 20, fill: K.T2 }) : "");
      anim.push(["r" + i, "fade", i * 140, 400]);
    });
    return { focus: [960, 600, 560], body, anim };
  },
  // Opportunity matrix: rows x columns with a dot in every cell, totals counted for you, and a hero block with the result.
  // rows = [{ name, tag? }] (up to 7), cols = [{ name, sub? }] (2-4), cells = one string per row, one char per column:
  //   "x" = direct opportunity (filled dot), "o" = later (ring), "." = none.
  // hero = { label, sub, extra?: { label, value } }. The big number is the count of "x" (say so in the notes: it's the real count, not rows x cols).
  matrix(D, { rows, cols, cells, rowsLabel = "", colsLabel = "", totalLabel = "Total", hero = {}, legend = ["Direct", "Later"] }) {
    // rowsLabel / colsLabel ("teams", "reports") name the math line in the hero: "5 teams × 3 reports = up to 15".
    const { K, T, M, card, block } = D, nr = Math.min(rows.length, 7), nc = cols.length;
    const x0 = 108, nameW = 400, cx0 = x0 + nameW + 20, cxe = 1210, cw = (cxe - cx0) / nc, tx = 1280, rh = Math.min(70, 470 / nr), y0 = 438;
    const full = r => [...(cells[r] || "")].filter(c => c === "x").length;
    const colFull = c => cells.slice(0, nr).filter(s => (s || "")[c] === "x").length;
    const count = cells.slice(0, nr).reduce((a, _, r) => a + full(r), 0);
    let body = M("head") + (rowsLabel ? T(x0 + 24, 400, rowsLabel.toUpperCase(), { size: 16, wt: 600, fill: K.DIM, ls: 3 }) : "")
      + T(tx, 400, totalLabel.toUpperCase(), { size: 16, wt: 600, fill: K.DIM, ls: 3, anchor: "middle" });
    cols.forEach((c, j) => {
      const x = cx0 + j * cw;
      body += `<rect x="${x + 6}" y="318" width="${cw - 12}" height="96" rx="14" fill="url(#acc)" filter="url(#sh)"/>`
        + T(x + cw / 2, c.sub ? 360 : 375, c.name, { size: 21, wt: 700, fill: K.ON, anchor: "middle" })
        + (c.sub ? T(x + cw / 2, 392, c.sub, { size: 16, fill: K.SOFT, anchor: "middle" }) : "");
    });
    const anim = [["head", "fade", 0, 400]];
    rows.slice(0, nr).forEach((r, i) => {
      const y = y0 + i * rh, cy = y + (rh - 8) / 2;
      body += M("r" + i) + card(x0, y, tx + 50 - x0, rh - 8, 14)
        + T(x0 + 24, cy + (r.tag ? -2 : 8), r.name, { size: 22, wt: 600 }) + (r.tag ? T(x0 + 24, cy + 22, r.tag, { size: 15, fill: K.MUT }) : "");
      [...(cells[i] || "")].slice(0, nc).forEach((ch, j) => {
        const x = cx0 + j * cw + cw / 2;
        body += ch === "x" ? `<circle cx="${x}" cy="${cy}" r="13" fill="url(#acc)"/>`
          : ch === "o" ? `<circle cx="${x}" cy="${cy}" r="11" fill="none" stroke="${D.dark ? K.ICE : K.ACC}" stroke-width="3"/>`
          : `<circle cx="${x}" cy="${cy}" r="4" fill="${K.DIM}" fill-opacity=".6"/>`;
      });
      body += T(tx, cy + 9, String(full(i)), { size: 24, wt: 700, anchor: "middle" });
      anim.push(["r" + i, "fade", 300 + i * 120, 350]);
    });
    const fy = y0 + nr * rh + 4;
    body += M("tot") + `<rect x="${x0}" y="${fy}" width="${tx + 50 - x0}" height="62" rx="14" fill="${K.VIB}" fill-opacity=".12" stroke="${K.VIB}" stroke-opacity=".45" stroke-width="1.5"/>`
      + T(x0 + 24, fy + 40, totalLabel, { size: 21, wt: 600, fill: K.T2 });
    cols.forEach((_, j) => { body += T(cx0 + j * cw + cw / 2, fy + 42, String(colFull(j)), { size: 27, wt: 700, fill: "url(#acc)", anchor: "middle" }); });
    body += T(tx, fy + 42, String(count), { size: 27, wt: 700, fill: "url(#acc)", anchor: "middle" });
    if (legend) body += `<circle cx="${x0 + 10}" cy="${fy + 102}" r="9" fill="url(#acc)"/>` + T(x0 + 30, fy + 109, legend[0], { size: 18, fill: K.MUT })
      + `<circle cx="${x0 + 190}" cy="${fy + 102}" r="8" fill="none" stroke="${D.dark ? K.ICE : K.ACC}" stroke-width="2.5"/>` + T(x0 + 210, fy + 109, legend[1], { size: 18, fill: K.MUT });
    anim.push(["tot", "fade", 300 + nr * 120 + 100, 400]);
    const hx = 1380, hw = 432, hy = 318, hh = Math.max(fy + 62 - hy, hero.extra ? 600 : 470);
    body += M("hero") + block(hx, hy, hw, hh, 28) + T(hx + 40, hy + 60, (hero.kicker || "RESULT").toUpperCase(), { size: 16, wt: 600, fill: K.SOFT, ls: 4 })
      + T(hx + 32, hy + 250, String(count), { size: 190, wt: 700, fill: K.ON }) + T(hx + 40, hy + 320, hero.label || "opportunities", { size: 40, wt: 700, fill: K.ON })
      + (hero.sub ? T(hx + 40, hy + 360, hero.sub, { size: 21, fill: K.SOFT }) : "")
      + `<rect x="${hx + 40}" y="${hy + 392}" width="${hw - 80}" height="2" fill="#FFFFFF" fill-opacity=".3"/>`
      + T(hx + 40, hy + 438, hero.math || `${nr}${rowsLabel ? " " + rowsLabel.toLowerCase() : ""} × ${nc}${colsLabel ? " " + colsLabel.toLowerCase() : ""} = up to ${nr * nc}`, { size: 24, wt: 600, fill: K.ON });
    if (hero.extra) body += `<rect x="${hx + 28}" y="${hy + hh - 110}" width="${hw - 56}" height="82" rx="16" fill="#FFFFFF" fill-opacity=".14"/>`
      + T(hx + 52, hy + hh - 76, hero.extra.label.toUpperCase(), { size: 14, wt: 600, fill: K.SOFT, ls: 3 }) + T(hx + 52, hy + hh - 42, hero.extra.value, { size: 28, wt: 700, fill: K.ON });
    anim.push(["hero", "fade", 300 + nr * 120 + 500, 500]);
    return { focus: [1600, 620, 460], body, anim };
  },
};
module.exports = R;

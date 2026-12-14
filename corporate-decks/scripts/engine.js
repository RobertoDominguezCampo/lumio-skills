// engine.js: keynote-style corporate deck engine.
// Hybrid output: visuals (backgrounds, cards, curves, icons) are crisp PNG layers;
// ALL text is native, editable PowerPoint text. Optional auto-play animations per layer.
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const JSZip = require("jszip");
const fs = require("fs");

// createDeck({ theme, brand, short, sections, animated, footer }). Pass the saved style straight in:
//   createDeck({ ...require("./profile.js").load(), short, sections })
function createDeck({ theme = "light", brand = {}, short = "", sections = [], animated: animDefault = true, footer = "" } = {}) {
  // brand: { name, primary, vibrant }. primary = main brand color (dark enough for white text on it),
  // vibrant = lighter partner color for gradients. Every tint in the deck is derived from these two.
  const B = { name: "", primary: "#1F4FD8", vibrant: "#3BA4F7", ...brand };
  const mix = (a, b, t) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = h(a), Bc = h(b);
    return "#" + A.map((v, i) => Math.round(v + (Bc[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase(); };
  const dark = theme === "dark";
  const K = dark
    ? { BG: "#060918", BG2: "#0B1236", W: "#FFFFFF", ON: "#FFFFFF", T2: "#C9D3E6", MUT: "#8D99B8", DIM: "#5E6A8C", ICE: "#8FD8F0", RED: "#FF4D6A", GREEN: "#34D399", LINE: "#FFFFFF", TINT: mix("#0B1236", B.vibrant, .14) }
    : { BG: "#EEF2F7", W: "#0B1B3F", ON: "#FFFFFF", T2: "#33415F", MUT: "#56657F", DIM: "#7B879E", ICE: B.primary, RED: "#E5484D", GREEN: "#16A34A", LINE: "#0B1B3F", TINT: mix("#FFFFFF", B.primary, .09) };
  K.VIB = B.vibrant; K.ACC = B.primary; K.AMBER = dark ? "#FBBF24" : "#D97706";
  if (dark) { // a very dark primary disappears on the dark background: lift it toward the partner color
    const lum = c => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
    for (let t = .1; lum(K.ACC) < .07 && t <= 1; t += .1) K.ACC = mix(B.primary, B.vibrant, t);
    K.ICE = mix(B.vibrant, "#FFFFFF", .35);
  } K.SOFT = mix("#FFFFFF", B.vibrant, .16);
  const PX = 144; // px per inch on the 1920x1080 canvas
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const tw = (s, size, wt = 600) => String(s).length * size * (wt >= 600 ? 0.58 : 0.53);

  const DEFS = `<defs>
  <linearGradient id="acc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${K.VIB}"/><stop offset="1" stop-color="${K.ACC}"/></linearGradient>
  <linearGradient id="accH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${K.VIB}"/><stop offset="1" stop-color="${K.ACC}"/></linearGradient>
  <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">${dark ? `<stop offset="0" stop-color="#FFFFFF" stop-opacity=".10"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".03"/>` : `<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F6F9FD"/>`}</linearGradient>
  <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">${dark ? `<stop offset="0" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".02"/>` : `<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${mix("#FFFFFF", B.primary, .1)}"/>`}</linearGradient>
  <linearGradient id="fadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.LINE}" stop-opacity="0"/><stop offset=".5" stop-color="${K.LINE}" stop-opacity=".15"/><stop offset="1" stop-color="${K.LINE}" stop-opacity="0"/></linearGradient>
  <linearGradient id="areaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.VIB}" stop-opacity="${dark ? .45 : .30}"/><stop offset="1" stop-color="${K.VIB}" stop-opacity="0"/></linearGradient>
  <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.LINE}" stop-opacity=".08"/><stop offset="1" stop-color="${K.LINE}" stop-opacity="0"/></linearGradient>
  <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="16" stroke="${K.LINE}" stroke-opacity=".06" stroke-width="4"/></pattern>
  <pattern id="dots" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#FFFFFF" fill-opacity=".055"/></pattern>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="12"/><feOffset dy="6" result="o"/><feFlood flood-color="${dark ? "#000000" : "#0B1B3F"}" flood-opacity="${dark ? .35 : .06}"/><feComposite in2="o" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="b20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
  <filter id="b40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  <filter id="b120" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="120"/></filter>
</defs>`;

  // Background. focus = [cx, cy, r] of the slide's hero element (dark theme blooms there).
  // Light theme: flat grey + white light top-left + faint blue only in the bottom-right corner (never behind text).
  function bg(focus = [1700, 1000, 560]) {
    const [cx, cy, r] = focus;
    if (dark) return `<rect width="1920" height="1080" fill="${K.BG}"/><rect width="1920" height="1080" fill="${K.BG2}" opacity=".6"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${K.ACC}" opacity=".55" filter="url(#b120)"/><circle cx="120" cy="60" r="400" fill="${K.VIB}" opacity=".14" filter="url(#b120)"/>` +
      `<rect width="1920" height="1080" fill="url(#dots)"/>`;
    return `<defs><radialGradient id="wB" cx="1920" cy="1080" r="950" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${mix("#EEF2F7", B.primary, .16)}" stop-opacity=".75"/><stop offset=".45" stop-color="${mix("#EEF2F7", B.primary, .07)}" stop-opacity=".3"/><stop offset="1" stop-color="#EEF2F7" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="wW" cx="240" cy="80" r="1250" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="wL" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#E7EEF7" stop-opacity=".5"/></linearGradient></defs>` +
      `<rect width="1920" height="1080" fill="${K.BG}"/><rect width="1920" height="1080" fill="url(#wL)"/><rect width="1920" height="1080" fill="url(#wW)"/><rect width="1920" height="1080" fill="url(#wB)"/>`;
  }

  // ---- native text: returns a marker; rendered later as an editable PowerPoint text box ----
  const TXT = [];
  const T = (x, y, s, o = {}) => { TXT.push({ size: 24, wt: 400, fill: K.W, anchor: "start", ls: 0, op: 1, ...o, x, y, runs: [{ t: String(s) }] }); return `<!--T:${TXT.length - 1}-->`; };
  // Rich text: runs = [{ t, wt?, fill? }]
  const TR = (x, y, runs, o = {}) => { TXT.push({ size: 24, wt: 400, fill: K.W, anchor: "start", ls: 0, op: 1, ...o, x, y, runs }); return `<!--T:${TXT.length - 1}-->`; };
  // Layer marker: everything after it (until the next marker) becomes one animatable layer.
  const M = n => `<!--L:${n}-->`;

  function icon(Comp, x, y, size, color = K.ICE, sw = 2) {
    let s = RDS.renderToStaticMarkup(React.createElement(Comp, { size: String(size) }));
    return s.replace(/currentColor/g, color).replace("<svg ", `<svg x="${x}" y="${y}" `).replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`);
  }
  const card = (x, y, w, h, rx = 18) => dark
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#0B1234"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#card)" stroke="#FFFFFF" stroke-opacity=".13" stroke-width="1.5"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#card)" stroke="#0B1B3F" stroke-opacity=".08" stroke-width="1.5" filter="url(#sh)"/>`;
  const panel = (x, y, w, h, rx = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#panel)" stroke="${K.LINE}" stroke-opacity=".07" stroke-width="1.5" filter="url(#sh)"/>`;
  // Brand accent block (hero). Dark theme gets a glow UNDER the shape (never under loose text).
  const block = (x, y, w, h, rx = 22) => (dark ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${K.VIB}" opacity=".45" filter="url(#b40)"/>` : "") +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#acc)" filter="url(#sh)"/>`;
  // Gradient bar. Never stroke a perfectly horizontal/vertical <line> with a gradient: it does not render.
  const hbar = (x, y, w, h = 3) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" fill="url(#accH)"/>`;
  const curve = d => (dark ? `<path d="${d}" fill="none" stroke="${K.VIB}" stroke-width="7" opacity=".55" filter="url(#b8)"/>` : "") + `<path d="${d}" fill="none" stroke="url(#accH)" stroke-width="3"/>`;

  function pill(x, y, label, { size = 22, wt = 600, h = 56, ic, icColor = K.ICE, fill, stroke, textFill = K.W, dot } = {}) {
    const pad = size < 18 ? 16 : 26, icw = ic ? size + 14 : 0, dotw = dot ? 26 : 0;
    const w = pad * 2 + icw + dotw + tw(label, size, wt);
    let out = fill
      ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="1.5"` : ""}/>`
      : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#card)" stroke="${stroke || K.LINE}" stroke-opacity="${stroke ? .7 : .14}" stroke-width="1.5"/>`;
    let cx = x + pad;
    if (dot) { out += `<circle cx="${cx + 7}" cy="${y + h / 2}" r="7" fill="${dot}"/>`; cx += dotw; }
    if (ic) { out += icon(ic, cx, y + (h - size) / 2, size, icColor); cx += icw; }
    out += (ic || dot) ? T(cx, y + h / 2 + size * 0.36, label, { size, wt, fill: textFill })
      : T((cx + x + w - pad) / 2, y + h / 2 + size * 0.36, label, { size, wt, fill: textFill, anchor: "middle" });
    return { svg: out, w };
  }
  function nav(active) {
    let x = 1812, out = "";
    const ws = sections.map(n => tw(n, 18, 600) + 40);
    for (let i = sections.length - 1; i >= 0; i--) {
      x -= ws[i];
      const on = i === active;
      if (on) out += `<rect x="${x}" y="50" width="${ws[i]}" height="42" rx="21" fill="${K.LINE}" fill-opacity=".10" stroke="${K.LINE}" stroke-opacity=".18"/>`;
      out += T(x + ws[i] / 2, 77, sections[i], { size: 18, wt: on ? 600 : 400, fill: on ? K.W : K.DIM, anchor: "middle" });
      x -= 6;
    }
    return T(108, 78, short, { size: 18, wt: 600, fill: K.T2 }) + out;
  }
  const foot = n => (B.logo ? "" : T(108, 1030, footer || B.name, { size: 16, fill: K.DIM })) + (B.logo && footer ? T(108 + 150, 1030, footer, { size: 16, fill: K.DIM }) : "") + T(1812, 1030, String(n).padStart(2, "0"), { size: 16, fill: K.DIM, anchor: "end" });

  // ---- slides ----
  const slides = [];
  // add({ head, nav (index | -1 | null = no chrome), focus, body (svg string), anim, notes })
  function add({ head, nav: active = null, focus, body = "", anim = [], notes = "" }) {
    const n = slides.length + 1;
    const chrome = active === null ? "" : nav(active) + foot(n);
    slides.push({ chrome: active !== null, head, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${DEFS}${bg(focus)}${chrome}${body}</svg>`, anim, notes });
  }

  // ---- animation timing XML (auto-start on slide entry; all effects "with previous" + delay) ----
  function timingXml(spec, spid, textIds) {
    let id = 4; const nid = () => ++id;
    const tgt = s => `<p:tgtEl><p:spTgt spid="${s}"/></p:tgtEl>`;
    const setVis = (s, v) => `<p:set><p:cBhvr><p:cTn id="${nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt(s)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="${v}"/></p:to></p:set>`;
    const P = { fade: [10, 0, "fade"], wipeL: [22, 8, "wipe(left)"], wipeT: [22, 1, "wipe(up)"], wipeB: [22, 4, "wipe(down)"], wheel: [21, 1, "wheel(1)"], appear: [1, 0, null] };
    const bld = new Set(); let first = true;
    const pars = spec.flatMap(([name, eff, delay, dur = 500]) => {
      const targets = Object.entries(spid).filter(([n]) => n === name || n.startsWith(name + "#")).map(([, v]) => v);
      if (!targets.length) throw new Error("animation references unknown layer: " + name);
      return targets.map(s => {
        const node = first ? "afterEffect" : "withEffect"; first = false;
        if (eff === "hide") {
          if (textIds.has(s)) bld.add(`${s}:1`);
          return `<p:par><p:cTn id="${nid()}" presetID="1" presetClass="exit" presetSubtype="0" fill="hold" grpId="1" nodeType="${node}"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>${setVis(s, "hidden")}</p:childTnLst></p:cTn></p:par>`;
        }
        if (textIds.has(s)) bld.add(`${s}:0`);
        const [pid, sub, filter] = P[eff];
        const cid = nid();
        const body = setVis(s, "visible") + (filter ? `<p:animEffect transition="in" filter="${filter}"><p:cBhvr><p:cTn id="${nid()}" dur="${dur}"/>${tgt(s)}</p:cBhvr></p:animEffect>` : "");
        return `<p:par><p:cTn id="${cid}" presetID="${pid}" presetClass="entr" presetSubtype="${sub}" fill="hold" grpId="0" nodeType="${node}"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>${body}</p:childTnLst></p:cTn></p:par>`;
      });
    }).join("");
    const bldXml = [...bld].map(k => { const [sp, g] = k.split(":"); return `<p:bldP spid="${sp}" grpId="${g}" animBg="1"/>`; }).join("");
    return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>` +
      `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>` +
      `<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>` +
      `<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${pars}</p:childTnLst></p:cTn></p:par>` +
      `</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>` +
      `<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>` +
      `</p:childTnLst></p:cTn></p:par></p:tnLst>${bldXml ? `<p:bldLst>${bldXml}</p:bldLst>` : ""}</p:timing>`;
  }

  // ---- native text boxes ----
  const GRAD = { "url(#accH)": ["010101", 0], "url(#acc)": ["010102", 2700000] };
  const hex = c => GRAD[c] ? GRAD[c][0] : String(c).replace("#", "").toUpperCase();
  const face = (wt, size = 24) => { const d = size >= 60; return wt >= 700 ? { fontFace: d ? "Aptos Display" : "Aptos", bold: true } : wt >= 600 ? { fontFace: "Aptos SemiBold", bold: false } : wt <= 300 ? { fontFace: "Aptos Light", bold: false } : { fontFace: d ? "Aptos Display" : "Aptos", bold: false }; };
  function addTexts(s, specs, layer) {
    specs.forEach((sp, j) => {
      const size = sp.size, chars = sp.runs.reduce((a, r) => a + r.t.length, 0);
      let w = sp.runs.reduce((a, r) => a + tw(r.t, size, r.wt ?? sp.wt), 0) * 1.15 + size * 0.8 + (sp.ls || 0) * chars;
      const x = sp.anchor === "middle" ? sp.x - w / 2 : sp.anchor === "end" ? sp.x - w : sp.x;
      if (sp.anchor === "start") w = Math.min(w, 1915 - x);
      const hh = size * 1.45, y = sp.y - 0.40 * size - hh / 2; // SVG baseline -> centred box
      const runs = sp.runs.map(r => { const op = r.op ?? sp.op; return { text: r.t, options: { ...face(r.wt ?? sp.wt, size), color: hex(r.fill ?? sp.fill), ...(op < 1 ? { transparency: Math.round((1 - op) * 100) } : {}) } }; });
      s.addText(runs, { x: x / PX, y: y / PX, w: w / PX, h: hh / PX, fontSize: +(size * 0.5).toFixed(1), margin: 0, wrap: false, fit: "none",
        align: { start: "left", middle: "center", end: "right" }[sp.anchor], valign: "middle", ...(sp.ls ? { charSpacing: +(sp.ls * 0.5).toFixed(1) } : {}), objectName: `${layer}#${j}` });
    });
  }
  const gradXml = ang => `<a:gradFill><a:gsLst><a:gs pos="0"><a:srgbClr val="${K.VIB.slice(1)}"/></a:gs><a:gs pos="100000"><a:srgbClr val="${K.ACC.slice(1)}"/></a:gs></a:gsLst><a:lin ang="${ang}" scaled="0"/></a:gradFill>`;

  // Logo: brand.logo (and optional brand.logoDark for the dark theme) = path to PNG/SVG/JPG.
  // Footer on content slides (max 150x34 px), top-left on cover/closing (max 260x60 px).
  async function logoImg() {
    const f = (dark && B.logoDark) || B.logo; if (!f || !fs.existsSync(f)) return null;
    let png = await sharp(f, { density: 300 }).trim().png().toBuffer(); let m = await sharp(png).metadata();
    if (dark && !B.logoDark) { // a dark logo would vanish on the dark theme: put it on a white chip
      const pad = Math.round(m.height * .35), W = m.width + pad * 2, H = m.height + pad * 2;
      const chip = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="${H * .28}" fill="#FFFFFF"/></svg>`);
      png = await sharp(chip).composite([{ input: png, left: pad, top: pad }]).png().toBuffer(); m = await sharp(png).metadata();
    }
    return { data: "image/png;base64," + png.toString("base64"), ar: m.width / m.height };
  }
  const fitBox = (ar, mw, mh) => ar > mw / mh ? [mw, mw / ar] : [mh * ar, mh];

  async function build(outPath, { animated = animDefault, title = "", company = B.name } = {}) {
    const LG = await logoImg();
    const pres = new pptxgen();
    pres.layout = "LAYOUT_WIDE"; pres.title = title; pres.company = company;
    const DEN = 108, SC = 1920 * DEN / 72 / 13.333;
    const head = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${DEFS}`;
    const textsOf = seg => [...seg.matchAll(/<!--T:(\d+)-->/g)].map(m => TXT[+m[1]]);
    for (const sl of slides) {
      const parts = sl.svg.split(/<!--L:(\w+)-->/);
      let base = parts[0]; if (!base.endsWith("</svg>")) base += "</svg>";
      const s = pres.addSlide();
      s.background = { color: K.BG.slice(1) };
      const bb = await sharp(Buffer.from(base), { density: DEN }).png({ compressionLevel: 9 }).toBuffer();
      s.addImage({ data: "image/png;base64," + bb.toString("base64"), x: 0, y: 0, w: 13.333, h: 7.5, objectName: "base" });
      if (LG) {
        const [w, h] = sl.chrome ? fitBox(LG.ar, 150, 34) : fitBox(LG.ar, 260, 60);
        const x = 108, y = sl.chrome ? 1024 - h / 2 : 64;
        s.addImage({ data: LG.data, x: x / PX, y: y / PX, w: w / PX, h: h / PX, objectName: "logo" });
      }
      if (sl.head) s.addText(sl.head, { x: 0.75, y: 0.98, w: 11.8, h: 0.68, fontFace: "Aptos SemiBold", fontSize: 30, color: K.W.slice(1), margin: 0, valign: "middle", objectName: "head" });
      addTexts(s, textsOf(base), "base");
      for (let k = 1; k < parts.length; k += 2) {
        const name = parts[k]; let seg = parts[k + 1]; if (seg.endsWith("</svg>")) seg = seg.slice(0, -6);
        const full = await sharp(Buffer.from(head + seg + "</svg>"), { density: DEN }).png().toBuffer();
        if ((await sharp(full).stats()).channels[3].max > 0) {
          const { data, info } = await sharp(full).trim({ threshold: 0 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
          s.addImage({ data: "image/png;base64," + data.toString("base64"), x: -(info.trimOffsetLeft || 0) / SC, y: -(info.trimOffsetTop || 0) / SC, w: info.width / SC, h: info.height / SC, objectName: name });
        }
        addTexts(s, textsOf(seg), name);
      }
      if (sl.notes) s.addNotes(sl.notes);
    }
    const zip = await JSZip.loadAsync(await pres.write({ outputType: "nodebuffer" }));
    for (let i = 1; i <= slides.length; i++) {
      const p = `ppt/slides/slide${i}.xml`;
      let xml = await zip.file(p).async("string");
      for (const [c, ang] of Object.values(GRAD)) xml = xml.split(`<a:solidFill><a:srgbClr val="${c}"/></a:solidFill>`).join(gradXml(ang));
      const spid = {}, textIds = new Set();
      for (const m of xml.matchAll(/<p:(sp|pic)>\s*<p:nv(?:Sp|Pic)Pr>\s*<p:cNvPr id="(\d+)" name="([^"]+)"/g)) { spid[m[3]] = m[2]; if (m[1] === "sp") textIds.add(m[2]); }
      const an = slides[i - 1].anim;
      const extra = animated ? `<p:transition spd="med"><p:fade/></p:transition>` + (an.length ? timingXml(an, spid, textIds) : "") : "";
      if (!xml.includes("</p:clrMapOvr></p:sld>")) throw new Error("slide XML anchor missing: " + p);
      zip.file(p, xml.replace("</p:clrMapOvr></p:sld>", `</p:clrMapOvr>${extra}</p:sld>`));
    }
    fs.writeFileSync(outPath, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
    return outPath;
  }

  return { K, B, mix, dark, T, TR, M, icon, card, panel, block, hbar, curve, pill, tw, add, build };
}
module.exports = { createDeck };

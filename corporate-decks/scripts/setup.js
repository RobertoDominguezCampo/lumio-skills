// setup.js: saves the user's deck style once, so the questions are never asked again.
//
//   node scripts/setup.js --name "Northpeak" --primary "#1F4FD8" [--vibrant "#3BA4F7"]
//                         [--logo ./logo.png] [--logo-dark ./logo-white.png]
//                         [--theme light|dark] [--animated yes|no|both]
//                         [--language English] [--footer "Northpeak  ·  Internal"]
//                         [--scope global|project] [--no-preview]
//
// - Only one color? The partner color is derived from it.
// - Only a logo? The brand colors are read from the logo.
// - The primary color is darkened if white text on it would be hard to read.
// - Writes corporate-decks.json (project: ./, global: ~/.claude/) and a style preview:
//   corporate-decks-preview.png next to it (3 slides: cover, KPIs, closing).
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const args = {}; const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const k = argv[i].replace(/^--/, "");
  if (k.startsWith("no-")) { args[k.slice(3)] = false; continue; }
  args[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
}

// ---------- color helpers ----------
const hex2 = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("").toUpperCase();
const mix = (a, b, t) => { const A = hex2(a), B = hex2(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const lum = c => { const [r, g, b] = hex2(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const norm = c => { c = String(c).trim(); if (!c.startsWith("#")) c = "#" + c; if (c.length === 4) c = "#" + [...c.slice(1)].map(x => x + x).join(""); if (!/^#[0-9a-fA-F]{6}$/.test(c)) throw new Error("Not a hex color: " + c); return c.toUpperCase(); };
function hsl(c) {
  const [r, g, b] = hex2(c).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

// Read the two main brand colors from a logo (ignores white, black and greys).
async function colorsFromLogo(file) {
  const sharp = require("sharp");
  const { data, info } = await sharp(file, { density: 150 }).resize(96, 96, { fit: "inside" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = Array.from({ length: 24 }, () => ({ n: 0, r: 0, g: 0, b: 0 }));
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const c = toHex([data[i], data[i + 1], data[i + 2]]), [h, s, l] = hsl(c);
    if (s < .25 || l > .92 || l < .08) continue;
    const bn = bins[Math.floor(h / 15)]; bn.n++; bn.r += data[i]; bn.g += data[i + 1]; bn.b += data[i + 2];
  }
  const ranked = bins.map((b, i) => ({ ...b, i })).filter(b => b.n).sort((a, b) => b.n - a.n);
  if (!ranked.length) return null;
  const avg = b => toHex([b.r / b.n, b.g / b.n, b.b / b.n]);
  const c1 = avg(ranked[0]);
  const second = ranked.find(b => b.n >= ranked[0].n * .1 && Math.min(Math.abs(b.i - ranked[0].i), 24 - Math.abs(b.i - ranked[0].i)) >= 2);
  return second ? [c1, avg(second)] : [c1];
}

// primary = darker, readable under white text. vibrant = lighter partner for gradients.
function fromHsl(h, s, l) {
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return toHex([f(0) * 255, f(8) * 255, f(4) * 255]);
}
// A lighter partner that keeps the brand's saturation (mixing with white makes it pastel and unreadable as text).
function lighter(c) { const [h, s, l] = hsl(c); return fromHsl(h, Math.min(1, s * 1.05), Math.min(.62, l + .16)); }
function brandPair(c1, c2) {
  const orig = c2 ? (lum(c1) <= lum(c2) ? c1 : c2) : c1;
  let [p, v] = c2 ? (lum(c1) <= lum(c2) ? [c1, c2] : [c2, c1]) : [c1, null];
  let tries = 0; while (contrast(p, "#FFFFFF") < 4.5 && tries++ < 20) p = mix(p, "#000000", .06);
  // If the brand color had to be darkened, the original brand color becomes the partner: it is the color people know.
  if (!v && p !== orig) v = orig;
  if (!v || contrast(p, v) < 1.25) v = lighter(p);
  return { primary: p, vibrant: v };
}

(async () => {
  const scope = args.scope === "project" ? "project" : "global";
  const dir = scope === "project" ? process.cwd() : path.join(os.homedir(), ".claude");
  fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, "corporate-decks.json");
  const prev = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {};
  const brand = { ...(prev.brand || {}) };
  const notes = [];

  // logo: keep a copy next to the json, so the style keeps working when the original moves
  for (const [flag, key] of [["logo", "logo"], ["logo-dark", "logoDark"]]) {
    if (typeof args[flag] !== "string") continue;
    const src = path.resolve(args[flag]); if (!fs.existsSync(src)) throw new Error("Logo not found: " + src);
    const dst = path.join(dir, `corporate-decks-${key}${path.extname(src).toLowerCase()}`);
    if (src !== dst) fs.copyFileSync(src, dst);
    brand[key] = scope === "project" ? path.basename(dst) : dst;
  }

  let c1 = args.primary ? norm(args.primary) : null, c2 = args.vibrant ? norm(args.vibrant) : null;
  if (!c1 && typeof args.logo === "string") {
    const got = await colorsFromLogo(path.resolve(args.logo));
    if (got) { [c1, c2] = got; notes.push(`Colors read from the logo: ${got.join(", ")}`); }
    else notes.push("The logo has no clear brand color (only white, black or grey). Using the default blue.");
  }
  if (c1) {
    const pair = brandPair(c1, c2);
    if (pair.primary !== c1 && pair.primary !== c2) notes.push(`Primary darkened to ${pair.primary} so white text on it stays readable.`);
    if (!c2) notes.push(pair.vibrant === c1 ? `Partner color: your original brand color ${c1}, for gradients and accents.` : `Partner color derived: ${pair.vibrant}`);
    Object.assign(brand, pair);
  }
  if (typeof args.name === "string") brand.name = args.name;

  const prof = {
    brand: { name: "", primary: "#1F4FD8", vibrant: "#3BA4F7", ...brand },
    theme: args.theme === "dark" ? "dark" : args.theme === "light" ? "light" : prev.theme || "light",
    animated: args.animated === "both" ? "both" : ["no", "static", "false"].includes(String(args.animated)) ? false : args.animated ? true : prev.animated ?? true,
    language: typeof args.language === "string" ? args.language : prev.language || "English",
    footer: typeof args.footer === "string" ? args.footer : prev.footer || "",
  };
  fs.writeFileSync(out, JSON.stringify(prof, null, 2) + "\n");
  console.log("Saved style:", out);
  notes.forEach(n => console.log("  · " + n));
  console.log(JSON.stringify(prof, null, 2));

  if (args.preview === false) return;
  // ---------- style preview: cover + KPIs + closing, rendered to one PNG ----------
  const { createDeck } = require("./engine.js");
  const R = require("./recipes.js");
  const use = { ...prof, brand: { ...prof.brand } };
  for (const k of ["logo", "logoDark"]) if (use.brand[k] && !path.isAbsolute(use.brand[k])) use.brand[k] = path.join(dir, use.brand[k]);
  const D = createDeck({ ...use, short: "Style preview", sections: ["Why", "What", "Next"] });
  const nm = use.brand.name || "Your company";
  D.add({ ...R.cover(D, { eyebrow: "STYLE PREVIEW", title: nm, subtitle: "Corporate Decks", tagline: "This is how your slides will look.", n: 3, unit: "slides in this preview", date: `${prof.theme === "dark" ? "Dark" : "Light"} theme  ·  ${prof.animated === "both" ? "animated + static" : prof.animated ? "animated" : "static"}`, footer: use.footer || nm }) });
  D.add({ head: "Numbers people remember.", nav: 1, ...R.kpis(D, { items: [
    { label: "Adoption", value: "87", unit: "%", delta: "+12 pts", good: true, trend: [52, 58, 61, 66, 72, 79, 87] },
    { label: "Reports", value: "24", delta: "same as Q3", trend: [20, 22, 21, 23, 24, 24, 24] },
    { label: "Refresh time", value: "4", unit: "min", delta: "-6 min", good: true, trend: [11, 10, 9, 8, 6, 5, 4] }] }) });
  D.add({ ...R.closing(D, { title: "Ready to present.", checks: ["Your colors", "Your logo", "Editable text"], footer: use.footer || nm }) });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kd-"));
  const pptx = path.join(tmp, "preview.pptx");
  await D.build(pptx, { animated: false, title: "Style preview" });
  try {
    execFileSync("soffice", ["--headless", "--convert-to", "pdf", "--outdir", tmp, pptx], { stdio: "ignore" });
    execFileSync("pdftoppm", ["-r", "54", "-png", path.join(tmp, "preview.pdf"), path.join(tmp, "p")]);
    const sharp = require("sharp");
    const pages = fs.readdirSync(tmp).filter(f => /^p-\d+\.png$/.test(f)).sort();
    const tiles = await Promise.all(pages.map(f => sharp(path.join(tmp, f)).resize(720, 405).png().toBuffer()));
    const png = path.join(dir, "corporate-decks-preview.png");
    await sharp({ create: { width: 720 * tiles.length + 16 * (tiles.length + 1), height: 437, channels: 3, background: "#D9DEE6" } })
      .composite(tiles.map((t, i) => ({ input: t, left: 16 + i * 736, top: 16 }))).png().toFile(png);
    console.log("Style preview:", png);
  } catch (e) {
    fs.copyFileSync(pptx, path.join(dir, "corporate-decks-preview.pptx"));
    console.log("LibreOffice not found, so no PNG. Open the preview deck instead:", path.join(dir, "corporate-decks-preview.pptx"));
  }
})().catch(e => { console.error(e.message); process.exit(1); });

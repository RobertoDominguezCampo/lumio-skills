// profile.js: the user's saved deck style, so the setup questions are asked only once.
// Lookup order: ./corporate-decks.json (this project)  ->  ~/.claude/corporate-decks.json (all projects).
// Shape: { brand: { name, primary, vibrant, logo?, logoDark? }, theme, animated, language, footer }
const fs = require("fs");
const os = require("os");
const path = require("path");

const FILE = "corporate-decks.json";
const places = (cwd = process.cwd()) => [path.join(cwd, FILE), path.join(os.homedir(), ".claude", FILE)];

const DEFAULTS = { brand: { name: "", primary: "#1F4FD8", vibrant: "#3BA4F7" }, theme: "light", animated: true, language: "English", footer: "" };

// Where the saved style lives, or null if setup has not run yet.
function find(cwd) { return places(cwd).find(f => fs.existsSync(f)) || null; }

// Saved style merged over the defaults. Relative logo paths resolve next to the json file.
// animated: "both" means build an animated and a static copy (load() returns animated: true; check raw.animated).
function load(cwd) {
  const f = find(cwd);
  if (!f) return { ...DEFAULTS, brand: { ...DEFAULTS.brand }, saved: null };
  const raw = JSON.parse(fs.readFileSync(f, "utf8"));
  const brand = { ...DEFAULTS.brand, ...(raw.brand || {}) };
  for (const k of ["logo", "logoDark"]) if (brand[k] && !path.isAbsolute(brand[k])) brand[k] = path.resolve(path.dirname(f), brand[k]);
  return { ...DEFAULTS, ...raw, brand, animated: raw.animated !== false && raw.animated !== "static", both: raw.animated === "both", saved: f };
}

module.exports = { load, find, places, FILE, DEFAULTS };

if (require.main === module) {
  const p = load();
  console.log(p.saved ? `Saved style: ${p.saved}` : "No saved style yet: run setup first.");
  console.log(JSON.stringify(p, null, 2));
}

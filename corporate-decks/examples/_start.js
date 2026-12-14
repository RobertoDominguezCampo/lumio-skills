// Shared start for the example decks. Each example is one deck type, ready to copy and adapt.
//   node examples/<type>.js [out.pptx] [light|dark]
// Uses your saved style (corporate-decks.json) if setup has run. Otherwise a fictional brand, Northpeak.
const path = require("path");
// Copied out of the skill? Set CORPORATE_DECKS_DIR to the skill folder.
const SKILL = process.env.CORPORATE_DECKS_DIR || path.join(__dirname, "..");
const { createDeck } = require(path.join(SKILL, "scripts/engine.js"));
const R = require(path.join(SKILL, "scripts/recipes.js"));
const Fi = require("react-icons/fi");
const P = require(path.join(SKILL, "scripts/profile.js")).load();

function start(file, opts) {
  const out = path.resolve(process.argv[2] || file);
  const theme = process.argv[3] || P.theme;
  const brand = P.saved ? P.brand : { ...P.brand, name: "Northpeak" };
  const D = createDeck({ ...P, theme, brand, ...opts });
  const footer = P.footer || brand.name;
  async function finish(title) {
    await D.build(out, { title });
    if (P.both) await D.build(out.replace(/\.pptx$/i, "_Static.pptx"), { animated: false, title });
    console.log("built", out);
  }
  return { D, R, Fi, footer, finish };
}
module.exports = { start };

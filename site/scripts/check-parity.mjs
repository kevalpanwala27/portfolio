// Content parity check: is every piece of copy from the design in the built home page?
//
//   npm run build && node scripts/check-parity.mjs
//
// It reads the design file (../design/project/PhoneOS.dc.html) and collects
//   1. every literal text run in the markup (runs of 4+ words are the main check,
//      shorter runs and aria-labels are checked too), and
//   2. every copy string in the design script's renderVals() data.
// Each one must appear in the build output of "/":
//   - the prerendered HTML (visible text and aria-labels), or
//   - the server-rendered payload in that HTML (the phone's app screens, shown after a tap), or
//   - the page's JavaScript (messages that only appear after an interaction).
// Whitespace and HTML entities are normalised on both sides.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const DESIGN = path.resolve(here, "../../design/project/PhoneOS.dc.html");
const BUILD = path.resolve(here, "../.next");

// Strings that differ on purpose.
const INTENTIONAL = new Map([
  ["[RESUME PDF LINK]", 'the placeholder became a real link to /resume ("Read my resume")'],
  ["#contact", "its only links were the three resume links, which now go to /resume; the section id is still there"],
  ["of 8", 'the "3 of 8" counter is now built from the length of the app list in usePhoneApps'],
]);

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/g, (m, name) => ENTITIES[name] ?? m);
}
const squash = (s) => s.replace(/\s+/g, " ").trim();
const words = (s) => s.split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

// ---------- the design ----------

const design = fs.readFileSync(DESIGN, "utf8");
const markup = design.match(/<x-dc>([\s\S]*)<\/x-dc>/)[1].replace(/<helmet>[\s\S]*?<\/helmet>/, "");
const script = design.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)[1];

// Text runs: the text between two tags. {{holes}} split a run, since their values come from data.
const textRuns = new Set();
for (const chunk of markup.split(/<[^>]+>/)) {
  for (const piece of chunk.split(/\{\{[^}]*\}\}/)) {
    const run = squash(decodeEntities(piece));
    if (/[\p{L}\p{N}]/u.test(run)) textRuns.add(run);
  }
}
const ariaLabels = new Set([...markup.matchAll(/aria-label="([^"]*)"/g)].map((m) => squash(decodeEntities(m[1]))));

// String literals in the design script. Styling values and state keys are not copy.
function stringLiterals(js) {
  const out = [];
  const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
  for (const m of js.matchAll(re)) out.push((m[1] ?? m[2]).replace(/\\(['"\\])/g, "$1"));
  return out;
}
const STATE_KEYS = new Set(["nutri", "lost", "water", "updates", "habits", "guards", "about", "mail", "other", "plan", "db", "model", "true", "false"]);
const isStyleValue = (s) =>
  /^#[0-9A-Fa-f]{3,6}$/.test(s) || // colours
  /^(transparent|none|px|%|0)$/.test(s) ||
  /\b(solid|dashed|infinite|rgba)\b/.test(s) || // borders, animation, shadows
  /^#[a-z-]+$/.test(s); // in-page hrefs, checked separately below
const dataStrings = new Set();
const hrefs = new Set();
for (const lit of stringLiterals(script)) {
  if (/^#[a-z-]+$/.test(lit)) hrefs.add(lit);
  const s = squash(lit);
  if (!s || STATE_KEYS.has(s) || isStyleValue(s) || !/[\p{L}\p{N}]/u.test(s)) continue;
  dataStrings.add(s);
}
for (const m of markup.matchAll(/href="([^"{]+)"/g)) hrefs.add(decodeEntities(m[1]));
const ids = new Set([...markup.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));

// ---------- the build ----------

const htmlPath = path.join(BUILD, "server/app/index.html");
if (!fs.existsSync(htmlPath)) {
  console.error(`No build output at ${htmlPath}. Run "npm run build" first.`);
  process.exit(2);
}
const html = fs.readFileSync(htmlPath, "utf8");

// 1. Visible text. React puts <!-- --> between adjacent text pieces, so drop comments first.
//    Tags become a separator so a match cannot span two elements.
const visible = squash(
  decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/g, "\u0001")
      .replace(/<style[\s\S]*?<\/style>/g, "\u0001")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, "\u0001"),
  ),
).replace(/\s*\u0001[\s\u0001]*/g, "\u0001");
const attributes = squash(decodeEntities([...html.matchAll(/="([^"]*)"/g)].map((m) => m[1]).join("\u0001")));

// 2. The React Server Components payload carried in the HTML: self.__next_f.push([1,"..."]).
let payload = "";
for (const m of html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)) payload += JSON.parse(m[1]);
const unescapeJs = (s) =>
  s
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\n/g, " ")
    .replace(/\\(["'`\\])/g, "$1");
// Adjacent children such as ["1,110"," commits"] or ["September, ",142," commits"] are one run of text on screen.
const serverPayload = squash(unescapeJs(payload).replace(/",(\d+),"/g, "$1").replace(/","/g, ""));

// 3. Client JavaScript: copy that only shows after a tap (queue messages, toggles).
const chunkDir = path.join(BUILD, "static/chunks");
let clientJs = "";
(function read(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) read(p);
    else if (name.endsWith(".js")) clientJs += unescapeJs(fs.readFileSync(p, "utf8")) + "\n";
  }
})(chunkDir);
clientJs = squash(clientJs);

function locate(text) {
  if (visible.includes(text)) return "html";
  if (attributes.includes(text)) return "html";
  if (serverPayload.includes(text)) return "payload";
  if (clientJs.includes(text)) return "js";
  return null;
}

// ---------- compare ----------

function check(label, items) {
  const found = { html: 0, payload: 0, js: 0 };
  const missing = [];
  const intentional = [];
  for (const item of items) {
    const where = locate(item);
    if (where) found[where]++;
    else if (INTENTIONAL.has(item)) intentional.push(item);
    else missing.push(item);
  }
  console.log(
    `${label}: ${items.length} checked, ${items.length - missing.length - intentional.length} found ` +
      `(${found.html} in HTML, ${found.payload} in the server payload, ${found.js} in client JS), ` +
      `${intentional.length} changed on purpose, ${missing.length} missing`,
  );
  for (const item of intentional) console.log(`  changed on purpose: ${JSON.stringify(item)} (${INTENTIONAL.get(item)})`);
  for (const item of missing) console.log(`  MISSING: ${JSON.stringify(item)}`);
  return missing.length;
}

const runs = [...textRuns];
let missing = 0;
missing += check("Text runs of 4+ words", runs.filter((r) => words(r) >= 4));
missing += check("Shorter text runs", runs.filter((r) => words(r) < 4));
missing += check("aria-labels", [...ariaLabels]);
missing += check("renderVals() data strings", [...dataStrings]);

// Anchors: every section id is still there and every in-page link still has a target.
const builtIds = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
const lostIds = [...ids].filter((id) => !builtIds.has(id));
const builtHrefs = new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => decodeEntities(m[1])));
const lostHrefs = [...hrefs].filter((h) => !h.includes("fonts.googleapis.com") && !INTENTIONAL.has(h) && !builtHrefs.has(h) && !serverPayload.includes(h) && !clientJs.includes(h));
const dangling = [...builtHrefs].filter((h) => h.startsWith("#") && !builtIds.has(h.slice(1)));
console.log(`Section ids: ${ids.size} checked, ${lostIds.length} missing${lostIds.length ? ": " + lostIds.join(", ") : ""}`);
console.log(`Link targets: ${hrefs.size} checked, ${lostHrefs.length} missing${lostHrefs.length ? ": " + lostHrefs.join(", ") : ""}`);
for (const h of hrefs) if (INTENTIONAL.has(h) && !builtHrefs.has(h)) console.log(`  changed on purpose: ${JSON.stringify(h)} (${INTENTIONAL.get(h)})`);
console.log(`In-page links without a target: ${dangling.length}${dangling.length ? ": " + dangling.join(", ") : ""}`);
missing += lostIds.length + lostHrefs.length + dangling.length;

if (missing) {
  console.error(`\nParity check failed: ${missing} item(s) missing.`);
  process.exit(1);
}
console.log("\nParity check passed.");

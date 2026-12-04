// Checks that the seven case pages say exactly what the fact-checked source says:
// every string in docs/site-content/case-studies.json must be in the built page for its slug, and the typed data
// in src/content/caseStudies must hold nothing else.
// Run after `npm run build`: npm run check:cases
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.resolve(root, "../docs/site-content/case-studies.json");
const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
const cases = Array.isArray(source) ? source : (source.cases ?? source.caseStudies);

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/g, (m, name) => ENTITIES[name] ?? m);
const squash = (s) => s.replace(/\s+/g, " ").trim();
const textOf = (html) => squash(decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ")));

/** Every string in a case, with where it came from. `stack` is joined on the page, so each item is checked alone. */
function strings(value, where, out = []) {
  if (typeof value === "string") out.push([where, value]);
  else if (Array.isArray(value)) value.forEach((item, i) => strings(item, `${where}[${i}]`, out));
  else if (value && typeof value === "object") for (const [key, item] of Object.entries(value)) strings(item, `${where}.${key}`, out);
  return out;
}

let problems = 0;
let checked = 0;
for (const study of cases) {
  const file = path.join(root, ".next/server/app/work", `${study.slug}.html`);
  if (!fs.existsSync(file)) {
    console.log(`MISSING PAGE: /work/${study.slug} (run npm run build first)`);
    problems++;
    continue;
  }
  const page = textOf(fs.readFileSync(file, "utf8"));
  const data = fs.readFileSync(path.join(root, "src/content/caseStudies", `${study.slug}.ts`), "utf8");
  for (const [where, value] of strings(study, study.slug)) {
    // slug, demo and next are addresses and switches, not text on the page
    if (/\.(slug|demo|next)$/.test(where)) continue;
    checked++;
    if (!page.includes(squash(value))) {
      console.log(`NOT ON PAGE: ${where}: ${JSON.stringify(value)}`);
      problems++;
    }
    if (!data.includes(JSON.stringify(value))) {
      console.log(`NOT IN DATA: ${where}: ${JSON.stringify(value)}`);
      problems++;
    }
  }
  // nothing added: the data file holds as many strings as the source
  const inData = (data.match(/"(?:[^"\\]|\\.)*"/g) ?? []).length - 1; // minus the import path
  const inSource = strings(study, study.slug).length;
  if (inData !== inSource) {
    console.log(`STRING COUNT: ${study.slug} has ${inData} strings in its data file, the source has ${inSource}`);
    problems++;
  }
}
console.log(`Case studies: ${cases.length} pages, ${checked} strings checked against the built pages and the data files, ${problems} problem(s).`);
if (cases.length !== 7 || problems) {
  console.log("Case check failed.");
  process.exit(1);
}
console.log("Case check passed.");

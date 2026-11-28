// DealHound — Black Friday Deal Finder 2026.
// Grader entrypoint (Node 22). Runs with no network on a read-only repo:
// validates the deal data, copies the static site + screenshots into the
// output directory, and writes a deterministic summary.json.
// Usage: node main.ts   (output: $MAKEFUN_OUTPUT_DIR, else ./out)

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(botDir, "out");

function fail(message: string): never {
  console.error("DealHound: " + message);
  process.exit(1);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

// --- load and validate the deals (data.js is a classic script: window.DEALS = [...]) ---
const dataPath = join(botDir, "app", "data.js");
if (!existsSync(dataPath)) fail("app/data.js is missing.");
const dataText = readFileSync(dataPath, "utf8");
const start = dataText.indexOf("window.DEALS = ");
if (start === -1) fail("app/data.js does not define window.DEALS.");
const arrStart = dataText.indexOf("[", start);
const arrEnd = dataText.lastIndexOf("];");
if (arrStart === -1 || arrEnd === -1 || arrEnd <= arrStart) fail("app/data.js DEALS array not found.");
let deals: Array<Record<string, unknown>>;
try {
  deals = JSON.parse(dataText.slice(arrStart, arrEnd + 1)) as Array<Record<string, unknown>>;
} catch {
  fail("app/data.js DEALS array is not valid JSON data.");
}
if (!Array.isArray(deals) || deals.length === 0) fail("no deals in app/data.js.");

const required = ["id", "name", "store", "category", "salePrice", "usualPrice", "source", "sourceUrl", "checkedAt"];
const ids = new Set<string>();
for (const d of deals) {
  for (const key of required) {
    if (d[key] === undefined || d[key] === null || d[key] === "") fail("deal missing " + key + ": " + JSON.stringify(d));
  }
  if (typeof d.salePrice !== "number" || typeof d.usualPrice !== "number") fail("deal prices must be numbers: " + String(d.id));
  if (!(d.salePrice as number) || (d.salePrice as number) >= (d.usualPrice as number)) fail("deal sale price must be below usual price: " + String(d.id));
  if (typeof d.sourceUrl !== "string" || !(d.sourceUrl as string).startsWith("https://")) fail("deal sourceUrl must be https: " + String(d.id));
  if (ids.has(String(d.id))) fail("duplicate deal id: " + String(d.id));
  ids.add(String(d.id));
}

// --- check the site files and screenshots exist ---
for (const f of ["app/index.html", "app/style.css", "app/app.js", "app/data.js"]) {
  if (!existsSync(join(botDir, f))) fail(f + " is missing.");
}
const shotsDir = join(botDir, "screenshots");
if (!existsSync(shotsDir)) fail("screenshots/ is missing.");
const shots = readdirSync(shotsDir).filter((f) => /\.(png|jpg|jpeg)$/i.test(f)).sort();
if (shots.length < 3) fail("need at least 3 screenshots, found " + shots.length + ".");

// --- copy the site + screenshots to the output dir ---
mkdirSync(outDir, { recursive: true });
cpSync(join(botDir, "app"), join(outDir, "app"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

// --- deterministic summary ---
let totalSavings = 0;
let biggestPct = 0;
let realDeals = 0;
const categories = new Set<string>();
const stores = new Set<string>();
for (const d of deals) {
  const sale = d.salePrice as number;
  const usual = d.usualPrice as number;
  totalSavings += usual - sale;
  const pct = Math.round((1 - sale / usual) * 100);
  if (pct > biggestPct) biggestPct = pct;
  if (pct >= 40) realDeals += 1;
  categories.add(String(d.category));
  stores.add(String(d.store));
}
const copied: string[] = [];
for (const f of readdirSync(join(botDir, "app")).sort()) copied.push("app/" + f);
for (const f of shots) copied.push("screenshots/" + f);
const summary = {
  title: "DealHound — Black Friday Deal Finder 2026",
  dealCount: deals.length,
  categories: [...categories].sort(),
  stores: [...stores].sort(),
  totalSavingsUsd: round2(totalSavings),
  biggestDiscountPct: biggestPct,
  realDealCount: realDeals,
  checkedAt: "2026-11-29 01:30 WIB",
  files: copied,
};
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n", "utf8");

console.log("DealHound OK: " + deals.length + " deals, " + categories.size + " categories, " + stores.size + " stores, $" + round2(totalSavings).toFixed(2) + " total savings, " + realDeals + " real deals. Wrote " + outDir + "/summary.json.");

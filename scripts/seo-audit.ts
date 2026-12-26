/**
 * SEO Audit — wrapper around validate-seo with machine-readable output
 * Usage: npm run seo:audit [-- --base-url https://www.workingslab.com]
 * Generates: seo-audit-output/seo-baseline.json, seo-url-inventory.csv, seo-issues.csv, seo-redirects.csv, seo-indexability.csv
 */
import { builtPages, requireBuild } from "./lib";
import { TOOLS, toolPath } from "../src/tools/registry";
import { STATIC_PAGES, SITE } from "../src/lib/site";
import { CATEGORIES as CATS } from "../src/tools/categories";
import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";

requireBuild();
const pages = builtPages();
const baseUrl = process.argv.includes("--base-url")
  ? process.argv[process.argv.indexOf("--base-url") + 1]
  : SITE.url;

const expectedIndexable = new Set<string>([
  "/",
  ...CATS.map((c) => `/${c.id}`),
  ...TOOLS.map(toolPath),
  ...STATIC_PAGES.map((p) => p.path),
  "/tools",
]);
const NOINDEX = new Set(["/search", "/dev/monetization"]);

type AuditPage = {
  route: string; status: string; title: string; description: string;
  titleLength: number; descLength: number; canonical: string;
  expectedCanonical: string; canonicalMatch: boolean; canonicalCount: number;
  robotsMeta: string; noindex: boolean; h1Count: number; ogUrl: string;
  issues: string[];
};
type AuditIssue = { route: string; severity: string; message: string };

const results = {
  timestamp: new Date().toISOString(),
  baseUrl,
  pages: [] as AuditPage[],
  summary: {
    totalPages: pages.length,
    indexablePages: 0,
    tools: TOOLS.length,
    categories: CATS.length,
    staticPages: STATIC_PAGES.length,
    errors: 0,
    warnings: 0,
  },
  issues: [] as AuditIssue[],
};

for (const { route, html } of pages) {
  const $ = cheerio.load(html);
  const isIndexable = expectedIndexable.has(route) && !NOINDEX.has(route);
  const expectedCanonical = `${baseUrl}${route === "/" ? "" : route}`;
  const title = $("head > title").first().text().trim();
  const desc = $('meta[name="description"]').attr("content")?.trim() ?? "";
  const canonicals = $('link[rel="canonical"]');
  const canonical = canonicals.first().attr("href") ?? "";
  const canonicalCount = canonicals.length;
  const robotsMeta = $('meta[name="robots"]').attr("content") ?? "";
  const noindex = /noindex/i.test(robotsMeta);
  const h1Count = $("h1").length;
  const ogUrl = $('meta[property="og:url"]').attr("content") ?? "";

  const pageIssues: string[] = [];
  if (!title) pageIssues.push("Missing <title>");
  if (!desc) pageIssues.push("Missing meta description");
  if (canonicalCount !== 1) pageIssues.push(`Expected exactly one canonical, found ${canonicalCount}`);
  if (canonical && canonical !== expectedCanonical) pageIssues.push(`Canonical mismatch: ${canonical} vs ${expectedCanonical}`);
  if (canonical && canonical.endsWith("/") && canonical !== `${baseUrl}/`) pageIssues.push("Canonical has trailing slash");
  if (canonical && /[?#]/.test(canonical)) pageIssues.push("Canonical contains query or fragment");
  if (h1Count === 0) pageIssues.push("Missing <h1>");
  if (h1Count > 1) pageIssues.push(`${h1Count} <h1> elements`);
  if (noindex && isIndexable) pageIssues.push("Accidental noindex on indexable page");
  if (ogUrl && ogUrl !== expectedCanonical) pageIssues.push(`og:url mismatch: ${ogUrl} vs ${expectedCanonical}`);

  if (pageIssues.length) {
    results.summary.errors += pageIssues.length;
    pageIssues.forEach((msg) => results.issues.push({ route, severity: "error", message: msg }));
  }

  results.pages.push({
    route,
    status: isIndexable ? "indexable" : "non-indexable",
    title,
    description: desc,
    titleLength: title.length,
    descLength: desc.length,
    canonical,
    expectedCanonical,
    canonicalMatch: canonical === expectedCanonical,
    canonicalCount,
    robotsMeta,
    noindex,
    h1Count,
    ogUrl,
    issues: pageIssues,
  });

  if (isIndexable) results.summary.indexablePages++;
}
const outDir = path.resolve(process.cwd(), "seo-audit-output");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Write JSON
fs.writeFileSync(path.join(outDir, "seo-baseline.json"), JSON.stringify(results, null, 2));

// CSV: URL inventory
const csvInv = [
  ["route", "status", "title", "description", "canonical", "expectedCanonical", "canonicalMatch", "canonicalCount", "noindex", "h1Count", "issues"],
  ...results.pages.map((p) => [
    p.route,
    p.status,
    `"${p.title.replace(/"/g, '""')}"`,
    `"${p.description.replace(/"/g, '""')}"`,
    p.canonical,
    p.expectedCanonical,
    p.canonicalMatch,
    p.canonicalCount,
    p.noindex,
    p.h1Count,
    `"${p.issues.join("; ").replace(/"/g, '""')}"`,
  ]),
].map((r) => r.join(",")).join("\n");
fs.writeFileSync(path.join(outDir, "seo-url-inventory.csv"), csvInv);

// CSV: Issues
const csvIss = [
  ["route", "severity", "message"],
  ...results.issues.map((i) => [i.route, i.severity, `"${i.message.replace(/"/g, '""')}"`]),
].map((r) => r.join(",")).join("\n");
fs.writeFileSync(path.join(outDir, "seo-issues.csv"), csvIss);

// CSV: Redirects (canonical mismatches)
const csvRed = [
  ["route", "canonical", "expectedCanonical", "match", "notes"],
  ...results.pages
    .filter((p) => p.canonical && !p.canonicalMatch)
    .map((p) => [p.route, p.canonical, p.expectedCanonical, p.canonicalMatch, "canonical mismatch"]),
].map((r) => r.join(",")).join("\n");
fs.writeFileSync(path.join(outDir, "seo-redirects.csv"), csvRed);

// CSV: Indexability
const csvIdx = [
  ["route", "canonicalMatch", "noindex", "robotsMeta", "h1Count", "status"],
  ...results.pages.map((p) => [p.route, p.canonicalMatch, p.noindex, `"${p.robotsMeta.replace(/"/g, '""')}"`, p.h1Count, p.status]),
].map((r) => r.join(",")).join("\n");
fs.writeFileSync(path.join(outDir, "seo-indexability.csv"), csvIdx);

console.log(`\n📊 Reports written to ${outDir}`);
console.log(`Pages: ${results.summary.totalPages}, Indexable: ${results.summary.indexablePages}, Errors: ${results.summary.errors}, Warnings: ${results.summary.warnings}`);

if (results.summary.errors > 0) {
  console.error("\n❌ ERRORS found:");
  results.issues.filter((i) => i.severity === "error").forEach((i) => console.error(`  [${i.route}] ${i.message}`));
  process.exit(1);
} else {
  process.exit(0);
}
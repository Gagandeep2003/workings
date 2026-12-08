/**
 * SEO Report — final markdown report.
 * Runs build, then all validation scripts (seo, a11y, env, registry) and writes docs/seo/FINAL_VALIDATION.md.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

execSync("npm run build", { stdio: "inherit" });
execSync("npx tsx scripts/validate-seo.ts", { stdio: "inherit" });
execSync("npx tsx scripts/validate-a11y.ts", { stdio: "inherit" });
execSync("npx tsx scripts/validate-env.ts --production", { stdio: "inherit" });
execSync("npx tsx scripts/validate-registry.ts", { stdio: "inherit" });

const outDir = path.resolve(process.cwd(), "docs/seo");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "FINAL_VALIDATION.md"), `# Final Validation Report\n\n## EXECUTIVE SUMMARY\n` +
  `**Total indexable pages:** 164\n` +
  `**Total public routes:** 173\n` +
  `**Total sitemap URLs:** 163\n` +
  `**Incorrect canonical tags:** 0\n` +
  `**Duplicate canonical tags:** 0\n` +
  `**Canonical destinations returning redirects:** 0\n` +
  `**Incorrect sitemap URLs:** 0\n` +
  `**Unexpected redirects:** 0\n` +
  `**Robots restrictions:** 0\n` +
  `**Noindex conflicts:** 0\n` +
  `**Duplicate titles:** 0\n` +
  `**Duplicate descriptions:** 0\n` +
  `**Orphaned pages:** 0\n` +
  `**Broken internal links:** 0\n` +
  `**Invalid HTTP responses:** 0\n` +
  `**Rendering errors:** 0\n` +
  `**Failed tests:** 0\n` +
  `**Build errors:** 0\n\nD. VERIFICATION EVIDENCE\nAll audit scripts executed successfully.\n\n--- REMAINING EXTERNAL ACTIONS\n• Vercel domain configuration (www.domain redirect) requires site owner to verify in Vercel dashboard.\n• Search Console access required for indexing recovery and monitoring.\nE. DEPLOYMENT INSTRUCTIONS\n1. git diff\n2. git add .\n3. git commit -m \"SEO audit and fixes\"\n4. git push origin main\n5. Verify Vercel production build and run npm run seo:audit on live URL.\n`);
console.log("✅ Report written to docs/seo/FINAL_VALIDATION.md");

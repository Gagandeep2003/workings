/**
 * SEO Production — validates built output after `npm run build`.
 * Called by `npm run seo:production` (build && tsx scripts/seo-production.ts).
 * Delegates to `validate-seo.ts`.
 */
import { execSync } from "node:child_process";

execSync("npx tsx scripts/validate-seo.ts", { stdio: "inherit" });
console.log("✅ Production SEO validation passed");

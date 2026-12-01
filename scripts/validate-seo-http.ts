/** Check the running production server: npm run validate:seo:http -- http://localhost:3000 */
import * as cheerio from "cheerio";
import { CATEGORIES } from "../src/tools/categories";
import { TOOLS, toolPath } from "../src/tools/registry";
import { SITE, STATIC_PAGES } from "../src/lib/site";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const expected = new Set(["/", ...CATEGORIES.map(c => `/${c.id}`), ...TOOLS.map(toolPath), ...STATIC_PAGES.map(p => p.path)]);
const errors: string[] = [];
async function get(path: string, ua = "WorkingsLab-SEO-check") {
  return fetch(`${base}${path}`, { redirect: "manual", headers: { "user-agent": ua }, signal: AbortSignal.timeout(30000) });
}
async function checkPage(route: string, query = "", ua?: string) {
  const res = await get(route + query, ua);
  if (res.status !== 200) { errors.push(`${route}${query}: HTTP ${res.status}`); return; }
  const $ = cheerio.load(await res.text());
  const expectedUrl = `${SITE.url}${route === "/" ? "" : route}`;
  const canonicals = $('link[rel~="canonical"]').map((_, el) => $(el).attr("href")).get();
  if (canonicals.length !== 1 || canonicals[0] !== expectedUrl) errors.push(`${route}${query}: canonical ${JSON.stringify(canonicals)}, expected ${expectedUrl}`);
  if (/noindex/i.test(res.headers.get("x-robots-tag") ?? "") || $('meta[name="robots"], meta[name="googlebot"]').toArray().some(el => /noindex/i.test($(el).attr("content") ?? ""))) errors.push(`${route}: noindex`);
  if (/rel\s*=\s*"?canonical/i.test(res.headers.get("link") ?? "")) errors.push(`${route}: HTTP Link canonical needs inspection`);
}
async function main() {
  const sitemap = await get("/sitemap.xml");
  if (sitemap.status !== 200 || !/xml/i.test(sitemap.headers.get("content-type") ?? "")) errors.push(`/sitemap.xml: HTTP ${sitemap.status}, content type ${sitemap.headers.get("content-type")}`);
  const xml = cheerio.load(await sitemap.text(), { xmlMode: true });
  const locs = xml("url > loc").map((_, el) => xml(el).text().trim()).get();
  const wanted = new Set([...expected].map(p => `${SITE.url}${p === "/" ? "" : p}`));
  if (locs.length !== new Set(locs).size) errors.push("sitemap contains duplicate URLs");
  for (const url of wanted) if (!locs.includes(url)) errors.push(`sitemap missing ${url}`);
  for (const url of locs) if (!wanted.has(url)) errors.push(`unexpected sitemap URL ${url}`);
  const robots = await get("/robots.txt");
  const robotsText = await robots.text();
  if (robots.status !== 200 || !robotsText.includes(`Sitemap: ${SITE.url}/sitemap.xml`)) errors.push("robots.txt missing or sitemap reference incorrect");
  const routes = [...expected];
  let next = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { while (next < routes.length) { const route = routes[next++]; try { await checkPage(route); } catch (e) { errors.push(`${route}: ${String(e)}`); } } }));
  await checkPage("/student/sgpa-calculator", "?utm_source=seo-check", "Googlebot");
  const missing = await get("/definitely-not-a-real-workingslab-route");
  if (missing.status !== 404 && missing.status !== 410) errors.push(`unknown route: HTTP ${missing.status}`);
  console.log(`${TOOLS.length} tools, ${CATEGORIES.length} categories, ${STATIC_PAGES.length} static pages; ${locs.length} sitemap URLs checked`);
  if (errors.length) { console.error(errors.join("\n")); process.exitCode = 1; }
  else console.log("HTTP SEO checks passed");
}
main().catch(e => { console.error(e); process.exitCode = 1; });

/**
 * Submit every sitemap URL to IndexNow (Bing, Yandex and other participating
 * engines) so new/changed pages are discovered without waiting for a crawl.
 * Google does not use IndexNow; Search Console remains the route there.
 *
 * Usage: npm run indexnow   (after deploying, so the key file is live)
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const HOST = "www.workingslab.com";

async function main(): Promise<void> {
  const publicDir = path.resolve(process.cwd(), "public");
  const keyFile = readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (!keyFile) throw new Error("No IndexNow key file (public/<32-hex>.txt) found");
  const key = readFileSync(path.join(publicDir, keyFile), "utf8").trim();
  if (keyFile !== `${key}.txt`) throw new Error(`Key file ${keyFile} does not contain its own key`);

  const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) throw new Error("Sitemap contained no URLs");

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs, response ${res.status} ${res.statusText}`);
  if (!res.ok && res.status !== 202) process.exit(1);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});

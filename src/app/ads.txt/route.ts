import { adsensePublisherId } from "@/config/monetization";

/**
 * /ads.txt for Google AdSense. Served as soon as ADSENSE_PUBLISHER_ID is set
 * (AdSense checks it during site review, before ads are switched on).
 * Without a publisher id there is nothing truthful to declare, so 404.
 */
export const dynamic = "force-static";

export function GET(): Response {
  const publisher = adsensePublisherId();
  if (!publisher) return new Response("Not found", { status: 404 });
  const pubId = publisher.replace(/^ca-/, "");
  return new Response(`google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

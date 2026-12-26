# Search Console recovery — workingslab.com

Updated 26 December 2026, after a full audit of the Domain property and the codebase.

## What actually happened

- October 2026: Google indexed the legacy URL formats `/tools/<slug>` and
  `/calculators/<category>/<slug>` (~165 pages). Impressions reached 8,078
  (20 Oct–7 Nov) but at average position 32.7, so only 3 clicks.
- From 8 November impressions collapsed to ~0 and indexed pages fell to 38
  (144 "Crawled – currently not indexed", 60 "Page with redirect",
  13 "Discovered – currently not indexed"). Google's November core update ran
  10–24 November. No manual action, security, HTTPS, robots or structured-data
  issue was found; the Domain property was correct all along.
- The current site serves `/<category>/<slug>`. Until 26 December the legacy
  URLs returned the not-found page with no redirects, so the pages Google knew
  were dead and the new URLs had no signal transferred to them. Zero external
  links and thin content (median ~160 words, most tools without FAQs) made
  re-indexing slow.

## Fixes shipped

1. **Legacy redirects** (26 Dec 2026): `src/lib/legacy-redirects.ts` permanently
   (308) redirects every `/tools/<slug>`, `/calculators/...` and renamed slug to
   its current page. Covered by `tests/legacy-redirects.test.ts`.
2. **Priority-page content**: FAQs and worked-example depth added to the
   highest-value tools (money, student, exams, everyday, developer, image/PDF,
   math), with real `lastModified` dates so the sitemap signals the change.
3. **Internal linking**: footer "Popular" column links the priority tools from
   every page.
4. **AdSense readiness**: `/ads.txt` and the `google-adsense-account`
   verification meta are served as soon as `ADSENSE_PUBLISHER_ID` is set,
   before ads are switched on.
5. **IndexNow**: `npm run indexnow` submits every sitemap URL to Bing/Yandex
   (key file in `public/`). Google does not use IndexNow.

## Search Console actions (after each significant deploy)

1. Keep only the **Domain property** `workingslab.com` and only the
   `https://www.workingslab.com/sitemap.xml` sitemap. Remove the redundant
   non-www sitemap submission; resubmit the www sitemap so Google re-reads it.
2. URL-inspect and **Request indexing** for priority pages only (quota is
   roughly 10/day): homepage, `/tools`, and the top money/student/exam tools.
   Do not request all 146 — the sitemap plus redirects handle the rest.
3. Do **not** repeatedly click "Validate fix" on Page indexing issues; it does
   not speed anything up and the November/December validations all failed
   because the underlying pages were still dead or thin.
4. "Page with redirect" entries for the apex host and legacy URLs are expected
   and correct — do not remove redirects to make the category disappear.

## Monitoring

- Weekly: Pages report (indexed count should climb from 38), Performance
  (impressions, average position), Links (external links are 0 — earning a few
  genuine links is the biggest remaining lever).
- Core Web Vitals has no field data yet because traffic is ~0; recheck once
  impressions return.
- Expect recovery over weeks, not days. Ranking for generic calculator queries
  against established sites is hard; India-specific exam/money tools are the
  realistic wedge.

## AdSense checklist

- [ ] `CONTACT_EMAIL` set in Vercel (production) so the Contact page publishes
      an address — `npm run validate:env -- --production` fails without it.
- [ ] `SITE_OPERATOR_NAME` + `SITE_OPERATOR_TYPE` set for publisher structured data.
- [ ] AdSense account created, site added, `ADSENSE_PUBLISHER_ID` set in Vercel,
      redeploy, confirm `/ads.txt` serves the publisher line.
- [ ] Apply only once pages are indexed and some organic traffic exists;
      applying with ~0 traffic risks a "low value content" rejection.
- [ ] After approval: set `ADS_ENABLED=true`, `ADSENSE_ENABLED=true`, slot ids,
      and configure the consent message in AdSense → Privacy & messaging.

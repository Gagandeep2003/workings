# Search Console Recovery — Manual Instructions

## 1. Setting up the correct Google Search Console property

### Step 1: Verify the production domain
- Open Google Search Console (https://searchconsole.google.com/).
- Create a **Domain property** (not URL-prefix) with value: `https://www.workingslab.com`.
  - This captures all protocols (http/https) and subdomains.
  - Upload the DNS TXT record provided by Google to verify ownership.
- Also add a **URL-prefix property** with `https://www.workingslab.com/` for quick indexing insights (optional, for comparison).

### Step 2: Confirm both properties are verified
- Ensure the Domain property shows data for `https://www.workingslab.com/`.
- The URL-prefix property may show slightly different data; reconcile any discrepancies.

### Step 3: Check the previous property selection
- The November 10–11 impression/click drop may have been caused by selecting the wrong property (e.g., URL-prefix `workingslab.com` without `www`).
- **Verify**: In GSC, go to "Settings → Property type" and confirm the Domain property is selected for the main analysis.
- **Compare**: Switch between Domain and URL-prefix properties and note any differences in the Performance report dates.

### Step 4: Set preferred domain (if using URL-prefix)
- If using URL-prefix, set the preferred domain to `https://www.workingslab.com` under "Settings → Targeting".
- This tells Google which version to index, but Domain properties automatically handle this.

## 2. Submit the corrected sitemap

### Step 1: Locate the sitemap
- The sitemap is at: `https://www.workingslab.com/sitemap.xml`.
- Contains 163 URLs: 1 homepage + 8 categories + 146 tools + 8 static pages.
- All URLs use `https://www.workingslab.com` origin, no HTTP, no non-www, no localhost.

### Step 2: Submit in Google Search Console
- In GSC, go to "Sitemaps" under the left sidebar.
- Enter: `sitemap.xml` (the path is auto-completed relative to the Domain property).
- Click "Submit".

### Step 3: Verify sitemap status
- After submission, GSC will show status: "Success" or list errors.
- Expected: No errors — all 163 URLs are valid, no redirects, no noindex, no duplicate entries.
- If errors appear:
  - Check for URLs blocked by robots (should not happen; robots allows `/`).
  - Verify all URLs return HTTP 200 (they do via SSG).
  - Ensure no URL fragments or query strings.

### Step 4: Repeat for Bing Webmaster Tools
- Add the same sitemap URL: `https://www.workingslab.com/sitemap.xml`.
- Bing also supports Domain properties; submit similarly.

## 3. Inspecting affected URLs

### Step 1: Open the Page Indexing report
- In GSC, go to "Indexing → Pages".
- Look at the following categories (check dates relative to repair deployment):
  - **Page with redirect** — should be 0 after fix (previously non-0 due to canonical pointing to non-www).
  - **Crawled – currently not indexed** — should be 0 (previously non-0 due to sitemap pointing to non-canonical URLs).
  - **Discovered – currently not indexed** — check if any tools remain; if so, verify they have unique content, correct canonical, and are linked from category/homepage.
  - **Duplicate without user-selected canonical** — should be 0 (each tool has its own canonical).
  - **Alternate page with proper canonical** — should be 0 (no alternate pages needed).
  - **Duplicate, Google chose different canonical** — should be 0; each tool canonical self-references.
  - **Excluded by noindex** — only `/search` should be excluded; verify no other pages accidentally have noindex.
  - **Blocked by robots.txt** — should be 0.
  - **Soft 404** — should be 0.
  - **Not found** — expected for invalid URLs.
  - **Server errors** — should be 0.

### Step 2: Inspect individual URLs
- In GSC, go to "URL inspection" and enter specific tool URLs (e.g., `https://www.workingslab.com/student/cgpa-to-percentage-calculator`).
- Check:
  - **Last crawl date**: should be after repair deployment.
  - **Current HTTP status**: 200.
  - **Crawled as**: `text/html` (not blocked).

## 6. Monitoring indexing and performance recovery

### Step 1: Monitor the Performance report
- In GSC, go to "Performance" to track impressions, clicks, and average position.
- Expected: Gradual recovery over 2–8 weeks as Google re-indexes and re-ranks.
- Look for:
  - Recovery of pre-November-10 levels (if the drop was technical, not demand-based).
  - New impressions from previously unfound tools.
  - Correlation between submission dates and traffic spikes.

### Step 2: Monitor the Index report
- Watch the "Indexing" trends over time.
- Expected: The "Indexed" count should stabilize near 164 (all indexable pages).
- Occasional temporary drops are normal as Google re-evaluates canonicals.

### Step 3: Monitor crawl statistics
- Go to "Settings → Crawl stats" to see Googlebot crawl rate.
- Expected: Normal crawl rate for a site of this size (~146 tools + static pages).
- If crawl rate spikes unusually high or low, investigate.

### Step 4: Check for manual actions
- Go to "Security & Manual Actions → Manual Actions".
- Expected: None (the site does not use black-hat SEO techniques).
- If any exist, review and resolve.

### Step 5: Set up monitoring alerts (optional)
- Use Google Search Console email notifications for:
  - New indexing issues.
  - Sitemap errors.
  - Manual actions.
  - Significant traffic changes.
- Consider connecting GSC to Google Analytics 4 for combined traffic insights.

### Step 6. Why intentional non-www redirects may remain in Search Console
- The non-www domain (`workingslab.com`) returning a **308 permanent redirect** to `https://www.workingslab.com` is **expected and correct**.
- Search Console may report these as "Page with redirect" entries, but they are **not errors** — they are the intended domain migration.
- Google follows the redirect and indexes the final `https://www.workingslab.com` destination.
- **Do not remove correct domain redirects simply to make the "Page with redirect" Search Console category disappear**.

### What to confirm
- In Vercel dashboard: the domain `www.workingslab.com` is added and set as the production domain.
- The non-www domain (`workingslab.com`) either:
  - Redirects (301/308) to `https://www.workingslab.com`, **or**
  - Is not pointed to Vercel (parked/uncached).
- Verify: In GSC, the Domain property (`https://www.workingslab.com`) shows the correct indexed URLs; the URL-prefix `https://workingslab.com/` may show redirect behavior but that's expected.

### If Vercel account access is unavailable
- The site owner must log in to Vercel and:
  1. Add the domain `www.workingslab.com` (if not already added).
  2. Set it as the **Production Domain** in Project Settings → Domains.
  3. Ensure the non-www domain has a permanent redirect (308) to the www version.
  4. Redeploy after any DNS or domain changes.
- If unable to access Vercel, provide the exact manual instructions above to the site owner.

## 7. Summary of recovery steps
1. ✅ Verify the Domain property `https://www.workingslab.com` is selected in GSC.
2. ✅ Submit the sitemap `https://www.workingslab.com/sitemap.xml`.
3. ✅ Request indexing for 5–10 representative priority calculator pages.
4. ✅ Confirm non-www → www redirects are intentional (not errors).
5. ✅ Inspect each affected URL via URL inspection → "Live test" → verify rendered HTML.
6. ✅ Revalidate any fixed issues via "Validate fix" in GSC.
7. ✅ Monitor Performance and Index reports over 2–8 weeks for recovery.
8. ✅ Set up GSC email alerts for ongoing monitoring.
  - **Google index status**: "Indexed, why not noindex", "Indexed, submitted URL", or "Not indexed".
  - **Sitemap**: should show the URL is in the submitted sitemap.
  - **Crawl issues**: none expected.

### Step 3: Check user-declared vs Google-selected canonicals
- In the URL inspection results, compare:
  - **User-declared canonical**: the `<link rel="canonical">` tag in the HTML (should be `https://www.workingslab.com/student/cgpa-to-percentage-calculator`).
  - **Google-selected canonical**: what Google ultimately chooses (should match the declared one after repair).
- If Google selected a different canonical: verify the declared canonical is absolute, self-referencing, and the destination page returns 200.

### Step 4: Compare crawl dates with deployment dates
- In GSC Performance report, note the dates of impression/click changes (Nov 10–11, 2026).
- Cross-reference with deployment dates of fixes:
  - This audit's fixes were deployed after Oct 8, 2026 (baseline).
  - If crawl dates predate the fix, Google may need to re-crawl.
- Use "Request indexing" (see below) to prompt Google to re-crawl priority pages.

### Step 5: Check rendered HTML (Live Render)
- In GSC URL inspection, click "Live test: Crawl and index" → "Request indexing".
- After crawling, click "Test live URL" to see what Googlebot actually renders.
- Verify:
  - Unique HTML title in source.
  - Meta description present.
  - Canonical tag present and correct.
  - H1 present and matches calculator purpose.
  - Calculator purpose and input labels visible in HTML.
  - Formula or explanatory content visible.
  - No empty shells or permanent loading screens.
- If rendered content differs from what visitors see, investigate client-side rendering (currently all SEO content is server-rendered).
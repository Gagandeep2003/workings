# Maintenance — Adding New Calculators and Ongoing Care

## 1. How to add a new calculator

### Step 1: Define the tool in the registry
- Open `src/tools/defs/<category>.ts` (e.g., `src/tools/defs/math.ts` for math tools).
- Add a new `ToolDefinition` entry to the appropriate array (e.g., `mathTools`, `everydayTools`, etc.).
- Required fields:
  - `id`: unique string (lowercase with hyphens, e.g., `my-new-tool`)
  - `category`: must match one of the 8 category IDs: `math`, `everyday`, `student`, `career`, `money`, `developer`, `image-pdf`, `exams`
  - `title`: display name (e.g., "My New Tool")
  - `shortDescription`: one-line summary (used in directory listings)
  - `seoTitle`: optional override for title meta; defaults to `t.seoTitle` from category if not set
  - `seoDescription`: optional override for description meta; defaults to category's `seoDescription`
  - `engineModule`: path to the engine function (e.g., `../engines/math/my-engine`)
  - `inputs`: input definitions (see `src/lib/form.ts` for schema; use `defaultValues` for defaults)
  - `output`: `{ primary: [{ label, unit }] }`
  - `mode`: `"live"` (client-side) or `"calculated"` (server-side, shows working)
  - `h1`: heading text (optional; defaults to title)
  - `intro`: brief explanation text (array of paragraphs)
  - `howItWorks`: array of explanation steps
  - `formula`: object describing the calculation (see existing examples)
  - `examples`: array of `{ title, inputs }` with computed results
  - `assumptions`: array of assumption strings
  - `disclaimer`: optional; matches a kind from `src/components/monetization/DisclaimerBox`
  - `regulatory`: optional; `{ region, appliesTo, reviewedOn, sources[] }`
  - `faqs`: optional; array of `{ q, a[] }` (only if questions visibly shown on page)
  - `client`: optional; `{ component: ReactComponent, preset: any }` for client-side tools
  - `relatedTools`: optional; array of tool IDs that are genuinely related (used in sidebar)

### Step 2: Register in the TOOLS export
- The registry auto-collects: `src/tools/registry.ts` exports `TOOLS` by spreading all def files.
- Just add the entry to the def file; no other changes needed.
- Run `npm run validate:registry` to verify: `✔ Registry OK — 146 tools in 8 categories`.

### Step 3: Add to category groups (optional)
- If the tool belongs to a named group within its category, add its `id` to the appropriate `groups[].toolIds` in `src/tools/categories.ts`.
- This makes it appear on the category page under that group heading.
- Not required for functionality; only for UI organization.

### Step 4: Add related tools (optional)
- If the new tool is genuinely related to existing tools, add its `id` to the `relatedTools` array of those tools (and vice versa).
- This populates the "Related tools" sidebar on each tool page.

### Step 5: Add lastmod date (optional but recommended)
- Set `t.addedOn = "YYYY-MM-DD"` (ISO date) on the tool definition if you want it to appear in "Recently added" on the home page and have it show in sitemap `lastmod`.
- Tools without `addedOn` are never listed as "new" and their sitemap entry omits `lastmod`.

### Step 6: Rebuild and validate
- Run `npm run build` to generate static HTML for the new tool page.
- Run `npm run validate:seo` to verify the new page has correct metadata, canonical, and structured data.
- Run `npm run validate:registry` to confirm the tool is registered.
- Run `npm test` to ensure no regressions.

### Step 7: Deploy
- Commit and push changes.


## 3. How to add a new calculator

### Step 1: Define the tool in the registry
- Open `src/tools/defs/<category>.ts` (e.g., `src/tools/defs/math.ts` for math tools).
- Add a new `ToolDefinition` entry to the appropriate array (e.g., `mathTools`, `everydayTools`, etc.).
- Required fields:
  - `id`: unique string (lowercase with hyphens, e.g., `my-new-tool`)
  - `category`: must match one of the 8 category IDs: `math`, `everyday`, `student`, `career`, `money`, `developer`, `image-pdf`, `exams`
  - `title`: display name (e.g., "My New Tool")
  - `shortDescription`: one-line summary (used in directory listings)
  - `seoTitle`: optional override for title meta; defaults to `t.seoTitle` from category if not set
  - `seoDescription`: optional override for description meta; defaults to category's `seoDescription`
  - `engineModule`: path to the engine function (e.g., `../engines/math/my-engine`)
  - `inputs`: input definitions (see `src/lib/form.ts` for schema; use `defaultValues` for defaults)
  - `output`: `{ primary: [{ label, unit }] }`
  - `mode`: `"live"` (client-side) or `"calculated"` (server-side, shows working)
  - `h1`: heading text (optional; defaults to title)
  - `intro`: brief explanation text (array of paragraphs)
  - `howItWorks`: array of explanation steps
  - `formula`: object describing the calculation (see existing examples)
  - `examples`: array of `{ title, inputs }` with computed results
  - `assumptions`: array of assumption strings
  - `disclaimer`: optional; matches a kind from `src/components/monetization/DisclaimerBox`
  - `regulatory`: optional; `{ region, appliesTo, reviewedOn, sources[] }`
  - `faqs`: optional; array of `{ q, a[] }` (only if questions visibly shown on page)
  - `client`: optional; `{ component: ReactComponent, preset: any }` for client-side tools
  - `relatedTools`: optional; array of tool IDs that are genuinely related (used in sidebar)

### Step 2: Register in the TOOLS export
- The registry auto-collects: `src/tools/registry.ts` exports `TOOLS` by spreading all def files.
- Just add the entry to the def file; no other changes needed.
- Run `npm run validate:registry` to verify: `✔ Registry OK — 146 tools in 8 categories`.

### Step 3: Add to category groups (optional)
- If the tool belongs to a named group within its category, add its `id` to the appropriate `groups[].toolIds` in `src/tools/categories.ts`.
- This makes it appear on the category page under that group heading.
- Not required for functionality; only for UI organization.

### Step 4: Add related tools (optional)
- If the new tool is genuinely related to existing tools, add its `id` to the `relatedTools` array of those tools (and vice versa).
- This populates the "Related tools" sidebar on each tool page.

### Step 5: Add lastmod date (optional but recommended)
- Set `t.addedOn = "YYYY-MM-DD"` (ISO date) on the tool definition if you want it to appear in "Recently added" on the home page and have it show in sitemap `lastmod`.
- Tools without `addedOn` are never listed as "new" and their sitemap entry omits `lastmod`.

### Step 6: Rebuild and validate
- Run `npm run build` to generate static HTML for the new tool page.
- Run `npm run validate:seo` to verify the new page has correct metadata, canonical, and structured data.
- Run `npm run validate:registry` to confirm the tool is registered.
- Run `npm test` to ensure no regressions.

### Step 7: Deploy
- Commit and push changes.
- Vercel will auto-deploy. The new tool page will be automatically indexed (see Search Console recovery steps).
## 2. How metadata is generated

## 4. How sitemap entries are generated

### Source: `src/app/sitemap.ts`
- Built from the real registry at build time.
- Includes:
  1. Homepage: `{ url: "https://www.workingslab.com/" }` (no `lastmod`).
  2. Category pages: 8 entries, each with `lastmod` = `SITE.legalUpdated` (`"2026-10-03"`) for legal pages, or omitted for tool/category pages without a real date.
  3. Tool pages: 146 entries, each with `lastmod` = `t.lastModified ∨ t.regulatory.reviewedOn ∨ t.addedOn` (only real dates; if none, no `lastmod`).
  4. Static pages: 8 entries (`/about`, `/contact`, `/terms`, `/privacy-policy`, `/disclaimer`, `/advertise`, `/advertising-disclosure`, `/terms`), each with `lastmod = SITE.legalUpdated`.
- Excludes: `/search`, `/not-found`, `/dev/*`, API routes, noindex pages, duplicate parameter variants.
- No fake "today" dates: `lastmod` only where a genuine modification date exists in the tool definition.

### Sitemap format
- XML `urlset` with `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`.
- Each `<url>` has `<loc>` (absolute URL), optional `<lastmod>`, optional `<changefreq>`, optional `<priority>`.
- `changefreq` and `priority` are **not** set automatically (per task requirement: "Do not assign the current deployment date to every page automatically").

## 5. How canonical URLs are generated

### Source: `src/lib/site.ts`
- `CANONICAL_ORIGIN = "https://www.workingslab.com"`.
- `canonicalPath(path)`:
  ```ts
  const url = new URL(path || "/", `${CANONICAL_ORIGIN}/`);
  // rejects if url.origin !== CANONICAL_ORIGIN
  // rejects if url.search || url.hash
  const pathname = url.pathname.replace(/\/{2,}/g, "/");
  return pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  ```
- `absoluteUrl(path)`: `${SITE.url}${normalized === "/" ? "" : normalized}`.
- All metadata generators (`pageMetadata`, `toolMetadata`, `categoryMetadata`) use `absoluteUrl(path)` for canonical URLs.
- No page inherits homepage canonical: each route generates its own via `generateMetadata`.

### What is NOT included in canonical URLs
- Query strings (`?source=nav` → throws error).
- Fragments (`#section` → throws error).
- Non-www hostnames (`https://workingslab.com/` → throws error / must be local).
- localhost or development origins (throws error).
- Trailing slash on non-root pages (`/math/calculator/` → normalized to `/math/calculator`).

## 6. How to run the audit before deployment

### Commands (from repository root `workings-main`)

| Command | Purpose |
|---------|---------|
| `npm run typecheck` | Verify TypeScript; must pass before any deployment. |
| `npm run lint` | ESLint checks; must pass. |
| `npm test` | Run Vitest suite (841 tests); must pass. |
| `npm run validate:registry` | Verify all 146 tools are correctly defined. |
| `npm run validate:seo` | SEO validation over built HTML (titles, descriptions, canonicals, H1s, OG, structured data, links, orphans, sitemap and robots). |
| `npm run validate:a11y` | Accessibility validation (axe-core). |
| `npm run validate:env -- --production` | Verify production env vars (CONTACT_EMAIL etc.). |
| `npm run build` | Generate production build. |
| `npm run seo:audit` | Generate machine-readable SEO audit reports (JSON + CSVs). |
| `npm run seo:production` | Run build + SEO validation. |
| `npm run seo:report` | Generate final validation report (markdown + CSVs). |

### Manual pre-deployment checklist
- [ ] Run `npm run build` — successful.
- [ ] Run `npm run validate:seo` — all checks pass (warnings only for near-duplicate content).
- [ ] Run `npm run validate:registry` — 146 tools OK.
- [ ] Run `npm run validate:a11y` — 164 pages passed.
- [ ] Run `npm run seo:audit` — inspect JSON + CSVs for any issues.
- [ ] Verify no accidental noindex on calculator pages (only `/search` should have it).
- [ ] Verify all canonicals are absolute and self-referencing.
- [ ] Verify sitemap includes new calculators and omits noindex pages.
- [ ] Verify robots.txt allows crawling and points to sitemap.

## 7. How to detect future regressions

### Regression detection via CI/CD
- Add the following checks to the pipeline (or existing `npm run validate`):
  - `npm run typecheck` — fail on TS errors.
  - `npm run lint` — fail on lint errors.
  - `npm test` — fail on test failures.
  - `npm run validate:registry` — fail if tools are mis-registered.
  - `npm run validate:seo` — fail if canonical/title/description issues.
  - `npm run seo:audit` — produce reports; if any exit code ≠ 0, block merge.

### Regression detection via git hooks (optional)
- Pre-commit hook that runs `npm run validate:registry && npm run validate:seo` on staged changes.
- This catches issues before they're committed.

### Continuous monitoring
- After deployment, monitor:
  - `npm run validate:seo` exit code in production CI.
  - Google Search Console Index report for sudden drops.
  - Performance report for impression/click changes.
  - Vercel analytics for any errors.

### Known regression risks
- Adding a tool without `seoTitle`/`seoDescription` → defaults from category; verify they're appropriate.
- Changing a tool's category after it's been indexed → old URL may still be indexed; consider 301 redirect or keep both.
- Enabling ads/analytics without configuring env vars → CSP may break layout.
- Forgetting to add `addedOn` → tool won't appear in "Recently added" and sitemap `lastmod` omitted.

## 8. Maintaining accurate content and formulas

### Content quality guidelines (per Phase I of the audit)
- **Clear purpose**: Each calculator should have a distinct, functional value.
- **Working interface**: The calculator must actually compute correct results.
- **Clear input labels and units**: Users must understand what to enter.
- **Accurate output**: Results must match independent calculations.
- **Formula or calculation methodology**: Show the steps, not just the answer.
- **Worked examples**: At least one computed example per tool.
- **Instructions for use**: Brief how-to if the tool isn't self-explanatory.
- **Relevant limitations**: State assumptions, rounding, ranges.
- **Supporting references**: For rule-based tools (exam calculators), cite sources.
- **Related calculators**: Link to 3–7 related tools via the sidebar.

### Formula verification
- All math/financial formulas are covered by unit tests (448 tests total).
- Money calculations use exact integer arithmetic (cents/paise).
- Large counts use exact integers; dates use calendar arithmetic.
- Verify new formulas against independent calculators or known references.
- If a rule depends on a country/year/institution, name the rule, link its source, and show the date it was last checked (`regulatory.reviewedOn`).

### Duplicate tool consolidation
- If two tools are substantially overlapping (e.g., two percentage calculators with identical formulas):
  - Keep both if they serve different user intents (e.g., "percentage of a number" vs. "percentage change between two numbers").
  - If truly duplicate, mark one as deprecated and add an alias/redirect note (not a technical redirect).
- Do not merge distinct working calculators without sufficient evidence.

### Updating reviewed dates
- When re-checking a rule-dependent tool's sources:
  - Update `regulatory.reviewedOn` to the current date.
  - Update `regulatory.sources` with the actual PDFs/circulars URLs (not secondary summaries).
  - Run `npm run monetization:check` to verify no config breakage.
  - Redeploy.

### FAQ markup
- Only add `FAQPage` structured data when questions and answers are visibly shown on the page.
- Do not add FAQ markup solely to chase Google rich results (Google may not display them).
- If FAQs are added, ensure each question text is present in the page copy (not just in JavaScript).
- [ ] Commit and push; Vercel auto-deploys.

### Metadata source: `src/lib/seo.ts`
- `pageMetadata({ title, description, path, noindex, absoluteTitle })` generates per-page metadata.
- `title` and `description` come from the tool definition's `seoTitle` / `seoDescription` fields.
- If not set, defaults are used:
  - Title: `${title} | ${SITE.name}` (template in `layout.tsx`).
  - Description: `SITE.description` (from `site.ts`).
- `alternates.canonical = absoluteUrl(path)` → `https://www.workingslab.com/<path>`.
- `robots` directive: `noindex` only for preview deployments (`VERCEL_ENV !== production`) and the internal search page (`/search`).
- Open Graph: `og:url = absoluteUrl(path)`, `og:title = fullTitle`, `og:description = description`, plus shared image.
- Twitter card: same as Open Graph.
- Breadcrumb JSON-LD: hierarchical crumbs from home → category → tool.
- Tool structured data (`toolJsonLd`): `WebApplication` with `BreadcrumbList`, `FAQPage` only if FAQs visible on page, `datePublished`/`dateModified` from `addedOn`/`reviewedOn`.
- Category structured data (`collectionJsonLd`): `CollectionPage` + `ItemList` + `BreadcrumbList`, `numberOfItems = tools.length`.
- Home structured data (`websiteJsonLd`): `WebSite` with `SearchAction` targeting `${SITE.url}/search?q={search_term_string}`.
- Publisher entity: only emitted when both `SITE_OPERATOR_NAME` and `SITE_OPERATOR_TYPE` are set in environment.

### Metadata normalization (canonical URLs)
- All URLs go through `canonicalPath()` which:
  - Prepends `https://www.workingslab.com/` (the `CANONICAL_ORIGIN`).
  - Rejects any path with query strings or fragments (throws error).
  - Normalizes double slashes: `/a//b` → `/a/b`.
  - Strips trailing slash except for root: `/foo/` → `/foo`.
  - Ensures origin matches `CANONICAL_ORIGIN` (throws if someone tries `absoluteUrl("https://workingslab.com/")`).
- Vercel will auto-deploy. The new tool page will be automatically indexed (see Search Console recovery steps).
import { describe, it, expect } from "vitest";
import { LEGACY_REDIRECTS } from "@/lib/legacy-redirects";
import { STATIC_PAGES } from "@/lib/site";
import { CATEGORIES } from "@/tools/categories";
import { TOOLS, toolPath } from "@/tools/registry";

/** Every path the current site actually serves (tool, category, static). */
const livePaths = new Set<string>([
  "/",
  "/tools",
  ...CATEGORIES.map((c) => `/${c.id}`),
  ...TOOLS.map((t) => toolPath(t)),
  ...STATIC_PAGES.map((p) => p.path),
]);

describe("legacy redirects", () => {
  it("has unique sources that never shadow a live page", () => {
    const sources = LEGACY_REDIRECTS.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
    for (const source of sources) {
      expect(livePaths.has(source), `source ${source} is a live page`).toBe(false);
      expect(source.startsWith("/"), source).toBe(true);
      expect(source.endsWith("/"), source).toBe(false);
    }
  });

  it("points every destination at a live page, permanently, in one hop", () => {
    const sources = new Set(LEGACY_REDIRECTS.map((r) => r.source));
    for (const r of LEGACY_REDIRECTS) {
      expect(r.permanent, r.source).toBe(true);
      expect(livePaths.has(r.destination), `${r.source} -> ${r.destination} is not a live page`).toBe(true);
      expect(sources.has(r.destination), `${r.source} -> ${r.destination} chains into another redirect`).toBe(false);
    }
  });

  it("covers the legacy /tools/<slug> URL of every current tool", () => {
    const bySource = new Map(LEGACY_REDIRECTS.map((r) => [r.source, r.destination]));
    for (const t of TOOLS) {
      expect(bySource.get(`/tools/${t.slug}`), t.id).toBe(toolPath(t));
    }
  });

  it("covers the renamed legacy URLs Search Console reported", () => {
    const bySource = new Map(LEGACY_REDIRECTS.map((r) => [r.source, r.destination]));
    expect(bySource.get("/tools/speed-calculator")).toBe("/math/speed-time-distance-calculator");
    expect(bySource.get("/tools/prime-checker")).toBe("/math/prime-number-checker");
    expect(bySource.get("/tools/factorial-calculator")).toBe("/math/permutation-combination-calculator");
    expect(bySource.get("/tools/area-calculator")).toBe("/math/area-volume-calculator");
    expect(bySource.get("/tools/quadratic-formula-calculator")).toBe("/math/quadratic-equation-solver");
    expect(bySource.get("/tools/time-zone-converter")).toBe("/everyday/timezone-converter");
    expect(bySource.get("/tools/lcm-calculator")).toBe("/math/hcf-lcm-calculator");
    expect(bySource.get("/calculators")).toBe("/tools");
    expect(bySource.get("/calculators/math/area")).toBe("/math/area-volume-calculator");
    expect(bySource.get("/calculators/math/percentage")).toBe("/math/percentage-calculator");
    expect(bySource.get("/calculators/finance/simple-interest")).toBe("/money/simple-interest-calculator");
    expect(bySource.get("/calculators/statistics/standard-deviation")).toBe("/math/standard-deviation-calculator");
  });
});

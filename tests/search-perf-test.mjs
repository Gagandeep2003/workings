import { TOOLS, toolPath } from "@/tools/registry.ts";
import { search } from "@/lib/search.ts";

const entries = TOOLS.map((t) => ({ i: t.id, t: t.title, c: t.category, p: toolPath(t), d: t.shortDescription, a: t.aliases, k: t.keywords, h: t.phrases ?? [] }));

// first call includes prepare()
const tFirst = performance.now();
search(entries, "percentage increase");
console.log("first call (includes prepare) ms:", (performance.now() - tFirst).toFixed(2));

const t0 = performance.now();
for (let i = 0; i < 200; i++) search(entries, "percentage increase");
console.log("avg per call (ms):", ((performance.now() - t0) / 200).toFixed(2));

const t1 = performance.now();
for (let i = 0; i < 200; i++) search(entries, "percent");
console.log("avg per call (ms) for percent:", ((performance.now() - t1) / 200).toFixed(2));
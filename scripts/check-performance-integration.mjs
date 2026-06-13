import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const main = await readFile(new URL("../src/main.jsx", import.meta.url), "utf8");
const lightRays = await readFile(new URL("../src/components/LightRays.jsx", import.meta.url), "utf8");
const portfolioMotion = await readFile(new URL("../src/hooks/usePortfolioMotion.js", import.meta.url), "utf8");

assert.match(main, /cloudfront\.net[\s\S]*hero-code-bg\.mp4/, "Hero should keep the dynamic video with a local fallback.");
assert.match(main, /className="hero-video"[\s\S]*preload="metadata"/, "Hero video should avoid eager full-file preloading.");
assert.match(main, /project\.video[\s\S]*preload="none"/, "Below-fold project videos should not preload.");
assert.match(main, /<img[^>]+loading="lazy"[^>]+decoding="async"/, "Below-fold project images should lazy-load and decode asynchronously.");
assert.match(lightRays, /document\.visibilityState/, "WebGL rendering should stop while the page is hidden.");
assert.match(lightRays, /frameInterval/, "WebGL rendering should cap its frame rate.");
assert.doesNotMatch(portfolioMotion, /scrub\s*:/, "Scroll animation should not keep continuous scrub listeners.");

console.log("Performance integration checks passed.");

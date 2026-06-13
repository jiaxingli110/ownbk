import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [opening, openingStyles, motionHook, app, styles] = await Promise.all([
  read("src/components/OpeningOverlay.jsx"),
  read("src/components/OpeningOverlay.css"),
  read("src/hooks/usePortfolioMotion.js"),
  read("src/main.jsx"),
  read("src/index.css"),
]);

assert.match(opening, /portfolio-opening-complete/);
assert.match(opening, /sessionStorage/);
assert.match(opening, /location\.hostname/);
assert.match(opening, /canplay/);
assert.match(opening, /timeline\.play\(0\)/);
assert.match(opening, /duration: isMobile \? 1\.35 : 1\.5/);
assert.match(opening, /isMobile \? 1\.82 : 1\.86/);
assert.match(opening, /prefers-reduced-motion/);
assert.match(opening, /opening-curtain-top/);
assert.match(opening, /opening-curtain-bottom/);
assert.match(opening, /document\.body\.style\.overflow/);
assert.match(opening, /gsap\.timeline/);
assert.doesNotMatch(opening, /filter:\s*["']brightness/);
assert.match(opening, /force3D:\s*true/);
assert.match(opening, /\.hero-section/);
assert.match(opening, /clipPath:\s*["']inset\(50% 0 50% 0\)["']/);
assert.match(opening, /clipPath:\s*["']inset\(0% 0 0% 0\)["']/);
const seamFade = opening.match(/\.to\(\s*"\.opening-seam",[\s\S]*?\n\s*\)/)?.[0] ?? "";
assert.match(seamFade, /isMobile \? 0\.38 : 0\.3/);

assert.match(motionHook, /ScrollTrigger\.create/);
assert.match(motionHook, /once:\s*true/);
assert.match(motionHook, /ScrollTrigger\.config/);
assert.doesNotMatch(motionHook, /scrub\s*:/);
assert.match(motionHook, /context\.revert/);
assert.match(motionHook, /data-motion-media/);

assert.match(app, /<OpeningOverlay/);
assert.match(app, /usePortfolioMotion/);
assert.match(app, /data-motion-section/);
assert.match(app, /data-motion-title/);
assert.match(app, /data-motion-item/);
assert.match(openingStyles, /\.opening-overlay/);
assert.match(openingStyles, /will-change:\s*transform/);
assert.match(styles, /prefers-reduced-motion: reduce/);

console.log("Portfolio motion integration checks passed.");

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [splitText, opening, openingStyles, glare, app] = await Promise.all([
  read("src/components/SplitText.jsx"),
  read("src/components/OpeningOverlay.jsx"),
  read("src/components/OpeningOverlay.css"),
  read("src/components/GlareHover.jsx"),
  read("src/main.jsx"),
]);

assert.match(splitText, /GSAPSplitText/);
assert.match(splitText, /split-char/);
assert.match(splitText, /startDelay/);
assert.match(splitText, /prefers-reduced-motion/);
assert.match(app, /<SplitText/);
assert.doesNotMatch(app, /profile\.displayName\.split/);

assert.match(opening, /opening-curtain-top/);
assert.match(opening, /opening-curtain-bottom/);
assert.doesNotMatch(opening, /opening-panel/);
assert.match(openingStyles, /\.opening-seam/);
assert.match(glare, /transitionDuration = 1800/);

console.log("Hero rework checks passed.");

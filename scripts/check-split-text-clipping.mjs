import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const [component, app, styles] = await Promise.all([
  read("src/components/SplitText.jsx"),
  read("src/main.jsx"),
  read("src/index.css"),
]);

assert.match(component, /maskOverflow = true/);
assert.match(component, /overflow: maskOverflow \? "hidden" : "visible"/);
assert.match(component, /clearProps/);
assert.match(app, /maskOverflow=\{false\}/);
assert.match(styles, /\.hero-split-title\s*\{/);

console.log("SplitText clipping checks passed.");

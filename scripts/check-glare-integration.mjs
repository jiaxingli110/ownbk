import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [component, styles, app] = await Promise.all([
  read("src/components/GlareHover.jsx"),
  read("src/components/GlareHover.css"),
  read("src/main.jsx"),
]);

assert.match(component, /function GlareHover/);
assert.match(component, /export default GlareHover/);
assert.match(component, /const Component = as/);
assert.match(styles, /\.glare-hover::before/);
assert.match(styles, /pointer-events:\s*none/);
assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
assert.match(styles, /background-position:\s*-100% -100%/);
assert.match(styles, /transition:\s*background-position var\(--gh-duration\) ease/);
assert.doesNotMatch(styles, /cubic-bezier\(0\.16, 1, 0\.3, 1\)/);
assert.match(component, /transitionDuration = 1800/);

assert.match(app, /className="avatar-card"/);
assert.match(app, /className="profile-copy"/);
assert.equal((app.match(/className="project-card"/g) || []).length, 2);
assert.match(app, /className="strength-card"/);
assert.doesNotMatch(app, /<GlareHover[^>]*className=\{`hobby-photo/);

console.log("GlareHover integration checks passed.");

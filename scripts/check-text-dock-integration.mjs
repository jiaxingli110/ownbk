import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [component, styles, app] = await Promise.all([
  read("src/components/TextDock.jsx"),
  read("src/components/TextDock.css"),
  read("src/main.jsx"),
]);

assert.match(component, /useMotionValue/);
assert.match(component, /useTransform/);
assert.match(component, /useSpring/);
assert.match(component, /export default function TextDock/);
assert.match(component, /onPointerMove/);
assert.match(component, /onPointerLeave/);
assert.match(component, /aria-label/);

for (const target of ["experience", "projects", "strengths", "hobbies", "contact"]) {
  assert.match(app, new RegExp(`href:\\s*"#${target}"`));
}

assert.match(app, /<TextDock/);
assert.match(styles, /\.text-dock-item:focus-visible/);
assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);

console.log("Text Dock integration checks passed.");

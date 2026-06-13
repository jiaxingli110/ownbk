import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const [app, styles] = await Promise.all([read("src/main.jsx"), read("src/index.css")]);

assert.match(app, /className="portfolio-content"/);
assert.match(styles, /\.portfolio-content\s*\{[^}]*background:\s*#000/s);
assert.match(styles, /\.portfolio-content\s*\{[^}]*position:\s*relative/s);

console.log("Portfolio content background checks passed.");

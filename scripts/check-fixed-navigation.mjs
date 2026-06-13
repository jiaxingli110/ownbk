import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const [app, styles] = await Promise.all([read("src/main.jsx"), read("src/index.css")]);

const appBody = app.slice(app.indexOf("function App()"), app.indexOf("function Header()"));
const heroBody = app.slice(app.indexOf("function Hero()"), app.indexOf("function Experience()"));

assert.match(appBody, /<Header\s*\/>/);
assert.doesNotMatch(heroBody, /<Header\s*\/>/);
assert.match(styles, /main > :not\(\.global-light-rays\):not\(\.opening-overlay\):not\(\.site-header\)/);
assert.match(styles, /\.site-header\s*\{[^}]*position:\s*fixed[^}]*z-index:\s*50/s);

console.log("Fixed navigation layering checks passed.");

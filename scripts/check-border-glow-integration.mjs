import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const glareSource = readFileSync(new URL("../src/components/GlareHover.jsx", import.meta.url), "utf8");
const borderSource = readFileSync(new URL("../src/components/BorderGlow.jsx", import.meta.url), "utf8");
const borderCss = readFileSync(new URL("../src/components/BorderGlow.css", import.meta.url), "utf8");
const appCss = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");

assert.match(glareSource, /import BorderGlow from "\.\/BorderGlow"/);
assert.match(glareSource, /<BorderGlow \/>/);
assert.match(glareSource, /onPointerMove=\{handlePointerMove\}/);
assert.match(borderSource, /className="border-glow"/);
assert.match(borderCss, /pointer-events:\s*none/);
assert.match(borderCss, /mask(?:-image)?:/);
assert.doesNotMatch(borderCss, /border-glow[^}]*background:\s*var\(--card-bg/);
assert.doesNotMatch(borderCss, /mix-blend-mode:\s*soft-light/);
assert.match(appCss, /\.strength-card \.border-glow\s*\{\s*display:\s*none;/);

console.log("Border glow integration checks passed.");

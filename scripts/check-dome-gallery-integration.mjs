import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const mainSource = readFileSync(new URL("../src/main.jsx", import.meta.url), "utf8");
const domeSource = readFileSync(new URL("../src/components/DomeGallery.jsx", import.meta.url), "utf8");
const domeCss = readFileSync(new URL("../src/components/DomeGallery.css", import.meta.url), "utf8");

assert.match(mainSource, /import DomeGallery from "\.\/components\/DomeGallery"/);
assert.match(mainSource, /<DomeGallery\s+images=\{hobbyPhotos\}/);
assert.doesNotMatch(mainSource, /className="hobby-grid"/);
assert.doesNotMatch(mainSource, /className="hobby-page-dots"/);
assert.match(domeSource, /onPointerDown/);
const pointerDownSource = domeSource.match(/const onPointerDown = \(event\) => \{[\s\S]*?\n  \};/)?.[0] ?? "";
const pointerMoveSource = domeSource.match(/const onPointerMove = \(event\) => \{[\s\S]*?\n  \};/)?.[0] ?? "";
assert.doesNotMatch(pointerDownSource, /setPointerCapture/);
assert.match(pointerMoveSource, /setPointerCapture/);
assert.match(domeSource, /requestAnimationFrame/);
assert.match(domeSource, /onKeyDown/);
assert.match(domeSource, /aria-modal="true"/);
assert.match(domeSource, /import \{ createPortal \} from "react-dom"/);
assert.match(domeSource, /createPortal\([\s\S]*document\.body/);
assert.match(domeSource, /event\.target !== event\.currentTarget/);
assert.match(domeCss, /perspective:/);
assert.match(domeCss, /prefers-reduced-motion/);
assert.match(domeCss, /height:\s*clamp\(136px, 15vw, 205px\)/);
assert.match(domeCss, /width:\s*clamp\(147px, 16vw, 209px\)/);
assert.match(domeCss, /height:\s*112px/);
assert.match(domeCss, /width:\s*124px/);

console.log("Dome gallery integration checks passed.");

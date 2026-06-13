import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [styles, dock, dockStyles, gallery, galleryStyles] = await Promise.all([
  read("src/index.css"),
  read("src/components/TextDock.jsx"),
  read("src/components/TextDock.css"),
  read("src/components/DomeGallery.jsx"),
  read("src/components/DomeGallery.css"),
]);

assert.match(styles, /100dvh/);
assert.match(styles, /safe-area-inset-bottom/);
assert.match(styles, /padding-bottom:\s*calc\([^;]*safe-area-inset-bottom/);
assert.match(styles, /@media \(max-width:\s*620px\)/);
assert.match(styles, /\.hero-content\s*\{[^}]*flex-direction:\s*column/);
assert.match(styles, /\.hero-info-list p\s*\{[^}]*overflow-wrap:\s*anywhere/);
assert.match(styles, /\.hero-frame\s*\{[^}]*height:\s*calc\(100dvh/);
assert.match(styles, /\.project-grid[\s\S]*grid-template-columns:\s*1fr/);
assert.match(styles, /\.carousel-control[\s\S]*min-height:\s*44px/);
assert.match(styles, /\.contact-actions a[\s\S]*min-height:\s*44px/);
assert.match(dock, /pointer:\s*coarse/);
assert.match(styles, /\.site-header[\s\S]*position:\s*fixed/);
assert.match(dockStyles, /min-height:\s*44px/);
assert.match(gallery, /mobilePointer/);
assert.match(galleryStyles, /safe-area-inset-top/);
assert.match(galleryStyles, /min-height:\s*44px/);

console.log("Mobile responsive integration checks passed.");

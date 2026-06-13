import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [component, main, styles] = await Promise.all([
  readFile(new URL("../src/components/BlurText.jsx", import.meta.url), "utf8"),
  readFile(new URL("../src/main.jsx", import.meta.url), "utf8"),
  readFile(new URL("../src/index.css", import.meta.url), "utf8"),
]);

assert.match(component, /from "motion\/react"/);
assert.match(component, /prefers-reduced-motion: reduce/);
assert.match(component, /const Tag = tag/);
assert.match(component, /IntersectionObserver/);
assert.match(component, /trigger === "hover"/);
assert.match(component, /onMouseEnter/);
assert.match(main, /import BlurText from "\.\/components\/BlurText"/);
assert.match(main, /<BlurText[\s\S]*text="把想法落到系统里。"[\s\S]*animateBy="letters"[\s\S]*trigger="hover"[\s\S]*tag="h2"/);
assert.match(main, /const \[heroTitleInteractive, setHeroTitleInteractive\] = useState/);
assert.match(main, /onLetterAnimationComplete=\{\(\) => setHeroTitleInteractive\(true\)\}/);
assert.match(main, /<BlurText[\s\S]*text=\{profile\.displayName\}[\s\S]*animateBy="letters"[\s\S]*trigger="hover"[\s\S]*tag="h1"[\s\S]*className="hero-blur-title hero-split-title"/);
assert.doesNotMatch(main, /<h2 data-motion-title>把想法落到系统里。<\/h2>/);
assert.match(styles, /\.contact-blur-title/);
assert.match(styles, /\.hero-blur-title/);

console.log("BlurText contact integration checks passed.");

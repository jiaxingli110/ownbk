import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const mainSource = await readFile(new URL("../src/main.jsx", import.meta.url), "utf8");
const cssSource = await readFile(new URL("../src/index.css", import.meta.url), "utf8");

test("Hero uses versioned same-origin scene videos for desktop and mobile", () => {
  const heroVideo = mainSource.match(/<video[\s\S]*?hero-video[\s\S]*?<\/video>/)?.[0] ?? "";
  assert.match(mainSource, /hero-scene-mobile-v2\.mp4/);
  assert.match(mainSource, /hero-scene-desktop-v2\.mp4/);
  assert.doesNotMatch(heroVideo, /cloudfront\.net|hero-code-bg\.mp4/);
});

test("Hero provides an animated mobile fallback when inline autoplay is blocked", () => {
  assert.match(mainSource, /hero-scene-mobile-v2\.gif/);
  assert.match(mainSource, /onPlaying=/);
  assert.match(cssSource, /\.hero-motion-fallback/);
});

test("the final mobile layer keeps the career path in normal document flow", () => {
  const mobileLayerIndex = cssSource.lastIndexOf("/* Mobile viewport and touch overrides. Keep this layer last. */");
  const mobileLayer = cssSource.slice(mobileLayerIndex);

  assert.match(mobileLayer, /\.career-line\s*\{[\s\S]*?display:\s*grid;/);
  assert.match(mobileLayer, /\.career-point\s*\{[\s\S]*?position:\s*relative;/);
  assert.match(mobileLayer, /\.career-point\s*\{[\s\S]*?left:\s*auto;/);
});

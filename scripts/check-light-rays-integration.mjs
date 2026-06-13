import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [component, componentStyles, app, styles, packageJson] = await Promise.all([
  read("src/components/LightRays.jsx"),
  read("src/components/LightRays.css"),
  read("src/main.jsx"),
  read("src/index.css"),
  read("package.json"),
]);

assert.match(component, /from "ogl"/);
for (const primitive of ["Renderer", "Program", "Triangle", "Mesh"]) {
  assert.match(component, new RegExp(`\\b${primitive}\\b`));
}
assert.match(component, /requestAnimationFrame/);
assert.match(component, /cancelAnimationFrame/);
assert.match(component, /prefers-reduced-motion/);
assert.match(component, /visibilitychange/);
assert.match(component, /frameInterval/);
assert.match(component, /WEBGL_lose_context/);

assert.match(app, /lazy\(\(\) => import\("\.\/components\/LightRays"\)\)/);
assert.match(app, /<Suspense fallback=\{null\}>/);
assert.match(app, /className="global-light-rays"/);
assert.match(app, /raysOrigin="top-center"/);
assert.match(app, /raysColor="#d7ff78"/);

assert.match(componentStyles, /position:\s*fixed/);
assert.match(componentStyles, /pointer-events:\s*none/);
assert.match(componentStyles, /z-index:\s*0/);
assert.match(styles, /main\s*>\s*:\s*not\(\.global-light-rays\):not\(\.opening-overlay\)/);
assert.match(styles, /rgba\(0,\s*0,\s*0,\s*0\.7/);
assert.match(componentStyles, /@media \(prefers-reduced-motion: reduce\)/);

const parsedPackage = JSON.parse(packageJson);
assert.ok(parsedPackage.dependencies.ogl, "ogl dependency must be installed");

console.log("LightRays integration checks passed.");

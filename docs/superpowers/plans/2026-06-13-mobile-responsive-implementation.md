# Mobile Responsive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing portfolio comfortable and reliable on 320px-768px touch devices while preserving the full-screen Hero, five-link bottom Dock, and draggable 3D hobby gallery.

**Architecture:** Keep one React page tree and use responsive CSS for layout, safe-area handling, typography, and touch targets. Add only two interaction-level JavaScript adjustments: disable pointer-proximity Dock motion on coarse pointers and reduce DomeGallery drag sensitivity on phones. Protect the behavior with source-level integration checks, then validate four portrait viewports in a real browser.

**Tech Stack:** React 19, Vite 8, Motion, GSAP, OGL, CSS media queries, Node source-level integration checks, Browser plugin.

---

## File Map

- Modify `src/index.css`: mobile viewport sizing, bottom Dock positioning, content spacing, responsive typography, card/media layout, touch targets, and safe areas.
- Modify `src/components/TextDock.jsx`: detect coarse pointers and render a stable touch-first Dock without proximity magnification.
- Modify `src/components/TextDock.css`: mobile bottom-Dock presentation and 44px touch areas.
- Modify `src/components/DomeGallery.jsx`: use mobile drag sensitivity while retaining inertia and reduced-motion behavior.
- Modify `src/components/DomeGallery.css`: smaller mobile sphere, stage, tiles, viewer safe areas, and touch controls.
- Create `scripts/check-mobile-responsive-integration.mjs`: enforce mobile design requirements at source level.
- Modify `scripts/check-text-dock-integration.mjs`: preserve the five anchors while accepting touch-first behavior.

### Task 1: Add Mobile Responsive Contract

**Files:**
- Create: `scripts/check-mobile-responsive-integration.mjs`
- Test: `scripts/check-mobile-responsive-integration.mjs`

- [ ] **Step 1: Write the failing mobile integration check**

```js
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
assert.match(styles, /\.project-grid[\s\S]*grid-template-columns:\s*1fr/);
assert.match(styles, /\.carousel-control[\s\S]*min-height:\s*44px/);
assert.match(styles, /\.contact-actions a[\s\S]*min-height:\s*44px/);
assert.match(dock, /pointer:\s*coarse/);
assert.match(dockStyles, /position:\s*fixed/);
assert.match(dockStyles, /min-height:\s*44px/);
assert.match(gallery, /mobilePointer/);
assert.match(galleryStyles, /safe-area-inset-top/);
assert.match(galleryStyles, /min-height:\s*44px/);

console.log("Mobile responsive integration checks passed.");
```

- [ ] **Step 2: Run the new check and verify RED**

Run: `node scripts/check-mobile-responsive-integration.mjs`

Expected: FAIL on missing `100dvh`, safe-area bottom spacing, or coarse-pointer Dock handling.

- [ ] **Step 3: Commit the failing contract**

```powershell
git add scripts/check-mobile-responsive-integration.mjs
git commit -m "test: define mobile responsive contract"
```

### Task 2: Build The Touch-First Bottom Dock

**Files:**
- Modify: `src/components/TextDock.jsx`
- Modify: `src/components/TextDock.css`
- Modify: `src/index.css`
- Test: `scripts/check-mobile-responsive-integration.mjs`
- Test: `scripts/check-text-dock-integration.mjs`

- [ ] **Step 1: Add coarse-pointer detection to `TextDock.jsx`**

Add `useEffect` and `useState` imports, then keep the desktop Motion values while returning plain stable transforms for touch devices:

```jsx
import { useEffect, useRef, useState } from "react";

function useCoarsePointer() {
  const [coarsePointer, setCoarsePointer] = useState(
    () => window.matchMedia("(pointer: coarse)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return coarsePointer;
}
```

Pass `coarsePointer` into each `TextDockItem` and use stable values on touch:

```jsx
function TextDockItem({ href, label, mouseX, distance, coarsePointer }) {
  // Keep existing pointerDistance, scale, y, and marginInline hooks.
  return (
    <motion.a
      ref={itemRef}
      className="text-dock-item"
      href={href}
      style={coarsePointer ? undefined : { marginInline, scale, y }}
    >
      {label}
    </motion.a>
  );
}
```

Only update `mouseX` for fine pointers:

```jsx
const coarsePointer = useCoarsePointer();

<nav
  className="text-dock"
  aria-label={ariaLabel}
  onPointerMove={(event) => {
    if (!coarsePointer) mouseX.set(event.clientX);
  }}
  onPointerLeave={() => mouseX.set(Infinity)}
>
```

- [ ] **Step 2: Replace hidden mobile navigation with bottom Dock CSS**

In the existing `@media (max-width: 980px)` block in `src/index.css`, remove `.site-header nav { display: none; }` and turn the header into the bottom navigation container:

```css
@media (max-width: 980px) {
  .site-header {
    background: rgba(5, 5, 5, 0.9);
    border: 1px solid rgba(225, 224, 204, 0.16);
    border-radius: 18px;
    bottom: calc(10px + env(safe-area-inset-bottom));
    height: auto;
    left: 12px;
    padding: 4px;
    right: 12px;
    top: auto;
    width: auto;
  }

  .portfolio-content {
    padding-bottom: calc(92px + env(safe-area-inset-bottom));
  }
}
```

In `TextDock.css`, add the touch layout:

```css
@media (max-width: 980px), (pointer: coarse) {
  .site-header .text-dock {
    display: grid;
    gap: 2px;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    min-height: 52px;
    padding: 0;
    width: 100%;
  }

  .site-header .text-dock-item {
    align-items: center;
    font-size: clamp(10px, 2.8vw, 13px);
    justify-content: center;
    min-height: 44px;
    padding: 4px 2px;
    transform: none !important;
    will-change: auto;
  }
}
```

- [ ] **Step 3: Run Dock and mobile checks**

Run:

```powershell
node scripts/check-text-dock-integration.mjs
node scripts/check-mobile-responsive-integration.mjs
```

Expected: Dock check PASS; mobile check may still fail on Hero/gallery requirements.

- [ ] **Step 4: Commit the bottom Dock**

```powershell
git add src/components/TextDock.jsx src/components/TextDock.css src/index.css scripts/check-text-dock-integration.mjs
git commit -m "feat: add mobile bottom navigation"
```

### Task 3: Adapt The Immersive Hero And Page Layout

**Files:**
- Modify: `src/index.css`
- Test: `scripts/check-mobile-responsive-integration.mjs`

- [ ] **Step 1: Add dynamic viewport and safe-area Hero sizing**

Keep `100vh` as fallback and add `dvh` sizing:

```css
.hero-section {
  min-height: 100vh;
  min-height: 100dvh;
}

.hero-frame {
  height: calc(100vh - clamp(32px, 4vw, 48px));
  height: calc(100dvh - clamp(32px, 4vw, 48px));
}
```

Add phone-specific portrait treatment:

```css
@media (max-width: 620px) {
  .hero-section {
    min-height: 100dvh;
    padding:
      max(10px, env(safe-area-inset-top))
      10px
      10px;
  }

  .hero-frame {
    border-radius: 20px;
    height: calc(100dvh - max(20px, env(safe-area-inset-top)) - 10px);
    min-height: 560px;
  }

  .hero-video {
    object-position: 58% center;
  }

  .hero-content {
    gap: 20px;
    grid-template-columns: 1fr;
    padding: clamp(18px, 5vw, 24px);
    padding-bottom: 30px;
  }

  .hero-heading-wrap {
    grid-column: 1;
  }

  .hero-split-title {
    font-size: clamp(48px, 17vw, 76px);
    line-height: 0.86;
    white-space: normal;
    word-break: break-word;
  }

  .hero-side {
    align-self: end;
    grid-column: 1;
  }
}
```

- [ ] **Step 2: Tighten phone section and card layout**

Add mobile rules after the cinematic redesign layer so they win the cascade:

```css
@media (max-width: 620px) {
  .section {
    max-width: 100%;
    padding: 76px 16px;
  }

  .section-title {
    gap: 14px;
    padding-bottom: 16px;
  }

  .section-title h2,
  .profile-section .section-title h2,
  .projects-section .section-title h2,
  .strengths-section .section-title h2,
  .hobbies-section .section-title h2 {
    font-size: clamp(34px, 11vw, 48px);
  }

  .profile-layout,
  .project-grid,
  .strength-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .project-card,
  .avatar-card,
  .profile-copy,
  .strength-card {
    border-radius: 22px;
    min-width: 0;
  }

  .project-image {
    aspect-ratio: 4 / 3;
  }

  .contact-grid a,
  .project-info p,
  .building-row span {
    overflow-wrap: anywhere;
  }
}
```

- [ ] **Step 3: Enforce touch target sizes**

```css
@media (max-width: 620px), (pointer: coarse) {
  .carousel-control,
  .image-lightbox-close,
  .contact-actions a {
    min-height: 44px;
    min-width: 44px;
  }

  .carousel-dots button {
    min-height: 32px;
    min-width: 32px;
  }

  .image-lightbox {
    padding:
      max(16px, env(safe-area-inset-top))
      12px
      max(16px, env(safe-area-inset-bottom));
  }
}
```

- [ ] **Step 4: Run the mobile check**

Run: `node scripts/check-mobile-responsive-integration.mjs`

Expected: only gallery-specific assertions may remain failing.

- [ ] **Step 5: Commit Hero and layout adaptation**

```powershell
git add src/index.css scripts/check-mobile-responsive-integration.mjs
git commit -m "feat: adapt portfolio layout for mobile"
```

### Task 4: Tune The 3D Gallery For Touch Devices

**Files:**
- Modify: `src/components/DomeGallery.jsx`
- Modify: `src/components/DomeGallery.css`
- Test: `scripts/check-mobile-responsive-integration.mjs`
- Test: `scripts/check-dome-gallery-integration.mjs`

- [ ] **Step 1: Add mobile drag sensitivity**

Inside `DomeGallery`, define the coarse-pointer state without adding a second rendered gallery:

```jsx
const [mobilePointer, setMobilePointer] = useState(
  () => window.matchMedia("(pointer: coarse) and (max-width: 720px)").matches,
);

useEffect(() => {
  const query = window.matchMedia("(pointer: coarse) and (max-width: 720px)");
  const update = () => setMobilePointer(query.matches);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}, []);
```

Use smaller multipliers during pointer movement:

```jsx
const rotationScale = mobilePointer ? 0.11 : 0.16;
const horizontalScale = mobilePointer ? 0.13 : 0.18;
const velocityScale = mobilePointer ? 0.042 : 0.065;

rotationRef.current.x = Math.max(
  -58,
  Math.min(58, rotationRef.current.x - deltaY * rotationScale),
);
rotationRef.current.y += deltaX * horizontalScale;
velocityRef.current = {
  x: -deltaY * (mobilePointer ? 0.036 : 0.055),
  y: deltaX * velocityScale,
};
```

- [ ] **Step 2: Reduce mobile gallery geometry and protect safe areas**

Replace the current mobile gallery block with:

```css
@media (max-width: 720px) {
  .dome-gallery {
    --dome-radius: clamp(285px, 82vw, 390px);
    height: clamp(460px, 118vw, 620px);
  }

  .dome-gallery-stage {
    perspective-origin: 50% 50%;
    touch-action: pan-y pinch-zoom;
  }

  .dome-gallery-tile {
    height: clamp(92px, 27vw, 118px);
    margin-left: clamp(-62px, -14vw, -48px);
    margin-top: clamp(-55px, -13vw, -44px);
    width: clamp(104px, 30vw, 132px);
  }

  .dome-gallery-viewer {
    padding:
      max(64px, calc(20px + env(safe-area-inset-top)))
      12px
      max(20px, env(safe-area-inset-bottom));
  }

  .dome-gallery-close {
    min-height: 44px;
    min-width: 44px;
    right: max(12px, env(safe-area-inset-right));
    top: max(12px, env(safe-area-inset-top));
  }
}
```

Keep `touch-action: none` while dragging by adding an interaction class only after the drag threshold is crossed:

```jsx
event.currentTarget.classList.add("is-dragging");
```

Remove it in `onPointerUp` and `onPointerCancel`, with CSS:

```css
.dome-gallery-stage.is-dragging {
  touch-action: none;
}
```

- [ ] **Step 3: Run gallery and mobile checks**

Run:

```powershell
node scripts/check-dome-gallery-integration.mjs
node scripts/check-mobile-responsive-integration.mjs
```

Expected: both PASS.

- [ ] **Step 4: Commit gallery adaptation**

```powershell
git add src/components/DomeGallery.jsx src/components/DomeGallery.css scripts/check-mobile-responsive-integration.mjs scripts/check-dome-gallery-integration.mjs
git commit -m "feat: tune dome gallery for touch devices"
```

### Task 5: Run Full Automated Verification

**Files:**
- Verify: `scripts/check-*.mjs`
- Verify: `dist/`

- [ ] **Step 1: Run every integration check**

```powershell
$ErrorActionPreference = 'Stop'
Get-ChildItem scripts\check-*.mjs | Sort-Object Name | ForEach-Object {
  node $_.FullName
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
```

Expected: every check prints a `passed` message and exits 0.

- [ ] **Step 2: Run the production build**

Run: `npm.cmd run build`

Expected: Vite exits 0 and `Static assets copied to dist/assets.` is printed.

- [ ] **Step 3: Verify production assets**

```powershell
$required = @(
  'dist\index.html',
  'dist\assets\hero-code-bg.mp4',
  'dist\assets\avatar-jiaxing.jpg',
  'dist\assets\hobbies\hobby-01.jpg'
)
foreach ($path in $required) {
  if (-not (Test-Path $path)) { throw "Missing $path" }
}
```

Expected: command exits 0 without missing-file errors.

- [ ] **Step 4: Commit automated verification changes**

```powershell
git add scripts/check-mobile-responsive-integration.mjs src/index.css src/components/TextDock.jsx src/components/TextDock.css src/components/DomeGallery.jsx src/components/DomeGallery.css
git commit -m "test: verify mobile responsive behavior"
```

### Task 6: Validate Rendered Mobile Experience

**Files:**
- Verify rendered app only; do not commit screenshots or temporary browser artifacts.

- [ ] **Step 1: Start the local app on the configured host**

Run: `npm.cmd run dev`

Expected: Vite reports the local server as ready.

- [ ] **Step 2: Validate 360x800**

Browser flow: load app -> confirm Hero and bottom Dock -> tap `Projects` -> open a project image -> close viewer -> scroll to hobbies -> drag gallery -> open and close a hobby image.

Expected:
- no horizontal overflow;
- Hero title is readable and video fills the viewport;
- all five Dock items are visible and at least 44px tall;
- navigation lands on the target section without Dock overlap;
- project and gallery viewers fit inside safe areas;
- no relevant console errors or framework overlay.

- [ ] **Step 3: Validate 390x844 and 430x932**

Repeat page identity, blank-page, console, screenshot, navigation, media, gallery, and contact reachability checks.

Expected: same pass criteria, with no clipping or accidental horizontal page movement.

- [ ] **Step 4: Validate 768x1024**

Expected:
- bottom Dock remains usable;
- profile and project layouts are appropriately single-column where specified;
- typography does not become excessively large;
- DomeGallery remains centered and draggable.

- [ ] **Step 5: Record final QA evidence in the response**

Report Browser availability, tested URLs and viewports, pass/fail status for page identity, blank page, overlay, console, screenshots, and interactions. Place mobile screenshots together at the end of the final response and note any viewport or browser not tested.

### Task 7: Final Review And Optional Production Deploy

**Files:**
- Review: `git diff --check`
- Review: `git status --short`

- [ ] **Step 1: Review scope and whitespace**

Run:

```powershell
git diff --check
git status --short
```

Expected: no whitespace errors; mobile changes are limited to the planned files. Existing unrelated working-tree changes remain untouched.

- [ ] **Step 2: Deploy only after local QA passes**

Run:

```powershell
npx.cmd -y netlify-cli@latest deploy --prod --dir=dist --site=26a4ed4a-16dc-4198-be69-6ed1ba17f53e --message "Add mobile responsive layout"
```

Expected: Netlify returns `Deploy is live!` and the production URL `https://jiaxing-portfolio.netlify.app`.

- [ ] **Step 3: Verify the production URL at one phone viewport**

Expected: production renders the same bottom Dock, full-height Hero, project interaction, and gallery behavior as local QA with no console errors.

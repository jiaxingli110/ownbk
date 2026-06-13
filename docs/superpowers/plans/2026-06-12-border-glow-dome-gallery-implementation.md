# Border Glow and Dome Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add border-only pointer glow to all portfolio cards and replace the lifestyle collage with an interactive spherical photo gallery.

**Architecture:** Compose a decorative `BorderGlow` layer inside the existing semantic `GlareHover` root so card layout and controls remain unchanged. Encapsulate spherical layout, drag inertia, keyboard activation, and enlarged viewing in a standalone `DomeGallery` component fed by the existing `hobbyPhotos` array.

**Tech Stack:** React, CSS custom properties, Pointer Events, Vite, Node source integration checks

---

### Task 1: Border Glow Component

**Files:**
- Create: `src/components/BorderGlow.jsx`
- Create: `src/components/BorderGlow.css`
- Modify: `src/components/GlareHover.jsx`
- Test: `scripts/check-border-glow-integration.mjs`

- [ ] Write a source integration check that requires `GlareHover` to render `BorderGlow`, verifies the card root forwards pointer data, and rejects any colored interior fill layer.
- [ ] Run `node scripts/check-border-glow-integration.mjs` and confirm it fails because `BorderGlow` is absent.
- [ ] Implement a pointer-position border overlay using ivory and acid-lime edge gradients, with `pointer-events: none` and no background fill.
- [ ] Compose the overlay into every `GlareHover` instance without changing semantic elements or existing children.
- [ ] Run `node scripts/check-border-glow-integration.mjs` and confirm it passes.

### Task 2: Dome Gallery Component

**Files:**
- Create: `src/components/DomeGallery.jsx`
- Create: `src/components/DomeGallery.css`
- Modify: `src/main.jsx`
- Modify: `src/index.css`
- Test: `scripts/check-dome-gallery-integration.mjs`

- [ ] Write a source integration check that requires `Hobbies` to pass `hobbyPhotos` into `DomeGallery` and rejects the old collage pagination markup.
- [ ] Run `node scripts/check-dome-gallery-integration.mjs` and confirm it fails because the component is absent.
- [ ] Implement responsive spherical tile placement, pointer drag, inertia, keyboard tile activation, Escape-to-close, and enlarged image viewing.
- [ ] Replace the old hobbies pagination and lightbox state with one `DomeGallery` instance.
- [ ] Replace obsolete collage CSS with a stable responsive dome viewport and reduced-motion/mobile rules.
- [ ] Run `node scripts/check-dome-gallery-integration.mjs` and confirm it passes.

### Task 3: Regression Verification

**Files:**
- Verify: `scripts/*.mjs`
- Verify: `src/**/*`

- [ ] Run every existing `scripts/check-*.mjs` integration check.
- [ ] Run `npm.cmd run build` and require a successful production bundle.
- [ ] Run `git diff --check` on the changed implementation files.
- [ ] Request `http://127.0.0.1:5173/` and require HTTP 200.
- [ ] Inspect the local page in the in-app browser when browser automation is available.

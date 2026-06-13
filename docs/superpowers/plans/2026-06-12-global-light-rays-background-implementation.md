# Global Light Rays Background Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a fixed React Bits LightRays WebGL background behind the complete portfolio.

**Architecture:** A self-contained `LightRays` component owns OGL setup, animation, responsive resizing, pointer influence, visibility pausing, reduced-motion behavior, and cleanup. `App` renders one decorative fixed layer before the existing content, while CSS establishes a predictable background/content stacking model and translucent sections.

**Tech Stack:** React, OGL, WebGL shaders, CSS, Node source integration checks, Vite

---

### Task 1: Specify the global background integration

**Files:**
- Create: `scripts/check-light-rays-integration.mjs`

- [ ] Assert that the component imports OGL and creates `Renderer`, `Program`, `Triangle`, and `Mesh` instances.
- [ ] Assert that the app renders one configured global `LightRays` layer.
- [ ] Assert that CSS fixes the layer to the viewport, disables pointer events, places content above it, and includes reduced-motion behavior.
- [ ] Run `node scripts/check-light-rays-integration.mjs` and confirm failure because the component does not exist.

### Task 2: Add OGL and implement LightRays

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `src/components/LightRays.jsx`
- Create: `src/components/LightRays.css`

- [ ] Install `ogl` with the existing npm toolchain.
- [ ] Implement shader rendering, responsive sizing, visibility pausing, pointer smoothing, WebGL failure fallback, and cleanup.
- [ ] Disable active motion and pointer response when `prefers-reduced-motion` matches.

### Task 3: Wire the global layer and expose it through sections

**Files:**
- Modify: `src/main.jsx`
- Modify: `src/index.css`
- Modify: `.gitignore`

- [ ] Render the background once at the top of `App` with top-center warm green-white rays.
- [ ] Establish the fixed background and foreground stacking contexts.
- [ ] Change opaque section backgrounds to controlled translucent gradients without reducing text contrast.
- [ ] Add explicit `.gitignore` exceptions for the new component files.

### Task 4: Verify

**Files:**
- Verify: `scripts/check-light-rays-integration.mjs`
- Verify: production bundle

- [ ] Run `node scripts/check-light-rays-integration.mjs` and confirm all assertions pass.
- [ ] Run `npm.cmd run build` and confirm Vite exits successfully.
- [ ] Inspect the scoped Git status and diff to confirm all required files are tracked and no unrelated files were changed.

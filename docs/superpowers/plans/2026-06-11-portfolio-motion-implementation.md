# Portfolio Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the approved System Panels opening and one-time editorial scroll animation system across the portfolio.

**Architecture:** `OpeningOverlay` owns first-session playback, scroll locking, responsive panel count, and hero reveal. `usePortfolioMotion` scopes GSAP and ScrollTrigger setup to the app root, animates consistent data-attribute targets, applies desktop-only subtle media parallax, and cleans up on unmount.

**Tech Stack:** React 19, GSAP, `@gsap/react`, ScrollTrigger, CSS transforms and clip paths, Vite 8

---

### Task 1: Add motion dependencies and integration checks

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `scripts/check-motion-integration.mjs`

- [ ] Write a source-level check for the opening component, motion hook, session key, reduced-motion handling, GSAP cleanup, ScrollTrigger `once`, and required data attributes.
- [ ] Run `node scripts/check-motion-integration.mjs` and verify it fails because the motion modules do not exist.
- [ ] Install `gsap` and `@gsap/react`.

### Task 2: Build the opening sequence

**Files:**
- Create: `src/components/OpeningOverlay.jsx`
- Create: `src/components/OpeningOverlay.css`
- Modify: `src/main.jsx`

- [ ] Detect reduced motion and `sessionStorage` safely before deciding whether to render the overlay.
- [ ] Render four desktop panels or two mobile panels, a status label, and a scan line as decorative content.
- [ ] Build a 2.8-3.4 second GSAP timeline that lifts panels, resolves the hero title, then reveals supporting copy and navigation.
- [ ] Unlock scrolling, store completion, and unmount the overlay after playback.

### Task 3: Build one-time section motion

**Files:**
- Create: `src/hooks/usePortfolioMotion.js`
- Modify: `src/main.jsx`
- Modify: `src/index.css`

- [ ] Add consistent `data-motion-*` attributes to section titles, stagger containers, cards, rows, and media.
- [ ] Animate titles first, then labels and card groups with `once: true` ScrollTriggers.
- [ ] Reveal project and hobby media with clip paths and small counter-motion.
- [ ] Add desktop-only transform parallax and disable it on mobile or reduced-motion settings.
- [ ] Remove the legacy CSS hero entrance animations so GSAP is the single animation owner while keeping final CSS states visible.

### Task 4: Verify behavior and performance boundaries

**Files:**
- Verify: `src/components/OpeningOverlay.jsx`
- Verify: `src/hooks/usePortfolioMotion.js`
- Verify: `src/main.jsx`
- Verify: `src/index.css`

- [ ] Run `node scripts/check-motion-integration.mjs` and expect PASS.
- [ ] Run `node scripts/check-glare-integration.mjs` and expect PASS.
- [ ] Run `npm.cmd run build` and expect Vite exit code 0.
- [ ] Verify `http://127.0.0.1:5173/` responds with status 200.
- [ ] Review the diff for cleanup, reduced-motion fallback, preserved controls, and no hobby glare integration.

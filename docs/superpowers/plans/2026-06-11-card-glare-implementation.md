# Card Glare Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a restrained reusable hover glare to the avatar, profile, project, and strength cards without changing their layout or interactions.

**Architecture:** A focused `GlareHover` component owns the decorative pseudo-element and CSS custom properties. Existing semantic card elements receive a shared `glare-hover` class and variables through a small helper so no wrapper changes grid sizing or button hit areas.

**Tech Stack:** React 19, CSS custom properties and pseudo-elements, Vite 8

---

### Task 1: Define the glare component contract

**Files:**
- Create: `src/components/GlareHover.jsx`
- Create: `src/components/GlareHover.css`
- Create: `scripts/check-glare-integration.mjs`

- [ ] **Step 1: Write the failing integration check**

Create a Node script that asserts the component files exist, the component exports `GlareHover`, pointer events are disabled on the glare layer, reduced-motion is handled, and the four intended card surfaces use the effect while hobby photos do not.

- [ ] **Step 2: Run the check and verify it fails**

Run: `node scripts/check-glare-integration.mjs`

Expected: FAIL because `src/components/GlareHover.jsx` and `src/components/GlareHover.css` do not exist.

- [ ] **Step 3: Implement the reusable component**

Add a component that converts hex glare colors to RGBA, exposes the React Bits props, and can render a configurable semantic element through an `as` prop. Add CSS for the sweep, content stacking, replay behavior, and reduced-motion fallback.

- [ ] **Step 4: Run the check and verify the component contract passes**

Run: `node scripts/check-glare-integration.mjs`

Expected: the component-level assertions pass while integration assertions still fail until Task 2.

### Task 2: Apply glare to the selected cards

**Files:**
- Modify: `src/main.jsx`

- [ ] **Step 1: Import `GlareHover` and replace only the selected card roots**

Render `GlareHover` as `div` for `.avatar-card` and `.profile-copy`, and as `article` for `.project-card` and `.strength-card`. Use `glareOpacity={0.14}`, `glareAngle={-30}`, `glareSize={280}`, and `transitionDuration={900}`.

- [ ] **Step 2: Keep hobby photos and interactive project media unchanged**

Do not add glare classes to `.hobby-photo`, carousel controls, lightbox content, or video elements. The pseudo-element must have `pointer-events: none` and a lower stack level than card content.

- [ ] **Step 3: Run the integration check**

Run: `node scripts/check-glare-integration.mjs`

Expected: PASS with all four selected card surfaces detected and hobby photos excluded.

### Task 3: Verify production behavior

**Files:**
- Verify: `src/main.jsx`
- Verify: `src/components/GlareHover.jsx`
- Verify: `src/components/GlareHover.css`

- [ ] **Step 1: Build the app**

Run: `npm.cmd run build`

Expected: Vite completes with exit code 0.

- [ ] **Step 2: Verify the running development URL responds**

Run: `(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5173/).StatusCode`

Expected: `200`.

- [ ] **Step 3: Review the final diff**

Run: `git diff -- src/main.jsx src/components/GlareHover.jsx src/components/GlareHover.css scripts/check-glare-integration.mjs`

Expected: only glare integration changes; existing card content and hobby gallery markup remain intact.

# Hero Shiny Title Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Preserve the existing SplitText entrance for `jiaxing.che`, then reveal a continuously sweeping ShinyText overlay.

**Architecture:** The Hero heading remains a single positioned container with the accessible SplitText `h1` as its layout source. A decorative ShinyText layer is positioned over it, inherits the title typography, fades in after the character entrance, and relies on the component's existing reduced-motion handling.

**Tech Stack:** React, CSS, Motion, Node.js source-level integration checks, Vite

---

### Task 1: Define the Hero shiny-title contract

**Files:**
- Create: `scripts/check-hero-shiny-title-integration.mjs`
- Test: `scripts/check-hero-shiny-title-integration.mjs`

- [ ] **Step 1: Write the failing integration check**

Create a Node script that reads `src/main.jsx` and `src/index.css`, then asserts that the Hero contains `hero-shiny-title`, renders `ShinyText` with `profile.displayName`, uses `speed={3.2}`, `delay={1}`, `direction="right"`, and `aria-hidden="true"`, and defines overlay, reveal animation, and reduced-motion CSS.

- [ ] **Step 2: Run the check to verify it fails**

Run: `node scripts/check-hero-shiny-title-integration.mjs`

Expected: FAIL because the Hero does not yet render the shiny overlay.

- [ ] **Step 3: Commit the failing check with the implementation task**

Keep the failing check uncommitted until Task 2 is green so the repository is not left in a deliberately failing state.

### Task 2: Add the layered shiny Hero title

**Files:**
- Modify: `src/main.jsx:200`
- Modify: `src/index.css:200`
- Test: `scripts/check-hero-shiny-title-integration.mjs`

- [ ] **Step 1: Add the decorative ShinyText layer**

Wrap the current SplitText and a new `ShinyText` instance in a positioned title stage. Configure the overlay with `text={profile.displayName}`, `speed={3.2}`, `delay={1}`, a silver-gray base, white shine, right-to-left visual travel, and `aria-hidden="true"` on its wrapper.

- [ ] **Step 2: Add alignment and reveal styles**

Make the title stage shrink-wrap its content, position the shiny layer over the SplitText layer, inherit the existing `h1` typography, and fade the overlay in after the SplitText entrance completes. Keep the current no-wrap and overflow behavior.

- [ ] **Step 3: Add reduced-motion styling**

Inside the existing reduced-motion media query, disable the overlay reveal animation and show the static ShinyText layer immediately. The component itself supplies a static color when reduced motion is preferred.

- [ ] **Step 4: Run the integration check**

Run: `node scripts/check-hero-shiny-title-integration.mjs`

Expected: PASS with a message confirming the Hero shiny-title integration.

- [ ] **Step 5: Run the production build**

Run: `npm run build`

Expected: Vite exits with code 0 and emits the production bundle.

### Task 3: Verify the rendered Hero

**Files:**
- Verify: `src/main.jsx`
- Verify: `src/index.css`

- [ ] **Step 1: Start the local Vite server**

Run the existing `npm run dev` script and keep the process active for browser inspection.

- [ ] **Step 2: Inspect desktop rendering**

Open the local app in the in-app browser. Confirm the SplitText title appears first, the shiny overlay aligns exactly after reveal, the sweep is visible over the video, and the title remains one line.

- [ ] **Step 3: Inspect mobile rendering**

Resize to a mobile viewport and confirm the two layers remain aligned without clipping or horizontal overflow.

- [ ] **Step 4: Review the final diff**

Run: `git diff --check`

Expected: no whitespace errors. Review `git diff -- src/main.jsx src/index.css scripts/check-hero-shiny-title-integration.mjs` and confirm no unrelated changes were introduced.

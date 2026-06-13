# Contact BlurText Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Animate the contact title `把想法落到系统里。` character by character with the React Bits BlurText effect.

**Architecture:** Add a reusable Motion-based component that owns intersection and reduced-motion behavior. Integrate it only in `Contact`, remove the competing GSAP title marker, and retain the existing contact heading styles through an `h2` tag.

**Tech Stack:** React, Motion, CSS, Node source-level integration checks, Vite

---

### Task 1: Add the failing integration check

**Files:**
- Create: `scripts/check-blur-text-integration.mjs`

- [ ] **Step 1: Write a source-level test that requires the component, semantic heading, letter animation, reduced-motion handling, and non-GSAP integration**
- [ ] **Step 2: Run `node scripts/check-blur-text-integration.mjs` and verify it fails because `src/components/BlurText.jsx` does not exist**

### Task 2: Implement BlurText and contact integration

**Files:**
- Create: `src/components/BlurText.jsx`
- Modify: `src/main.jsx:1-10,515-521`
- Modify: `src/index.css:777-783,1387-1393`

- [ ] **Step 1: Add the supplied keyframe builder and Motion span animation with configurable semantic `tag`**
- [ ] **Step 2: Detect `prefers-reduced-motion` and render the final state immediately when requested**
- [ ] **Step 3: Import `BlurText` and replace the contact `h2`, using `tag="h2"`, `animateBy="letters"`, `direction="bottom"`, and `delay={90}`**
- [ ] **Step 4: Remove `data-motion-title` from the contact heading and add centered wrapping styles through `.contact-blur-title`**
- [ ] **Step 5: Run `node scripts/check-blur-text-integration.mjs` and verify it passes**

### Task 3: Verify the application

**Files:**
- Verify: `src/components/BlurText.jsx`
- Verify: `src/main.jsx`
- Verify: `src/index.css`

- [ ] **Step 1: Run `npm run build` and verify Vite exits successfully**
- [ ] **Step 2: Run `git diff --check` and verify no whitespace errors are reported**
- [ ] **Step 3: Inspect the final diff to confirm no unrelated user changes were altered**

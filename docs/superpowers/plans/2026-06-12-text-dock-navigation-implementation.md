# Text Dock Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a five-item pure-text proximity-magnifying Dock to the fixed portfolio header.

**Architecture:** A reusable `TextDock` component receives native anchor items and derives each item's scale, lift, and emphasis from the horizontal pointer position using Motion values and springs. Header content remains declarative, and CSS preserves the existing visual system, responsive behavior, keyboard states, and reduced-motion behavior.

**Tech Stack:** React, Motion, CSS, Node source-level integration checks, Vite

---

### Task 1: Specify the Dock integration

**Files:**
- Create: `scripts/check-text-dock-integration.mjs`

- [ ] Write assertions for the component export, Motion primitives, five anchor targets, focus states, and reduced-motion CSS.
- [ ] Run `node scripts/check-text-dock-integration.mjs` and confirm it fails because `TextDock.jsx` does not exist.

### Task 2: Implement the text Dock

**Files:**
- Create: `src/components/TextDock.jsx`
- Create: `src/components/TextDock.css`
- Modify: `src/main.jsx`
- Modify: `src/index.css`

- [ ] Implement one spring-animated anchor item per navigation target.
- [ ] Track horizontal pointer position at the navigation container and reset it on pointer leave.
- [ ] Wire Experience, Projects, Strengths, Hobbies, and Contact into `Header`.
- [ ] Replace conflicting legacy navigation spacing and hover rules with component-owned styles.
- [ ] Add keyboard focus and reduced-motion behavior.

### Task 3: Verify the result

**Files:**
- Verify: `scripts/check-text-dock-integration.mjs`
- Verify: project build

- [ ] Run `node scripts/check-text-dock-integration.mjs` and confirm all assertions pass.
- [ ] Run `npm run build` and confirm Vite exits successfully.
- [ ] Inspect the final diff for unrelated changes and accidental content edits.

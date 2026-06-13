# Dome Gallery Density Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce visible gaps between DomeGallery photos by increasing tile dimensions without changing spherical placement.

**Architecture:** Keep the golden-angle coordinates and dome radius untouched. Change only desktop and mobile tile dimensions in the component stylesheet, with the existing source integration check locking those values.

**Tech Stack:** CSS, Node source integration checks, Vite

---

### Task 1: Increase DomeGallery tile density

**Files:**
- Modify: `scripts/check-dome-gallery-integration.mjs`
- Modify: `src/components/DomeGallery.css`

- [ ] **Step 1:** Assert desktop tile dimensions use `clamp(136px, 15vw, 205px)` height and `clamp(147px, 16vw, 209px)` width, and mobile dimensions use `124px` height and `137px` width.
- [ ] **Step 2:** Run `node scripts/check-dome-gallery-integration.mjs` and confirm the old dimensions fail.
- [ ] **Step 3:** Apply the asserted dimensions and center offsets while preserving radius and placement transforms.
- [ ] **Step 4:** Run the integration check and `npm.cmd run build` successfully.

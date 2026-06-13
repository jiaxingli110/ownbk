# Text Dock Navigation Design

## Goal

Convert the five existing header links into a pure-text Dock interaction inspired by React Bits while preserving the current fixed black navigation bar and section anchors.

## Interaction

- The item nearest the pointer grows and lifts with a spring animation.
- Neighboring items receive a smaller proximity response so movement feels continuous across the row.
- Hovered and keyboard-focused text becomes brighter and gains a subtle green accent glow.
- Links remain native anchors for Experience, Projects, Strengths, Hobbies, and Contact.
- Reduced-motion users receive the same navigation without magnification or lift.

## Structure

Create a focused `TextDock` component and stylesheet under `src/components`. `Header` owns the five labels and targets, while `TextDock` owns pointer distance calculation and presentation. The existing mobile breakpoint continues to hide the navigation.

## Verification

Add a source-level integration check for all five anchors, Motion primitives, focus handling, and reduced-motion styling. Run that check and the production build.

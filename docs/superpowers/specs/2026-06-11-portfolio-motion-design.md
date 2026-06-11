# Portfolio Motion Design

## Objective

Transform the existing portfolio into a high-end creative-agency experience with a complete opening sequence, large editorial section entrances, staggered card reveals, image masks, and restrained parallax. Motion should feel deliberate, slow, and cinematic without bounce effects or unnecessary continuous work.

## Selected Direction

The opening uses the approved **System Panels** direction:

- Four vertical dark panels cover the desktop viewport.
- Panels leave upward with short staggered delays.
- A thin fluorescent scan line travels through the composition.
- `jiaxing.che` begins blurred, horizontally compressed, and offset to the left.
- The title resolves to its final proportions while the hero media is revealed.
- Supporting hero text and navigation arrive after the title, not simultaneously.

On mobile, the same visual language uses two panels, shorter travel distances, and a shorter total duration.

## Technology

Use GSAP timelines with ScrollTrigger. React animation setup must be scoped and cleaned up when components unmount. ScrollTrigger is suitable because it supports one-time viewport triggers, responsive media-query setups, and optimized scroll updates.

Dependencies:

- `gsap`
- `@gsap/react`

No smooth-scroll replacement or scroll-jacking library will be introduced.

## Opening Sequence

Desktop duration target: 2.8 to 3.4 seconds.

Sequence:

1. Lock document scrolling while the opening overlay is active.
2. Show four full-height panels and a restrained system-status label.
3. Move the scan line through the viewport.
4. Lift panels upward with approximately 80 to 120 milliseconds of stagger.
5. Reveal the hero media beneath the panels.
6. Resolve the main title from blur, left offset, and `scaleX` compression.
7. Reveal the hero kicker, information list, and navigation in sequence.
8. Remove the opening overlay and restore scrolling.

Playback rules:

- Store completion in `sessionStorage`.
- Play the full opening only once per browser tab session.
- On later refreshes in the same session, render the hero in its final state immediately.
- If storage access fails, the page must still load and play without crashing.

## Scroll Animation System

Each major section plays once per page load using ScrollTrigger `once: true`.

Section sequence:

1. Section number and title enter first from a large vertical offset.
2. The title is revealed through an overflow mask and begins slightly compressed horizontally.
3. Supporting labels and divider lines follow.
4. Cards or timeline rows enter with 120 to 180 milliseconds of stagger.
5. Media reveals through a clipping mask while the image moves a small distance in the opposite direction.

Animation targets include:

- Personal experience heading, profile card, statistics, career path, and timeline rows.
- Traditional programming and Vibe Coding group labels and project cards.
- Personal-strength cards.
- Hobby gallery heading and photo collage.
- Contact heading and contact links.

Animations must not replay when users scroll away and return.

## Media Motion

Project and hobby media use two layers:

- The container performs a `clip-path` or overflow-mask reveal.
- The media element moves approximately 4 to 8 percent in the opposite direction and settles at rest.

Parallax must remain subtle. It may be scrubbed only while the media is near the viewport and should animate transforms only. Video playback controls, carousel controls, lightboxes, and gallery pagination remain directly interactive.

## Timing And Easing

Preferred easing:

- `expo.out` for large title resolution.
- `power4.out` for panel and card entrances.
- `power2.inOut` for scan lines and masked media transitions.

Avoid:

- Elastic or bounce easing.
- Rapid repeated scale pulses.
- Large rotations.
- Continuous animations that run while off-screen.

Typical durations:

- Section title: 1.2 to 1.6 seconds.
- Card reveal: 0.85 to 1.15 seconds.
- Media reveal: 1.1 to 1.5 seconds.
- Small labels and dividers: 0.6 to 0.9 seconds.

## Responsive Behavior

Desktop:

- Four opening panels.
- Full title displacement and compression.
- Complete card stagger and subtle media parallax.

Mobile:

- Two opening panels.
- Opening duration reduced by approximately 25 percent.
- Smaller offsets and shorter staggers.
- Disable scrubbed parallax when it risks frame drops; retain the one-time reveal.
- Preserve all controls and readable content without waiting for animation completion.

## Accessibility

Respect `prefers-reduced-motion: reduce`:

- Skip the opening sequence.
- Render all content in its final state immediately.
- Replace large scroll entrances with a short opacity transition or no animation.
- Disable scrubbed parallax.

Animations must never hide content from keyboard or screen-reader users. Opening panels are decorative and must be excluded from the accessibility tree.

## Performance Rules

- Prefer `transform`, `opacity`, and controlled `clip-path` animation.
- Avoid layout-changing animation of width, height, top, or left.
- Scope GSAP selectors to component roots.
- Kill timelines and ScrollTriggers during cleanup.
- Use `will-change` only during active animation, not permanently across every card.
- Do not create one scroll listener per element.
- Refresh ScrollTrigger after fonts and media-dependent layout settle.
- Keep mobile animation simpler than desktop animation.

## Component Boundaries

- `OpeningOverlay`: owns first-session detection, scroll lock, panels, scan line, and opening timeline.
- `usePortfolioMotion`: owns shared GSAP setup, responsive match-media behavior, and cleanup.
- Section markup exposes consistent data attributes for titles, cards, media masks, and stagger groups.
- Existing carousel, video, lightbox, and photo-pagination state remains independent of animation state.

## Failure Handling

- If JavaScript animation initialization fails, CSS final states remain visible.
- If `sessionStorage` is unavailable, opening playback falls back safely without blocking the page.
- If reduced motion is requested, no hidden pre-animation states may remain.

## Verification

Verify at desktop and mobile sizes:

- Opening plays once in a fresh session and is skipped after refresh.
- Mobile opening uses two panels and remains smooth.
- Each section title and card group animates once.
- Carousel, video, gallery pagination, and image lightbox controls still work.
- No content remains invisible after fast scrolling.
- No relevant console warnings or errors occur.
- Reduced-motion mode displays all content immediately.
- Build succeeds and the first viewport remains responsive during the opening.

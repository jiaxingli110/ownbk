# Mobile Responsive Design

## Goal

Adapt the portfolio for comfortable mobile browsing without reducing the desktop experience. Mobile should preserve the immersive full-screen Hero video, expose all five navigation targets through a bottom Dock, and retain the interactive 3D hobby gallery.

## Supported Viewports

- Phones: 360px, 390px, and 430px wide in portrait orientation.
- Tablets: 768px wide in portrait orientation.
- Desktop behavior above the existing tablet breakpoint remains unchanged.
- The layout must remain usable at the existing 320px minimum width.

## Navigation

- Replace the currently hidden mobile navigation with a fixed bottom Dock.
- Keep the five existing anchors: Experience, Projects, Strengths, Hobbies, and Contact.
- Each navigation target must provide at least a 44px touch area.
- The Dock must account for `env(safe-area-inset-bottom)` and avoid covering page content.
- Mobile navigation uses a restrained active, focus, and pressed treatment; pointer-proximity magnification remains a desktop interaction.
- Add enough bottom page spacing that the final contact controls remain reachable above the Dock.

## Hero

- Keep the Hero immersive at one mobile viewport using `100dvh`, with an appropriate `100vh` fallback.
- Preserve autoplay, muted, looping video behavior and the local fallback source.
- Adjust `object-position` for portrait screens so the meaningful video area remains visible.
- Scale the title and supporting copy fluidly to avoid clipping at 320px through 430px.
- Respect top and side safe-area insets while keeping the opening animation visually aligned.
- Avoid horizontal scrolling and ensure the Hero content remains readable when browser chrome changes viewport height.

## Content Layout

- Use a single-column flow for profile, projects, strengths, career entries, and contact details on phones and tablets where needed.
- Reduce section padding and oversized typography while preserving the existing editorial hierarchy.
- Keep project media at a stable responsive aspect ratio.
- Ensure carousel controls, lightbox close controls, and contact actions provide at least 44px touch targets.
- Long email addresses, URLs, technology labels, and Chinese copy must wrap without overflowing.
- Videos and images must remain within their cards and never cause horizontal page overflow.

## 3D Hobby Gallery

- Retain the 3D draggable sphere on mobile.
- Reduce sphere radius, tile dimensions, and stage height for portrait screens.
- Keep direct touch dragging with inertia, but tune movement so short finger gestures remain controllable.
- Prevent gallery dragging from causing accidental page scrolling only while interacting with the stage.
- Keep lazy image loading and asynchronous decoding.
- The enlarged-photo viewer must respect mobile safe areas and expose an accessible 44px or larger close control.
- Reduced-motion behavior remains static and avoids inertia.

## Performance And Motion

- Preserve the existing mobile WebGL limits and hidden-tab pause behavior.
- Do not add continuous scroll listeners or GSAP scrub animations.
- Keep entrance animations one-shot and honor `prefers-reduced-motion`.
- Avoid mounting duplicate desktop and mobile page trees.
- Use CSS responsive layout for most changes; add JavaScript only where interaction behavior genuinely differs.

## Accessibility

- Native anchor navigation and semantic section IDs remain intact.
- Keyboard focus remains visible for Dock links and gallery controls.
- Touch controls meet the 44px minimum target.
- Content must remain readable at browser text zoom and must not rely on hover.
- Bottom navigation and modal controls must account for device safe areas.

## Verification

- Add or update source-level integration checks for the mobile Dock, dynamic viewport units, safe-area handling, touch target sizing, single-column layouts, and mobile gallery constraints.
- Run all existing integration checks and the production build.
- Validate the rendered page at 360x800, 390x844, 430x932, and 768x1024.
- At each viewport, verify page identity, no blank screen or framework overlay, no relevant console errors, no horizontal overflow, visible navigation, readable Hero text, usable project controls, draggable gallery, accessible lightboxes, and reachable contact actions.
- Verify at least one navigation jump, one project media interaction, and one gallery drag or image-open interaction.

## Non-Goals

- No separate mobile application or duplicate mobile page.
- No redesign of desktop content, colors, typography identity, or project data.
- No replacement of the 3D gallery with a flat carousel.
- No new framework, component library, or animation dependency.

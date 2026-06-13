# Global Light Rays Background Design

## Goal

Use React Bits LightRays as a fixed, viewport-sized background across the portfolio while preserving text readability, the hero video, navigation, and existing interactions.

## Visual Treatment

- Place the WebGL layer behind all page content and keep it fixed while the document scrolls.
- Use a muted warm green-white color that matches the existing `#c8ff3d` accent without overpowering the beige typography.
- Emit rays from the top center with slow motion, broad spread, subtle distortion, and low mouse influence.
- Keep the hero video as the dominant first-screen background; the global rays remain a restrained ambient layer there.
- Make opaque section backgrounds translucent where necessary so the rays remain visible through the page.

## Resilience and Accessibility

- The existing black radial body background remains the visual fallback if WebGL initialization fails.
- The component cleans up animation frames, resize listeners, mouse listeners, and its WebGL context.
- When reduced motion is requested, mouse following, distortion, and animation speed are disabled.
- The background never captures pointer events and remains hidden from assistive technology.

## Verification

Add a source integration check for the OGL renderer, fixed background wiring, configured props, cleanup, fallback styling, and reduced-motion handling. Verify with the production build.

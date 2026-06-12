# Contact BlurText Design

## Goal

Apply the React Bits `BlurText` effect to the contact-section title `把想法落到系统里。` while preserving its current typography, centered layout, responsive wrapping, and surrounding contact actions.

## Component

Add a focused `BlurText` component under `src/components` using the supplied JavaScript and CSS variant. The existing `motion` dependency provides the animation primitives, so no dependency change is required.

The component keeps the supplied public props and renders the contact title as an `h2` through a configurable semantic tag. This avoids nesting a paragraph inside the existing heading and preserves the page heading structure.

## Motion

- Animate by Chinese characters with `animateBy="letters"`.
- Reveal characters from below with blur, opacity, and vertical offset transitions.
- Use an approximately 90 ms delay between characters and the supplied 0.35 second step duration.
- Trigger once when the contact title enters the viewport.
- Remove `data-motion-title` from this title so GSAP and Motion do not animate the same element.
- Users who prefer reduced motion see the complete static title immediately.

## Styling

Reuse the current `.contact-section h2` typography and dimensions. Add a contact-specific class only for flex wrapping and centered alignment so the existing desktop and mobile line breaks remain responsive.

## Verification

- Confirm the title is rendered through `BlurText` with the exact existing text.
- Confirm characters reveal individually when the contact section enters view.
- Confirm the title remains centered and wraps cleanly at desktop and mobile widths.
- Confirm reduced-motion mode shows the title without entrance animation.
- Run a focused source integration check and the production build.

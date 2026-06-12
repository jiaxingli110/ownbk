# Hero Shiny Title Design

## Goal

Apply the existing React Bits-inspired `ShinyText` effect to the Hero title `jiaxing.che` without removing its current SplitText entrance animation.

## Composition

Keep `SplitText` as the semantic title and entrance layer. Add a matching `ShinyText` overlay in the same heading container. The overlay uses the same typography and dimensions so the two layers remain visually aligned at every supported viewport.

## Motion

- SplitText performs the current character entrance first.
- The shiny overlay fades in after the entrance completes.
- A white highlight travels across a silver-gray base from right to left.
- Each sweep lasts about 3.2 seconds, followed by about 1 second of rest.
- The effect loops without reacting to pointer hover.
- Reduced-motion users see a static title with no sweep.

## Accessibility

The SplitText layer remains the accessible `h1`. The decorative shiny overlay is hidden from assistive technology so `jiaxing.che` is announced only once.

## Responsive Behavior

The title remains on one line using the existing responsive type scale. Both layers share the same positioning, line height, letter spacing, and padding to avoid drift or clipping on desktop and mobile.

## Verification

- Confirm the SplitText entrance still runs before the shine appears.
- Confirm the shine is clearly visible against the Hero video and shade.
- Confirm both title layers stay aligned at desktop and mobile widths.
- Confirm reduced-motion mode disables the animated sweep.
- Run the production build and inspect the rendered Hero in the browser.

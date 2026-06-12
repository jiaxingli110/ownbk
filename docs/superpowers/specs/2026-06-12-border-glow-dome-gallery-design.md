# Border Glow and Dome Gallery Design

## Goal

Add a restrained pointer-responsive glow to every portfolio card border and replace the lifestyle photo mosaic with an interactive spherical gallery.

## Visual Direction

- Preserve the portfolio's black card surfaces and ivory typography.
- Keep glow color concentrated on the one-pixel card edge and the immediate outer halo.
- Use a restrained ivory and acid-lime palette instead of a multicolor mesh.
- Retain the existing slow `GlareHover` sweep inside cards; the two effects must remain visually distinct.
- Keep the hobbies section black so the gallery feels integrated with the rest of the portfolio.

## Border Glow

`BorderGlow` will be a border-only overlay rather than a second card wrapper. It will be composed into `GlareHover`, allowing avatar, profile, project, and strength cards to keep their existing semantic elements and layout.

The overlay will:

- Track pointer position relative to the card.
- Increase edge illumination only when the pointer approaches a card boundary.
- Never add a colored fill over card content.
- Ignore pointer events so links, carousel controls, and media remain usable.
- Disable pointer tracking and animated glow for reduced-motion users and touch-only devices.

## Dome Gallery

The current paginated collage will be replaced by `DomeGallery`, using all existing `hobbyPhotos` as its image source.

The gallery will:

- Render inside a stable responsive viewport with a black transparent background.
- Support pointer drag and inertial rotation.
- Open the selected photo in the component's enlarged viewer.
- Use meaningful Chinese alt text based on photo order.
- Preserve keyboard access for each image tile and Escape-to-close behavior.
- Reduce radius and viewer padding on narrow screens so the sphere remains framed.
- Disable inertia and expensive blur when reduced motion is requested.

The old collage pagination controls and duplicated lightbox state will be removed from the hobbies section after the dome viewer replaces them.

## Testing

- Add source-level integration checks asserting that every existing card type receives border glow through `GlareHover`.
- Assert that the glow stylesheet contains no colored card-fill layer.
- Assert that `Hobbies` renders `DomeGallery` with `hobbyPhotos`.
- Run the complete existing integration script set and the Vite production build.
- Verify the local page responds successfully; browser visual verification will be attempted if the in-app browser automation is available.


# Dome Gallery Density Design

## Goal

Reduce the visible space between DomeGallery photos without changing the sphere size, tile distribution, drag behavior, or viewer interaction.

## Approach

Increase desktop tile width and height by approximately 15 percent while keeping the existing spherical radius and golden-angle placement. Increase mobile tiles by a smaller matching amount so the gallery remains framed on narrow screens. Preserve the current image inset, hover lift, borders, and responsive container height.

## Verification

- Confirm the tile dimensions are larger at desktop and mobile breakpoints.
- Confirm spherical placement and interaction code are unchanged.
- Run the DomeGallery integration check and production build.

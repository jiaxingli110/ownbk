# Card Glare Design

## Scope

Add a restrained React Bits-style glare sweep to the portfolio's avatar card, profile copy card, every project card, and every strength card. Hobby photos and other page surfaces are excluded.

## Behavior

- A soft white glare crosses the card on pointer hover.
- The sweep lasts about 900ms with smooth easing and can replay on later hovers.
- The glare is decorative, ignores pointer events, and remains behind card content.
- Existing card dimensions, backgrounds, borders, radii, hover transforms, and interactions remain unchanged.
- Reduced-motion users receive the existing static card presentation without the animated sweep.

## Implementation

Create a reusable `GlareHover` component and stylesheet. The component fills its parent (`100%` width and height) and accepts the React Bits glare props. Existing card markup will be wrapped or enhanced with the component in the smallest way that preserves semantic `article` and layout behavior.

## Verification

- Production build succeeds.
- Each included card renders its original content and hover behavior.
- Project carousel controls and image lightbox remain clickable.
- Hobby photos do not receive the glare effect.
- Reduced-motion styling disables the glare transition.

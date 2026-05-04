# Full Hermes Power Section Specification

## Overview
- **Target file:** `src/components/FullHermesPower.tsx`
- **Screenshot:** `docs/design-references/s02-full-hermes-power.png`
- **Interaction model:** static

## DOM Structure
```
section.section.img-b (height: 649px)
  div.container
    div.openclaw_power_image-wrapper.animation_slideup (position: relative, centered)
      img (hermes-img2.png — the app icons composition)
      img.absolute (stars-left.svg — positioned left)
      img.absolute (stars-right.svg — positioned right)
    h2 → "FULL HERMES POWER"
    p → subtitle text
```

## Computed Styles

### Section
- background: transparent (`#14110D` shows through)
- padding: 80px 82px
- text-align: center

### Image wrapper `.openclaw_power_image-wrapper`
- position: relative
- display: inline-block (centered)
- The main image (`hermes-img2.png`): shows two app icons side-by-side with × between them
  - width: ~600px, border-radius: 24px

### Stars overlays
- `stars-left.svg`: position: absolute, left: -60px, top: 50%, transform: translateY(-50%), width: 122px
- `stars-right.svg`: position: absolute, right: -60px, top: 50%, transform: translateY(-50%), width: 121px
- **BRAND OVERRIDE**: Stars SVGs have lime-green color → will appear as-is (they're SVG assets with their own colors; leave them but they'll stand out)
  - Actually: tint the stars amber to match brand. Use CSS filter or wrap in a colored div.

### Heading H2
- font-size: 64px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- letter-spacing: -1px
- margin-top: 48px
- text-align: center

### Subtitle P
- font-size: 20px
- color: `#B3A692` (muted)
- text-align: center
- max-width: 600px
- margin: 16px auto 0

## Text Content (verbatim)
- H2: "FULL HERMES POWER"
- P: "All the same capabilities as Hermes Agent now in a user-friendly native interface"

## Assets
- Main image: `public/images/hermes-img2.png`
- Left stars: `public/images/stars-left.svg`
- Right stars: `public/images/stars-right.svg`

## Responsive Behavior
- **Mobile:** Stars hidden, image scales down to full width

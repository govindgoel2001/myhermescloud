# Comparison Section Specification

## Overview
- **Target file:** `src/components/ComparisonSection.tsx`
- **Screenshot:** `docs/design-references/s04-comparison.png`
- **Interaction model:** static

## DOM Structure
```
section#comparison.section (height: 1090px)
  div.container
    div.heading-block (centered)
      h2 line 1: "ATOMIC BOT"
      [img vs.svg overlaid/inline]
      h2 line 2: "RUNNING HERMES YOURSELF"
    div.maxw-754.flex-v.animation_slideup (position: relative, 2-col flex)
      [img.absolute vs.svg — center between cards]
      div.vs-card (left — Atomic Bot)
        div.vs-card-item_head
          img (atomic-bot-logo.svg)
        div.vs-card-item × 5 (checkmark rows)
          img (checkmark-icon.svg) + span text
        a.button → "Run in Cloud"
      div.vs-card (right — Hermes Agent)
        div.vs-card-item_head
          img (hermes-logo.svg)
        div.vs-card-item × 5 (X rows)
          img (x-icon.svg) + span text
```

## Computed Styles

### Section
- padding: 80px 82px
- text-align: center

### H2
- font-size: 64px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- letter-spacing: -1px
- line-height: 1.1

### VS image `.vs.svg`
- position: absolute, centered between the two cards
- width: ~80px, z-index: 2

### Card `.vs-card`
- background: `oklch(0.14 0.012 65)` (~`#1E1A14`)
- border: 1px solid `#3A322A`
- border-radius: 20px
- padding: 32px
- flex: 1
- display: flex, flex-direction: column, gap: 24px

### Card header `.vs-card-item_head`
- display: flex, align-items: center, gap: 12px
- font-size: 18px, font-weight: 600, color: `#ECE4D7`

### Feature row `.vs-card-item`
- display: flex, align-items: center, gap: 12px
- font-size: 16px, color: `#ECE4D7`
- padding: 12px 0
- border-bottom: 1px solid `#3A322A`

### Checkmark icon
- width: 24px, height: 24px
- Color: green (keep original — semantic)

### X icon
- width: 24px, height: 24px
- Color: red (keep original — semantic)

### CTA button in card
- Same pill style as hero: amber bg, dark text

## Text Content (verbatim)

### Heading
Line 1: "ATOMIC BOT"
[VS badge]
Line 2: "RUNNING HERMES YOURSELF"

### Left card (Atomic Bot ✓)
- "Sign in with Google and go"
- "Clean web interface"
- "Skills and tools pre-installed"
- "Always online, 24/7 uptime"
- "One-click messenger connect"
- CTA: "Run in Cloud"

### Right card (Hermes Agent ✗)
- "Install via terminal"
- "Configure services manually"
- "Set up Docker, SSH yourself"
- "Updates and restarts on you"
- "Manual messenger setup"

## Assets
- `public/images/vs.svg` (VS badge overlay)
- `public/images/atomic-bot-logo.svg`
- `public/images/hermes-logo.svg`
- `public/images/checkmark-icon.svg`
- `public/images/x-icon.svg`

## Responsive Behavior
- **Mobile:** Stack cards vertically, VS badge becomes inline text

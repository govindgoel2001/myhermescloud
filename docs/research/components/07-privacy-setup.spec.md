# Privacy-First + Choose Your Setup Specification

## Overview
- **Target files:** `src/components/PrivacySection.tsx`, `src/components/SetupSection.tsx`
- **Screenshots:** `docs/design-references/s06-privacy.png`, `docs/design-references/s07-setup.png`
- **Interaction model:** static

---

# PrivacySection

## DOM Structure
```
section.section (height: 648px)
  div.container
    div.privacy-card (single large card, centered)
      img (blue shield icon — from hermes-img2 or inline SVG)
      h2 → "PRIVACY-FIRST BY DESIGN"
      p → subtitle
```

## Computed Styles

### Section
- padding: 80px 82px

### Privacy card
- background: `oklch(0.14 0.012 65)`
- border: 1px solid `#3A322A`
- border-radius: 24px
- padding: 80px 40px
- max-width: 1100px
- margin: 0 auto
- text-align: center
- display: flex, flex-direction: column, align-items: center, gap: 32px

### Shield image
- width: 120px, height: auto
- The original used a blue 3D shield — use a shield icon with amber tint for brand
- Use Lucide `Shield` with amber color, or a styled SVG

### H2
- font-size: 56px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase

### Subtitle
- font-size: 18px
- color: `#B3A692`
- max-width: 600px

## Text Content
- H2: "PRIVACY-FIRST BY DESIGN"
- P: "Keep your files on-device or run encrypted in the cloud. Open source. Full transparency."

---

# SetupSection (Choose Your Setup)

## DOM Structure
```
section.section.sl-s.relative (height: 678px, bg: dark-to-blue gradient)
  div.container
    h2 → "CHOOSE YOUR SETUP"
    div.setup-table (rounded border table)
      div.table-header (Type / Setup / Privacy / Access)
      div.table-row (CLOUD)
        [cloud icon] CLOUD | Sign in & Run | Encrypted | Any device | [Start in Cloud button]
      div.table-row (LOCAL)
        [monitor icon] LOCAL | One-click install | On your device | Mac or Windows | [Download dropdown]
    p.footnote → "Both options run full Hermes. Pick what fits your workflow."
```

## Computed Styles

### Section
- padding: 80px 82px
- background: linear-gradient from `#14110D` to a deep amber-dark at bottom (replace original dark-to-blue)
  - Original: dark-to-blue gradient. Brand: `linear-gradient(to bottom, #14110D, #1A1208)`

### H2
- font-size: 64px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- text-align: center
- margin-bottom: 48px

### Table container
- background: `oklch(0.14 0.012 65)`
- border: 1px solid `#3A322A`
- border-radius: 20px
- overflow: hidden
- max-width: 1100px
- margin: 0 auto

### Table header row
- display: grid, grid-template-columns: 180px 1fr 1fr 1fr 200px
- padding: 16px 32px
- font-size: 14px, color: `#B3A692`, font-weight: 500

### Table data row
- display: grid, grid-template-columns: 180px 1fr 1fr 1fr 200px
- padding: 24px 32px
- border-top: 1px solid `#3A322A`
- align-items: center
- font-size: 16px, color: `#ECE4D7`

### Type cell (first col)
- display: flex, align-items: center, gap: 12px
- font-weight: 600
- Icon: cloud icon (amber tint) or monitor icon

### Action buttons
- "Start in Cloud": white bg, dark text, pill, 16px font, padding: 10px 24px
- "Download ▾": dark bg with border, pill, dropdown arrow

## Text Content
- H2: "CHOOSE YOUR SETUP"
- Headers: Type | Setup | Privacy | Access
- Row 1: [cloud] CLOUD | Sign in & Run | Encrypted | Any device | [Start in Cloud]
- Row 2: [monitor] LOCAL | One-click install | On your device | Mac or Windows | [Download ▾]
- Footnote: "Both options run full Hermes. Pick what fits your workflow."

## Responsive Behavior
- Mobile: Collapse to 2-col or stacked cards

# How It Works Section Specification

## Overview
- **Target file:** `src/components/HowItWorksSection.tsx`
- **Screenshot:** `docs/design-references/s08-how-it-works.png`
- **Interaction model:** CLICK-DRIVEN tabs ("On your computer" / "In the cloud")

## DOM Structure
```
section#how-it-work.section.green (height: 811px)
  div.container
    h2 → "HOW IT WORKS"
    p → "From zero to ready — fast"
    div.tab-pills (flex, centered)
      button.tab-pill.active → "On your computer"
      button.tab-pill → "In the cloud"
    div.steps-grid (3 columns)
      div.step-card × 3
        img (step image — changes per tab)
        h3 → step title (uppercase)
        div.step-number-line
          div.step-circle → "1", "2", "3"
    a.button → "Download" (or "Run in Cloud" for cloud tab)
```

## Computed Styles

### Section
- **background: `#D4A574`** (brand primary amber, replaces original lime-green `#AEFF00`)
- padding: 80px 82px
- text-align: center

### H2
- font-size: 64px
- font-weight: 800
- color: `#14110D` (dark on amber bg)
- text-transform: uppercase

### Subtitle
- font-size: 20px
- color: `#14110D` at 70% opacity
- margin-bottom: 40px

### Tab pills container
- display: flex
- background: rgba(20,17,13,0.12) (subtle dark tint on amber)
- border-radius: 9999px
- padding: 4px
- gap: 4px
- margin: 0 auto 48px
- width: fit-content

### Tab pill button
- padding: 12px 28px
- border-radius: 9999px
- font-size: 16px
- font-weight: 500
- cursor: pointer
- transition: 0.2s
- **Inactive:** background: transparent, color: `#14110D`
- **Active:** background: `#14110D`, color: `#D4A574` (amber text on dark)

### Steps grid
- display: grid
- grid-template-columns: repeat(3, 1fr)
- gap: 24px
- margin-bottom: 48px

### Step card
- background: `oklch(0.14 0.012 65)` (~`#1E1A14`) 
- border-radius: 20px
- overflow: hidden
- display: flex, flex-direction: column, align-items: center
- padding-bottom: 24px

### Step image
- width: 100%, aspect-ratio: 4/3
- object-fit: cover
- border-radius: 12px 12px 0 0

### Step title
- font-size: 20px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- text-align: center
- margin: 20px 16px 8px

### Step number line
- display: flex, align-items: center
- width: 100%
- padding: 0 32px
- margin-top: 24px

### Step circle
- width: 32px, height: 32px
- border-radius: 50%
- border: 1px solid `#D4A574` (amber)
- color: `#D4A574`
- display: flex, align-items: center, justify-content: center
- font-size: 14px

### Line between circles
- flex: 1, height: 1px
- background: `#D4A574` at 30%

### CTA button
- background: `#14110D` (dark on amber bg)
- color: `#D4A574`
- pill shape, same padding as hero button
- border: 1px solid `#D4A574`

## States & Tab Content

### Tab: "On your computer" (default)
- Step 1: Image `public/images/how-card1-computer.webp` — Title: "DOWNLOAD & INSTALL"
- Step 2: Image `public/images/how-card2.webp` — Title: "CONNECT SKILLS & SERVICES"
- Step 3: Image `public/images/how-card3.webp` — Title: "MEET YOUR 24/7 COWORKER"
- CTA: "Download" (→ #Download)

### Tab: "In the cloud"
- Step 1: Image `public/images/how-card1-cloud.webp` — Title: "SIGN IN WITH GOOGLE"
- Step 2: Image `public/images/how-card2.webp` — Title: "CONNECT SKILLS & SERVICES"
- Step 3: Image `public/images/how-card3.webp` — Title: "MEET YOUR 24/7 COWORKER"
- CTA: "Run in Cloud"

### Tab switch animation
- Fade out old cards, fade in new cards: `transition: opacity 0.3s ease`

## Text Content
- H2: "HOW IT WORKS"
- Subtitle: "From zero to ready — fast"

## Responsive Behavior
- Mobile: 1 column stacked steps

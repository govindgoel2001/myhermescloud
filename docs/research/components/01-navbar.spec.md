# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Screenshot:** `docs/design-references/s01-nav-hero.png` (top portion)
- **Interaction model:** static (no scroll change)

## DOM Structure
```
div.navbar (fixed, full-width, z-199)
  div.container (max-w-[1276px], mx-auto, px-[82px])
    div.navbar-box
      div.navbar-wrapper (flex, items-center, justify-between)
        div.navbar-left
          a.brand → img (logo SVG)
        div.navbar-center
          div.nav-menu-bg (flex, gap-6, items-center)
            a.nav-item × 5 (How it works, Features, Comparison, Blog, Download)
        div.navbar-right (flex, gap-2, items-center)
          div.desktop-block (flex, gap-6, items-center)
            a.sm-button (Run in Cloud)
            div.navbar-socials-block (grid, gap-6, grid-flow-col, items-center)
              a × 5 (Discord, X, Facebook, LinkedIn, GitHub) each with 24×24 icon img
```

## Computed Styles (exact values)

### Container `.navbar`
- position: fixed
- top: 0
- width: 100vw
- height: 72px
- background-color: `#14110D` (brand bg, replaces original `#121212`)
- padding: 16px 82px
- z-index: 199
- transition: opacity 0.2s

### Nav links `.nav-item`
- font-size: 17px
- font-weight: 400
- color: `#ECE4D7` (brand foreground, replaces white)
- display: flex
- gap: 6px
- align-items: center
- text-decoration: none
- hover: color → `#D4A574` (brand amber)

### "Run in Cloud" button `.sm-button`
- display: flex
- gap: 10px
- align-items: center
- background-color: `#D4A574` (brand primary, replaces white)
- color: `#14110D` (brand bg as text color)
- font-size: 17px
- font-weight: 500
- padding: 8px 16px
- border-radius: 9999px
- border: 1px solid `#F0C896` (brand amber-border)
- transition: 0.3s

### Social icons
- Each: 24×24px, display: block, opacity: 0.7 on hover → 1

## Text Content (verbatim)
- Logo: `public/images/atomic-bot-logo.svg` → replace with text "myhermes" or custom logo
- Nav links: "How it works", "Features", "Comparison", "Blog", "Download"
- CTA: "Run in Cloud" (with cloud SVG icon inline)

## Responsive Behavior
- **Desktop (1440px):** Full layout with center nav + right CTA + socials
- **Mobile (390px):** Logo only + hamburger menu button (`.burger-menu-button`), center nav and socials hidden
- **Breakpoint:** ~768px

## Logo Treatment
Brand override: Use text "myhermes.cloud" with a Hermes-style icon, OR just the Geist-font logotype. Keep position same as original (left side, ~176×32px).

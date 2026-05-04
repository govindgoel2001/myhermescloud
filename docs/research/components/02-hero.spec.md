# Hero Section Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/s01-nav-hero.png`
- **Interaction model:** static

## DOM Structure
```
section.hero_block (position: relative, height: 1193px, padding: 120px 82px 80px)
  div.container (max-width: 1276px, mx-auto)
    div.flex-v-center.align-center (flex, flex-col, align-items: center, text-align: center)
      div.desktop-block
        div.hero_badge-wrapper.gradient-border (badge pill)
          a → "104,000+ stars on GitHub" 
          span "•"
          span → "Powered by Nous Research"
      div.maxw-824.pb24
        h1.h1
          span.hermes-hero-title_img  ← BG image shows "HERMES-AGENT" text
        [text below span:] "IN ONE CLICK"
      div.maxw-654.pb40
        p.h4.opacity-70 → subheading text
      div.buttons-flex
        a.button (Run in Cloud)   ← pill CTA
        a.button (Download App)   ← pill CTA (macOS ARM)
      div.hero_image-wrapper.big_image
        img.hero_image (hermes-hero-img.webp)
        div.black-grad (bottom gradient overlay)
```

## Computed Styles

### Section
- background: transparent (page bg shows through)
- padding: 120px 82px 80px
- position: relative

### Hero badge `.hero_badge-wrapper`
- display: inline-flex
- align-items: center
- gap: 10px
- background: rgba(212,165,116,0.06) (brand amber tint, replaces white 4%)
- padding: 12px 14px
- border-radius: 10px
- gradient-border: amber glow (::before pseudo with radial-gradient amber)
- font-size: 16px

### H1 title block
- The SPAN `.hermes-hero-title_img`:
  - width: ~805px, height: 122px
  - background-image: `public/images/hermes-title.png` (original cyan/yellow pixel art)
  - background-size: contain, background-repeat: no-repeat, background-position: center
  - color: transparent (text hidden, image shown)
  - text-transform: uppercase
  - font-size: 72px, font-weight: 800, letter-spacing: -1.44px
  - **BRAND OVERRIDE**: Do NOT use the PNG. Render text "HERMES-AGENT" in CSS:
    - font-size: 72px, font-weight: 900, uppercase, letter-spacing: -1.44px
    - color: `#D4A574` (brand amber) with text-shadow for depth
    - font-family: Geist (bold display)
  - Below span: "IN ONE CLICK" text in white, same h1 element
    - font-size: 72px, font-weight: 800, color: `#ECE4D7`

### Subheading `p.h4.opacity-70`
- font-size: 24px
- font-weight: 500
- color: `#ECE4D7` at 70% opacity → `rgba(236,228,215,0.70)`
- max-width: 654px
- text-align: center

### CTA Button `.button`
- display: inline-flex
- align-items: center
- justify-content: center
- gap: 8px
- background: `#D4A574` (brand amber, replaces lime `#AEFF00`)
- color: `#14110D` (dark on amber)
- font-size: 24px
- font-weight: 500
- padding: 20px 32px
- border-radius: 9999px
- transition: 0.4s
- hover: background → `#F0C896` (lighter amber)
- The "Run in Cloud" button has min-width: 280px
- "Download App" button has Windows grid icon

### Hero image wrapper
- margin-top: 40px
- width: 100%
- position: relative
- img: width: 100%, border-radius: 16px
- `.black-grad`: position: absolute, bottom: 0, left: 0, right: 0, height: 40%
  - background: linear-gradient(to bottom, transparent, `#14110D`)

## Text Content (verbatim)
- Badge: "104,000+ stars on GitHub" · "Powered by Nous Research"
- H1 line 1: "HERMES-AGENT" (display text, amber colored)
- H1 line 2: "IN ONE CLICK"
- Subheading: "One minute and your self-improving AI agent is live 24/7"
- CTA 1: "Run in Cloud" (href: "#cloud")
- CTA 2: "Download App" (href: "#download")

## Assets
- Hero image: `public/images/hermes-hero-img.webp`
- NO hermes-title.png (recreate title in CSS)

## Responsive Behavior
- **Desktop:** centered, max-width 1276px, full-width hero image
- **Mobile (390px):** padding reduces, font-size of H1 reduces to ~40px, image clips

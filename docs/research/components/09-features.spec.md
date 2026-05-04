# Features Section Specification

## Overview
- **Target file:** `src/components/FeaturesSection.tsx`
- **Screenshot:** `docs/design-references/s09-features.png`
- **Interaction model:** static (alternating left-right layout)

## DOM Structure
```
section#features.section.sl-s (height: 1852px)
  div.container
    h2 → "FEATURES"
    div.featured-wrapper
      div.featured-inner-block
        div.features-item.f (odd — text left, image right) × 3
          div.featured-flex-24
            img.featured-img (right column)
            div (text left column)
              span.label-tag → "SIMPLE INSTALLER"
              p → description
        div.features-item.second (even — image left, text right) × 3
          img.featured-img (left column)
          div.featured-flex-24
            div (text right column)
              span.label-tag
              p
```

## Computed Styles

### Section
- padding: 80px 82px

### H2
- font-size: 72px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- text-align: center
- margin-bottom: 64px

### Feature item (alternating rows)
- display: grid
- grid-template-columns: 1fr 1fr
- gap: 32px
- align-items: center
- margin-bottom: 64px (`.f` has 64px, `.second` has 64px between rows)
- min-height: 184-238px

### Feature image `.featured-img`
- width: 100%
- border-radius: 20px
- display: block

### Feature label tag `span.label-tag`
- font-size: 13px
- font-weight: 700
- color: `#D4A574` (amber — replaces original lime green)
- text-transform: uppercase
- letter-spacing: 2px
- display: block
- margin-bottom: 12px

### Feature title (h3 implied)
- font-size: 36px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- letter-spacing: -0.5px
- margin-bottom: 12px

### Feature description
- font-size: 16px
- color: `#B3A692`
- line-height: 1.6

## Features Content (6 items, alternating left/right)

**Item 1 (text left, image right):**
- Tag: "SIMPLE INSTALLER"
- Title: "SIMPLE INSTALLER"
- Desc: "Atomic Bot guides you through setup step-by-step. Install, connect, and start using your assistant in minutes."
- Image: `public/images/featured-1.webp`

**Item 2 (image left, text right):**
- Tag: "PERSISTENT MEMORY"
- Title: "PERSISTENT MEMORY"
- Desc: "It remembers your preferences, ongoing tasks, and important details on your Mac. The more you use it, the more it understands how you work."
- Image: `public/images/featured-2.webp`

**Item 3 (text left, image right):**
- Tag: "RUNS ON YOUR LOCAL DEVICE"
- Title: "RUNS ON YOUR LOCAL DEVICE"
- Desc: "Atomic Bot runs on your computer. Your assistant stays close to your data for maximum privacy and full control."
- Image: `public/images/featured-3.webp`

**Item 4 (image left, text right):**
- Tag: "BROWSER CONTROL"
- Title: "BROWSER CONTROL"
- Desc: "Atomic Bot completes web tasks for you. Open websites, click through flows, fill forms, and collect information — directly from chat."
- Image: `public/images/featured-4.webp`

**Item 5 (text left, image right):**
- Tag: "MULTIPLE AI MODELS"
- Title: "MULTIPLE AI MODELS"
- Desc: "Choose the AI engine that fits your workflow. Use Claude, GPT, Gemini and more — switch anytime."
- Image: `public/images/featured-5.webp`

**Item 6 (image left, text right):**
- Tag: "SCHEDULE TASKS"
- Title: "SCHEDULE TASKS"
- Desc: "Atomic Bot can message you first, run recurring tasks, and keep an eye on what matters. You stay ahead while it handles the routine."
- Image: `public/images/featured-6.webp`

## Responsive Behavior
- Mobile: Stack to 1 column, image always on top

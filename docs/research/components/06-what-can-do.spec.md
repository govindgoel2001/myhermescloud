# What Atomic Bot Can Do Section Specification

## Overview
- **Target file:** `src/components/WhatCanDoSection.tsx`
- **Screenshot:** `docs/design-references/s05-what-can-do.png`
- **Interaction model:** static (3-col grid of capability cards)

## DOM Structure
```
section.section.sl-s (height: 1087px)
  div.container
    h2 → "WHAT ATOMIC BOT CAN DO FOR YOU"
    p → subtitle
    div.featured-wrapper (3-col grid, gap-24px)
      div.featured-card × 9
        div.card-ic-bg (icon square, 48×48, border-radius: 12px)
          img (icon SVG, 24×24)
        h3 → card title
        p → card description
```

## Computed Styles

### Section
- padding: 80px 82px

### H2
- font-size: 56px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- text-align: center
- letter-spacing: -0.5px
- max-width: 900px, margin: 0 auto 16px

### Subtitle
- font-size: 20px
- color: `#B3A692`
- text-align: center
- margin-bottom: 48px

### Cards grid
- display: grid
- grid-template-columns: repeat(3, 1fr)
- gap: 16px

### Card `.featured-card`
- background: `oklch(0.14 0.012 65)` (~`#1E1A14`)
- border: 1px solid `#3A322A`
- border-radius: 16px
- padding: 24px
- display: flex, flex-direction: column, gap: 16px
- transition: border-color 0.3s
- hover: border-color → `#D4A574` (amber glow on hover)

### Icon bg `.card-ic-bg`
- width: 48px, height: 48px
- background: `oklch(0.18 0.012 65)` (slightly lighter card-within-card)
- border-radius: 12px
- display: flex, align-items: center, justify-content: center
- img inside: 24×24px, opacity: 0.9

### Card title
- font-size: 17px
- font-weight: 600
- color: `#ECE4D7`

### Card description
- font-size: 14px
- color: `#B3A692`
- line-height: 1.5

## Cards Content (9 cards)
1. **Email management** — icon: mail.svg — "Clear threads, draft replies, and send follow-ups — in your tone."
2. **Calendar autopilot** — icon: calendar.svg — "Schedule meetings, move events, and set reminders in seconds."
3. **Docs & PDFs reading** — icon: file.svg — "Turn long documents into summaries, action items, and key takeaways."
4. **Monitor what matters** — icon: Frame.svg (eye) — "Track trends, competitors, and mentions — get daily digests."
5. **Browser control** — icon: earth.svg — "Complete routine web tasks on your screen: click, fill, submit."
6. **Travel assistance** — icon: airplan.svg — "Handle check-ins, confirmations, and itinerary updates in one place."
7. **File organizer** — icon: folder.svg — "Find, rename, sort downloads, and keep folders clean."
8. **Build a second brain** — icon: f folder.svg — "Store information organized and retrieve what you need when you need it."
9. **Task automation** — icon: list.svg — "Automate repetitive tasks that drain your focus."

## Assets
Icon files from `public/images/`:
- `app-gmail.webp` → use lucide `Mail` icon instead (SVG not available separately for this)
- Actually use Lucide React icons as substitutes since actual icon SVGs were fetched as separate files:
  - mail → Lucide `Mail`
  - calendar → Lucide `Calendar`
  - file → Lucide `FileText`
  - eye → Lucide `Eye`
  - earth → Lucide `Globe`
  - airplane → Lucide `Plane`
  - folder → Lucide `Folder`
  - brain/second → Lucide `Brain`
  - list → Lucide `ListTodo`

## Responsive Behavior
- **Tablet (768px):** 2 columns
- **Mobile (390px):** 1 column

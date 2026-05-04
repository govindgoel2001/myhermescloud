# Download Section + Apps + Skills Specification

## Overview
- **Target files:** 
  - `src/components/DownloadSection.tsx`
  - `src/components/ConnectedAppsSection.tsx`
  - `src/components/SkillsSection.tsx`
- **Screenshots:** `docs/design-references/s11-download-section.png`, `s12-apps-skills.png`

---

# DownloadSection (#Download)

## DOM Structure
```
section#Download.section (height: 967px)
  div.container
    h2 → "SET UP YOUR AI ASSISTANT"
    div.download-grid (2 columns)
      div.cloud-card (left)
        h3 → "RUN IN PERSONAL CLOUD"
        img (iphone-mockup.webp)
        a.button.green → "+ Run in Cloud"
      div.local-card (right)
        h3 → "DOWNLOAD TO LOCAL DEVICE"
        div.platform-grid (2×3 grid of platform tiles)
          div.platform-tile × 6
            img (platform icon)
            span.name
            span.status ("Live" green dot / "Coming Soon" gray)
```

## Computed Styles

### Section
- padding: 80px 82px

### H2
- font-size: 56px, font-weight: 800, text-transform: uppercase
- color: `#ECE4D7`, text-align: center, margin-bottom: 48px

### Download grid
- display: grid, grid-template-columns: 1fr 1fr, gap: 24px
- max-width: 1100px, margin: 0 auto

### Cloud card / Local card
- background: `oklch(0.14 0.012 65)`
- border: 1px solid `#3A322A`
- border-radius: 24px
- padding: 32px
- display: flex, flex-direction: column, align-items: center, gap: 24px

### Card H3
- font-size: 28px, font-weight: 800
- color: `#ECE4D7`, text-transform: uppercase, text-align: center

### iPhone mockup img
- max-width: 280px, border-radius: 16px

### "Run in Cloud" button
- background: `#D4A574` (amber), color: `#14110D`
- padding: 16px 32px, border-radius: 9999px
- font-size: 18px, font-weight: 600
- full-width on card

### Platform grid
- display: grid, grid-template-columns: repeat(2, 1fr), gap: 12px

### Platform tile
- background: `oklch(0.18 0.012 65)`
- border: 1px solid `#3A322A`
- border-radius: 16px
- padding: 20px 16px
- display: flex, flex-direction: column, align-items: center, gap: 8px
- font-size: 15px, color: `#ECE4D7`, font-weight: 500

### Status dot
- Live: green dot + "Live" in green (`#22c55e`)
- Coming Soon: gray dot + "Coming Soon" in gray

## Platform Tiles Content
1. macOS — icon: `public/images/icon-apple.svg` — status: Live
2. Windows — icon: `public/images/icon-windows.svg` — status: Live
3. Mac Mini — icon: Lucide `Server` — status: Live
4. Linux — Lucide `Terminal` — status: Coming Soon
5. iOS — icon: `public/images/icon-appstore.svg` — status: Coming Soon
6. Android — Lucide `Smartphone` — status: Coming Soon

---

# ConnectedAppsSection

## DOM Structure
```
section.section.img-b (height: 468px)
  div.container (text-align: center)
    h2 → "CONNECTED TO 100+ APPS" (with "100" in amber color)
    p → subtitle
    div.apps-grid (2 rows)
      div.app-row-1 (5 app icons, darker bg)
      div.app-row-2 (6 app icons, slightly lighter bg, offset)
```

## Styles
- H2: 64px, 800 weight, uppercase; "100" in `#D4A574` amber, rest white
- App tiles: 80×80px with border-radius: 20px, dark bg `oklch(0.14)`
- Row 1: Gmail, Google Calendar, Google Drive, Figma, Trello
- Row 2: WhatsApp, Telegram, Slack, GitHub, Signal, Discord
- Images: `public/images/app-*.webp`

---

# SkillsSection

## DOM Structure
```
section.section.sl-s (height: 830px)
  div.container
    h2 → "1000+ PERSONALIZED SKILLS" (with "1000" in amber)
    p → subtitle
    div.skills-grid (2 rows × 4 cols)
      div.skill-card × 8
        div.skill-icon-bg (icon square)
          [Lucide icon]
        h3 → skill name
        p → skill description
```

## Skills Content (8 cards, 4-col grid)
Row 1:
1. **Email Assistant** — Mail icon — "Clean up threads, draft replies, send follow-ups"
2. **Browser Autopilot** — Globe icon — "Fill forms, click through flows, collect info"
3. **File Organizer** — Folder icon — "Sort downloads, rename files, keep folders tidy"
4. **Web Monitor** — Eye icon — "Track pages, prices, and changes — get auto alerts"

Row 2:
5. **MCP Integrations** — Link2 icon — "Connect to external tools and APIs via MCP servers"
6. **PDF & Docs Summarizer** — FileText icon — "Summarize long PDFs, docs, and threads into action items"
7. **GitHub Helper** — Github icon — "Read PRs, summarize changes, draft release notes"
8. **More...** — MoreHorizontal icon — "More-more-more"

## Responsive
- Mobile: 2-col grid

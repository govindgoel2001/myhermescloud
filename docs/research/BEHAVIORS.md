# Behaviors — myhermes.cloud clone

## Global
- **Dark mode**: `html.dark` class, default, no toggle
- **Font**: Geist (brand override — original used Inter)
- **Scroll animations**: Elements fade up on viewport entry (`will-animate` → `in-view` via IntersectionObserver)
- **No smooth scroll library** detected (standard browser scroll)

## Nav
- **Position**: `position: fixed`, top: 0, z-index: 199
- **Background**: `#14110D` (brand bg, stays same on scroll)
- **No scroll-triggered change** — nav bg is always opaque

## How It Works (Section 8)
- **Interaction model**: CLICK-DRIVEN tabs
- Two toggle pills: "On your computer" (black active bg) / "In the cloud" (transparent)
- Clicking switches 3 step-cards below (Download→Connect→Meet Your Coworker)
- Active tab: black bg pill, inactive: transparent on lime-green section bg
- **Brand override**: Section bg changes from lime-green `#AEFF00` to brand primary `#D4A574`

## FAQ (Section 13)
- **Interaction model**: Click-driven accordion (chevron icon rotates on open)
- One item expands at a time (likely)
- Default: all closed, showing only question row

## Features (Section 9)
- Alternating layout: odd rows (text left, image right), even rows (image left, text right)
- Static — no special interaction beyond scroll-in animation

## Hero CTA Button
- Lime-green `#AEFF00` bg → brand primary amber `#D4A574`
- Text color: dark (original `#121212`) → brand bg `#14110D`
- Border-radius: 9999px (pill)
- 0.4s transition on hover

## Comparison Cards
- Original checkmark: green circle ✓ (stays green — semantic indicator)
- Original X mark: red circle ✗ (stays red — semantic indicator)
- Card bg: `rgba(255,255,255,0.05)` → will map to `oklch(0.16 0.012 65)` in dark

## Navigation "Run in Cloud" Button
- White bg, dark text (inverted from page) → becomes amber bg in brand

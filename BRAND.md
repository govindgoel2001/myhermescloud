# myhermes.cloud Brand Tokens

## Context
This project clones the layout/UX of atomicbot.ai/hermes, but uses myhermes.cloud brand colors
instead of Atomic Bot's cyan/dark palette.

## Palette — Dark Mode (default)
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Background | `#14110D` | rgb(20, 17, 13) | Page background — deep warm brown ("elite brown") |
| Foreground | `#ECE4D7` | rgb(236, 228, 215) | Primary text — warm off-white |
| Primary accent | `#D4A574` | rgb(212, 165, 116) | CTAs, headline accent word, buttons |
| Accent border/glow | `#F0C896` | rgb(240, 200, 150) | Button borders, highlights |
| Muted text | `#B3A692` | rgb(179, 166, 146) | Secondary text, subheadings |
| Subtle border | `#3A322A` | rgb(58, 50, 42) | Card borders, dividers |
| Nav background | `#14110D` at 82% opacity | — | Sticky nav |

## Palette — Light Mode (day mode)
| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#F5EFE6` | Warm cream/sand |
| Foreground | `#2D2013` | Dark warm brown text |
| Primary accent | `#D4783A` | Warm orange CTAs |
| Card | `#EDE5D8` | Slightly darker cream for cards |

## Typography
- Font: **Geist** (sans) + **Geist Mono** (mono) — loaded via `next/font/google`
- Already configured in `src/app/layout.tsx` template defaults

## oklch equivalents (for globals.css)
### :root (light)
```css
--background: oklch(0.95 0.02 80);        /* #F5EFE6 warm cream */
--foreground: oklch(0.18 0.025 65);       /* #2D2013 dark warm brown */
--primary: oklch(0.63 0.14 48);           /* #D4783A warm orange */
--primary-foreground: oklch(0.97 0.01 80);
--card: oklch(0.91 0.02 80);              /* #EDE5D8 */
--card-foreground: oklch(0.18 0.025 65);
--muted: oklch(0.88 0.02 80);
--muted-foreground: oklch(0.50 0.025 70);
--accent: oklch(0.63 0.14 48);            /* same as primary */
--border: oklch(0.80 0.025 75);
--ring: oklch(0.63 0.14 48);
```

### .dark
```css
--background: oklch(0.09 0.012 65);       /* #14110D deep warm brown */
--foreground: oklch(0.91 0.02 80);        /* #ECE4D7 warm off-white */
--primary: oklch(0.72 0.11 65);           /* #D4A574 golden amber */
--primary-foreground: oklch(0.09 0.012 65);
--card: oklch(0.12 0.012 65);             /* slightly lighter than bg */
--card-foreground: oklch(0.91 0.02 80);
--muted: oklch(0.20 0.015 65);
--muted-foreground: oklch(0.69 0.025 75); /* #B3A692 */
--accent: oklch(0.72 0.11 65);
--border: oklch(0.24 0.015 65);           /* #3A322A */
--ring: oklch(0.72 0.11 65);
```

## Clone Instructions
When running `/clone-website https://atomicbot.ai/hermes`, add this customization:

> BRAND OVERRIDE: Do NOT use atomicbot.ai's cyan/dark palette. Instead apply myhermes.cloud brand
> colors from BRAND.md for all design tokens. The site defaults to dark mode. Keep the same layout,
> sections, and interactive patterns from atomicbot.ai/hermes — only swap the colors, fonts stay Geist.

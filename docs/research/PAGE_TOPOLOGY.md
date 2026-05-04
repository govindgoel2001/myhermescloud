# Page Topology — myhermes.cloud (cloned from atomicbot.ai/hermes)

## Layout
- Single-column scroll page, 13,354px total height
- Fixed navbar overlays everything (z-index: 199)
- Dark mode by default (html.dark)

## Section Order

| # | Name | Class | offsetTop | Height | Interaction |
|---|------|-------|-----------|--------|-------------|
| 0 | Navbar | `.navbar.w-nav` | fixed | 72px | static |
| 1 | Hero | `.section.hero_block` | 0 | 1193px | static |
| 2 | Full Hermes Power | `.section.img-b` | 1193 | 649px | static |
| 3 | Testimonials | `.section.sl-s` | 1842 | 1419px | static (masonry) |
| 4 | Comparison | `#comparison.section` | 3261 | 1090px | static |
| 5 | What Can Do | `.section.sl-s` | 4351 | 1087px | static (3-col grid) |
| 6 | Privacy-First | `.section` | 5438 | 648px | static |
| 7 | Choose Your Setup | `.section.sl-s.relative` | 6085 | 678px | static (table) |
| 8 | How It Works | `#how-it-work.section.green` | 6763 | 811px | click-driven (tabs) |
| 9 | Features | `#features.section.sl-s` | 7574 | 1852px | static (alternating) |
| 10 | Download/Setup | `#Download.section` | 9426 | 967px | static (2-col) |
| 11 | Connected to Apps | `.section.img-b` | 10393 | 468px | static |
| 12 | Personalized Skills | `.section.sl-s` | 10861 | 830px | static (4-col grid) |
| 13 | FAQ | `.section` | 11691 | 933px | click-driven (accordion) |
| 14 | CTA | `.section` | 12624 | 501px | static |
| 15 | Footer | `.section.footer` | 13125 | 229px | static |

## Interaction Notes
- Section 8 (How It Works): Two tabs — "On your computer" (default active) / "In the cloud" — click switches card set
- Section 13 (FAQ): Accordion — each row expands on click showing answer
- Navbar: Fixed, no scroll-triggered style change observed (stays dark)
- Scroll animations: elements fade-up on scroll entry (IntersectionObserver pattern)

# FAQ + CTA + Footer Specification

## Overview
- **Target files:** `src/components/FaqSection.tsx`, `src/components/CtaSection.tsx`, `src/components/Footer.tsx`
- **Screenshots:** `docs/design-references/s14-faq.png`, `s15-footer.png`

---

# FaqSection

## DOM Structure
```
section.section (height: 933px)
  div.container
    div.faq-layout (flex, 2-col: heading left, accordion right)
      h2 → "FAQ"
      div.faq-list
        div.faq-item × 7
          div.faq-question (flex, space-between, click to toggle)
            span → question text
            img.faq-icon (chevron/arrow, rotates on open)
          div.faq-answer (hidden by default, expands on click)
            p → answer text
```

## Computed Styles

### Section
- padding: 80px 82px

### Layout
- display: grid, grid-template-columns: 200px 1fr, gap: 64px, align-items: start

### H2 "FAQ"
- font-size: 80px, font-weight: 800
- color: `#ECE4D7`, text-transform: uppercase
- position: sticky? No — just large fixed label

### FAQ item
- border-bottom: 1px solid `#3A322A`
- padding: 24px 0
- cursor: pointer

### Question row
- display: flex, justify-content: space-between, align-items: center
- font-size: 18px, font-weight: 500, color: `#ECE4D7`

### Chevron icon
- width: 24px, height: 24px
- transition: transform 0.3s
- closed: rotate(0deg), open: rotate(180deg)
- color: `#B3A692`

### Answer
- font-size: 16px, color: `#B3A692`, line-height: 1.6
- padding-top: 16px
- hidden by default (max-height: 0, overflow: hidden)
- open: max-height: 400px, transition: max-height 0.3s ease

## FAQ Content (7 items)
1. Q: "What is Hermes Agent?"
   A: "Hermes Agent is an open-source, self-improving AI agent built by Nous Research. It can learn from conversations, use tools, browse the web, manage files, and more."

2. Q: "What's the difference between your cloud and self-hosting?"
   A: "Cloud runs encrypted on our servers — sign in with Google and you're live in seconds. Self-hosting runs entirely on your Mac or Windows machine for maximum privacy."

3. Q: "Which AI models does Hermes support?"
   A: "Hermes supports Claude, GPT-4, Gemini, and other major providers. You can switch models at any time depending on your task."

4. Q: "Can I talk to Hermes from my phone?"
   A: "Yes — Hermes integrates with Telegram, WhatsApp, Discord, and other messengers so you can chat from any device."

5. Q: "Is my data safe?"
   A: "All cloud conversations are encrypted. Local mode keeps everything on your device. Hermes is open-source — you can audit the code yourself."

6. Q: "How much does it cost?"
   A: "Hermes Agent is free and open-source. The managed cloud service has a free tier with optional paid plans for power users."

7. Q: "Do I need technical skills to set it up?"
   A: "No. Our installer guides you through everything. Cloud mode is one click — just sign in with Google."

---

# CtaSection

## DOM Structure
```
section.section (height: 501px)
  div.container
    div.big-button-wrapper (relative, centered)
      img.big-button-bg.left (cta-left-logos.svg — absolute, left side)
      img.big-button-bg.right (cta-right-logos.svg — absolute, right side)
      a.big-button (the big pill CTA)
        img (cta-arrow.svg)
        span → "Run Atomic Bot"
```

## Computed Styles

### Section
- padding: 80px 82px, text-align: center

### CTA wrapper
- position: relative, display: inline-block (centered)

### CTA button `.big-button`
- display: flex, align-items: center, gap: 16px
- background: `#D4A574` (amber, replaces lime)
- color: `#14110D`
- font-size: 32px, font-weight: 700
- padding: 28px 56px
- border-radius: 9999px
- border: 2px solid `#F0C896`
- transition: 0.3s
- hover: background → `#F0C896`, scale(1.02)

### Left/right logo decorations
- position: absolute
- left decoration: left: -180px, top: 50%, transform: translateY(-50%)
- right decoration: right: -180px, top: 50%, transform: translateY(-50%)
- These are SVGs with multiple small app logos — keep as-is

## Text Content
- CTA text: "Run Atomic Bot"

---

# Footer

## DOM Structure
```
section.section.footer (height: 229px)
  div.container
    div.footer-block (flex, space-between)
      div.footer-left
        img (logo)
        p → copyright + compliance
      div.footer-right
        div.footer-social-row (flex, gap-16px)
          a × 5 (X, GitHub, Discord, Reddit, LinkedIn)
        div.footer-nav-block (flex, gap-24px)
          a × 4 (Blog, Privacy Policy, Terms of Service, support@)
```

## Computed Styles

### Section
- background: `#14110D`
- padding: 48px 82px
- border-top: 1px solid `#3A322A`

### Footer block
- display: flex, justify-content: space-between, align-items: center
- gap: 32px

### Logo
- width: 140px — replace with "myhermes.cloud" text logotype

### Copyright text
- font-size: 13px, color: `#B3A692`
- "myhermes.cloud © 2026. All rights reserved."

### Social icons
- 24×24px each, color: `#B3A692`, hover → `#D4A574`

### Nav links
- font-size: 14px, color: `#B3A692`
- hover → `#ECE4D7`

## Text Content (verbatim adapted for myhermes.cloud)
- Copyright: "myhermes.cloud © 2026. We comply with GDPR, CCPA, etc."
- Links: Blog, Privacy Policy, Terms of Service, support@myhermes.cloud
- Social: X, GitHub, Discord, Reddit, LinkedIn (same hrefs as original)

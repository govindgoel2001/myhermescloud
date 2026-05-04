# Testimonials Section Specification

## Overview
- **Target file:** `src/components/TestimonialsSection.tsx`
- **Screenshot:** `docs/design-references/s03-testimonials.png`
- **Interaction model:** static (masonry 3-column layout)

## DOM Structure
```
section.section.sl-s (height: 1419px)
  div.container
    p.label → "People love hermes agent"
    h2 → "Atomic Bot made it easier"
    div.reviews-grid (3 columns, masonry-style)
      div.reviews_card × 12
        div.reviews_author-row (flex, gap-12px)
          img.avatar (40×40, border-radius: 50%)
          div
            span.name
            span.handle
        p.review-text
        div.review-stats (flex, gap-16px) ← for Twitter cards
        div.upvotes (for Reddit cards)
```

## Computed Styles

### Section
- padding: 80px 82px

### Section label (small text above heading)
- font-size: 14px
- font-weight: 500
- color: `#B3A692` (muted)
- text-transform: uppercase
- letter-spacing: 1.5px
- margin-bottom: 8px
- text-align: center

### H2
- font-size: 56px
- font-weight: 800
- color: `#ECE4D7`
- text-transform: uppercase
- text-align: center
- margin-bottom: 48px

### Card `.reviews_card`
- background: `oklch(0.14 0.012 65)` (slightly lighter than page bg — `#1E1A14` approx)
- border: 1px solid `#3A322A`
- border-radius: 16px
- padding: 24px
- break-inside: avoid (for CSS columns)

### Avatar img
- width: 40px, height: 40px
- border-radius: 50%

### Name
- font-size: 15px, font-weight: 600, color: `#ECE4D7`

### Handle
- font-size: 14px, color: `#B3A692`

### Review text
- font-size: 15px
- line-height: 1.6
- color: `#ECE4D7`
- margin-top: 12px

### Stats row (Twitter)
- display: flex, gap: 16px
- font-size: 13px, color: `#B3A692`
- Icons: small SVG icons for comment/retweet/like/bookmark

## Per-Testimonial Content

### Column 1
1. **Gentleman Programming** (@G_Programming) — Twitter
   "They were right #Hermes is a bomb, it sets up in two seconds and everything works. It even sends you audios via Telegram, the sexy one"
   Stats: 20 comments, 11 retweets, 241 likes, 121 bookmarks
   Avatar: `public/images/review-01.webp`

2. **Kartik** (@1kartikkabadi1) — Twitter
   "This is why i love hermes agent. My openclaw had auto update turned on and I didn't even realise it was still installed. Because it was so hard to uninstall it, so i got compromised today. On the safe note, im good now. Rotated and secured everything, getting a new mac too. But this is why i love Hermes, it's just a million times better than openclaw. I will say this, i am a openclaw hater. I started using it since jan 16, and every single day, it has at least broke once. Not to mention how many ever tokens, keys, and secrets it has leaked. Hermes for the win"
   Stats: 1 comment, 2 retweets, 34 likes, 26 bookmarks
   Avatar: `public/images/review-02.webp`

3. **Tony Simons** (@tonysimons_) — Twitter
   "After using Hermes Agent the past couple of weeks, I can confidently say this is the best AI agent I've ever used..."
   Avatar: `public/images/review-03.webp`

### Column 2
4. **Ok-Lock-9329** (r/hermesagent) — Reddit
   "I hear a lot of headaches about the 'claws', so pretty happy with Hermes so far. I feel once you find that one LLM model that works for you, you kinda want to stick with it if you can."
   Stats: 18 upvotes, 9 comments
   Avatar: `public/images/review-04.webp`

5. **Kevin Simback** (@KSimback) — Twitter
   "I've been playing with Hermes agent all weekend and have to say that I'm truly impressed. It was about a 5-min install and I've had zero issues so far, excellent right out of the box. It was about a 5-min install and I've had zero issues so far, excellent right out of the box. I've been feeding it all my crazy ideas just to see how it works and it has been fun!"
   Stats: 30 comments, 14 retweets, 346 likes, 360 bookmarks
   Avatar: `public/images/review-05.webp`

### Column 3
6. **Eric Xu (e/Mettā)** (@xleaps) — Twitter
   "Friends don't let friends use OpenClaw. Try Hermes agent and thank me later."
   Stats: 29 comments, 23 retweets, 292 likes, 40 bookmarks
   Avatar: `public/images/review-06.webp`

7. **The Boring Marketer** (@boringmarketer) — Twitter
   "hermes feels fundamentally better than every other agent harness I've tested. it manages its own memory and it actually works. it proactively writes what it learns about you, searches your full conversation history, and compresses context intelligently when sessions get long. excellent so far for dev tasks, no errors on Cron jobs, keeps me in the loop, great"
   Avatar: `public/images/review-07.webp`

[Additional cards with review-08 through review-12 avatars — text TBD, use placeholders matching style]

## Layout
- CSS columns: 3, gap: 24px (masonry effect)
- Each card: break-inside: avoid

## Responsive Behavior
- **Tablet:** 2 columns
- **Mobile:** 1 column

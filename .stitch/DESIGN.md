# I Am Ram — Design System
> Synthesized from Stitch MCP project `8261789857830258731` ("ram landing")

## Identity
- **Brand**: Ram Agencies / I Am Ram
- **Tagline**: "10,000 Meals. One Kitchen. Zero Compromise."
- **Mode**: Dark
- **Platform**: Desktop-first, responsive

---

## Color Palette

| Token | Value | Role |
|---|---|---|
| `--color-primary` | `#6e42f0` | Primary action, accents, highlights |
| `--color-primary-light` | `#8b6bf5` | Hover states, secondary accents |
| `--color-primary-dark` | `#5230d4` | Pressed states |
| `--color-primary-glow` | `rgba(110,66,240,0.25)` | Glow effects, shadows |
| `--color-bg` | `#07060f` | Page background |
| `--color-surface` | `#0f0d1a` | Card backgrounds |
| `--color-surface-2` | `#1a1730` | Elevated surfaces |
| `--color-border` | `rgba(255,255,255,0.08)` | Subtle borders |
| `--color-border-active` | `rgba(110,66,240,0.4)` | Active/focus borders |
| `--color-text` | `#f0eeff` | Primary text |
| `--color-text-secondary` | `#9b93b8` | Secondary/muted text |
| `--color-text-tertiary` | `#5c5478` | Disabled/hint text |
| `--color-white` | `#ffffff` | Pure white |

---

## Typography
> Font: **Plus Jakarta Sans** (Google Fonts)
> Saturation level: 3 (from Stitch theme)

| Scale | Size | Weight | Line Height | Use |
|---|---|---|---|---|
| `--text-display` | `80px` | 800 | 1.05 | Hero headline |
| `--text-h1` | `56px` | 700 | 1.1 | Section headers |
| `--text-h2` | `40px` | 700 | 1.15 | Sub-section titles |
| `--text-h3` | `28px` | 600 | 1.3 | Card titles |
| `--text-h4` | `20px` | 600 | 1.4 | Labels |
| `--text-body-lg` | `18px` | 400 | 1.7 | Lead paragraphs |
| `--text-body` | `16px` | 400 | 1.6 | Body copy |
| `--text-sm` | `14px` | 400 | 1.5 | Captions, meta |
| `--text-xs` | `12px` | 500 | 1.4 | Tags, badges |

---

## Spacing System
> Base: 4px grid

```
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   20px
--space-6:   24px
--space-8:   32px
--space-10:  40px
--space-12:  48px
--space-16:  64px
--space-20:  80px
--space-24:  96px
--space-32:  128px
```

---

## Border Radius
> Stitch theme: `ROUND_TWELVE`

```
--radius-sm:   6px
--radius-md:   12px   ← primary (from Stitch)
--radius-lg:   20px
--radius-xl:   32px
--radius-full: 9999px
```

---

## Shadows & Glow

```
--shadow-sm:      0 1px 3px rgba(0,0,0,0.4)
--shadow-md:      0 4px 16px rgba(0,0,0,0.5)
--shadow-lg:      0 8px 32px rgba(0,0,0,0.6)
--shadow-primary: 0 0 40px rgba(110,66,240,0.3), 0 0 80px rgba(110,66,240,0.1)
--shadow-card:    0 2px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)
```

---

## Motion

```
--ease-out:       cubic-bezier(0.16, 1, 0.3, 1)
--ease-in-out:    cubic-bezier(0.45, 0, 0.55, 1)
--duration-fast:  150ms
--duration-base:  250ms
--duration-slow:  400ms
--duration-enter: 600ms
```

---

## Components

### Button — Primary
- Background: `--color-primary`
- Radius: `--radius-md` (12px)
- Padding: `14px 28px`
- Font: 16px / 600 weight
- Hover: `--color-primary-light` + `--shadow-primary`
- Transition: `250ms ease-out`

### Button — Ghost
- Background: transparent
- Border: `1px solid --color-border-active`
- Radius: `--radius-md`
- Hover: `rgba(110,66,240,0.1)` bg

### Card
- Background: `--color-surface`
- Border: `1px solid --color-border`
- Radius: `--radius-lg` (20px)
- Shadow: `--shadow-card`
- Hover: border → `--color-border-active`, translateY(-2px)

### Nav
- Background: `rgba(7,6,15,0.8)` + `backdrop-filter: blur(20px)`
- Border-bottom: `1px solid --color-border`
- Sticky, top: 0, z-index: 100

---

## Content (from Stitch screens)

### Navigation
- Logo: "Ram Agencies"
- Links: Services · About · Facilities · Contact
- CTA: "Schedule a Visit"

### Hero
- Headline: "10,000 Meals. One Kitchen. Zero Compromise."
- CTA: "Schedule a Facility Visit"

### Partners
GAR UDIPI · CAPITALAND · WAVEROCK · PRESTIGE GROUP

### Footer
- Links: Privacy Policy · Terms of Service · Security · Global Reach
- Copyright: "© 2024 Industrial Kitchen Agency. Operational Excellence Guaranteed."

---
name: "Signal"
description: "A light, editorial interpretation of RANA AI's black-and-teal identity built for voice clarity, multilingual transcripts, and calm hierarchy."
---

# Signal — RANA AI Design System

## Overview

Signal is a light, editorial design system for RANA AI, a voice-agent platform for Indian businesses. It translates RANA's black-and-teal identity into a quiet, high-contrast paper surface (`#F7F8F6`) with crisp ink (`#0A0E13`), deep teal actions (`#0A6E66`), and warm amber outcome accents (`#B54708`).

The system prioritizes typographic authority, generous whitespace, and one dominant focal visual per section. It rejects decorative AI tropes: no stock robot illustrations, no gradients, no neon glows, no glassmorphic blur panels, and no symmetric grids of equal cards.

## Colors

All colors are calibrated for light-mode editorial legibility and WCAG AA contrast. Interactive controls use Deep Teal (`#0A6E66`) with pure white text (`#FFFFFF`). Voice waveforms distinguish speakers by both label and hue: RANA uses bright teal (`#12B5A4`) and the caller uses slate grey (`#7A8490`). Handoff outcomes use warm amber (`#B54708`) sparingly for status and next-step emphasis.

- **Canvas (`#F7F8F6`)**: Primary page background; warm off-white paper tone.
- **Surface (`#FFFFFF`)**: Elevated content blocks, the Transcript Ribbon, and handoff cards.
- **Headlines (`#0A0E13`)**: Near-black ink for display headings, section titles, and primary figures.
- **Body (`#3C4550`)**: Slate ink for readable prose and English transcript subtitles.
- **Metadata (`#5B6573`)**: Muted slate for eyebrows, timestamps, speaker tags, and secondary notes.
- **Divider (`#E3E6E3`)**: 1px hairline rules separating sections, rows, and transcript turns.
- **Primary (`#0A6E66`)**: Filled buttons, primary links, and active state indicators.
- **Outcome Accent (`#B54708`)**: Handoff status indicators and outcome labels.

```yaml
colors:
  canvas: "#F7F8F6"
  surface: "#FFFFFF"
  surface-subtle: "#F0F1EF"
  headlines: "#0A0E13"
  on-surface: "#0A0E13"
  body: "#3C4550"
  on-surface-variant: "#3C4550"
  metadata: "#5B6573"
  outline: "#5B6573"
  divider: "#E3E6E3"
  outline-variant: "#E3E6E3"
  primary: "#0A6E66"
  on-primary: "#FFFFFF"
  primary-hover: "#00504A"
  primary-tint: "#E8F3F0"
  waveform-rana: "#12B5A4"
  waveform-caller: "#7A8490"
  outcome-accent: "#B54708"
  outcome-tint: "#FFEDE7"
```

## Typography

Signal pairs **Geist** for headlines and body copy with **Geist Mono** for technical metadata, speaker tags, and structured labels, and **Noto Sans Malayalam** for authentic Malayalam script rendering in call transcripts. All numeric metrics and timestamps use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Geist"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1.4px
  display-lg-mobile:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Geist"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Geist"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Geist"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-xs:
    fontFamily: "Geist Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.7px
  malayalam-lg:
    fontFamily: "Noto Sans Malayalam"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  malayalam-md:
    fontFamily: "Noto Sans Malayalam"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts center within a `1280px` maximum content width on a 12-column grid (such as the 5/7 asymmetric hero split). Mobile layouts (`390px`) use `20px` horizontal gutters and stack vertically in reading order without horizontal overflow. Generous vertical rhythm (`64px` to `96px` between major sections on desktop) separates content blocks without heavy boxes.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  gutter-mobile: 20px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  container-max: 1280px
```

## Elevation & Depth

Signal is flat and editorial. Hierarchy relies on background contrast (`#F7F8F6` canvas vs. `#FFFFFF` surface) and crisp `1px` hairline dividers (`#E3E6E3`) rather than drop shadows or blur. Use at most a subtle hairline border on surface cards and never apply `backdrop-blur` or heavy ambient shadows.

## Shapes

Corners are crisp and restrained: `6px` for buttons and interactive controls, `8px` for primary editorial surfaces like the Transcript Ribbon and handoff card, and `9999px` only for small pill mode selectors or status dots.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and calm. Interactive state transitions (button hover, mode toggle, FAQ disclosure) resolve in `120ms`–`200ms`. Nothing loops continuously, and no decorative pulsing or live indicators are used.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  panel-switch:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, factual, grounded in Indian business operations. Avoid hype words ("revolutionize", "seamlessly", "next-gen").
- **Speaker Accessibility**: Always pair color coding with explicit speaker text labels (`CALLER`, `RANA`) so transcripts are understandable without relying on color alone.
- **Do's and Don'ts**:
  - **Do** use one dominant visual per section (the Transcript Ribbon in the hero) with generous whitespace.
  - **Do** keep Malayalam and English transcript turns readable with no horizontal scroll or truncated outcomes.
  - **Don't** use gradients, glows, glassmorphism (`backdrop-blur`), stock robot art, or grids of equal cards.
  - **Don't** add play buttons, audio scrubbers, or "Live" pulsing badges to the Transcript Ribbon.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

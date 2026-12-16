---
name: "Midnight Vector"
description: "A dark-mode creative technologist design system combining deep midnight surfaces, electric blue and soft violet accents, and geometric typography."
---

## Overview

Midnight Vector is a dark-first design system crafted for a Software, Full-Stack, and AI Developer portfolio. It pairs deep midnight-black surfaces with high-precision geometric typography, subtle glassmorphism, and restrained electric-blue and soft-violet accents. The visual language balances editorial whitespace with technical sophistication—evoking a world-class creative engineering studio rather than a generic developer template.

## Colors

The palette is anchored by a deep midnight canvas (`#080B12`) and elevated slate-navy containers (`#101522`), keeping contrast crisp without pure-black halation. Electric Blue (`#648BFF`) drives primary actions and focal highlights, while Soft Violet (`#A78BFA`) provides secondary emphasis for AI and architectural accents.

- **Primary (`#648BFF`):** Electric blue for primary CTAs, active navigation indicators, and key headline highlights. Paired with `#080B12` foreground text for high contrast.
- **Secondary (`#A78BFA`):** Soft violet for secondary accents, timeline indicators, and AI-domain highlights.
- **Surfaces:** `#080B12` base canvas, `#101522` secondary section/card surface, `#161D2F` elevated glassmorphic cards, and `#1E273D` interactive hover states.
- **Text:** `#F5F7FF` primary ink and `#9BA4B5` secondary ink for metadata, descriptions, and supporting labels.

```yaml
colors:
  surface: "#080B12"
  on-surface: "#F5F7FF"
  surface-container-low: "#101522"
  on-surface-container-low: "#F5F7FF"
  surface-container: "#161D2F"
  on-surface-container: "#F5F7FF"
  surface-container-high: "#1E273D"
  on-surface-container-high: "#F5F7FF"
  on-surface-variant: "#9BA4B5"
  primary: "#648BFF"
  on-primary: "#080B12"
  primary-container: "#162447"
  on-primary-container: "#B5C4FF"
  secondary: "#A78BFA"
  on-secondary: "#080B12"
  secondary-container: "#241B42"
  on-secondary-container: "#E8DDFF"
  outline: "#2A3347"
  outline-variant: "#1D2436"
  success: "#34D399"
  on-success: "#080B12"
  error: "#FF5449"
  on-error: "#080B12"
```

## Typography

A three-family typographic system pairs **Space Grotesk** for architectural, high-impact headlines with **Plus Jakarta Sans** for clean, legible body copy and **Space Mono** for code snippets, technical tags, and numerical indices.

Every display and headline level above `32px` includes a `-mobile` counterpart for responsive scaling on viewports under `768px`.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 66px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a **12-column Fluid-to-Fixed Grid** capped at `1280px` (`max-w-7xl`) on desktop, collapsing cleanly to 6 columns on tablet (`768px`) and 1 column on mobile (`375px`–`430px`). Generous vertical section rhythm (`96px`–`128px` on desktop, `64px` on mobile) gives each portfolio chapter room to breathe. All spacing derives from a `4px`/`8px` base unit.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tonal layering**, **subtle glassmorphism**, and **low-contrast hairline borders** (`#2A3347`) rather than heavy drop shadows:

- **Glassmorphism:** Sticky navigation and floating hero panels use translucent `surface-container` fills paired with `backdrop-blur-md` and `1px` `outline` borders.
- **Ambient Lighting:** Soft, low-opacity radial gradients in electric blue and soft violet sit behind the hero and key focal areas without washing out text contrast.
- **Interactive Lift:** Project and service cards shift upward subtly (`-translate-y-1`) on hover while brightening their border from `outline-variant` to `primary` or `secondary` tint.

## Shapes

Modern, architectural corner radii balance technical precision with approachability. Interactive pills and status badges use full rounding, while cards and input fields use crisp medium-to-large radii.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid, deliberate, and restrained. Micro-interactions respond within `150ms`, while scroll-triggered section reveals decelerate smoothly over `500ms`. Only `transform`, `opacity`, and color properties are animated, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Confident, clear, and engineering-led—direct without hype or buzzwords.
- **Capitalisation:** Title Case for major section headings and navigation items; sentence case for descriptions, form labels, and timeline entries.
- **Editable Placeholders:** Personal identity fields (`[YOUR NAME]`, `[YOUR INITIALS]`, statistics, and timeline details) remain clearly structured and easy to customize without inventing unverified credentials or metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

---
name: Royal Haveli Heritage
colors:
  surface: '#fff8f1'
  surface-dim: '#e1d9ce'
  surface-bright: '#fff8f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2e7'
  surface-container: '#f5ede2'
  surface-container-high: '#efe7dc'
  surface-container-highest: '#e9e1d7'
  on-surface: '#1e1b15'
  on-surface-variant: '#4d4540'
  inverse-surface: '#343029'
  inverse-on-surface: '#f8f0e5'
  outline: '#7e7570'
  outline-variant: '#d0c4be'
  surface-tint: '#625d5b'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1e1b19'
  on-primary-container: '#888380'
  inverse-primary: '#ccc5c2'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#261a00'
  on-tertiary-container: '#9f7f3b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9e1dd'
  primary-fixed-dim: '#ccc5c2'
  on-primary-fixed: '#1e1b19'
  on-primary-fixed-variant: '#4a4643'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#ffdfa0'
  tertiary-fixed-dim: '#e7c276'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fff8f1'
  on-background: '#1e1b15'
  surface-variant: '#e9e1d7'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 68px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system embodies bespoke, regal hospitality rooted in the royal architecture and lakeside tranquility of Udaipur, Rajasthan. The aesthetic balances classical grandeur with contemporary architectural restraint, delivering a calm, museum-grade digital experience for discerning global travelers, wedding patrons, and wellness seekers.

### Design Movement
The interface employs **Warm Architectural Minimalism** infused with **Refined Tactile Accents**. It relies on expansive, sun-bleached sandstone palettes, monumental serif typography, delicate hairline dividers inspired by Jharokha stone filigree, and muted brushed-gold micro-accents. The emotional cadence is unhurried, reassuring, and distinctly prestigious.

## Colors

The palette draws directly from Mewar marble, dry sandstone courtyards, and aged bronze artifacts.

- **Primary (`#1C1917` - Deep Espresso Charcoal):** Grounded anchor for definitive actions, primary buttons, high-contrast typography, and regal frames.
- **Secondary (`#C5A059` - Brushed Mewar Gold):** Reserved for luxury indicators, rating stars, active tab markers, bespoke badges, and micro-borders.
- **Tertiary (`#997A36` - Antique Bronze):** Used for focus states, hover borders, subtle iconography, and metadata highlights.
- **Neutral Surface Foundation (`#FDFBF7`, `#FAF6F0`, `#F4ECE1`, `#EFE6D8`):** Layered background canvases that emulate hand-troweled lime plaster (chuna) and warm silk. Avoid pure white (`#FFFFFF`) except for luminous foreground cards where high contrast is necessary.
- **Feedback & Semantics:** Functional error states use an earthy burnt carmine (`#9F2B2B`); success states employ a muted forest jade (`#2D5A43`).

## Typography

The typography couples the editorial romance of Playfair Display with the clean legibility of Plus Jakarta Sans.

- **Headlines & Editorial Voice:** Set in **Playfair Display**. Headings prioritize breathing space, gentle negative letter-spacing for large hero displays, and standard spacing for smaller subheadings.
- **Body & Numerical Readability:** Set in **Plus Jakarta Sans** with comfortable line height (1.6x) to preserve effortless scanability for suite descriptions, reservation policies, and wellness itineraries.
- **Labels & Microcopy:** Set in uppercase Plus Jakarta Sans with generous tracking (`0.08em` to `0.1em`) to create a refined editorial caption style.

## Layout & Spacing

The layout adopts an editorial 12-column grid system framed with generous canvas margins. Spacing is rhythmic, prioritizing intentional visual pauses that mirror expansive palatial courtyards.

- **Grid Architecture:** 
  - Desktop (>= 1280px): 12 columns, `2.5rem` gutters, fixed maximum container width of `1440px`.
  - Tablet (768px - 1279px): 8 columns, `1.5rem` gutters, fluid margin (`2.5rem`).
  - Mobile (< 768px): 4 columns, `1rem` gutters, `1.25rem` screen edge margins.
- **Vertical Hierarchy:** Section separation leans on `space-2xl` and deliberate white/beige tone shifts rather than harsh dividers, maintaining a smooth scroll journey.

## Elevation & Depth

Visual hierarchy uses warm tonal layering and soft ambient depth rather than synthetic drop shadows.

- **Tonal Stepping:** Surfaces elevate from base `#FAF6F0` to container `#F4ECE1`, and up to `#FFFFFF` for interactive cards and floating sheets.
- **Warm Ambient Shadows:** Shadows utilize deep charcoal tinted with umber (`rgba(28, 25, 23, 0.04)` to `rgba(28, 25, 23, 0.08)`) with broad dispersion (24px to 48px blur) to simulate soft indirect Rajasthan sunlight.
- **Hairline Gold Micro-Borders:** Elevated cards, booking widgets, and modals integrate a 1px border colored with subtle champagne/gold (`rgba(197, 160, 89, 0.25)`), grounding elements with jewelry-like precision.

## Shapes

The design system maintains an architectural poise: predominantly structured with softened rectilinear corners (`rounded-xs` at 2px, `rounded-sm` at 4px, `rounded-md` at 8px) paired with fully rounded circular pills strictly reserved for status badges, search chips, and floating CTA tags.

- Structural containers, room cards, modals, and input fields use subtle, classic corners (`4px` to `8px`).
- Badges, pill tags, and floating luxury highlights use full pill radius (`9999px`) for contrast against architectural blocks.

## Components

### Buttons
- **Primary Action (High-Contrast Espresso):** Background `#1C1917`, foreground `#FDFBF7`, 4px border radius. Hover introduces subtle amber tint transition (`#292524`) and a hairline gold inner ring.
- **Secondary Luxury Action (Gold Inset):** Transparent surface, 1px border in `#C5A059`, text `#1C1917`. Hover applies a 10% `#F4ECE1` fill.
- **Text Link:** Semi-bold with an offset underline rendered in `#C5A059`.

### Chips & Badges
- Fully rounded pills (`rounded-full`) with a soft champagne background (`#EFE6D8`), fine border (`1px solid rgba(197, 160, 89, 0.4)`), and uppercase label styling (`11px`, `0.08em` tracking, color `#292524`).

### Input Fields & Booking Selectors
- Background set to pure `#FFFFFF` or pristine `#FAF6F0` with a 1px border in `#DCD3C6`.
- Focus state switches border to `#C5A059` with a subtle `0 0 0 1px #C5A059` halo ring. Floating labels transition to uppercase label styles.

### Cards (Heritage Suites & Experiences)
- Pristine `#FFFFFF` or pale champagne surface framed by a hairline border (`rgba(197, 160, 89, 0.2)`).
- Visual assets utilize a 4:3 or 16:9 proportion, crowned with pill-shaped categorization badges positioned at the top right.

### Checkboxes & Radio Controls
- Circular radios and softened square checkboxes (2px radius) framed in `#C5A059`. Selected state displays solid `#1C1917` with warm off-white marks.

### Bespoke Hospitality Components
- **Booking Ribbon:** Horizontal high-contrast modular bar docked to the hero section, featuring synchronized calendar date inputs, suite guest counters, and an accent action trigger.
- **Curated Itinerary Timeline:** Vertical thread with bronze nodal indicators (`#C5A059`) linking palace dining, yoga sessions, and boat transfers.
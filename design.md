---
name: AeroVoyage Design System
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#605e59'
  on-secondary: '#ffffff'
  secondary-container: '#e6e2db'
  on-secondary-container: '#66645f'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#291800'
  on-tertiary-container: '#a67c41'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e6e2db'
  secondary-fixed-dim: '#c9c6c0'
  on-secondary-fixed: '#1c1c18'
  on-secondary-fixed-variant: '#484742'
  tertiary-fixed: '#ffddb3'
  tertiary-fixed-dim: '#efbe7d'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#614009'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
  accent-dark: '#9F7540'
  border-warm: '#E8E3DA'
  glass-overlay: rgba(17, 17, 17, 0.42)
  white-pure: '#FFFFFF'
typography:
  display-hero:
    fontFamily: Manrope
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.02'
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Manrope
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Manrope
    fontSize: 56px
    fontWeight: '700'
    lineHeight: '1.08'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0em
  headline-md:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.55'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  cta-text:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1.0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is crafted to evoke an atmosphere of **exclusive serenity** and **effortless precision**. It serves a high-net-worth audience that values time, discretion, and bespoke service. The brand personality is that of a "Silent Partner"—highly capable, invisible until needed, and profoundly reliable.

The chosen design style is a sophisticated blend of **Minimalism** and **Glassmorphism**. 
- **Minimalism** provides the "white-glove" spatial clarity required to navigate complex travel logistics without friction.
- **Glassmorphism** introduces a cinematic, modern layer that mimics the sleek surfaces of private aviation and high-end architecture, creating depth through frosted textures and soft background blurs.

The emotional response should be one of "aspirational calm." By utilizing large-scale imagery and generous whitespace, the UI feels expansive, reflecting the freedom of private travel.

## Colors

The palette is anchored in a high-contrast relationship between **Deep Onyx** (#111111) and **Warm Alabaster** (#F7F3EC). This pairing avoids the sterile feel of pure black-and-white, opting instead for a "gallery-like" warmth that feels more human and tactile.

- **Primary (Deep Onyx):** Used for primary typography and high-impact UI elements to establish authority and luxury.
- **Secondary (Warm Alabaster):** The primary background color. It provides a soft, premium canvas that makes imagery pop.
- **Tertiary (Champagne Gold):** Reserved exclusively for accents, call-to-actions, and "trust markers" (like badges or active states). It should be used sparingly to maintain its perceived value.
- **Glassmorphism:** The `glass-overlay` is used for cards floating over cinematic imagery, ensuring legibility while maintaining a visual connection to the background.

## Typography

This design system utilizes **Manrope** for headlines to provide a modern, geometric, and refined character. **Inter** is used for body and labels to ensure maximum legibility and a systematic, utilitarian feel that balances the more expressive headlines.

Headlines should utilize slightly tight letter spacing (`-0.01em` to `-0.02em`) to achieve a high-fashion, editorial look. Body text remains at default spacing to prioritize readability during long-form reading or form completion. 

For mobile, headlines significantly scale down to ensure the "cinematic" imagery remains the primary visual driver without being obscured by massive type.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to maintain an editorial, controlled feel, transitioning to a fluid model for mobile devices. 

- **Desktop (1440px+):** 12-column grid, 1280px max-width, 24px gutters.
- **Tablet (768px - 1024px):** 8-column grid, fluid margins.
- **Mobile (Under 768px):** 4-column fluid grid, 20px side margins.

**Spacing Philosophy:**
Use generous vertical "Section Gaps" (120px+) to allow the design to breathe. Content within sections should follow a "tight-to-loose" hierarchy: elements like labels and headlines are tightly stacked (8px-16px), while distinct content blocks or cards use larger gaps (32px+).

## Elevation & Depth

Hierarchy is established through a combination of **Glassmorphism** and **Ambient Shadows**. 

1.  **Level 0 (Base):** The `secondary_color_hex` (Warm Alabaster) background.
2.  **Level 1 (Cards):** Soft-white surfaces with a very diffused shadow (`0 18px 60px rgba(0, 0, 0, 0.05)`). These are used for primary content sections.
3.  **Level 2 (Overlays/Floating):** Use of the `glass-overlay` with a `backdrop-filter: blur(20px)`. This is reserved for the navigation bar and floating request forms on hero sections.
4.  **Interactive States:** Elements should subtly lift on hover using a slightly deeper shadow or a 1-2% scale increase to provide tactile feedback without breaking the minimalist aesthetic.

## Shapes

The shape language is defined by **pronounced, soft curves**. This softens the "corporate" feel and makes the platform feel more approachable and modern.

- **Primary Cards:** 32px (`rounded-lg`) radius. This is the signature look of the design system.
- **Secondary Elements (Buttons/Inputs):** Pill-shaped or 20px (`rounded-md`) to distinguish them from structural cards.
- **Hero/Featured Containers:** 44px (`rounded-xl`) for massive, cinematic impact.

Avoid sharp 90-degree angles entirely, as they conflict with the "effortless flow" brand promise.

## Components

### Buttons
- **Primary:** Pill-shaped, `primary_color_hex` background, `white-pure` text. Bold and authoritative.
- **Secondary:** Pill-shaped, `tertiary_color_hex` (Gold) background, `primary_color_hex` text. Used for high-conversion CTAs like "Request Offer."
- **Ghost:** Transparent background with a `border-warm` outline. Used for secondary navigation or "Learn More" actions.

### Cards
- **Experience Cards:** Large rounded corners (32px), high-quality imagery, and a subtle gradient overlay at the bottom to ensure white typography remains legible.
- **Request Form Card:** Glassmorphic background over hero images, or solid white with `shadow-card` on light sections.

### Inputs
- **Field Style:** Minimalist with a bottom border or very soft-tinted background. 
- **Focus State:** Transition to a `tertiary_color_hex` border. 
- **Interaction:** Large tap targets (min 48px height) with 16px horizontal padding.

### Navigation
- **Floating Pill:** A centered, floating navigation bar with a `glass-overlay` background. The logo sits on the far left, links in the center, and the "Request Offer" CTA as a distinct pill on the far right.

### Badges
- Small, uppercase `label-sm` text within a pill container. Use a tiny dot icon next to the text for "Status" or "Service" indicators (e.g., "• Private Jet").

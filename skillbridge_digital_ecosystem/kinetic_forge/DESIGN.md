# Design System Specification: Editorial Kineticism

## 1. Overview & Creative North Star
### The Creative North Star: "The Kinetic Curator"
This design system rejects the "template" aesthetic of modern SaaS in favor of a high-end, editorial experience. It is designed to feel like a premium digital magazine—where motion is intentional, typography is bold, and the layout breathes. 

We achieve this through **Organic Asymmetry**: intentional overlapping of imagery, staggered grid alignments, and high-contrast transitions between deep charcoal and vibrant orange. The goal is to guide the user through a storytelling journey, using whitespace not just as "empty room," but as a structural element that builds prestige.

---

## 2. Colors: High-Contrast Vitality
Our palette is anchored by a high-saturation orange that demands attention, grounded by sophisticated deep neutrals.

### Color Strategy
- **Primary Focus:** `primary` (#8c4a00) and `primary_container` (#fd8b00) are used for "Kinetic Energy." Reserve these for CTAs, active states, and signature branding moments.
- **The Foundation:** Use `inverse_surface` (#0c0f0f) for deep charcoal dark-mode sections to create a "Midnight" editorial feel. Contrast this against `surface` (#f6f6f6) for light, airy reading experiences.
- **The "No-Line" Rule:** 1px solid borders are strictly prohibited for defining sections. Boundaries must be defined by shifts in background color (e.g., a `surface_container_low` section transitioning into a `surface` section).
- **Surface Hierarchy & Nesting:** Treat the UI as physical layers. An element placed on a `surface` background should use `surface_container_lowest` for a subtle "lift."
- **Signature Textures:** Utilize subtle linear gradients from `primary` to `primary_container` for hero headers or main action buttons. This provides a "glow" that flat hex codes cannot replicate.

---

## 3. Typography: Editorial Authority
Typography is our primary tool for storytelling. We use a high-contrast scale to create clear entry points for the eye.

- **Display & Headlines (Plus Jakarta Sans):** These are the "Voice" of the system. Large, bold, and modern. Use `display-lg` for hero sections with tight letter-spacing to feel impactful and "kinetic."
- **Titles & Body (Manrope):** These are the "Function" of the system. Manrope offers exceptional legibility. Use `body-lg` (1rem) for standard reading and `label-md` for metadata or eyebrow text.
- **Visual Weighting:** Headlines should always be `inverse_surface` or `on_surface` to ensure maximum contrast against their backgrounds.

---

## 4. Elevation & Depth: Tonal Layering
We move away from traditional "Drop Shadows" in favor of light-based depth and glassmorphism.

- **The Layering Principle:** Depth is achieved by stacking surface tokens. A card should be `surface_container_lowest` (white) sitting on a `surface` (#f6f6f6) background.
- **Glassmorphism:** For floating navigation or modal overlays, use a semi-transparent version of `surface_container` with a `backdrop-blur` of 20px. This makes the interface feel integrated into the environment.
- **Ambient Shadows:** If a shadow is required for a floating CTA, use a highly diffused blur (24px–48px) at 6% opacity, tinted with the `primary` color to create a warm, natural glow rather than a grey smudge.
- **The "Ghost Border":** For input fields or cards where definition is mandatory, use `outline_variant` at 15% opacity. Never use 100% solid borders.

---

## 5. Components: The Building Blocks

### Buttons (Kinetic Actions)
- **Primary:** Filled with `primary_container` (#fd8b00), text in `on_primary_container`. Shape: `ROUND_EIGHT` (0.5rem). High-energy hover state: scale 102%.
- **Secondary:** Ghost style with a "Ghost Border" (15% `outline_variant`). 
- **Tertiary:** Text-only with an underline that expands on hover.

### Cards & Layout Containers
- **The Rule of Zero Dividers:** Never use horizontal lines to separate content. Use vertical whitespace (32px, 48px, or 64px) or a background color shift to `surface_container_high`.
- **Rounding:** All cards and containers must adhere to `xl` (1.5rem) for large containers and `DEFAULT` (0.5rem) for smaller interactive elements.

### Inputs & Selection
- **Input Fields:** Use `surface_container_low` for the fill. On focus, transition the background to `surface_container_lowest` and apply a 2px `primary` bottom-border only.
- **Chips:** Highly rounded (`full`) using `secondary_container` backgrounds. Use for category filtering or tags.

### Kinetic Elements (Signature)
- **Image Overlaps:** Images should frequently break the grid, overlapping background containers by 20–40px to create a sense of movement.
- **Iconography:** Use thick-stroke (2pt) icons that match the weight of the `label-md` typography.

---

## 6. Do's and Don'ts

### Do:
- **Do** use massive amounts of whitespace between major sections (e.g., 120px+).
- **Do** stagger your grid. Place an image on the left and text on the right, then flip it for the next section to maintain "Kinetic" flow.
- **Do** use the `primary` orange color as a highlight for specific keywords within headlines.

### Don't:
- **Don't** use pure black (#000). Use the `inverse_surface` (#0c0f0f) for dark sections to maintain depth.
- **Don't** use standard 1px borders for cards. Use tonal shifts or ambient shadows.
- **Don't** overcrowd sections. If an element doesn't serve the "story," remove it.
- **Don't** use sharp corners. Every interactive element must have at least a `DEFAULT` (0.5rem) radius to feel approachable and modern.
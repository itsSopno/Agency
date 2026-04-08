```markdown
# Design System Specification: The Architectural Authority

## 1. Overview & Creative North Star
This design system is built upon the Creative North Star of **"Architectural Authority."** Unlike standard agency templates that rely on rigid grids and boxy containers, this system treats digital space as a physical environment. We emphasize growth and trust through expansive whitespace, intentional asymmetry, and a high-end editorial aesthetic. 

The goal is to move away from "web-native" tropes (like heavy borders and flat buttons) toward a "digital-luxe" experience. We achieve this by using dramatic typographic scales and a layering philosophy that mimics fine stationery and glass architectural surfaces.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep, authoritative blues and crisp whites, punctuated by high-energy electric blue accents to signal innovation.

### The "No-Line" Rule
To maintain a premium, editorial feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through tonal shifts. For example, a `surface-container-low` (#f2f4f6) section should sit directly against a `surface` (#f7f9fb) background. This creates a soft, sophisticated transition that feels more "designed" than a standard line.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested layers. Use the surface-container tiers to create depth:
- **Base Layer:** `surface` (#f7f9fb)
- **Primary Content Blocks:** `surface_container_lowest` (#ffffff) for maximum "lift" and clarity.
- **Secondary Utility Zones:** `surface_container` (#eceef0) or `surface_container_high` (#e6e8ea) to denote "sunken" or auxiliary content.

### The "Glass & Gradient" Rule
To move beyond a flat UI, main CTAs and hero elements should utilize subtle gradients. Transitioning from `primary` (#000000) to `primary_container` (#131b2e) provides a visual "soul" and depth. For floating navigation or cards, use **Glassmorphism**: apply a semi-transparent `surface_container_lowest` with a 20px-40px backdrop blur to allow background tones to bleed through organically.

---

## 3. Typography
The typography strategy is built on a high-contrast pairing of **Manrope** (for authoritative, modern headlines) and **Inter** (for high-performance functional text).

- **Display & Headlines (Manrope):** Use `display-lg` (3.5rem) and `headline-lg` (2rem) to create editorial "moments." These should be bold and carry significant letter-spacing (-0.02em) to feel tightly curated.
- **Body & Labels (Inter):** Inter provides the "Trustworthy" pillar. `body-lg` (1rem) is the workhorse for narrative text, while `label-md` (0.75rem) should be used for metadata, often in uppercase with +0.05em tracking for a premium technical look.
- **Visual Hierarchy:** Headlines should never feel "crowded." Ensure the line-height for `display-md` is generous (1.2 - 1.3) to allow the letterforms to breathe.

---

## 4. Elevation & Depth
In this design system, depth is a matter of light and shadow, not lines and boxes.

### The Layering Principle
Avoid the "card on gray background" cliché. Instead, stack tiers:
- Place a `surface_container_lowest` card on a `surface_container_low` section. The subtle contrast (pure white on off-white) creates a "soft lift" that feels natural and expensive.

### Ambient Shadows
When a component must float (e.g., a primary dropdown or a hero card), use **Ambient Shadows**:
- **Color:** Use a 6% opacity version of `on_surface` (#191c1e).
- **Style:** Extra-diffused. For example: `0px 20px 40px rgba(25, 28, 30, 0.06)`. This mimics natural light rather than a harsh digital drop shadow.

### The "Ghost Border" Fallback
If a border is required for accessibility, use a **Ghost Border**:
- Apply `outline_variant` (#c6c6cd) at **15% opacity**. It should be felt more than seen, providing a "suggestion" of a boundary.

---

## 5. Components

### Buttons
- **Primary:** High-contrast `on_primary` text on a `primary` background. Apply a `xl` (0.75rem) corner radius. Use a subtle gradient transition to `primary_container` on hover.
- **Secondary:** Use `secondary_container` (#d5e3fd) with `on_secondary_container` (#57657b) text. No border.
- **Tertiary:** Pure text using `on_tertiary_container` (#008cc7) with a 2px underline that appears only on hover.

### Cards & Lists
- **Rule:** Forbid divider lines. 
- Use `surface_container_lowest` for the card body. 
- Separate internal list items with vertical whitespace (16px–24px) or a 4px wide vertical accent of `tertiary_fixed_dim` (#89ceff) on the left of the active item.

### Input Fields
- **State:** Unfocused inputs should use `surface_container_high` with no border. 
- **Focus:** Transition to `surface_container_lowest` with a 1px "Ghost Border" and a subtle glow using `surface_tint` (#565e74) at 10% opacity.

### Chips
- **Selection Chips:** Use `secondary_fixed` (#d5e3fd) with `on_secondary_fixed` (#0d1c2f). 
- **Shape:** Use the `full` (9999px) roundedness scale to contrast with the more structured `xl` (0.75rem) corners of buttons.

---

## 6. Do's and Don'ts

### Do:
- **Embrace Asymmetry:** Offset your headline and body copy to create a sophisticated, editorial "unbalanced" look.
- **Use "Space as a Feature":** If a section feels crowded, double the padding. This system relies on "generous whitespace" to signal premium quality.
- **Layer Tones:** Use `surface_dim` for footer backgrounds to ground the application.

### Don't:
- **Use High-Contrast Dividers:** Never use a 100% opaque `outline` for a line. It breaks the "Architectural" flow.
- **Overuse the Accent:** The electric blue (`on_tertiary_container`) is a "growth" signal. Use it for CTAs and status indicators only. If overused, the system loses its professional "Trustworthy" anchor.
- **Crowd the Typography:** Don't use `display` sizes in tight containers. Give them at least 80px of breathing room on all sides.

### Accessibility Note
While we prioritize tonal transitions over lines, ensure that the contrast between `on_surface` and `surface_container` tiers meets WCAG AA standards for all functional text and interactive triggers.
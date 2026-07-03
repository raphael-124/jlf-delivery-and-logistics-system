# Design System Document: Urban Kineticism

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Pulse"**
This design system moves away from the static, boxy nature of traditional utility apps to embrace the movement and vibrant energy of Osun State. We are not just building a delivery tool; we are building a digital infrastructure that feels as reliable as stone and as fast as a heartbeat. 

The aesthetic is **"Sophisticated Localism"**—an editorial-inspired interface that uses bold, authoritative typography and layered depth to create a premium experience. We break the "template" look through:
*   **Intentional Asymmetry:** Overlapping image assets and text to create a sense of forward motion.
*   **Tonal Authority:** Using Deep Navy not just as a color, but as a structural anchor.
*   **Breathing Room:** Utilizing expansive white space to ensure clarity during high-stress outdoor navigation.

---

## 2. Colors & Surface Philosophy
The palette is rooted in trust (Deep Navy) and urgency (Bright Orange), optimized for the high-glare environment of Nigerian sunlight.

### Primary Palette
*   **Primary (`#002651`):** Use for core branding and high-importance interaction states.
*   **Primary Container (`#1A3C6B`):** Our signature "Deep Navy." Use for hero headers and primary navigational backgrounds.
*   **Secondary (`#964900`):** Use for sophisticated accents.
*   **Secondary Container (`#FC820C`):** Our "Bright Orange." Reserved strictly for CTAs and critical motion indicators.

### The "No-Line" Rule
**Lines are a sign of weak hierarchy.** This system prohibits the use of 1px solid borders for sectioning. Boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface-container-low` section against a `surface` background.
2.  **Tonal Transitions:** Using subtle gradients between `primary` and `primary-container`.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Background (`#F8F9FA`):** The base canvas.
*   **Surface Lowest (`#FFFFFF`):** Floating cards or high-priority content.
*   **Surface Container High (`#E7E8E9`):** Inset areas like search bars or secondary content wells.
*   **The Glass Rule:** For floating navigation bars or SOS buttons, use semi-transparent `primary-container` with a 20px backdrop-blur to create a "frosted glass" effect that keeps the user grounded in their current context.

---

## 3. Typography
We use a dual-font strategy to balance high-end editorial style with rugged outdoor readability.

*   **Display & Headlines (Plus Jakarta Sans):** Chosen for its geometric clarity and bold presence. 
    *   *Usage:* Use `display-lg` for welcome screens and `headline-md` for trip destinations. These should always be high-contrast (on-background or on-primary) to ensure readability at a glance.
*   **Titles & Body (Work Sans):** A hardworking sans-serif that excels at small scales.
    *   *Usage:* `title-md` for list headers; `body-lg` for all instructional text.
*   **Labels (Work Sans):** `label-md` is reserved for micro-data (e.g., "₦", "Arrival Time").

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, mimicking the way natural light hits stacked materials.

*   **The Layering Principle:** To lift a card, do not reach for a shadow first. Instead, place a `surface-container-lowest` (#FFFFFF) element onto a `surface-container` background.
*   **Ambient Shadows:** Where physical separation is required (e.g., a floating "Request Ride" drawer), use a custom shadow: `Y: 12, Blur: 24, Color: rgba(26, 60, 107, 0.08)`. Note the tint—we never use pure black for shadows; we use a diluted version of our Navy.
*   **The Ghost Border:** If a form field requires a container, use `outline-variant` at 20% opacity. It should feel like a suggestion of a border, not a fence.

---

## 5. Components

### Buttons & Interaction
*   **Primary Action:** `secondary-container` (Orange) background with `on-secondary-container` text. Apply `xl` (1.5rem) roundedness. Minimum height: 56px to exceed the 48px tap target requirement.
*   **Ghost Action:** No background, `primary` text, bold weight. Used for secondary choices like "Add Note."

### Cards & Lists (The "No Divider" Mandate)
Forbid the use of divider lines. To separate list items:
1.  Increase vertical padding (using the `lg` spacing scale).
2.  Use a subtle `surface-container-low` background on every second item (zebra striping).
3.  Use "Organic Grouping"—group related items on a single white card with `xl` corners.

### Input Fields
*   **Structure:** Floating labels using `label-md`. 
*   **Currency Input:** The Naira symbol (₦) must be fixed as a prefix in `title-lg` weight to ensure financial clarity.
*   **States:** Error states use `error` (#BA1A1A) but must also include a "Danger" icon to assist users with color-blindness.

### Adaptive Skeleton States
Instead of generic gray bars, use a subtle pulse animation that transitions from `surface-container` to `surface-container-high`. The skeleton should mirror the final component's `roundedness-xl` geometry exactly.

---

## 6. Do's and Don'ts

### Do
*   **Do** use Nigerian Naira (₦) as the primary currency unit, always placed before the value.
*   **Do** leverage the `secondary-container` (Orange) for the SOS/Safety features to ensure high visibility against the Navy UI.
*   **Do** use asymmetrical image cropping for local landmarks to give the app a custom, high-end travel feel.

### Don't
*   **Don't** use 1px black or gray borders. If you feel you need a line, use a 4px gap of background color instead.
*   **Don't** use standard Material Design blue. Only use the specified Deep Navy tokens to maintain the premium brand identity.
*   **Don't** drop tap targets below 48px. In the heat of Osogbo traffic, the user's precision is limited; design for the thumb, not the eye.
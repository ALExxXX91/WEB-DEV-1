# AGENTS.md — Engineering & Design Rules

> **Scope:** Governs all architectural, markup, styling, animation, and documentation decisions for the **Ranit Karmakar** (Independent Visual Designer, Video Producer & Comic Artist) portfolio website.
> **Content Architecture:** All editable portfolio copy, projects, services, about facts, testimonials, showreel settings, and contact links live in `data/content.js` so content and media assets can be swapped without touching core layout code.

---

## 1. Core Engineering Mandates

### 1.1 Semantic HTML5 First
- Use meaningful structural landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<aside>`, and `<footer>`.
- Maintain a strict heading hierarchy: exactly **one `<h1>`** per document, followed sequentially by `<h2>`, `<h3>`, etc., without skipping levels for styling.
- Follow the exact page section order and matching navigation order:
  **`Hero → Selected Work → Showreel (only when a real video file is configured) → Services → About → Contact → Footer`**.
- Use native interactive elements: `<a href>` for navigation, `<button type="button">` for UI actions (drawer toggles, modals, clipboard copy, accordions, filter tabs). Never attach click handlers to `<div>` or `<span>`.
- Provide accessible names (`aria-label`, `aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-hidden="true"` on purely decorative SVGs/canvases), a visible-on-focus skip link (`<a href="#main-content">`), and valid `alt` attributes on images.

### 1.2 Modular CSS with Custom Properties
- Organize `styles.css` into clearly demarcated, commented modules:
  1. **Design Tokens (`:root`)** — Black and neon green palette, semantic surfaces/text/borders, typography stacks (`Schibsted Grotesk` + `Instrument Serif` italic hero accent only), consistent type scale (`>= 16px` body, `>= 13px` labels), spacing rhythm, layout grid variables, motion easings, and z-index layers.
  2. **Modern CSS Reset & Base** — Predictable `box-sizing`, accessible defaults, selection styles, focus rings, and smooth scroll rules.
  3. **Layout Primitives** — Shared container (`--container-max`), consistent horizontal margins (`--gutter-x`), 12-column grid utilities, hairline dividers, and consistent section vertical spacing (`--section-space`).
  4. **Interactive Background** — Single fixed `<canvas>` dot-grid layer across the whole site (no stacked secondary background canvases).
  5. **Component Modules** — Navigation & Mobile Drawer, Balanced Three-Column Editorial Hero + Slim Real-Facts Strip, Selected Work Filter Tabs & Grid, Conditional Showreel Section, Services Accordion, About Section, Contact & Project Brief Form, Clean Footer, and Interactive Modals.
  6. **Motion, States & Reduced-Motion Overrides** — Scroll reveals, hover transitions, and `@media (prefers-reduced-motion: reduce)`.
- Never hardcode raw hex colors, arbitrary z-index magic numbers, or one-off easing curves inside component selectors when a semantic custom property exists.
- Keep selector specificity low and predictable (single class or BEM-style `.block__element--modifier`); avoid `!important` except in accessibility utility overrides if strictly necessary.

### 1.3 Zero Bloated CSS Frameworks
- **No external CSS frameworks or utility libraries** (no Tailwind CSS, Bootstrap, Bulma, Material UI, or component kits).
- **No heavy runtime animation libraries** required for core layout or micro-interactions; implement choreography using native CSS transitions/keyframes, `IntersectionObserver`, and lightweight vanilla JavaScript (`requestAnimationFrame`).
- The only permitted external network dependency is **Google Fonts** for the active typography pairing: **`Schibsted Grotesk`** (all headings, UI, and body text) and **`Instrument Serif`** italic (reserved exclusively for the accent word in the hero headline). Do not load `Syne`, `DM Sans`, or `IBM Plex Mono`.

### 1.4 Mobile-First Responsiveness
- Author all base styles for narrow mobile viewports first (`320px+`), progressively enhancing layouts upward using `min-width` media queries:
  - `sm`: `@media (min-width: 480px)`
  - `md`: `@media (min-width: 768px)`
  - `lg`: `@media (min-width: 992px)` / `@media (min-width: 1024px)` (full 12-column editorial desktop grid & desktop nav)
  - `xl`: `@media (min-width: 1280px)`
- Use fluid `clamp()` functions for display headings and vertical section padding so proportions scale smoothly without jarring breakpoint jumps.
- Verify the hero across `1366×768`, `1440×900`, `1920×1080`, and `390px` mobile viewports. On mobile (`390px`), the primary `"View Selected Work"` CTA must be clearly visible on the first screen.
- Gate hover-only pointer interactions (such as `cursor: none` and the floating lerp cursor pill) behind `@media (hover: hover) and (pointer: fine)` so touch devices never lose visual affordances.
- Ensure zero horizontal overflow (`overflow-x: clip`) across all viewport widths and keep interactive touch targets at least `44×44px` on mobile.

### 1.5 Visual Restraint & Human Editorial Craft
- **No generic gradients** (no purple/blue SaaS mesh backgrounds, no rainbow borders, no decorative radial blobs).
- **No cheesy glow effects** (no neon `box-shadow` halos, no `text-shadow` bloom).
- **No AI-template clichés:** Do not use `"//"` separators, decorative section numbers (`01`, `02`, `03`), geographic coordinates, viewfinder corner brackets, fake technical HUD labels, or physics gimmicks. Minimize pills, borders, and boxes inside boxes; write direct, plain headings and copy.
- Depth and hierarchy come strictly from **surface contrast (`#0B0B0D` vs. `#141418`)**, **1px hairlines (`rgba(255, 255, 255, 0.09)`)**, **typographic scale**, **clean alignment**, and the **single interactive dot-grid background** that lights up in neon green (`#D4FF3F`) near the cursor (or ripples gently on touch screens).

### 1.6 Mandatory File Documentation
- **Explain every file you create or significantly modify:**
  - Include a concise top-of-file header comment describing the file's role and architecture (where the file format supports comments).
  - Summarize every modified/created file's purpose, key design choices, and dependencies in your response to the user.

---

## 2. Accessibility & Performance Checklist

Before considering any page or component complete, verify:
- [ ] All text meets WCAG 2.1 AA contrast (`>= 4.5:1` for body/UI copy, `>= 3:1` for large display text). Body text is at least `16px` and labels are at least `13px`.
- [ ] Keyboard navigation reaches every link, filter tab, button, accordion item, project card, form input, and modal close control with a clearly visible `:focus-visible` indicator.
- [ ] Modals and mobile drawers manage focus sensibly and close cleanly on `Escape` or backdrop click.
- [ ] Animations animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`) and gracefully collapse or disable under `prefers-reduced-motion: reduce`.
- [ ] Interactive `<canvas>` loops pause when off-screen (`IntersectionObserver`) or when the tab is hidden (`document.visibilityState`) to preserve battery and frame rate.

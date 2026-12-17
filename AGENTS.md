# AGENTS.md — Engineering & Design Rules

> **Scope:** Governs all architectural, markup, styling, animation, and documentation decisions for the **KOVA STUDIO** (Creative Technologist & Visual Studio) flagship website.
> **Note on PRD:** `PRD.md` was not present in the workspace when this file was initialized; once added, reconcile studio identity, project copy, and functional requirements against `PRD.md` without violating the core engineering rules below.

---

## 1. Core Engineering Mandates

### 1.1 Semantic HTML5 First
- Use meaningful structural landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<aside>`, and `<footer>`.
- Maintain a strict heading hierarchy: exactly **one `<h1>`** per document, followed sequentially by `<h2>`, `<h3>`, etc., without skipping levels for styling.
- Use native interactive elements: `<a href>` for navigation, `<button type="button">` for UI actions (drawer toggles, modals, clipboard copy, accordions). Never attach click handlers to `<div>` or `<span>`.
- Provide accessible names (`aria-label`, `aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-hidden="true"` on purely decorative SVGs/canvases), a visible-on-focus skip link (`<a href="#main-content">`), and valid `alt` attributes or roles on media containers.

### 1.2 Modular CSS with Custom Properties
- Organize `styles.css` into clearly demarcated, commented modules:
  1. **Design Tokens (`:root`)** — Primitive palette, semantic surfaces/text/borders, typography stacks & fluid `clamp()` scales, spacing rhythm, layout grid variables, motion easings/durations, and z-index layers.
  2. **Modern CSS Reset & Base** — Predictable `box-sizing`, accessible defaults, selection styles, focus rings, and smooth scroll rules.
  3. **Layout Primitives** — Container, 12-column grid utilities, hairline dividers, and section spacing.
  4. **Component Modules** — Floating Navigation, Hero & Showreel Stage, Sticky Section Index, Asymmetric Bento Grid, Floating Cursor Pill, Practice Accordion & Repulsion Field, Footer, and Interactive Modals.
  5. **Motion, States & Reduced-Motion Overrides** — Scroll reveals, hover transitions, and `@media (prefers-reduced-motion: reduce)`.
- Never hardcode raw hex colors, arbitrary z-index magic numbers, or one-off easing curves inside component selectors when a semantic custom property exists.
- Keep selector specificity low and predictable (single class or BEM-style `.block__element--modifier`); avoid `!important` except in accessibility utility overrides if strictly necessary.

### 1.3 Zero Bloated CSS Frameworks
- **No external CSS frameworks or utility libraries** (no Tailwind CSS, Bootstrap, Bulma, Material UI, or component kits).
- **No heavy runtime animation libraries** required for core layout or micro-interactions; implement choreography using native CSS transitions/keyframes, `IntersectionObserver`, and lightweight vanilla JavaScript (`requestAnimationFrame`).
- The only permitted external network dependency is **Google Fonts** for the editorial typography pairing (`Syne`, `DM Sans`, and `IBM Plex Mono`).

### 1.4 Mobile-First Responsiveness
- Author all base styles for narrow mobile viewports first (`320px+`), progressively enhancing layouts upward using `min-width` media queries:
  - `sm`: `@media (min-width: 480px)`
  - `md`: `@media (min-width: 768px)`
  - `lg`: `@media (min-width: 992px)` (full 12-column editorial desktop grid & desktop nav)
  - `xl`: `@media (min-width: 1280px)`
- Use fluid `clamp()` functions for display headings, section statements, and vertical section padding so proportions scale smoothly without jarring breakpoint jumps.
- Gate hover-only pointer interactions (such as `cursor: none` and the floating lerp cursor pill) behind `@media (hover: hover) and (pointer: fine)` so touch devices never lose visual affordances.
- Ensure zero horizontal overflow (`overflow-x: clip`) across all viewport widths and keep interactive touch targets at least `44×44px` on mobile.

### 1.5 Visual Restraint & Editorial Discipline
- **No generic gradients** (no purple/blue SaaS mesh backgrounds, no rainbow borders, no decorative radial blobs).
- **No cheesy glow effects** (no neon `box-shadow` halos, no `text-shadow` bloom).
- Depth and hierarchy come strictly from **surface contrast (`#0B0B0D` vs. `#141418`)**, **1px hairline geometry (`rgba(255, 255, 255, 0.08)`)**, **typographic scale**, **generous negative space**, and **disciplined kinetic motion** ported from `DESIGN.md`.

### 1.6 Mandatory File Documentation
- **Explain every file you create or significantly modify:**
  - Include a concise top-of-file header comment describing the file's role and architecture (where the file format supports comments).
  - Summarize every created file's purpose, key design choices, and dependencies in your response to the user.

---

## 2. Accessibility & Performance Checklist

Before considering any page or component complete, verify:
- [ ] All text meets WCAG 2.1 AA contrast (`>= 4.5:1` for body/UI copy, `>= 3:1` for large display text).
- [ ] Keyboard navigation reaches every link, button, accordion item, project card, and modal close control with a clearly visible `:focus-visible` indicator.
- [ ] Modals and mobile drawers trap or manage focus sensibly and close cleanly on `Escape` or backdrop click.
- [ ] Animations animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`) and gracefully collapse or disable under `prefers-reduced-motion: reduce`.
- [ ] Interactive `<canvas>` loops pause when off-screen (`IntersectionObserver`) or when the tab is hidden (`document.visibilityState`) to preserve battery and frame rate.

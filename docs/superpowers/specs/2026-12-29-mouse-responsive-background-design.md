# Subtle Mouse-Responsive Global Background — Design Spec

**Date:** 2026-12-29  
**Status:** Approved  
**Scope:** Global background layer (`.ambient-backdrop`) across `index.html`, all 6 `work/*.html` case-study pages, `styles.css`, and `main.js`.

## Intent & Why

Transform the portfolio's global background into a minimal, tactile, atmospheric backdrop that responds smoothly to cursor movement across the entire site—creating a quiet sense of craft and depth without competing with the central portrait, typography, project cards, or testimonials.

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Full-viewport cursor-responsive diffused spotlight blending ultra-low-opacity lime accent (`#D4FF3F`) with neutral charcoal tones and smooth trailing inertia.
  - Persistent ambient texture independent of cursor motion: fine monochromatic film grain + faint organic flowing topographic contour lines with gentle CSS drift.
  - Almost imperceptible interactive atmospheric depth/parallax on the background contour and light layers driven by smoothed CSS custom properties.
  - Consistent coverage across every section while scrolling on `index.html` and all 6 `work/*.html` pages.
  - Graceful touch-device ambient fallback and strict `prefers-reduced-motion: reduce` compliance.
- **Non-Goals:**
  - Redesigning any foreground section, hero portrait, showreel, bento grid, lab cards, services accordion, or footer.
  - Removing or altering intentional section-local visuals (`#hero-field` architectural grid, `#hero-contour-canvas` wireframe, portrait studio key wash).
- **Anti-Goals:**
  - Obvious particle systems, floating dust dots, sharp circular glows, neon halos, or distracting geometric noise.
  - Heavy WebGL/Three.js or continuous background `<canvas>` loops.
  - Any reduction in WCAG AA text contrast, pointer-event interference, or horizontal overflow.

## Constraints

- Vanilla HTML5, modular CSS with `:root` custom properties, and zero-dependency vanilla JS (per `AGENTS.md`).
- Background stays strictly behind all content (`z-index: var(--z-canvas)` / `0`, `pointer-events: none`, `overflow: hidden`).
- Cursor coordinates and parallax offsets written as CSS custom properties directly on `#ambient-backdrop` (scoped containment to avoid full-document style invalidation).
- All animated properties must be GPU-compositor friendly (`transform`, `opacity`).
- Single `requestAnimationFrame` inertia loop that sleeps automatically when settled, when `document.hidden` is true, on coarse/touch pointers, or under `prefers-reduced-motion: reduce`.
- Keep shared `ambientPointer` (`x`, `y`, `strength`) updated so `#hero-contour-canvas` in `main.js` continues operating with zero regression.

## Approaches Considered

1. **Pure CSS + Inline SVG + Lightweight `rAF` CSS-Variable Layer (Selected):** Retire `#ambient-bg-canvas` and replace it inside `.ambient-backdrop` with compositor-only CSS/SVG layers (studio wash, dual seamless SVG topographic contour layers, diffused cursor spotlight, monochromatic film grain) driven by lerped CSS custom properties. Matches the CSS-first, no-particles, low-overhead requirements cleanly.
2. **Retain & Tune `#ambient-bg-canvas` 2D Canvas:** Rejected because it relies on a continuous 2D canvas loop and particle system, contradicting the explicit preference for CSS gradients/animations and zero obvious particle systems.
3. **WebGL / Fragment Shader Distortion:** Rejected as unnecessary runtime and GPU complexity for soft radial lighting and hairline contours.

## Layer Architecture (Approved)

Inside `<div class="ambient-backdrop" id="ambient-backdrop" aria-hidden="true">`:
1. `.ambient-backdrop__light` — Deep `#0B0B0D` base with slow charcoal and whisper-lime studio washes that subtly counter-shift with cursor parallax.
2. `.ambient-backdrop__topo--far` & `.ambient-backdrop__topo--near` — Two seamless inline-SVG organic topographic line fields (~2.5–4% opacity) whose inner `::before` pseudo-elements drift gently via CSS `@keyframes` while the outer wrappers apply subtle opposing `translate3d` + micro-scale cursor parallax (`--bg-parallax-x`, `--bg-parallax-y`, `--bg-topo-scale`).
3. `.ambient-backdrop__spotlight` — Soft multi-stop radial gradient (`#D4FF3F` at ~4–6% into neutral charcoal) moved purely via `transform: translate3d(calc(var(--bg-cursor-x) - 50%), calc(var(--bg-cursor-y) - 50%), 0)` and `opacity: var(--bg-cursor-alpha)`. Swaps to a gentle CSS ambient orbit on touch/coarse-pointer devices.
4. `.ambient-backdrop__grain` — Fine monochromatic SVG fractal noise overlay, visible independently of cursor motion.

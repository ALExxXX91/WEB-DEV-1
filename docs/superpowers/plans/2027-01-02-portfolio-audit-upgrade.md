# WEB-DEV-1 Portfolio Audit Upgrade Implementation Plan

> **Goal:** Raise the `WEB-DEV-1` personal portfolio (`https://alexxxx91.github.io/WEB-DEV-1/`) from 74/100 (UX 76, Performance 61, Accessibility 70, SEO 81) to production-grade performance, refined editorial hierarchy, WCAG 2.1 AA accessibility, and solid technical SEO — while keeping all 6 portfolio items strictly as placeholders with reusable 3-block case-study scaffolding.

**Architecture:** Zero-framework semantic HTML5, modular CSS custom properties (`styles.css`), centralized editable data store (`data/content.js`), lightweight vanilla JS (`main.js`), and a dedicated deferred raw WebGL2 fragment shader module (`bg-shader.js`, ~5 KB, zero Three.js overhead) behind an instant CSS obsidian fallback.

**Tech Stack:** Semantic HTML5, Modular CSS3 (`clamp()`, `:focus-visible`, `prefers-reduced-motion`), Vanilla ES6 JS, Raw WebGL2 GLSL ES 3.00 fragment shader (with WebGL1 / CSS fallback), Pillow for WebP/JPEG compression, Headless Chrome CDP for verification.

---

## Baseline Audit Diagnosis (Measured Locally Before Changes)

| Metric / Finding | Baseline Observation | Root Cause | Fix |
|---|---|---|---|
| **Desktop FPS** | `27.3 fps` | 11 `<canvas>` elements + continuous 60fps 2D loops (`hero-contour-canvas`, `showreel-canvas`, 6 `project-canvas`) + full-screen animated SVG `feTurbulence` grain (`filmGrainShift`) | Replace ambient 2D canvas + SVG grain with 1 deferred WebGL2 shader quad (capped DPR <= 1.5, off-screen/hidden-tab pause); render procedural card/contour canvases statically on-demand & animate only on hover/focus |
| **FCP / LCP Delay (7.7s live audit)** | `656ms` even on `127.0.0.1` (`lcpElement: SPAN#site-nav-role`) | Render-blocking Google Fonts CSS (4 families incl. unused Instrument Serif), hero H1 + portrait hidden at `opacity: 0` until `main.js` + `2× rAF` + `120–260ms` delay + `850ms` transition; unoptimized portrait (`123 KB` 1050w WebP, `258 KB` 1500w WebP, `623 KB` JPG fallback) | Non-blocking Google Fonts (`media="print" onload`), cut Instrument Serif & 800 weight, remove `opacity: 0` LCP hiding on hero, preload hero WebP with `fetchpriority="high"`, re-encode portrait WebP/JPG (~55% smaller) |
| **Mobile Header Overlap** | Mobile 390px hero top tags clipped behind fixed `.site-header` | `.hero__editorial` mobile `padding-top: 4.9rem` too short for fixed nav pill | Increase mobile top padding to `5.75rem` and replace multi-pill row with a clean single-line discipline header |
| **Contrast & A11y (70/100)** | `--text-muted: #6e6e7a` (~3.9:1 FAIL AA); `.accordion-item__trigger` at `opacity: 0.55`; auto-rotating reviews lacked Pause control & fired `aria-live` automatically; `.form-input:focus` had `outline: none`; missing `scroll-padding-top` | Low-contrast muted tokens, missing WCAG 2.2.2 pause control, missing focus-not-obscured offset | Raise `--text-muted` to `#9494a4` (~6.5:1) & `--text-secondary` to `#b5b5c3` (~9.7:1); raise accordion idle opacity to `0.84`; add Pause/Play `<button>` for reviews; restore `#D9F99D` `:focus-visible` ring everywhere; add `scroll-padding-top: var(--nav-offset)` |
| **UI Clutter & Copy** | Duplicated section header (`02 / SELECTED WORK` marker immediately above `02 // Selected Portfolio`), awkward H1 trailing period (`"creative work ."`), excessive all-caps micro-labels | Decorative chrome competing with content hierarchy | Remove duplicate `.section-marker`, tighten H1 + 2–3 sentence intro, switch chrome to sentence case, align accent to `#D9F99D` |
| **Missing Scaffolding & SEO** | Modal used 5 custom blocks instead of clean 3-block (`Client & Problem`, `Deliverables`, `Outcome`) placeholder slots; no Proof Strip or FAQ accordion; JSON-LD only had `Person` | Missing conversion/scaffolding sections and `WebSite` + `LocalBusiness` schema | Add `proofStrip` and `faqs` in `data/content.js`, update modal + `work/*.html` scaffolding to 3-block structure, add `WebSite` & `LocalBusiness` (Kolkata) to JSON-LD `@graph`, refresh `robots.txt` & `sitemap.xml` |

---

## Global Constraints
- **Placeholder preservation:** Keep all 6 existing portfolio entries as placeholders; do NOT invent real client projects, case studies, or unverified metrics.
- **Zero bloated frameworks:** Vanilla HTML/CSS/JS + raw WebGL2 only (no Tailwind, Bootstrap, or Three.js bundle).
- **Accent color:** `#D9F99D` with `#0B0B0D` dark ink (>= 15:1 contrast).
- **File documentation:** Header comment on every created/significantly modified file and summary in final report.

## Review Focus
1. **WebGL2 unavailable / context lost:** Background falls back silently to the instant CSS obsidian radial/grid gradient with zero console errors.
2. **Reduced motion (`prefers-reduced-motion: reduce`):** Shader renders exactly 1 static frame and cancels rAF; review auto-rotation stays paused; UI keeps crisp color/opacity feedback without movement.
3. **Off-screen & hidden-tab pausing:** Scrolling past the hero/viewport trigger or switching tabs (`document.hidden`) stops the WebGL2 rAF loop cleanly and resumes on return.
4. **Keyboard-only & touch navigation:** Every control (`Quick View`, filter chips, review Prev/Next/Pause, modal close, FAQ & Services accordions) is a native `<button type="button">` reachable via Tab with visible `#D9F99D` focus rings and `Escape` dismissal.
5. **Zero layout shift (CLS ~ 0) & zero horizontal overflow:** Tested at 1440px desktop and 390px mobile with explicit image dimensions (`width`/`height`).

---

## Tasks

### Task 1: Optimize Images & Create Deferred Raw WebGL2 Live Background (`bg-shader.js`)
- **Modify:** Re-encode `assets/ranit-portrait-{600,1050}.webp`, `assets/ranit-portrait.webp`, and `assets/ranit-portrait-{600,1050}.jpg` with Pillow (`method=6, quality=80` WebP / progressive JPEG) while preserving aspect ratio (3:4) and sharpness.
- **Create:** `bg-shader.js` — Lightweight (~5 KB) raw WebGL2 (with WebGL1 fallback) full-screen single-quad fragment shader:
  - Deep obsidian charcoal surface (`#0B0B0D` base)
  - Slow organic flowing light mesh (domain-warped FBM / simplex waves)
  - Faint architectural grid lines
  - Subtle procedural GPU film grain (replaces heavy SVG `feTurbulence` DOM layer)
  - Restrained warm/lime-tinted (`#D9F99D`) pointer-reactive glow that preserves >= 12:1 text contrast
  - Mounts ONLY after FCP via `requestIdleCallback` (with `setTimeout(init, 250)` fallback)
  - Caps pixel ratio at `Math.min(window.devicePixelRatio || 1, 1.5)`
  - Pauses rAF automatically when hero/backdrop sentinel is scrolled out of view (`IntersectionObserver`) or `document.hidden === true`
  - Renders 1 static frame and halts rAF when `prefers-reduced-motion: reduce` is active
  - Exposes read-only `window.__PORTFOLIO_BG_DEBUG()` for automated verification

### Task 2: Update Editable Data Store (`data/content.js`)
- **Modify:** `data/content.js`
  - Update hero intro statement (concise 3-sentence plain-English intro grounded strictly in existing facts)
  - Add editable `proofStrip` array (client types & core deliverables slots — no fabricated names or numbers)
  - Keep all 6 placeholder `projects` intact and add clean `scaffolding` fields (`clientAndProblem`, `deliverables`, `outcome`) with subtle placeholder notes ready to swap in real mockups/case studies later
  - Add editable `faqs` starter array (5 concise practical questions about process, timelines, deliverables, AI workflow, and remote collaboration)

### Task 3: Refine HTML Markup, Visual Hierarchy, Accessibility & Technical SEO (`index.html`, `robots.txt`, `sitemap.xml`, `work/*.html`)
- **Modify:** `index.html`
  - Preload hero portrait WebP with `fetchpriority="high"`, make Google Fonts non-blocking, drop unused `Instrument Serif` & weight `800`
  - Expand JSON-LD to `@graph` with `Person`, `WebSite`, and `LocalBusiness` (Kolkata, India)
  - Replace ambient 2D grid + SVG grain DOM with `.ambient-backdrop` instant CSS obsidian fallback + `<canvas id="ambient-shader-canvas">` + scroll sentinel
  - Remove retired `#hero-field` canvas and duplicated `.section-marker` band
  - Polish Hero H1 (`Brand design, video & AI visuals for growing teams`), concise 2–3 sentence intro, single primary CTA (`View Selected Work`) + secondary CTA (`Discuss a Project`), single clean discipline line
  - Add sleek minimal **Proof Strip** section above `#work`
  - Add collapsible **FAQ Accordion** (`<section id="faq">`) above `#contact`
  - Refactor `#project-modal` to feature clean mockup slot + 3 reusable blocks: **Client & Problem**, **Deliverables**, and **Outcome**
- **Modify:** `work/*.html` (all 6 placeholder detail pages) to sync non-blocking fonts, `bg-shader.js`, and 3-block placeholder scaffolding labels cleanly
- **Verify/Update:** `robots.txt` and `sitemap.xml` (`lastmod: 2027-01-02`)

### Task 4: Polish Modular CSS & Motion System (`styles.css`)
- **Modify:** `styles.css`
  - Update `--accent: #d9f99d`, fix contrast on `--text-secondary` (`#b5b5c3`) and `--text-muted` (`#9494a4`)
  - Add `scroll-padding-top: var(--nav-offset)` on `html`; restore `#D9F99D` `:focus-visible` outlines on every control including `.form-input`
  - Remove LCP-blocking `opacity: 0` initial state on hero elements
  - Fix mobile hero top padding so nav never overlaps hero text
  - Style instant CSS obsidian gradient fallback + smooth WebGL2 canvas fade-in (`opacity 0 -> 1` once compiled)
  - Dial back all-caps tracked micro-labels to clean sentence case; tighten spacing to 4px grid
  - Style Proof Strip, refined Bento Cards, 3-block Case Study Modal, and FAQ Accordion
  - Apply `improve-animations` fixes: replace `scale(0)` + `ease-cubic-in` on `.cursor-pill` with `scale(0.92)` + `--ease-out`, tighten UI durations to `160–240ms`, add tactile `:active` press scale (`0.98`), gate hover transforms behind `@media (hover: hover) and (pointer: fine)`, refine `prefers-reduced-motion`

### Task 5: Upgrade Vanilla JS Architecture (`main.js`)
- **Modify:** `main.js`
  - Remove old 2D `initAmbientBackground()` and dead `initHeroField()` (now handled by deferred `bg-shader.js`)
  - Render `proofStrip` and `faqs` accordion with semantic `<button type="button">` and `aria-expanded` / `aria-controls`
  - Add Pause/Play `<button type="button">` to Hero Google Reviews carousel, pause auto-rotation on hover/focus/reduced-motion, silence `aria-live` during auto-rotation
  - Update `#project-modal` renderer for the clean 3-block scaffolding (`Client & Problem`, `Deliverables`, `Outcome`) + optional mockup preview slot
  - Optimize procedural canvases (`showreel`, `hero-contour-canvas`, 6 `project-canvas`es): cap DPR at `1.5`, render 1 crisp static frame lazily on `IntersectionObserver`, and animate **only while hovered/focused** (never 7 continuous 60fps loops eating CPU!)

### Task 6: QA Verification & GitHub Versioned Commit/Push
- Run headless Chrome CDP verification (`audit.mjs`) on desktop (1440px), mobile (390px), and `prefers-reduced-motion: reduce`.
- Visually inspect fresh AFTER screenshots (desktop hero, desktop full/sections, mobile hero, open 3-block modal).
- Confirm 60fps, faster FCP/LCP/transfer weight, off-screen WebGL2 pause, keyboard Tab & Escape navigation, zero console errors, zero broken assets.
- Stage, commit with a clear versioned message, and push to `origin/main` per global workspace rules.

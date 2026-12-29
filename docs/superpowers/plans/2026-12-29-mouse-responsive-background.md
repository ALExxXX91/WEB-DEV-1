# Subtle Mouse-Responsive Global Background Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static/canvas-particle `.ambient-backdrop` across `index.html` and all 6 `work/*.html` pages with a subtle, GPU-composited, mouse-responsive atmospheric background driven by CSS custom properties and a lightweight `requestAnimationFrame` inertia controller.

**Architecture:** All 7 HTML pages share one fixed `.ambient-backdrop` container (`z-index: 0`, `pointer-events: none`, `contain: strict`) holding five pure CSS/SVG layers: deep studio charcoal washes, far & near seamless SVG organic topographic contour fields, a diffused lime-and-charcoal cursor spotlight, and fine monochromatic 35mm film grain. A single vanilla JS `requestAnimationFrame` controller in `main.js` smoothly interpolates cursor coordinates and parallax offsets onto `#ambient-backdrop` CSS custom properties, keeps `ambientPointer` synced for `#hero-contour-canvas`, sleeps when idle or hidden, and defers to CSS ambient motion on touch devices or static fallback under `prefers-reduced-motion: reduce`.

**Tech Stack:** Semantic HTML5, Modular CSS3 with Custom Properties + Inline SVG data URIs, Zero-Dependency Vanilla JavaScript (`requestAnimationFrame`), Node `dev-server.js` for live verification.

**Spec:** `docs/superpowers/specs/2026-12-29-mouse-responsive-background-design.md`

## Global Constraints

- Zero external CSS frameworks, zero React, zero WebGL/Three.js, zero background `<canvas>` particle loops (per spec & `AGENTS.md`).
- Preserve `#0B0B0D` canvas, `#141418` card surfaces, `#D4FF3F` accent at very low opacity, existing typography, layout, hero portrait, `#hero-field`, `#hero-contour-canvas`, project cards, and testimonials untouched.
- Animate only compositor-friendly properties (`transform`, `opacity`).
- Update dynamic cursor custom properties on `#ambient-backdrop` (not `:root` or `body`) with `contain: strict` to prevent full-document style recalculation.
- Keep `z-index: var(--z-canvas)` (`0`), `pointer-events: none`, and zero horizontal overflow (`scrollWidth <= innerWidth`) across `375px`, `768px`, and `1440px` viewports.
- On touch/coarse-pointer devices, disable JS cursor tracking and enable a subtle CSS ambient spotlight drift; under `prefers-reduced-motion: reduce`, freeze all backdrop animations and stop the `rAF` loop.
- Maintain top-of-file header comments when modifying `index.html`, `styles.css`, and `main.js` (per `AGENTS.md` §1.6).

## Review Focus

- **Pointer never moves on page load (keyboard-only or scrolled-in visitor):** Spotlight must start invisible/resting (`--bg-cursor-alpha: 0` on desktop until first `pointermove`) rather than snapping to `(0, 0)` top-left corner.
- **Pointer leaves viewport or window loses focus (`mouseleave` / `blur`):** Spotlight alpha and parallax offsets must smoothly ease back to `0` and then put the `rAF` loop to sleep so no spotlight stays stuck at a screen edge.
- **Hero contour wireframe dependency (`#hero-contour-canvas`):** Because `initHeroContourField()` reads `ambientPointer.x`, `ambientPointer.y`, and `ambientPointer.strength`, the refactored `initAmbientBackground()` must continue smoothing those exact fields so the hero contour stays interactive.
- **Live `prefers-reduced-motion` toggle and hidden-tab pause:** Toggling `prefers-reduced-motion: reduce` at runtime or switching tabs (`visibilitychange`) must cancel any active `rAF` frame and reset parallax/spotlight CSS variables cleanly.
- **Subpage parity (`work/*.html`):** Every case-study page under `work/` uses `../styles.css` and `../main.js`; all 6 pages must receive the exact `.ambient-backdrop` markup so none render an orphaned `#ambient-bg-canvas` or miss the spotlight/topographic layers.

---

### Task 1: Update Global Backdrop Markup Across Home and All Case-Study Pages

**Files:**
- Modify: `index.html:1-20,121-135`
- Modify: `work/monochrome-identity.html:112-120`
- Modify: `work/kinetic-commercial-reel.html:112-120`
- Modify: `work/neo-calcutta-ai.html:112-120`
- Modify: `work/creator-thumbnail-system.html:112-120`
- Modify: `work/product-launch-film.html:112-120`
- Modify: `work/hybrid-ai-lookbook.html:112-120`

**Interfaces:**
- Produces DOM structure required by Task 2 (CSS) and Task 3 (JS):
  - Container: `<div class="ambient-backdrop" id="ambient-backdrop" aria-hidden="true">`
  - Child layers in exact stacking order:
    1. `<div class="ambient-backdrop__light"></div>`
    2. `<div class="ambient-backdrop__topo ambient-backdrop__topo--far"></div>`
    3. `<div class="ambient-backdrop__topo ambient-backdrop__topo--near"></div>`
    4. `<div class="ambient-backdrop__spotlight"></div>`
    5. `<div class="ambient-backdrop__grain"></div>`

- [ ] **Step 1: Verify current `.ambient-backdrop` markup count across all 7 HTML pages**

Run: `Select-String -Path "index.html","work\*.html" -Pattern "ambient-bg-canvas"`
Expected: 7 matches (one per HTML page).

- [ ] **Step 2: Replace `.ambient-backdrop` markup in `index.html` and all 6 `work/*.html` pages**

In each of the 7 HTML files, replace `<canvas id="ambient-bg-canvas" ...>` inside `.ambient-backdrop` with the `id="ambient-backdrop"` attribute and the five pure-CSS layer elements listed in Interfaces above. Update the top header comment in `index.html` to reflect the CSS/SVG mouse-responsive atmospheric backdrop.

- [ ] **Step 3: Verify markup parity and zero remaining `ambient-bg-canvas` references in HTML**

Run:
```powershell
Select-String -Path "index.html","work\*.html" -Pattern "ambient-bg-canvas"
Select-String -Path "index.html","work\*.html" -Pattern "ambient-backdrop__spotlight"
Select-String -Path "index.html","work\*.html" -Pattern "ambient-backdrop__topo--near"
```
Expected: 0 matches for `ambient-bg-canvas`, 7 matches for `ambient-backdrop__spotlight`, 7 matches for `ambient-backdrop__topo--near`.

---

### Task 2: Author Modular CSS Atmosphere, Topographic Patterns, Cursor Spotlight & Fallbacks

**Files:**
- Modify: `styles.css:1-35,245-345,3555-3608`

**Interfaces:**
- Consumes DOM structure from Task 1 (`.ambient-backdrop`, `__light`, `__topo--far`, `__topo--near`, `__spotlight`, `__grain`).
- Consumes CSS custom properties written on `#ambient-backdrop` by Task 3:
  - `--bg-cursor-x` (default `50vw`)
  - `--bg-cursor-y` (default `38vh`)
  - `--bg-cursor-alpha` (default `0`)
  - `--bg-parallax-x` (default `0px`)
  - `--bg-parallax-y` (default `0px`)
  - `--bg-topo-scale` (default `1`)
  - `--bg-spotlight-scale` (default `1`)
- Produces visual layers and state modifiers:
  - `.ambient-backdrop--touch` + `@media (hover: none), (pointer: coarse)` ambient spotlight drift.
  - `@media (prefers-reduced-motion: reduce)` complete animation & transform freeze.

- [ ] **Step 1: Update Module 03 (`.ambient-backdrop`) in `styles.css`**

Replace the old `.ambient-backdrop__canvas` rule and extend Module 03 with:
1. `.ambient-backdrop`: add `contain: strict;` and initialize all 7 `--bg-*` custom property defaults (`--bg-cursor-x: 50vw`, `--bg-cursor-y: 38vh`, `--bg-cursor-alpha: 0`, `--bg-parallax-x: 0px`, `--bg-parallax-y: 0px`, `--bg-topo-scale: 1`, `--bg-spotlight-scale: 1`).
2. `.ambient-backdrop__light`: outer wrapper applies subtle inverse parallax `transform: translate3d(calc(var(--bg-parallax-x) * -0.55), calc(var(--bg-parallax-y) * -0.55), 0)`; inner `::before` carries the subtle charcoal + whisper-lime studio washes and slow `ambientLightDrift` keyframe (`30s`).
3. `.ambient-backdrop__topo` (`--far` and `--near`): outer wrappers apply subtle opposing cursor-reactive parallax & micro-scale (`--far`: `-0.45x`, `--near`: `+1x` + `scale(var(--bg-topo-scale))`); inner `::before` pseudo-elements (`inset: -14%`) render two distinct, seamless inline-SVG organic topographic contour line tiles (faint neutral white `~0.032` and faint lime/neutral `~0.024`) with slow, compositor-only CSS `@keyframes` (`topoDriftFar` 46s, `topoDriftNear` 38s) and subtle radial vignette masking so edges never show seams.
4. `.ambient-backdrop__spotlight`: oversized soft diffused spotlight (`width: clamp(540px, 56vmax, 940px); aspect-ratio: 1; border-radius: 50%;`) using a multi-stop radial gradient (`rgba(212, 255, 63, 0.055)` core -> `rgba(212, 255, 63, 0.024)` at 22% -> neutral charcoal ash `rgba(148, 156, 142, 0.016)` at 44% -> deep charcoal lift `rgba(42, 44, 52, 0.05)` at 62% -> `transparent` at 76%), positioned via `transform: translate3d(calc(var(--bg-cursor-x) - 50%), calc(var(--bg-cursor-y) - 50%), 0) scale(var(--bg-spotlight-scale))` and `opacity: var(--bg-cursor-alpha)`.
5. `.ambient-backdrop__grain`: retain fine monochromatic inline SVG `feTurbulence` 35mm film grain (`opacity: 0.038`), visible independently of cursor movement.
6. Touch fallback (`@media (hover: none), (pointer: coarse)` and `.ambient-backdrop--touch`): run a subtle CSS `@keyframes spotlightAmbientDrift` (`34s ease-in-out infinite alternate`) at `opacity: 0.55` across the viewport without JS.
7. Update Module 12 (`@media (prefers-reduced-motion: reduce)`) to disable animations and transforms on `.ambient-backdrop__light`, `__light::before`, `__topo`, `__topo::before`, `__spotlight`, and `__grain`, leaving a calm static grain + faint contour backdrop.
8. Update the top header comment of `styles.css`.

- [ ] **Step 2: Verify CSS syntax balance and absence of old canvas selector**

Run a Node verification command checking balanced braces in `styles.css`, presence of `--bg-cursor-x`, `.ambient-backdrop__spotlight`, `.ambient-backdrop__topo`, and zero `.ambient-backdrop__canvas` rules.
Expected: Exit code 0, balanced braces, all selectors verified.

---

### Task 3: Implement Lightweight `rAF` Inertia Controller in `main.js`

**Files:**
- Modify: `main.js:1-30,418-690`

**Interfaces:**
- Consumes `#ambient-backdrop` from Task 1 and CSS custom properties from Task 2.
- Preserves and updates `ambientPointer` (`{ targetX, targetY, x, y, active, strength }`) and `drawSmoothPolyline(ctx, pts)` consumed by `initHeroContourField()` in `main.js:750-880`.
- Removes unused `createSoftGlowSprite` and old particle/mote `<canvas>` rendering in `initAmbientBackground()`.

- [ ] **Step 1: Refactor `initAmbientBackground()` in `main.js`**

Implement the lightweight CSS-variable controller:
1. Locate `const backdrop = document.getElementById('ambient-backdrop');` (return early if absent).
2. Track viewport dimensions (`vw`, `vh`) updated on `resize` (debounced/lightweight).
3. Detect fine pointer (`isFinePointer`). If `!isFinePointer`, add `backdrop.classList.add('ambient-backdrop--touch')` and exit without binding pointer listeners or starting `rAF`.
4. Maintain smooth state:
   - `ambientPointer.x / y` (initialized on first `pointermove` to `e.clientX / e.clientY` so spotlight fades in smoothly at the actual cursor without flying in from `(0,0)`)
   - `ambientPointer.strength` (target `1` while active, `0` on `document` `mouseleave` or `window` `blur`)
   - `parallaxX / parallaxY` (smoothed toward `nx * 14` px and `ny * 10` px where `nx = (x / vw - 0.5) * 2`, `ny = (y / vh - 0.5) * 2`, scaled by `strength`)
   - `topoScale` (`1 + 0.012 * Math.hypot(nx, ny) * 0.5 * strength`) and `spotlightScale` (`0.96 + 0.08 * strength`)
5. Use frame-rate-independent exponential smoothing (`1 - Math.exp(-rate * dt)` with `dt` clamped to `0.05s`):
   - Cursor spotlight position rate `5.5` (silky trailing inertia, zero snapping)
   - Parallax distortion rate `3.4` (slightly deeper lag for atmospheric depth)
   - Alpha fade-in rate `4.5`, fade-out rate `2.2`
6. Write CSS custom properties directly onto `backdrop.style.setProperty(...)` with rounded fixed decimals to minimize string churn.
7. Auto-sleep when settled (`Math.abs(tx - x) < 0.15 && Math.abs(ty - y) < 0.15 && Math.abs(targetStrength - strength) < 0.002 && Math.abs(targetPx - px) < 0.08 && Math.abs(targetPy - py) < 0.08`), setting `rafId = null` until the next pointer event wakes `ensureRunning()`.
8. Handle `document.visibilitychange` (cancel `rAF` on hidden; resume if unsettled on visible) and `reducedMotionQuery` live changes (cancel `rAF` and reset CSS custom properties to calm defaults when `reduce` is enabled).
9. Update the top header comment of `main.js`.

- [ ] **Step 2: Syntax-check `main.js` with Node**

Run: `node --check main.js`
Expected: Exit code 0 with no syntax errors.

---

### Task 4: Live Multi-Viewport & Functional Verification, Git Commit & Push

**Files:**
- Verify: `index.html`, `work/monochrome-identity.html`, `styles.css`, `main.js`
- Commit & Push: all modified files + docs to `origin main`

- [ ] **Step 1: Start local dev server and run live browser verification**

Start `node dev-server.js` as a background daemon and use the browser subagent to verify across:
1. Desktop (`1440×900`) on `/` (`index.html`):
   - Move mouse across Hero, scroll through Showreel, Selected Work, AI & Dev Lab, Services, and Footer; confirm `--bg-cursor-x`, `--bg-cursor-y`, `--bg-cursor-alpha`, `--bg-parallax-x`, `--bg-parallax-y` update smoothly on `#ambient-backdrop` and that `raf` does not cause errors.
   - Verify pointer-leave eases `--bg-cursor-alpha` toward `0`.
   - Verify zero console errors, zero horizontal overflow (`scrollWidth <= innerWidth`), interactive clicks (filter tabs, modal open/close) unaffected, and `#hero-contour-canvas` still renders cleanly.
   - Visually inspect screenshots across Hero, Work, and Footer to confirm understated premium contrast (no neon glare, no visual clutter).
2. Mobile (`375×812`) & Tablet (`768×1024`):
   - Verify zero horizontal overflow and clean visual rendering.
3. Subpage (`/work/monochrome-identity.html`):
   - Verify `#ambient-backdrop` renders and responds identically to mouse movement with zero console errors.
4. `prefers-reduced-motion: reduce`:
   - Confirm CSS animations resolve to `none` and cursor movement does not trigger backdrop updates.

- [ ] **Step 2: Stop dev server, review `git status` and `git diff --stat`**

Run: `git status -s`
Expected: Only intended portfolio files and spec/plan docs modified; no secrets or stray temp files.

- [ ] **Step 3: Stage, commit with versioned message, and push to GitHub**

Run:
```powershell
git add index.html styles.css main.js work/ docs/superpowers/
git commit -m "v3.6 — design: subtle mouse-responsive atmospheric global background"
git push origin main
```
Expected: Clean commit and push to `https://github.com/ALExxXX91/WEB-DEV-1`.

- [ ] **Step 4: Present summary and updated GitHub links**

Summarize every modified file's purpose and key design choices (per `AGENTS.md` §1.6), share verification evidence, and provide both the GitHub repository link (`https://github.com/ALExxXX91/WEB-DEV-1`) and the live GitHub Pages URL (`https://alexxxx91.github.io/WEB-DEV-1/`).

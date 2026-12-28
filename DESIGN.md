# Design System Specification (`DESIGN.md`)

> **Active Override Notice:** This document is a historical motion-and-interaction reference archive. The active visual system, typography (`Schibsted Grotesk` + `Instrument Serif` italic hero accent only — no `PP Neue Montreal`, `Syne`, `DM Sans`, or `IBM Plex Mono`), layout, and editorial restraint rules for Ranit Karmakar's portfolio are governed by [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) and [`AGENTS.md`](AGENTS.md). Only the easing curves and interaction physics principles below remain applicable where they do not conflict with those documents.

Extracted visual design tokens, layout geometry, typography hierarchy, surface/border rules, and pointer-driven animation mechanics. All examples use generic structural selectors and placeholder labels—no source content or assets are cloned.

---

## 0. Core Tokens & Fluid Scaling Foundation

### Viewport-Proportional `rem` Scaling
On desktop viewports (`>= 992px`), root `font-size` scales linearly with viewport width (`1rem = 1vw`), locking typography, spacing, and layout proportions together. Below `992px`, it reverts to a standard `16px` root.

| Breakpoint | Root `html` Rule | `1rem` Computed Value | Tailwind Breakpoint Equivalent |
| :--- | :--- | :--- | :--- |
| **Desktop (`>= 992px`)** | `font-size: calc(0rem + 1vw);` | `14.4px` at `1440px` (`19.2px` at `1920px`) | `lg:` (`min-width: 992px` custom screen) |
| **Tablet / Mobile (`<= 991px`)** | `font-size: 1rem;` | `16px` | Default (mobile-first base) |

> **Reading measurements below:** Every token lists its authored `rem` value alongside its exact computed pixel value at a `1440×900` desktop viewport (`1rem = 14.4px`) and `<= 991px` mobile/tablet viewport (`1rem = 16px`).

### Color Palette (Exact Hex Codes)

| Token Name | Hex Code | RGBA / Alpha | Usage Role | Tailwind Equivalent |
| :--- | :--- | :--- | :--- | :--- |
| `--color-white` | `#FFFFFF` | `rgb(255, 255, 255)` | Light hero surface, primary text on dark sections, `difference` blend foreground | `bg-[#FFFFFF]` / `text-[#FFFFFF]` |
| `--color-black` | `#000000` | `rgb(0, 0, 0)` | Primary dark section canvas, card cursor pill fill, text on light surfaces | `bg-[#000000]` / `text-[#000000]` |
| `--color-canvas-fallback` | `#0A0A0A` | `rgb(10, 10, 10)` | WebGL reveal canvas fallback dark base | `bg-[#0A0A0A]` |
| `--color-selection-bg` | `#121212` | `rgb(18, 18, 18)` | Global `::selection` highlight background (`#FFFFFF` text) | `selection:bg-[#121212] selection:text-[#FFFFFF]` |
| `--color-selection-form` | `#2500AD` | `rgb(37, 0, 173)` | Form input `::selection` accent background (`#FFFFFF` text) | `selection:bg-[#2500AD]` |
| `--color-neutral-300` | `#E3E1DE` | `rgb(227, 225, 222)` | Warm light neutral token | `bg-[#E3E1DE]` / `text-[#E3E1DE]` |
| `--color-text-muted` | `#8E8E8E` | `rgb(142, 142, 142)` | Secondary monospace metadata & card category/index labels | `text-[#8E8E8E]` |
| `--color-border-divider` | `#FFFFFF80` | `rgba(255, 255, 255, 0.50)` | Hairline horizontal section/accordion dividers (`1px`) | `border-[#FFFFFF]/50` |
| `--color-border-pill` | `#FFFFFF66` | `rgba(255, 255, 255, 0.40)` | Resting pill button border (`1px solid #fff6`), transitions to `#FFFFFF` on hover | `border-[#FFFFFF]/40 hover:border-[#FFFFFF]` |
| `--color-success` | `#0BA954` | `rgb(11, 169, 84)` | Status / validation success state | `text-[#0BA954]` |
| `--color-transparent` | `#00000000` | `rgba(0, 0, 0, 0)` | Transparent navbar & gradient fade stop | `bg-transparent` |

### Easing Curves (GSAP -> CSS `cubic-bezier` Reference)

| Curve Token | GSAP Name | CSS `cubic-bezier(...)` Approximation | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--ease-expo-inout` | `power4.inOut` | `cubic-bezier(0.77, 0, 0.175, 1)` | Logo wordmark morph, link underline wipe, button arrow stretch, card scroll clip reveal |
| `--ease-expo-out` | `power4.out` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Nav dropdown reveal, menu icon rotation, mobile drawer fade, object repulsion push |
| `--ease-quad-out` | `power2.out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Nav logo scroll-in (> `10vh`), per-character repulsion push/reset |
| `--ease-quad-in` | `power2.in` | `cubic-bezier(0.55, 0.085, 0.68, 0.53)` | Nav logo scroll-out (< `10vh`), micro icon hover pop |
| `--ease-cubic-in` | `power3.in` | `cubic-bezier(0.32, 0, 0.67, 0)` | Floating card cursor pill exit (`scale(1 -> 0)`) |
| `--ease-back-out` | `back.out(1.8)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Floating card cursor pill entrance (`scale(0 -> 1)` with ~`1.08×` overshoot) |

---

## 1. Navigation Bar

### Architectural Summary: Blend-Mode Contrast Instead of Frosted Blur
* **No `backdrop-filter` glassmorphism on the header:** The fixed top bar uses **no `backdrop-filter`**, **no `background-color`** (`#00000000`), **no `mask-image`**, **no `border`**, and **no `box-shadow`**.
* **Optical inversion (`mix-blend-mode: difference`):** The entire fixed header sets `mix-blend-mode: difference` with pure `#FFFFFF` text and SVG fills. Over `#FFFFFF` surfaces it automatically renders `#000000`; over `#000000` sections it renders `#FFFFFF`; over mid-scroll media edges it inverts pixel-accurately without a frosted bar boundary.
* **Pointer pass-through:** The full-width header container uses `pointer-events: none` so underlying interactive canvases and cards remain hoverable across the top strip. Only the left logo link and right menu cluster opt back into `pointer-events: auto`.
* **Where surface blur/fade *is* used on section transitions:**
  * **Section top feather scrim:** `height: 10rem` (`144px` @1440px), positioned `top: -10rem; left: 0; right: 0`, using `background-image: linear-gradient(0deg, #000000 0%, #00000000 100%)` (no `backdrop-filter`).
  * **Ambient media reflection:** Background glow layer uses `filter: blur(80px)` (`20px` at `<= 767px`, `10px` at `<= 479px`) at `opacity: 0.65`.

### Primary Fixed Header Geometry & Sticky/Scroll Behavior

| Property | Desktop (`>= 992px` / @1440px) | Tablet / Mobile (`<= 991px`) |
| :--- | :--- | :--- |
| **Positioning** | `position: fixed; top: 0; left: 0; right: 0;` | `position: fixed; top: 0; left: 0; right: 0;` |
| **Z-Index** | `1001` | `1001` (drawer overlay sits below at `z-index: 90`) |
| **Layout** | `display: flex; justify-content: space-between; align-items: center;` | `display: flex; justify-content: space-between; align-items: center;` |
| **Width & Height** | `width: 100vw; height: 4rem;` (`57.6px`) | `width: 100vw; height: auto;` (~`38.6px`) |
| **Padding** | `1.28125rem 1.25rem 0rem` (`18.45px 18px 0px`) | `1rem 1.25rem 0rem` (`16px 20px 0px`) |
| **Surface & Blend** | `background: transparent; color: #FFFFFF; mix-blend-mode: difference;` | `background: transparent; color: #FFFFFF; mix-blend-mode: difference;` |
| **Logo Mark Dimensions** | Wrapper `min-width: 6.2rem` (`89.28px`); SVG `height: 1.25rem` (`18px`) | SVG `height: 1.25rem` (`20px`) |
| **Menu Trigger Typography** | `0.75rem` (`10.8px`), weight `700`, uppercase, `line-height: 1`, `letter-spacing: 0.03em` | `0.75rem` (`12px`), weight `700`, uppercase, `line-height: 1`, `letter-spacing: 0.03em` |
| **Menu 4-Dot Grid Icon** | `0.375rem × 0.375rem` (`5.4px × 5.4px`), `position: absolute`, `margin-right: -0.75rem` (`-10.8px`), 4 `2×2` rects in `6×6` `viewBox` | `0.75rem × 0.7rem` (`12px × 11.2px`), `position: relative`, `margin-right: 0` |

### Scroll & Hover State Transitions
1. **Static Bar Frame on Scroll:** Header height, padding, blend mode, and background remain completely unchanged during scroll.
2. **Logo Scroll Threshold (`10vh`):**
   * At `scrollY < 0.1 * innerHeight` (over hero display mark): Logo wrapper is hidden (`opacity: 0; visibility: hidden`).
   * Crossing `scrollY >= 0.1 * innerHeight`: Fades in to `opacity: 1; visibility: visible` over `0.4s` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`).
   * Returning above `10vh`: Fades out over `0.3s` (`cubic-bezier(0.55, 0.085, 0.68, 0.53)`).
3. **Desktop Dropdown Hover (`> 991px`):**
   * Hovering the menu trigger rotates the 4-square SVG icon `45deg` (`0.5s`, `cubic-bezier(0.165, 0.84, 0.44, 1)`) while pushing its four `2×2` corner squares outward by `±0.3` SVG units.
   * Beneath the trigger, a right-aligned vertical stack (`display: flex; flex-direction: column; text-align: right; row-gap: 0.1rem` / `1.44px`; `margin-left: -1.4rem` / `-20.16px`) reveals each item inside an `overflow: hidden; height: 0.75rem` (`10.8px`) mask: inner `<span>` glides from `translateY(100%)` to `translateY(0)` over `0.6s` (`cubic-bezier(0.165, 0.84, 0.44, 1)`) with `0.08s` stagger (`60ms` mouseleave debounce before reversing).
4. **Desktop Logo Hover Morph (`> 991px`):**
   * Expands SVG `viewBox` width (`338 -> 1398`) over `0.7s` (`cubic-bezier(0.77, 0, 0.175, 1)`) while hidden internal glyphs drop from `translateY(320)` to `translateY(0)` over `0.6s` (`0.06s` randomized stagger, `0.35s` delay).
5. **Secondary Sticky Section Marker Row:**
   * `position: sticky; top: 3rem` (`43.2px` @1440px), `height: 3rem` (`43.2px`), `z-index: 10`, `mix-blend-mode: difference`, `display: flex; justify-content: space-between; align-items: center;`. Letters scale `0.2 -> 1.0` and distribute edge-to-edge on scroll scrub (`scrub: 3`).
6. **Mobile Full-Screen Drawer (`<= 991px`):**
   * Fixed full-viewport drawer (`height: 100svh`, `background-color: #FFFFFF`, `padding: 1rem`, `z-index: 90`), fading in `opacity: 0 -> 1` over `0.5s` (`cubic-bezier(0.165, 0.84, 0.44, 1)`), with `1.875rem` (`30px`) bold uppercase links (`letter-spacing: 0.03em`).

### CSS & Tailwind Equivalents (Navigation Bar)

```css
/* CSS Equivalent */
.site-nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1001;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  height: 4rem; /* 57.6px @ 1440px */
  padding: 1.28125rem 1.25rem 0;
  background-color: transparent;
  color: #FFFFFF;
  mix-blend-mode: difference;
  pointer-events: none;
}

.site-nav__brand,
.site-nav__menu {
  pointer-events: auto;
}

.site-nav__brand {
  min-width: 6.2rem;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94),
              visibility 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.site-nav__brand.is-scrolled {
  opacity: 1;
  visibility: visible;
}

.site-nav__trigger {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.375rem;
  margin-bottom: 0.1rem;
  font-family: 'PP Neue Montreal', Arial, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.site-nav__dropdown {
  position: absolute;
  display: flex;
  flex-direction: column;
  row-gap: 0.1rem;
  margin-left: -1.4rem;
  text-align: right;
}

.site-nav__item-mask {
  display: block;
  overflow: hidden;
  height: 0.75rem;
}

.site-nav__item-inner {
  display: block;
  transform: translateY(100%);
  transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.site-nav__menu:hover .site-nav__item-inner {
  transform: translateY(0);
}
```

```html
<!-- Tailwind CSS Equivalent -->
<header class="fixed inset-x-0 top-0 z-[1001] flex h-auto w-screen items-center justify-between bg-transparent px-[1.25rem] pt-[1rem] text-[#FFFFFF] mix-blend-difference pointer-events-none lg:h-[4rem] lg:pt-[1.28125rem]">
  <a href="/" class="pointer-events-auto min-w-[6.2rem] opacity-0 invisible transition-all duration-300 ease-out data-[scrolled=true]:opacity-100 data-[scrolled=true]:visible">
    <span class="block h-[1.25rem]"><!-- Brand SVG --></span>
  </a>

  <nav class="group relative pointer-events-auto font-sans text-[0.75rem] font-bold uppercase leading-none tracking-[0.03em]">
    <button type="button" class="mb-[0.1rem] flex items-center justify-end gap-[0.375rem] cursor-default">
      <span>Menu</span>
      <svg viewBox="0 0 6 6" class="h-[0.7rem] w-[0.75rem] fill-current transition-transform duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:rotate-45 lg:absolute lg:-mr-[0.75rem] lg:h-[0.375rem] lg:w-[0.375rem]">
        <rect x="0" y="0" width="2" height="2" />
        <rect x="4" y="0" width="2" height="2" />
        <rect x="0" y="4" width="2" height="2" />
        <rect x="4" y="4" width="2" height="2" />
      </svg>
    </button>

    <div class=" hidden lg:flex lg:flex-col lg:gap-y-[0.1rem] lg:-ml-[1.4rem] lg:text-right lg:absolute">
      <a href="#section-1" class="block h-[0.75rem] overflow-hidden">
        <span class="block translate-y-full transition-transform duration-[600ms] delay-[0ms] ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:translate-y-0">Item One</span>
      </a>
      <a href="#section-2" class="block h-[0.75rem] overflow-hidden">
        <span class="block translate-y-full transition-transform duration-[600ms] delay-[80ms] ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:translate-y-0">Item Two</span>
      </a>
    </div>
  </nav>
</header>
```

---

## 2. Typography Hierarchy

### Font Families & Loading Rules
1. **Primary Grotesque Sans:** `'PP Neue Montreal', Arial, sans-serif` (self-hosted `woff2`, `font-display: swap`)
   * Loaded weights: `100` (Thin), `300` (Light), `400` (Regular & Book variant), `500` (Medium — primary UI & display weight), `600` (SemiBold), `700` (Bold — micro uppercase UI controls & sticky section words).
2. **Secondary Technical Monospace:** `'IBM Plex Mono', monospace` (`font-display: swap`)
   * Loaded weight: `400` (Regular — reserved for card category/title metadata, floating cursor pill labels, and secondary footer links).
3. **OpenType Features:** Standard defaults (`font-feature-settings: normal; font-variant-numeric: normal`).

### Complete Typographic Scale

| Hierarchy Tier | Font Stack | Desktop Size (`rem` / `@1440px`) | Mobile / Tablet (`<= 991px`) | Weight | Line Height | Letter Spacing | Casing | Color |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XL (`h1`, Hero Display `h2`)** | `PP Neue Montreal`, sans-serif | `5rem` (`72px`) | `2.5rem` (`40px`) | `500` | `1.0` (`72px`) | `-0.01em` | Sentence | `#FFFFFF` / `#000000` |
| **Display L (`h2` Base)** | `PP Neue Montreal`, sans-serif | `3.75rem` (`54px`) | `3.25rem` (`52px` `<=767px`) | `500` | `1.0` (`54px`) | `-0.01em` | Sentence | `#FFFFFF` / `#000000` |
| **Section Statement (`h3`, Large CTA)** | `PP Neue Montreal`, sans-serif | `2.5rem` (`36px`) | `1.5625rem` (`25px`) | `500` | `1.1` (`39.6px`) / `1.0` | `-0.01em` | Sentence | `#FFFFFF` |
| **Accordion / Prompt Title (`p-xl`)** | `PP Neue Montreal`, sans-serif | `1.875rem` (`27px`) | `1.5rem` (`24px`), `1.25rem` (`20px` `<=767px`) | `500` | `1.2` (`32.4px`) | `0em` (`normal`) | Sentence | `#FFFFFF80` resting -> `#FFFFFF` active |
| **Sticky Section Marker** | `PP Neue Montreal`, sans-serif | `1.875rem` (`27px`) | `0.625rem` (`10px`) | `700` | `1.1` (`29.7px`) | `-0.03em` | `uppercase` | `#FFFFFF` (`difference` blend) |
| **Lead Copy & Card Summary (`p-l`)** | `PP Neue Montreal`, sans-serif | `1.5625rem` (`22.5px`) | `1.25rem` (`20px`) | `500` | `1.0` (cards) / `1.2` (prose) | `0em` (`normal`) | Sentence | `#FFFFFF` |
| **Body Medium (`p-m`)** | `PP Neue Montreal`, sans-serif | `1.125rem` (`16.2px`) | `1.125rem` (`18px`) / `0.75rem` (`12px` `<=767px`) | `500` / `400` (Book) | `1.2` (`19.44px`) / `1.0` | `0em` (`normal`) | Sentence | `#FFFFFF` |
| **Body Base (`p`)** | `PP Neue Montreal`, sans-serif | `1rem` (`14.4px`) | `1rem` (`16px`) | `400` | `1.4` (`20.16px`) | `0em` (`normal`) | Sentence | `#FFFFFF` / `#000000` |
| **Small Copy / Micro Heading (`p-s`)** | `PP Neue Montreal`, sans-serif | `0.875rem` (`12.6px`) | `0.875rem` (`14px`) | `500` (`400` meta) | `1.1` (`13.86px`) / `1.2` | `0em` | Sentence | `#FFFFFF` |
| **UI Control / Nav Link** | `PP Neue Montreal`, sans-serif | `0.75rem` (`10.8px`) | `0.75rem` (`12px`) | `700` | `1.0` (`10.8px`) | `0.03em` | `uppercase` | `#FFFFFF` |
| **Pill Button Label** | `PP Neue Montreal`, sans-serif | `0.75rem` (`10.8px`) | `0.75rem` (`12px`) | `500` | `1.0` (`10.8px`) | `0.08em` | `uppercase` | `#FFFFFF` / `#000000` |
| **Monospace Metadata / Card Label** | `IBM Plex Mono`, monospace | `0.75rem` (`10.8px`) | `0.75rem` (`12px`) | `400` | `1.1` (`11.88px`) | `0.03em` | `uppercase` | `#8E8E8E` |
| **Floating Cursor Pill Text** | `IBM Plex Mono`, monospace | `12px` (fixed `px`) | `12px` | `400` | `1.1` (`13.2px`) | `0.03em` | `uppercase` | `#FFFFFF` |

### Tailwind Typography Configuration & Utility Classes

```js
// tailwind.config.js (v3) / theme extension reference
export default {
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '992px',
      xl: '1440px',
    },
    extend: {
      fontFamily: {
        sans: ['"PP Neue Montreal"', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
        display: '-0.01em',
        ui: '0.03em',
        pill: '0.08em',
      },
    },
  },
};
```

```html
<!-- Tailwind Utility Mapping Examples -->
<h1 class="font-sans text-[2.5rem] lg:text-[5rem] font-medium leading-none tracking-[-0.01em] text-[#FFFFFF]">
  Display Heading
</h1>

<h3 class="font-sans text-[1.5625rem] lg:text-[2.5rem] font-medium leading-[1.1] tracking-[-0.01em] text-[#FFFFFF]">
  Section Statement
</h3>

<span class="font-mono text-[0.75rem] font-normal uppercase leading-[1.1] tracking-[0.03em] text-[#8E8E8E]">
  Card Metadata Label
</span>

<p class="font-sans text-[1.25rem] lg:text-[1.5625rem] font-medium leading-none text-[#FFFFFF]">
  Card Summary Lead
</p>
```

---

## 3. Card Hover Animation & Border Styling

### Border & Surface Philosophy: Frameless Editorial Media
* **Zero Card Borders:** Cards use **no border (`border: 0`)**, **no outline**, **no drop shadow (`box-shadow: none`)**, **no container background fill** (sitting directly on `#000000`), and **no `::before`/`::after` gradient rings** in either resting or hover states.
* **Tight Corner Radius:** Both the media wrapper and `<img>` use a sharp `border-radius: 0.25rem` (`3.6px` @1440px; `4px` at `<= 991px`) with `overflow: hidden`.
* **Header-Above-Media Stack:** Metadata and summary text sit *outside and above* the clipped media frame rather than overlaid inside a bordered box:
  * Category / Title (`IBM Plex Mono`, `0.75rem`, `#8E8E8E`, uppercase): `margin-bottom: 1rem` (`14.4px` @1440px).
  * Summary Lead (`PP Neue Montreal`, `1.5625rem`, weight `500`, `line-height: 1.0`, `#FFFFFF`): `margin-bottom: 1.25rem` (`18px` @1440px).

### Asymmetric 12-Column Showcase Grid
* **Desktop (`>= 992px`):** `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 1rem` (`14.4px`); `row-gap: 14.375rem` (`207px`).
  * Repeating asymmetric cadence:
    * **Row A:** Left `grid-column: 1 / 7` (`height: 43.125rem` / `621px`) + Right `grid-column: 9 / 13` (`align-self: end`, `height: 26.875rem` / `387px`).
    * **Row B:** Center `grid-column: 3 / 11` (`height: 42.25rem` / `608.4px`).
    * **Row C:** Left `grid-column: 1 / 5` (`align-self: end`, `height: 26.875rem` / `387px`) + Right `grid-column: 7 / 13` (`height: 43.125rem` / `621px`).
* **Tablet / Mobile (`<= 991px`):** `grid-template-columns: repeat(6, minmax(0, 1fr)); grid-auto-flow: row dense; column-gap: 1rem` (`16px`); `row-gap: 3.25rem` (`52px`), using fixed `aspect-ratio` blocks (`1 / 1`, `253 / 241`, `343 / 550`).

### Card Hover Animation vs. Scroll Motion
* **Static Container & Image on Hover:** Hovering a card triggers **no image zoom (`scale(1)`)**, **no border appearance**, and **no container translation**. Media motion is strictly scroll-driven:
  * **Scroll Entrance Mask:** Media container animates `clip-path` from `inset(100% 100% 0% 0%)` (or `inset(100% 0% 0% 100%)` / `inset(100% 0% 0% 0%)`) to `inset(0% 0% 0% 0%)` over `1.0s` (`cubic-bezier(0.77, 0, 0.175, 1)`) when its top reaches `88%` of viewport height.
  * **Scroll Parallax:** Inner image scrubs `translateY` from `-5%` to `-20%` (`scrub: 3`).
* **Hover Cursor-Replacement Pill Animation:**
  * The interactive card link (`position: relative; overflow: hidden; cursor: none;`) suppresses the native OS cursor and reveals a floating `#000000` pill badge inside the card bounds:
    * **Pill Surface & Spacing:** `background-color: #000000`, `color: #FFFFFF`, `border: none`, `border-radius: 100px`, `padding: 0.125rem 0.75rem` (`1.8px 10.8px` @1440px), `display: inline-flex; align-items: center; gap: 0.375rem` (`5.4px`), `pointer-events: none; z-index: 10`.
    * **Pill Content:** `IBM Plex Mono`, `12px`, uppercase, `letter-spacing: 0.03em` + `14×10px` `#FFFFFF` right-arrow SVG.
    * **Hover Enter Transition:** `scale(0) -> scale(1)` and `opacity: 0 -> 1` over **`0.6s`** with spring overshoot **`back.out(1.8)`** (overshoots to ~`scale(1.08)` before settling at `1.0`; CSS `cubic-bezier(0.34, 1.56, 0.64, 1)`).
    * **Hover Leave Transition:** `scale(1) -> scale(0)` and `opacity: 1 -> 0` over **`0.38s`** with **`power3.in`** (`cubic-bezier(0.32, 0, 0.67, 0)`).

### Related Interactive Border & Hover Rules (Buttons & Dividers)
Where borders *are* used on interactive controls elsewhere in the system:
1. **Pill Action Button:**
   * Resting: `border: 1px solid #FFFFFF66` (`40%` white), `border-radius: 100px`, `background: transparent`.
   * Hover: `border-color: #FFFFFF` (`100%` white) with `transition: border-color 0.4s ease`, while the internal horizontal arrow line stretches `scaleX(1 -> 1.45)` over `0.4s` (`cubic-bezier(0.77, 0, 0.175, 1)`) and relaxes over `0.8s` (`cubic-bezier(0.165, 0.84, 0.44, 1)`).
2. **Accordion / Section Hairline Rule:**
   * `height: 1px; background-color: #FFFFFF80` (`50%` white), paired with item text fading `opacity: 0.5 -> 1.0` over `0.6s` (`cubic-bezier(0.77, 0, 0.175, 1)`).
3. **Directional Text Link Underline:**
   * `1px` `#FFFFFF` bar at `bottom: -3px`; enters `left: 0; width: 0% -> 100%` (`0.6s`, `cubic-bezier(0.77, 0, 0.175, 1)`) and exits `left: 0% -> 100%; width: 100% -> 0%` (`0.6s`).

### CSS & Tailwind Equivalents (Card Component)

```css
/* CSS Equivalent */
.showcase-card {
  display: flex;
  flex-direction: column;
  background: transparent;
  border: 0;
  box-shadow: none;
}

.showcase-card__meta {
  margin-bottom: 1rem;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #8E8E8E;
}

.showcase-card__summary {
  margin-bottom: 1.25rem;
  font-family: 'PP Neue Montreal', Arial, sans-serif;
  font-size: 1.5625rem;
  font-weight: 500;
  line-height: 1;
  color: #FFFFFF;
}

.showcase-card__link {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 0.25rem;
  cursor: none;
}

.showcase-card__media {
  position: relative;
  width: 100%;
  height: 43.125rem;
  overflow: hidden;
  border-radius: 0.25rem;
}

.showcase-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.25rem;
}

.showcase-card__cursor-pill {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.125rem 0.75rem;
  border-radius: 100px;
  background-color: #000000;
  color: #FFFFFF;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 12px;
  line-height: 1.1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  pointer-events: none;
  opacity: 0;
  transform: translate3d(-50%, -50%, 0) scale(0);
  will-change: transform, opacity;
}

.showcase-card__link.is-hovered .showcase-card__cursor-pill {
  opacity: 1;
  transform: translate3d(-50%, -50%, 0) scale(1);
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
              opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.showcase-card__link:not(.is-hovered) .showcase-card__cursor-pill {
  transition: transform 0.38s cubic-bezier(0.32, 0, 0.67, 0),
              opacity 0.38s cubic-bezier(0.32, 0, 0.67, 0);
}
```

```html
<!-- Tailwind CSS Equivalent -->
<article class="flex flex-col border-0 bg-transparent shadow-none">
  <span class="mb-[1rem] font-mono text-[0.75rem] font-normal uppercase leading-[1.1] tracking-[0.03em] text-[#8E8E8E]">
    Category Label
  </span>
  <h3 class="mb-[1.25rem] font-sans text-[1.25rem] lg:text-[1.5625rem] font-medium leading-none text-[#FFFFFF]">
    Concise editorial summary line
  </h3>

  <a href="#detail" data-card-cursor class="group relative block overflow-hidden rounded-[0.25rem] lg:cursor-none">
    <div class="relative h-[24rem] lg:h-[43.125rem] w-full overflow-hidden rounded-[0.25rem]">
      <img src="/placeholder.jpg" alt="" class="h-full w-full rounded-[0.25rem] object-cover" />
    </div>

    <!-- Floating Cursor Pill (positioned via JS lerp) -->
    <div data-cursor-pill class="pointer-events-none absolute left-0 top-0 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 scale-0 items-center gap-[0.375rem] rounded-full bg-[#000000] px-[0.75rem] py-[0.125rem] font-mono text-[12px] uppercase leading-[1.1] tracking-[0.03em] text-[#FFFFFF] opacity-0 transition-[transform,opacity] duration-[380ms] ease-[cubic-bezier(0.32,0,0.67,0)] group-hover:scale-100 group-hover:opacity-100 group-hover:duration-[600ms] group-hover:ease-[cubic-bezier(0.34,1.56,0.64,1)]">
      <span>View</span>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" class="stroke-current">
        <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke-width="1.2" />
      </svg>
    </div>
  </a>
</article>
```

---

## 4. Mouse Movement Animation

Rather than a single global cursor follower, mouse interactivity is **context-scoped** into five distinct mechanical systems depending on the surface beneath the pointer.

### 4.1 Hero WebGL Fluid Mask Reveal (2D Navier-Stokes Dye Cutout)
Moving the cursor across the hero surface injects velocity and dye into an invisible 2D fluid simulation that cuts through the `#FFFFFF` foreground canvas to reveal dark background media beneath, organically healing back to `#FFFFFF` when pointer motion stops.

* **Layer Stack:**
  * Background media (`z-index: 0`): Full-bleed dark video/canvas.
  * Fluid mask `<canvas>` (`z-index: 1`): `position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;`.
  * Foreground UI (`z-index: 2+` / `1001`): `window` `mousemove` listener feeds normalized UV `(x / width, 1 - y / height)` and frame delta `(dx, dy)` regardless of hovered links.
* **Exact Simulation & Shader Parameters:**
  * `baseBg`: `#FFFFFF` (cuts out to `rgba(0, 0, 0, 0)`)
  * `simResolution`: `256` | `dyeResolution`: `512` | `pressureIterations`: `20` | `curlStrength`: `0`
  * `splatRadius`: `0.00006` (`6e-5`) | `splatForce`: `5900`
  * `velocityDissipation`: `0.962` per frame
  * `dyeDissipation`: `0.988` per frame (smoothly lowered toward `0.97` as the hero scrolls out of view)
  * **Crisp Cutout Threshold (Fragment Shader):**
    ```glsl
    float raw = dye * 3.9;               // uRevealSize = 3.9
    float mask = smoothstep(0.5, 0.51, raw); // edgeSoftness = 0.5, edgeWidth = 0.01
    ```
    Using a narrow `0.01` `smoothstep` band produces sharp, liquid ink-like edges rather than a blurry radial spotlight.

### 4.2 Card Floating Pill Follower (Exponential `rAF` Lerp)
Inside `[data-card-cursor]`, the pill badge trails the pointer with heavy, silky inertia:

* **Coordinate Space:** Local to the card's bounding box (`tx = clientX - rect.left`, `ty = clientY - rect.top`).
* **Initial Entry Snap:** On the first `mousemove` after entering a card, current coordinates `(cx, cy)` snap immediately to `(tx, ty)` so the pill blooms directly under the pointer instead of flying in from `(0, 0)`.
* **Smoothing Factor (`alpha = 0.09`):**
  ```js
  // Reference Vanilla JS Implementation
  const LERP_ALPHA = 0.09;
  const STOP_EPSILON = 0.05;

  document.querySelectorAll('[data-card-cursor]').forEach((card) => {
    const pill = card.querySelector('[data-cursor-pill]');
    if (!pill) return;

    let cx = 0, cy = 0, tx = 0, ty = 0;
    let active = false;
    let rafId = null;

    const tick = () => {
      cx += (tx - cx) * LERP_ALPHA;
      cy += (ty - cy) * LERP_ALPHA;
      pill.style.left = `${cx}px`;
      pill.style.top = `${cy}px`;

      if (Math.abs(tx - cx) > STOP_EPSILON || Math.abs(ty - cy) > STOP_EPSILON) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;

      if (!active) {
        active = true;
        cx = tx;
        cy = ty;
        pill.style.left = `${cx}px`;
        pill.style.top = `${cy}px`;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    });

    card.addEventListener('mouseleave', () => {
      active = false;
    });
  });
  ```

### 4.3 Floating Object & Glyph Proximity Repulsion Physics
Interactive scatter sections repel nearby floating SVG/image elements away from the cursor with rotational torque, subtle scale-up, and an elastic spring-back.

| Parameter | Desktop (`> 767px`) | Mobile (`<= 767px`) | Description |
| :--- | :--- | :--- | :--- |
| `influenceRadius` | `460px` | `260px` | Euclidean distance threshold from cursor to element center |
| `maxDistance` | `380px` | `110px` | Maximum translation push at `dist = 0` |
| `falloffExponent` | `1.6` | `1.6` | `factor = Math.pow((influenceRadius - dist) / influenceRadius, 1.6)` |
| `rotForce` | `30deg` | `12deg` | Peak rotational deflection applied proportionally to `factor` |
| `scaleForce` | `+0.20` (`1.20×` max) | `+0.10` (`1.10×` max) | `scale = 1 + factor * scaleForce` |
| **Repulsion Tween** | `0.45s`, `power4.out` | `0.45s`, `power4.out` | Active push easing (`cubic-bezier(0.165, 0.84, 0.44, 1)`) |
| **Return Spring** | `1.20s`, `elastic.out(1, 0.35)` | `1.20s`, `elastic.out(1, 0.35)` | Triggered when cursor exits `influenceRadius` or leaves container |

```js
// Reference Repulsion Vector Calculation
function updateRepulsion(container, items, clientX, clientY) {
  const isMobile = window.innerWidth <= 767;
  const influenceRadius = isMobile ? 260 : 460;
  const maxDistance = isMobile ? 110 : 380;
  const rotForce = isMobile ? 12 : 30;
  const scaleForce = isMobile ? 0.1 : 0.2;

  items.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = centerX - clientX;
    const dy = centerY - clientY;
    const dist = Math.hypot(dx, dy);

    if (dist < influenceRadius) {
      const factor = Math.pow((influenceRadius - dist) / influenceRadius, 1.6);
      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * factor * maxDistance;
      const moveY = Math.sin(angle) * factor * maxDistance;
      const rotate = (dx >= 0 ? 1 : -1) * factor * rotForce;
      const scale = 1 + factor * scaleForce;
      // Apply via GSAP (duration: 0.45, ease: 'power4.out') or CSS transform
      el.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotate(${rotate}deg) scale(${scale})`;
    } else {
      // Return to origin (GSAP duration: 1.2, ease: 'elastic.out(1, 0.35)')
      el.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
    }
  });
}
```

### 4.4 Per-Character Text Scatter & Elastic Display Glyphs
* **Character-Level Text Repulsion:** Splits target text into `display: inline-block; will-change: transform` character `<span>` nodes. Any character within `200px` of the pointer translates away along `atan2(dy, dx)` with linear falloff `((200 - dist) / 200) * 300px` (`duration: 2.0s`, `power2.out`), returning to `(0, 0)` on `mouseleave` (`duration: 0.5s`, `power2.out`).
* **Display SVG Glyph Elastic Snap:** Individual `<path>` glyphs in oversized display wordmarks compress on `mouseenter` to `scale(0.05)` (`duration: 0.6s`, `power2.inOut`) and spring back to `scale(1)` over `1.8s` (`elastic.out(1, 0.8)`).

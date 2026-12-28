# DESIGN_SYSTEM.md — Editorial Dark-Mode Design Specification

> **Identity:** **Ranit Karmakar** — Graphic Designer, Video Producer & AI-Assisted Visual Designer (Kolkata, India — Working Worldwide)
> **Visual Thesis:** Architectural dark-mode Swiss-grid editorial restraint fused with kinetic precision from `DESIGN.md` — letting typography, hairline geometry, procedural/real visual framing, and physics-driven pointer mechanics carry authority without gradients or glow clutter.

---

## 1. Synthesis Strategy (`DESIGN.md` → Flagship Studio System)

This specification intentionally combines the editorial dark-mode brief with the kinetic interaction craft captured in `DESIGN.md`:

| System Dimension | Adopted / Adapted from `DESIGN.md` | Tailored for This Dark-Mode Studio |
| :--- | :--- | :--- |
| **Color & Surfaces** | Stark monochrome contrast, high-clarity metadata muted grey, crisp status green (`#0BA954`), zero drop shadows. | Grounded on deep charcoal `#0B0B0D`, elevated Bento cards `#141418`, crisp off-white `#F4F4F6`, muted `#9A9AA6`, `1px` hairlines `rgba(255,255,255,0.08)`, and a single restrained Electric Volt accent (`#D4FF3F`). |
| **Navigation Bar** | Compact top bar, scroll-aware wordmark, signature **4-dot geometric grid icon** (`45deg` rotation + corner spread), masked `translateY(100% -> 0)` dropdown links, and full-viewport mobile drawer (`<= 991px`). | Housed in a minimalist **floating top bar** with translucent dark surface (`rgba(11, 11, 13, 0.72)`), `backdrop-filter: blur(16px)`, and `1px` hairline border — prioritizing contrast predictability over raw `mix-blend-mode: difference`. |
| **Typography** | Tight display leading (`0.96–1.05`), negative display tracking, uppercase bold micro-UI labels (`0.03em`), and `IBM Plex Mono` metadata/telemetry. | Loaded via Google Fonts: **`Syne`** (expressive sculptural display) + **`DM Sans`** (clean geometric sans) + **`IBM Plex Mono`** (technical index & cursor pill), scaled smoothly via fluid `clamp()`. |
| **Card & Grid System** | Asymmetric 12-column editorial cadence, header-above-media hierarchy, tight corner radii, scroll `clip-path` reveal (`cubic-bezier(0.77, 0, 0.175, 1)`), subtle scroll parallax, and **no hover zoom**. | Elevated `#141418` Bento containers with `1px` hairline framing (`rgba(255,255,255,0.08)`) arranged in an asymmetric `7/5` + `5/7` 12-column Bento Grid for 4 flagship projects. |
| **Pointer & Kinetic Physics** | Context-scoped pointer mechanics: hero fluid/vector canvas reaction, card floating cursor pill with exponential `rAF` lerp (`alpha = 0.09`, `back.out` overshoot), proximity glyph repulsion, and directional `1px` link underline wipe. | All pointer effects are gated to fine-pointer devices, pause off-screen, and honor `prefers-reduced-motion: reduce`. |

---

## 2. Color Palette & Surface Tokens

Strict adherence to a 5-role editorial dark palette plus subtle hairlines. **No generic gradients. No glowing halos.**

| Token | Hex / Value | Role | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0B0D` | Primary page background (deep charcoal) | Base dark surface |
| `--bg-surface` | `#141418` | Elevated Bento cards, showreel frame, modals | Subtle `5%` luminance lift from canvas |
| `--bg-surface-hover` | `#1A1A20` | Interactive surface hover / active accordion row | Tactile dark step without glow |
| `--bg-nav-glass` | `rgba(11, 11, 13, 0.72)` | Floating navigation bar with `backdrop-filter: blur(16px)` | Maintains legibility over dense media |
| `--text-primary` | `#F4F4F6` | Primary headlines, titles, key copy | `18.3:1` on `#0B0B0D` (AAA) |
| `--text-secondary` | `#9A9AA6` | Body prose, descriptions, metadata labels | `6.9:1` on `#0B0B0D` (AA+) |
| `--text-muted` | `#6E6E7A` | Subtle telemetry, copyright, disabled hints | `3.9:1` (large/decorative UI metadata) |
| `--accent` | `#D4FF3F` | **1 restrained electric accent** — primary CTA fill, live availability dot, focus rings, active telemetry indices | `16.8:1` on `#0B0B0D`; `#0B0B0D` ink on `#D4FF3F` is `16.8:1` (AAA) |
| `--accent-ink` | `#0B0B0D` | Foreground text/icons placed on `--accent` | High-contrast dark charcoal |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Primary `1px` structural borders & grid hairlines | Architectural separation |
| `--border-strong` | `rgba(255, 255, 255, 0.22)` | Resting secondary pill button border & interactive hover borders | Crisp affordance |
| `--border-active` | `#F4F4F6` | Hover state for pill buttons & directional underlines | Maximum clarity |
| `--status-success` | `#0BA954` | Clipboard copy confirmation / status validation (from `DESIGN.md`) | Crisp semantic feedback |

### Accent Restraint Rule
`--accent` (`#D4FF3F`) must occupy **less than 2% of any viewport**. Reserve it exclusively for:
1. Primary conversion CTA (`Explore Selected Work` / `Start a Project`).
2. Active availability dot & key numeric telemetry indicators.
3. Keyboard `:focus-visible` outlines and active selection highlights.

---

## 3. Typography System

Loaded from **Google Fonts** (`display=swap`):
- **Display (`--font-display`):** `'Syne', sans-serif` — weights `600`, `700`, `800`. Sculptural, wide-stance architectural display face built for bold kinetic headlines.
- **Body & UI (`--font-sans`):** `'DM Sans', sans-serif` — weights `400`, `500`, `700`. Clean geometric neo-grotesque for effortless long-form readability and crisp interface labels.
- **Technical Metadata (`--font-mono`):** `'IBM Plex Mono', monospace` — weights `400`, `500`. Retained directly from `DESIGN.md` for project categories, index numbers, timecodes, coordinates, and the floating cursor pill.

### Fluid `clamp()` Type Scale

| Tier | Token | Font Family | Fluid Size (`clamp()`) | Weight | Line Height | Tracking | Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `--text-display-xl` | `Syne` | `clamp(2.65rem, 6.2vw, 5.5rem)` | `700` | `0.95` | `-0.03em` | Sentence |
| **Section Display (`h2`)** | `--text-display-l` | `Syne` | `clamp(2rem, 4vw, 3.5rem)` | `700` | `1.02` | `-0.025em` | Sentence |
| **Statement / Card Lead (`h3`)** | `--text-title-m` | `DM Sans` | `clamp(1.25rem, 1.8vw, 1.65rem)` | `500` | `1.15` | `-0.015em` | Sentence |
| **Lead Positioning** | `--text-lead` | `DM Sans` | `clamp(1.05rem, 1.35vw, 1.25rem)` | `400` | `1.5` | `-0.005em` | Sentence |
| **Body Base** | `--text-body` | `DM Sans` | `clamp(0.95rem, 1vw, 1rem)` | `400` | `1.6` | `0em` | Sentence |
| **UI Control / Nav** | `--text-ui` | `DM Sans` | `0.75rem` (`12px`) | `700` | `1.0` | `0.06em` | `UPPERCASE` |
| **Pill Button Label** | `--text-pill` | `DM Sans` | `0.75rem` (`12px`) | `600` | `1.0` | `0.08em` | `UPPERCASE` |
| **Technical Mono / Cursor Pill** | `--text-mono` | `IBM Plex Mono` | `0.75rem` (`12px`) | `400` | `1.2` | `0.04em` | `UPPERCASE` |

---

## 4. Layout & 12-Column Grid Architecture

- **Max Container Width:** `1440px` (`--container-max: 90rem`), centered with fluid horizontal gutter (`--gutter-x: clamp(1.125rem, 3vw, 2.5rem)`).
- **12-Column Responsive Grid (`.grid-12`):**
  - **Mobile (`< 768px`):** `4` columns (or single-column stack for cards), gap `1rem` (`16px`).
  - **Tablet (`768px–991px`):** `8` columns, gap `1.25rem` (`20px`).
  - **Desktop (`>= 992px`):** `repeat(12, minmax(0, 1fr))`, column-gap `1.25rem` (`20px`), generous row rhythm (`clamp(4rem, 9vw, 8.5rem)` between major sections).
- **Hairline Borders:** `1px solid var(--border-hairline)` (`rgba(255, 255, 255, 0.08)`) marks section boundaries, Bento card edges, floating nav perimeter, and accordion dividers.
- **Corner Radii:** Sharp, architectural discipline (`--radius-media: 4px`, `--radius-card: 8px`, `--radius-pill: 999px`).

### Asymmetric 4-Project Bento Grid Cadence (`>= 992px`)
```text
Row 1:  [ Project 01: Cols 1–7 (Wide Flagship)  ] [ Project 02: Cols 8–12 (Compact)     ]
Row 2:  [ Project 03: Cols 1–5 (Compact)        ] [ Project 04: Cols 6–12 (Wide Flagship) ]
```

---

## 5. Motion Choreography & Interaction Tokens (Ported from `DESIGN.md`)

### Easing Curves
| Token | Cubic-Bezier | Origin (`DESIGN.md`) | Role |
| :--- | :--- | :--- | :--- |
| `--ease-expo-inout` | `cubic-bezier(0.77, 0, 0.175, 1)` | `power4.inOut` | Hero line unmask, scroll `clip-path` reveal, directional underline wipe, pill arrow stretch |
| `--ease-expo-out` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | `power4.out` | 4-dot menu icon rotation, nav dropdown reveal, mobile drawer, proximity repulsion push |
| `--ease-quad-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | `power2.out` | Scroll-aware header transitions, smooth UI hover fades |
| `--ease-cubic-in` | `cubic-bezier(0.32, 0, 0.67, 0)` | `power3.in` | Floating cursor pill exit (`scale 1 -> 0`, `0.38s`) |
| `--ease-back-out` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `back.out(1.8)` | Floating cursor pill entrance (`scale 0 -> 1` with ~`1.08×` spring overshoot, `0.6s`) |

### Signature Interaction Systems
1. **Hero Interactive Ink-Field Canvas:** Subtle 2D fluid-inspired velocity/contour canvas behind the hero (`#0B0B0D`), responding smoothly to cursor trails with crisp architectural contour rings and healing organically when idle.
2. **Kinetic Headline Mask & Proximity Micro-Shift:** Hero `<h1>` lines unmask from `translateY(105%)` on load (`--ease-expo-inout`, staggered `90ms`), paired with subtle per-word/character responsiveness.
3. **Floating Cursor-Replacement Pill (`.bento-card__media` & Showreel):** On fine-pointer devices, hides native cursor and trails a dark pill badge (`IBM Plex Mono 12px` + arrow SVG) using exponential `rAF` interpolation (`LERP_ALPHA = 0.09`, `STOP_EPSILON = 0.05`) with instant entry snap.
4. **Scroll-Driven `clip-path` Reveal:** Project media frames unmask from `inset(100% 0% 0% 0%)` to `inset(0% 0% 0% 0%)` over `1.0s` (`--ease-expo-inout`) as they enter the viewport. Zero hover zoom on card imagery.
5. **Pill Button Arrow Stretch:** Resting `1px` border transitions to `--border-active` over `0.4s` while the internal arrow stem scales `scaleX(1 -> 1.45)`.
6. **Directional Text Underline Wipe:** `1px` underline enters left-to-right (`width: 0 -> 100%`) and exits left-to-right (`left: 0 -> 100%; width: 100% -> 0%`) over `0.6s` (`--ease-expo-inout`).
7. **Proximity Glyph Repulsion Field:** Geometric discipline markers in the Practice section deflect gently away from the pointer with falloff exponent `1.6` and elastic settle-back (`DESIGN.md` §4.3).

---

## 6. User Journey Architecture

Every section moves a prospective client or design leader through a deliberate four-stage narrative:
1. **Stage 01 — Orient (Hero):** Immediate clarity on discipline (*Creative Technologist & Visual Studio*), distinctive kinetic typography, positioning statement, and two clear next steps (`Explore Selected Work` or `Start a Project`).
2. **Stage 02 — Immediate Proof (16:9 Showreel):** Visible directly inside the hero viewport with a live procedural motion loop and interactive Showreel modal so visitors witness technical craft within 3 seconds.
3. **Stage 03 — Deep Inspection (Asymmetric 4-Project Bento Grid):** Curated proof across 4 complementary disciplines (WebGL/Audio, Design Systems, Editorial Web, GPU Choreography), each opening an accessible Case Study breakdown drawer with problem, architecture, and measurable outcomes.
4. **Stage 04 — Trust & Conversion (Practice Bridge + Footer):** Transparent capability accordion + one-click email copy + structured social channels so starting a conversation takes one effortless click.

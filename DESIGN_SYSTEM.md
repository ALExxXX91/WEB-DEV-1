# DESIGN_SYSTEM.md — Editorial Dark-Mode Design Specification

> **Identity:** **Ranit Karmakar** — Independent Visual Designer, Video Producer & Comic Artist (Kolkata, India — Working with clients in India and Australia)
> **Visual Thesis:** Handcrafted dark-mode editorial portfolio grounded in black (`#0B0B0D`) and neon green (`#D4FF3F`), set in **`Schibsted Grotesk`** with **`Instrument Serif` italic** reserved solely for the hero accent word, anchored by a single interactive dot-grid canvas and disciplined typography without decorative AI-template chrome.

---

## 1. Visual Philosophy & Restraint Rules

- **Hand-designed, not templated:** No `"//"` separators, no decorative section numbering (`01`, `02`, `03`), no coordinates, no viewfinder corner brackets, no fake telemetry HUDs, and no interactive physics gimmicks.
- **Minimal chrome:** Avoid pills around every tag, heavy card borders around borders, and nested boxes inside boxes. Separate content with alignment, negative space, surface contrast, and clean `1px` hairlines.
- **Unified architecture:** Every section (`Hero`, `Selected Work`, conditional `Showreel`, `Services`, `About`, `Contact`, `Footer`) shares the same `--container-max` (`1440px`), the same `--gutter-x`, the same 12-column grid (`.grid-12`), the same heading treatment, and the same vertical spacing (`--section-space`).
- **Conditional showreel:** The Showreel section and its navigation link stay hidden unless a real video file path is set in `data/content.js` (`showreel.videoSrc`).

---

## 2. Color Palette & Surface Tokens

Strict dark-mode black and neon green palette with strong text readability over the fine dot-grid canvas. **No generic gradients. No glowing halos.**

| Token | Hex / Value | Role | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0B0D` | Primary page background | Deep charcoal-black base |
| `--bg-surface` | `#141418` | Project media frames, subtle panels, modals | Clean elevation over dot grid |
| `--bg-surface-hover` | `#1A1A20` | Subtle interactive hover step | Tactile elevation without glow |
| `--bg-nav-glass` | `rgba(11, 11, 13, 0.86)` | Scrolled sticky header backdrop | High legibility over content |
| `--text-primary` | `#F5F5F7` | Primary headlines, titles, key copy | `18.6:1` on `#0B0B0D` (AAA) |
| `--text-secondary` | `#B4B4C0` | Body prose, excerpts, descriptions | `9.5:1` on `#0B0B0D` (AAA) |
| `--text-muted` | `#8E8E9E` | Eyebrow labels, metadata, captions | `6.0:1` on `#0B0B0D` (AA+) |
| `--accent` | `#D4FF3F` | Primary neon green accent — primary CTA, hero italic accent, active states, interactive dot-grid highlight, focus rings | `16.8:1` on `#0B0B0D`; `#0B0B0D` ink on `#D4FF3F` is `16.8:1` (AAA) |
| `--accent-ink` | `#0B0B0D` | Foreground text/icons placed on `--accent` | High-contrast dark ink |
| `--border-hairline` | `rgba(255, 255, 255, 0.09)` | Primary `1px` structural dividers | Crisp architectural separation |
| `--border-strong` | `rgba(255, 255, 255, 0.24)` | Secondary buttons and interactive hover dividers | Clear affordance |
| `--border-active` | `#F5F5F7` | Active hover border & underline highlights | Maximum clarity |
| `--status-success` | `#0BA954` | Clipboard copy & form success feedback | Crisp semantic feedback |

---

## 3. Typography System

Loaded from **Google Fonts** (`display=swap`):
- **Primary (`--font-sans`):** `'Schibsted Grotesk', -apple-system, BlinkMacSystemFont, sans-serif` — weights `400`, `500`, `600`, `700`, `800`. Used for all headings, navigation, body text, buttons, and labels.
- **Hero Accent (`--font-serif-accent`):** `'Instrument Serif', Georgia, serif` — italic `400`. Used **exclusively** for the word *experiences* in the hero `<h1>`.

`Syne`, `DM Sans`, and `IBM Plex Mono` are removed completely.

### Consistent Type Scale (Body >= 16px, Labels >= 13px)

| Tier | Token | Font Family | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `--text-hero` | `Schibsted Grotesk` | `clamp(2.5rem, 4.9vw, 5.25rem)` | `700` | `0.98` | `-0.035em` |
| **Section Heading (`h2`)** | `--text-h2` | `Schibsted Grotesk` | `clamp(1.875rem, 3.2vw, 3rem)` | `700` | `1.06` | `-0.025em` |
| **Card / Block Title (`h3`)** | `--text-h3` | `Schibsted Grotesk` | `clamp(1.25rem, 1.6vw, 1.5rem)` | `600` | `1.2` | `-0.015em` |
| **Lead Copy** | `--text-lead` | `Schibsted Grotesk` | `clamp(1.0625rem, 1.25vw, 1.1875rem)` | `400` | `1.55` | `-0.005em` |
| **Body Text** | `--text-body` | `Schibsted Grotesk` | `1rem` (`16px` minimum) | `400` | `1.65` | `0em` |
| **UI / Nav / Buttons** | `--text-ui` | `Schibsted Grotesk` | `0.875rem` (`14px`) | `600` | `1.1` | `0.01em` |
| **Labels & Metadata** | `--text-label` | `Schibsted Grotesk` | `0.8125rem` (`13px` minimum) | `500` | `1.3` | `0.02em` |

---

## 4. Layout & 12-Column Grid Architecture

- **Max Container Width:** `1440px` (`--container-max: 90rem`), centered with fluid horizontal margins (`--gutter-x: clamp(1.25rem, 3.5vw, 3rem)`).
- **12-Column Responsive Grid (`.grid-12`):**
  - **Mobile (`< 768px`):** `4` columns, gap `1rem`.
  - **Tablet (`768px–991px`):** `8` columns, gap `1.5rem`.
  - **Desktop (`>= 992px`):** `repeat(12, minmax(0, 1fr))`, gap `1.5rem`.
- **Section Rhythm:** `--section-space: clamp(4.5rem, 8vw, 7.5rem)` applied consistently across `Selected Work`, `Showreel` (when active), `Services`, `About`, and `Contact`.

### Three-Column Balanced Hero (`>= 1024px`)
- **Left Column:** Discipline line (`Graphic Design · Brand Identity · Motion`), large 3-line headline (`I turn ideas into visual experiences.`), supporting statement, and CTAs (`View Selected Work`, `Discuss a Project`), distributed cleanly from top to bottom edge.
- **Center Column:** Large 3:4 studio portrait of Ranit Karmakar, anchored cleanly from top to bottom edge of the hero stage.
- **Right Column:** Availability (`Available for Remote Projects`) and location at the top, Google Reviews carousel (5.0 ★ across 84 reviews, verbatim quotes, Prev/Next controls) anchored cleanly at the bottom edge.
- **Bottom Facts Strip:** Full-width single hairline strip spanning all columns:
  `Freelancing since 2022 · Healthcare, Education, Real Estate, Events, Food & Beverage · Clients in India and Australia`
- **Mobile (`390px`):** Stacked compactly so the headline, portrait, and primary `"View Selected Work"` button appear clearly on the first screen.

---

## 5. Interactive Dot-Grid Background & Motion

### Single-Layer Interactive Dot Grid (`#dot-grid-canvas`)
- One fixed `<canvas>` layer spanning the entire viewport (`z-index: 0`, `pointer-events: none`), replacing all previous ambient layers and hero grid overlays.
- **Desktop (fine pointer):** Fine geometric dot grid (`28px` pitch). Dots near the pointer smoothly deflect outward (`<= 8px`) and illuminate in `#D4FF3F` with a soft fade-back decay as the cursor moves away.
- **Touch screens (coarse pointer):** Slow, subtle diagonal wave gently nudging dots and tinting the wave crest in soft neon green without reducing text legibility.
- **Performance & Accessibility:** Pauses automatically when `document.hidden` is true; renders a single crisp static dot grid under `prefers-reduced-motion: reduce`.

### Motion Easing Curves (Retained from `DESIGN.md`)
- `--ease-expo-inout`: `cubic-bezier(0.77, 0, 0.175, 1)` — Hero line reveal, scroll `clip-path` unmask, underline wipes, button arrow motion.
- `--ease-expo-out`: `cubic-bezier(0.165, 0.84, 0.44, 1)` — Mobile drawer, smooth reveals.
- `--ease-quad-out`: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — Header scroll transition, hover color shifts.
- `--ease-back-out`: `cubic-bezier(0.34, 1.56, 0.64, 1)` — Floating card cursor pill entrance on fine-pointer devices.

---

## 6. Page Section Order & Narrative Flow

1. **Hero (`#top`)** — Identity, headline, central portrait, availability, verbatim Google reviews, and real-facts strip.
2. **Selected Work (`#work`)** — Category filter tabs (`All`, `Graphic Design`, `Video Production`, `AI Visuals`), asymmetric 12-column project grid, and case study modal.
3. **Showreel (`#showreel`, conditional)** — Rendered only when `showreel.videoSrc` in `data/content.js` points to a real video file; otherwise hidden along with its nav link.
4. **Services (`#services`)** — Direct intro + hairline accordion covering Graphic Design, Video Production, and AI-Assisted Visual Design.
5. **About (`#about`)** — Plain first-person overview: multimedia and graphic design degree, electronics engineering background, comic artist, freelancing since 2022.
6. **Contact (`#contact`)** — Direct click-to-copy email, social links, and working Project Brief form with validation, preview, mailto, and clipboard copy.
7. **Footer (`<footer>`)** — Minimal copyright, Kolkata base, and Back to top link.

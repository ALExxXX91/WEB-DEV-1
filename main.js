/* ============================================================================
 * FILE: main.js
 * PROJECT: KOVA STUDIO — Creative Technologist & Visual Studio
 * DESCRIPTION:
 *   Zero-dependency vanilla JS choreography module implementing the pointer,
 *   scroll, procedural canvas, and interactive UI systems from DESIGN.md and
 *   DESIGN_SYSTEM.md while honoring prefers-reduced-motion and offscreen
 *   performance budgets.
 *
 * SYSTEMS:
 *   01. Progressive Enhancement & Studio Clock
 *   02. Scroll-Aware Navigation & Mobile Drawer
 *   03. Floating Cursor-Replacement Pill (Exponential rAF Lerp, alpha = 0.09)
 *   04. Scroll Clip-Path Reveals (IntersectionObserver)
 *   05. Hero Interactive Ink/Velocity Field Canvas
 *   06. Procedural 16:9 Showreel & 4 Bento Project Canvases
 *   07. Proximity Glyph Repulsion Field (DESIGN.md §4.3 Physics)
 *   08. Hairline Capability Accordion
 *   09. Interactive Showreel & Case Study Modals + Email Copy
 * ============================================================================ */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.documentElement.classList.add('js-enabled');

  /* ==========================================================================
   * 01. PROGRESSIVE ENTRANCE & LIVE STUDIO CLOCK
   * ========================================================================== */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
    });
  });

  function initStudioClock() {
    const clockEl = document.getElementById('studio-clock');
    if (!clockEl) return;

    const update = () => {
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/New_York',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(now);
        clockEl.textContent = `NYC ${formatted}`;
      } catch {
        clockEl.textContent = `UTC ${now.toISOString().slice(11, 19)}`;
      }
      clockEl.dateTime = now.toISOString();
    };

    update();
    setInterval(update, 1000);
  }

  /* ==========================================================================
   * 02. SCROLL-AWARE FLOATING NAV & MOBILE DRAWER
   * ========================================================================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const trigger = document.getElementById('menu-trigger');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('[data-drawer-link]');

    // DESIGN.md §1.2: 10vh scroll threshold
    const onScroll = () => {
      if (!header) return;
      const threshold = window.innerHeight * 0.1;
      header.classList.toggle('is-scrolled', window.scrollY >= threshold);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!trigger || !drawer) return;

    const setDrawerState = (open) => {
      trigger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) {
        drawer.hidden = false;
        requestAnimationFrame(() => drawer.classList.add('is-open'));
        document.body.classList.add('is-locked');
      } else {
        drawer.classList.remove('is-open');
        document.body.classList.remove('is-locked');
        setTimeout(() => {
          if (!drawer.classList.contains('is-open')) drawer.hidden = true;
        }, 420);
      }
    };

    trigger.addEventListener('click', () => {
      // Desktop uses hover dropdown; mobile/tablet opens full-viewport drawer
      if (window.innerWidth >= 992) return;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992 && trigger.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
        trigger.focus();
      }
    });
  }

  /* ==========================================================================
   * 03. CARD & SHOWREEL FLOATING CURSOR PILL (DESIGN.md §4.2 Lerp Physics)
   * ========================================================================== */
  function initCursorPills() {
    if (!isFinePointer || prefersReducedMotion) return;

    const LERP_ALPHA = 0.09;
    const STOP_EPSILON = 0.05;

    document.querySelectorAll('[data-card-cursor]').forEach((surface) => {
      const pill = surface.querySelector('[data-cursor-pill]');
      if (!pill) return;

      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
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

      surface.addEventListener('mouseenter', (e) => {
        const rect = surface.getBoundingClientRect();
        tx = e.clientX - rect.left;
        ty = e.clientY - rect.top;
        cx = tx;
        cy = ty;
        pill.style.left = `${cx}px`;
        pill.style.top = `${cy}px`;
        active = true;
        surface.classList.add('is-hovered');
      });

      surface.addEventListener('mousemove', (e) => {
        const rect = surface.getBoundingClientRect();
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

      surface.addEventListener('mouseleave', () => {
        active = false;
        surface.classList.remove('is-hovered');
      });
    });
  }

  /* ==========================================================================
   * 04. SCROLL CLIP-PATH REVEALS (DESIGN.md §3)
   * Observe unclipped parent [data-reveal-card] so clip-path never blocks hits
   * or IntersectionObserver callbacks.
   * ========================================================================== */
  function initScrollReveals() {
    const cards = Array.from(document.querySelectorAll('[data-reveal-card]'));
    if (!cards.length) return;

    const revealCard = (card) => {
      card.classList.add('is-revealed');
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach(revealCard);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );

    cards.forEach((card) => observer.observe(card));

    // Secondary scroll sweep ensures cards jumped to via anchor links always reveal
    const checkInView = () => {
      const vh = window.innerHeight || 900;
      cards.forEach((card) => {
        if (card.classList.contains('is-revealed')) return;
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          revealCard(card);
          observer.unobserve(card);
        }
      });
    };

    window.addEventListener('scroll', checkInView, { passive: true });
    requestAnimationFrame(checkInView);
  }

  /* ==========================================================================
   * 05. HERO INTERACTIVE VELOCITY / CONTOUR FIELD CANVAS (DESIGN.md §4.1)
   * ========================================================================== */
  function initHeroField() {
    const canvas = document.getElementById('hero-field');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const trails = [];
    let width = 0;
    let height = 0;
    let isVisible = true;
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStaticGrid();
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      const step = width < 768 ? 48 : 64;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Subtle architectural crosshairs at intersections
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      for (let x = step; x < width; x += step * 2) {
        for (let y = step; y < height; y += step * 2) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

    const render = () => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      drawStaticGrid();

      // Fluid-inspired dissipating contour rings (no blurry glow — crisp ink thresholds)
      for (let i = trails.length - 1; i >= 0; i--) {
        const p = trails[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.962; // velocityDissipation from DESIGN.md
        p.vy *= 0.962;
        p.life *= 0.965; // organic healing back to canvas
        p.radius += 0.95;

        if (p.life < 0.03) {
          trails.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = p.accent
          ? `rgba(212, 255, 63, ${(p.life * 0.34).toFixed(3)})`
          : `rgba(244, 244, 246, ${(p.life * 0.16).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (trails.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    let lastX = 0;
    let lastY = 0;
    let tickCount = 0;

    if (!prefersReducedMotion && isFinePointer) {
      window.addEventListener(
        'mousemove',
        (e) => {
          if (!isVisible) return;
          const rect = canvas.getBoundingClientRect();
          if (e.clientY > rect.bottom) return;

          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const dx = x - lastX;
          const dy = y - lastY;
          const speed = Math.hypot(dx, dy);
          lastX = x;
          lastY = y;

          if (speed > 2.5) {
            tickCount += 1;
            trails.push({
              x,
              y,
              vx: dx * 0.08,
              vy: dy * 0.08,
              radius: 10 + Math.min(speed * 0.35, 18),
              life: 0.95,
              accent: tickCount % 6 === 0,
            });
            if (trails.length > 26) trails.shift();
            if (!rafId) rafId = requestAnimationFrame(render);
          }
        },
        { passive: true }
      );
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    window.addEventListener('resize', resize);
    resize();
  }

  /* ==========================================================================
   * 06. PROCEDURAL VISUALS (Showreel 16:9 + 4 Bento Project Artworks)
   * ========================================================================== */
  function drawVisualScene(ctx, w, h, kind, t) {
    ctx.clearRect(0, 0, w, h);

    // Base charcoal stage
    ctx.fillStyle = '#0D0D11';
    ctx.fillRect(0, 0, w, h);

    // Subtle hairline architectural grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    const cols = 12;
    const rows = 6;
    ctx.beginPath();
    for (let i = 1; i < cols; i++) {
      const x = Math.round((w / cols) * i) + 0.5;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let j = 1; j < rows; j++) {
      const y = Math.round((h / rows) * j) + 0.5;
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    if (kind === 'showreel') {
      // Parametric sculptural wireframe wave + editorial scanline reticle
      const lines = 18;
      for (let l = 0; l < lines; l++) {
        const ratio = l / (lines - 1);
        const yBase = h * (0.2 + ratio * 0.6);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const nx = x / w;
          const wave =
            Math.sin(nx * 6.5 + t * 1.15 + l * 0.35) * 18 +
            Math.cos(nx * 3.2 - t * 0.7 + l * 0.2) * 12;
          const y = yBase + wave * Math.sin(nx * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          l === Math.floor(lines / 2)
            ? '#D4FF3F'
            : `rgba(244, 244, 246, ${(0.12 + ratio * 0.22).toFixed(2)})`;
        ctx.lineWidth = l === Math.floor(lines / 2) ? 1.5 : 1;
        ctx.stroke();
      }

      // Orbiting telemetry reticle
      const rx = w * (0.5 + Math.cos(t * 0.55) * 0.22);
      const ry = h * (0.5 + Math.sin(t * 0.75) * 0.14);
      ctx.strokeStyle = 'rgba(212, 255, 63, 0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(rx, ry, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(rx - 2, ry - 2, 4, 4);
      return;
    }

    if (kind === 'aether') {
      // Project 01: Spatial Audio Harmonic Rings
      const cx = w * 0.52;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.42;

      for (let i = 0; i < 14; i++) {
        const r = maxR * (0.18 + (i / 13) * 0.85);
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.08) {
          const wobble =
            Math.sin(a * 4 + t * 1.3 + i * 0.5) * (4 + i * 0.7) +
            Math.cos(a * 7 - t * 0.8) * 3;
          const px = cx + Math.cos(a) * (r + wobble);
          const py = cy + Math.sin(a) * (r * 0.72 + wobble * 0.6);
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle =
          i === 10
            ? '#D4FF3F'
            : `rgba(244, 244, 246, ${(0.1 + (i / 14) * 0.28).toFixed(2)})`;
        ctx.lineWidth = i === 10 ? 1.5 : 1;
        ctx.stroke();
      }
      return;
    }

    if (kind === 'monolith') {
      // Project 02: Precision Architectural Token Blocks & Grid Axes
      const pad = w * 0.12;
      const bw = (w - pad * 2) / 4;
      const bh = (h - pad * 2) / 3;

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const x = pad + c * bw;
          const y = pad + r * bh;
          const phase = Math.sin(t * 0.9 + c * 0.8 + r * 1.1);
          const inset = 6 + (phase * 0.5 + 0.5) * 6;
          const isAccent = r === 1 && c === 2;

          ctx.strokeStyle = isAccent ? '#D4FF3F' : 'rgba(244, 244, 246, 0.28)';
          ctx.lineWidth = isAccent ? 1.5 : 1;
          ctx.strokeRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);

          if (isAccent) {
            ctx.fillStyle = 'rgba(212, 255, 63, 0.12)';
            ctx.fillRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);
          }
        }
      }
      return;
    }

    if (kind === 'solaris') {
      // Project 03: Kinetic Swiss Typography & Editorial Columns
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      // Concentric Swiss typographic orbit
      ctx.strokeStyle = 'rgba(244, 244, 246, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating editorial bars
      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.18;
        const inner = Math.min(w, h) * 0.16;
        const outer = Math.min(w, h) * (0.28 + Math.sin(t * 1.4 + i * 0.5) * 0.08);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        ctx.strokeStyle = i % 8 === 0 ? '#D4FF3F' : 'rgba(244, 244, 246, 0.45)';
        ctx.lineWidth = i % 8 === 0 ? 1.8 : 1;
        ctx.stroke();
      }

      ctx.fillStyle = '#F4F4F6';
      ctx.font = `700 ${Math.max(18, Math.floor(Math.min(w, h) * 0.13))}px Syne, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Aa', 0, 2);
      ctx.restore();
      return;
    }

    if (kind === 'kinetic') {
      // Project 04: Vector Field Flow Lattice
      const colsGrid = 18;
      const rowsGrid = 10;
      const gapX = w / (colsGrid + 1);
      const gapY = h / (rowsGrid + 1);

      for (let r = 1; r <= rowsGrid; r++) {
        for (let c = 1; c <= colsGrid; c++) {
          const x = c * gapX;
          const y = r * gapY;
          const angle =
            Math.sin(c * 0.32 + t * 0.9) * Math.cos(r * 0.35 - t * 0.7) * Math.PI;
          const len = Math.min(gapX, gapY) * 0.42;
          const isHighlight = Math.abs(Math.sin(angle)) > 0.88;

          ctx.beginPath();
          ctx.moveTo(x - Math.cos(angle) * len, y - Math.sin(angle) * len);
          ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
          ctx.strokeStyle = isHighlight ? '#D4FF3F' : 'rgba(244, 244, 246, 0.34)';
          ctx.lineWidth = isHighlight ? 1.5 : 1;
          ctx.stroke();
        }
      }
    }
  }

  function initProceduralCanvases() {
    const items = [];

    const register = (canvas, kind) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const entry = {
        canvas,
        ctx,
        kind,
        width: 0,
        height: 0,
        visible: false,
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        entry.width = rect.width;
        entry.height = rect.height;
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawVisualScene(ctx, entry.width, entry.height, kind, 1.2);
      };

      entry.resize = resize;
      items.push(entry);
    };

    register(document.getElementById('showreel-canvas'), 'showreel');
    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      register(canvas, canvas.dataset.visual || 'kinetic');
    });

    items.forEach((item) => item.resize());
    window.addEventListener('resize', () => items.forEach((i) => i.resize()));
    window.addEventListener('load', () => items.forEach((i) => i.resize()));

    if (prefersReducedMotion) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const match = items.find((i) => i.canvas === entry.target || i.canvas.parentElement === entry.target);
            if (match) {
              match.visible = entry.isIntersecting;
              if (match.visible && match.width === 0) match.resize();
            }
          });
        },
        { threshold: 0.02 }
      );
      items.forEach((item) => io.observe(item.canvas.parentElement || item.canvas));
    } else {
      items.forEach((item) => {
        item.visible = true;
      });
    }

    const startTime = performance.now();
    const loop = (now) => {
      const t = (now - startTime) * 0.001;
      if (!document.hidden) {
        items.forEach((item) => {
          if (item.visible && item.width > 0) {
            drawVisualScene(item.ctx, item.width, item.height, item.kind, t);
          }
        });
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ==========================================================================
   * 07. PROXIMITY GLYPH REPULSION PHYSICS (DESIGN.md §4.3)
   * ========================================================================== */
  function initRepulsionField() {
    if (!isFinePointer || prefersReducedMotion) return;
    const stage = document.getElementById('repulsion-stage');
    if (!stage) return;

    const glyphs = stage.querySelectorAll('[data-repel]');
    if (!glyphs.length) return;

    const influenceRadius = 200;
    const maxDistance = 32;
    const falloffExponent = 1.6;
    const rotForce = 22;
    const scaleForce = 0.15;

    stage.addEventListener('mousemove', (e) => {
      glyphs.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = centerX - e.clientX;
        const dy = centerY - e.clientY;
        const dist = Math.hypot(dx, dy);

        if (dist < influenceRadius) {
          const factor = Math.pow((influenceRadius - dist) / influenceRadius, falloffExponent);
          const angle = Math.atan2(dy, dx);
          const moveX = Math.cos(angle) * factor * maxDistance;
          const moveY = Math.sin(angle) * factor * maxDistance;
          const rotate = (dx >= 0 ? 1 : -1) * factor * rotForce;
          const scale = 1 + factor * scaleForce;
          el.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0) rotate(${rotate.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        } else {
          el.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
        }
      });
    });

    stage.addEventListener('mouseleave', () => {
      glyphs.forEach((el) => {
        el.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
      });
    });
  }

  /* ==========================================================================
   * 08. HAIRLINE CAPABILITY ACCORDION (DESIGN.md §3.2)
   * ========================================================================== */
  function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-item__trigger');
      const panel = item.querySelector('.accordion-item__panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        // Close siblings for clean editorial cadence
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.accordion-item__trigger');
            const otherPanel = other.querySelector('.accordion-item__panel');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }

  /* ==========================================================================
   * 09. INTERACTIVE SHOWREEL MODAL, CASE STUDY INSPECTOR & EMAIL COPY
   * ========================================================================== */
  const CASE_STUDIES = {
    aether: {
      meta: '01 // WEBGL & SPATIAL AUDIO — 2026',
      title: 'Aether Spatial Engine',
      summary:
        'A browser-native spatial sound instrument transforming real-time Web Audio FFT spectra into crisp, tactile harmonic contour surfaces.',
      challenge:
        'Deliver responsive visual feedback for touring electronic artists without requiring native desktop installs or sacrificing frame pacing on mid-tier laptops.',
      architecture:
        'Custom fragment pipelines, zero-allocation typed array buffers for audio analysis, and off-main-thread parameter smoothing capped to a strict 16ms frame budget.',
      outcomes: [
        { label: 'Frame Stability', value: '60 FPS' },
        { label: 'Bundle Weight', value: '38 KB' },
        { label: 'Live Sessions', value: '18K+' },
      ],
    },
    monolith: {
      meta: '02 // DESIGN SYSTEM ARCHITECTURE — 2025',
      title: 'Monolith Token Architecture',
      summary:
        'A framework-agnostic semantic token and component foundation built to unify 4 digital product surfaces under a single dark-first visual grammar.',
      challenge:
        'Eliminate CSS bloat and inconsistent component styling across distributed engineering squads while enforcing WCAG AA contrast and fluid responsiveness.',
      architecture:
        'Three-tier custom property hierarchy (primitive → semantic → component), fluid clamp() typography scales, and zero-runtime accessible HTML/CSS primitives.',
      outcomes: [
        { label: 'CSS Reduction', value: '-74%' },
        { label: 'Components', value: '64' },
        { label: 'A11y Audit', value: '100/100' },
      ],
    },
    solaris: {
      meta: '03 // EDITORIAL DIGITAL EXHIBITION — 2025',
      title: 'Solaris Type Monograph',
      summary:
        'An interactive editorial monograph exploring neo-Swiss grid discipline and kinetic variable typography for an independent European type foundry.',
      challenge:
        'Translate the tactile permanence of print monographs into a fluid web experience where visitors test live optical sizes without cluttered UI chrome.',
      architecture:
        '12-column responsive CSS grid, scroll-synchronized clip-path entrances, and pointer-driven variable font axis interpolation with full reduced-motion fallbacks.',
      outcomes: [
        { label: 'Avg. Session', value: '4m 18s' },
        { label: 'Lighthouse', value: '99' },
        { label: 'License Lift', value: '+42%' },
      ],
    },
    kinetic: {
      meta: '04 // INTERACTIVE BRAND WORLD — 2026',
      title: 'Kinetic Field Flagship',
      summary:
        'A physics-driven brand launch platform engineered around pointer-repelled architectural geometry and disciplined editorial storytelling.',
      challenge:
        'Stand apart from template SaaS launches with an unmistakable interactive signature while maintaining sub-second Largest Contentful Paint globally.',
      architecture:
        'Hybrid semantic HTML + high-DPI procedural vector field canvas, exponential rAF lerp cursor pills, and progressive enhancement ensuring instant readability.',
      outcomes: [
        { label: 'LCP Global', value: '0.7s' },
        { label: 'Conversion', value: '+31%' },
        { label: 'Awards', value: 'SOTD' },
      ],
    },
  };

  function initModalsAndClipboard() {
    let activeTrigger = null;

    const openModal = (modal, triggerEl) => {
      if (!modal) return;
      activeTrigger = triggerEl || document.activeElement;
      modal.hidden = false;
      document.body.classList.add('is-locked');
      const closeBtn = modal.querySelector('[data-close-modal]');
      if (closeBtn) closeBtn.focus();
    };

    const closeAllModals = () => {
      document.querySelectorAll('.modal-overlay').forEach((modal) => {
        modal.hidden = true;
      });
      document.body.classList.remove('is-locked');
      stopReelModalLoop();
      if (activeTrigger && typeof activeTrigger.focus === 'function') {
        activeTrigger.focus();
        activeTrigger = null;
      }
    };

    // Showreel Lightbox Playback
    const showreelBtn = document.getElementById('open-showreel');
    const showreelModal = document.getElementById('showreel-modal');
    const reelCanvas = document.getElementById('reel-modal-canvas');
    const reelPlayToggle = document.getElementById('reel-play-toggle');
    const reelProgress = document.getElementById('reel-progress-bar');
    const reelChapterLabel = document.getElementById('reel-chapter-label');

    const chapters = [
      { kind: 'aether', label: '01 // AETHER SPATIAL ENGINE' },
      { kind: 'monolith', label: '02 // MONOLITH TOKEN OS' },
      { kind: 'solaris', label: '03 // SOLARIS TYPE MONOGRAPH' },
      { kind: 'kinetic', label: '04 // KINETIC FIELD FLAGSHIP' },
    ];

    let reelPlaying = true;
    let reelRaf = null;
    let reelElapsed = 0;
    let reelLastTs = 0;

    function stopReelModalLoop() {
      if (reelRaf) {
        cancelAnimationFrame(reelRaf);
        reelRaf = null;
      }
    }

    function startReelModalLoop() {
      if (!reelCanvas) return;
      const ctx = reelCanvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = reelCanvas.getBoundingClientRect();
      const w = rect.width || 800;
      const h = rect.height || 450;
      reelCanvas.width = Math.floor(w * dpr);
      reelCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      reelPlaying = true;
      reelElapsed = 0;
      reelLastTs = performance.now();
      if (reelPlayToggle) reelPlayToggle.querySelector('.pill-btn__label').textContent = 'Pause';

      const totalDuration = 16; // 4s per chapter loop

      const step = (now) => {
        const dt = Math.min((now - reelLastTs) * 0.001, 0.1);
        reelLastTs = now;
        if (reelPlaying) {
          reelElapsed = (reelElapsed + dt) % totalDuration;
        }
        const chapterIdx = Math.floor(reelElapsed / 4) % chapters.length;
        const chapter = chapters[chapterIdx];

        drawVisualScene(ctx, w, h, chapter.kind, reelElapsed * 1.15);
        if (reelProgress) {
          reelProgress.style.width = `${((reelElapsed / totalDuration) * 100).toFixed(2)}%`;
        }
        if (reelChapterLabel) {
          reelChapterLabel.textContent = chapter.label;
        }

        if (!showreelModal.hidden) {
          reelRaf = requestAnimationFrame(step);
        }
      };

      stopReelModalLoop();
      reelRaf = requestAnimationFrame(step);
    }

    if (showreelBtn && showreelModal) {
      showreelBtn.addEventListener('click', () => {
        openModal(showreelModal, showreelBtn);
        requestAnimationFrame(startReelModalLoop);
      });
    }

    if (reelPlayToggle) {
      reelPlayToggle.addEventListener('click', () => {
        reelPlaying = !reelPlaying;
        reelPlayToggle.querySelector('.pill-btn__label').textContent = reelPlaying ? 'Pause' : 'Play';
      });
    }

    // Project Case Study Inspector Modal
    const projectModal = document.getElementById('project-modal');
    const metaEl = document.getElementById('project-modal-meta');
    const titleEl = document.getElementById('project-modal-title');
    const summaryEl = document.getElementById('project-modal-summary');
    const challengeEl = document.getElementById('project-modal-challenge');
    const archEl = document.getElementById('project-modal-architecture');
    const outcomesEl = document.getElementById('project-modal-outcomes');

    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.openProject;
        const data = CASE_STUDIES[id];
        if (!data || !projectModal) return;

        metaEl.textContent = data.meta;
        titleEl.textContent = data.title;
        summaryEl.textContent = data.summary;
        challengeEl.textContent = data.challenge;
        archEl.textContent = data.architecture;
        outcomesEl.innerHTML = data.outcomes
          .map(
            (o) => `
              <div class="outcome-cell">
                <dt class="mono-label">${o.label}</dt>
                <dd>${o.value}</dd>
              </div>
            `
          )
          .join('');

        openModal(projectModal, btn);
      });
    });

    // Modal close triggers (button, backdrop, Escape)
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAllModals();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const open = document.querySelector('.modal-overlay:not([hidden])');
        if (open) closeAllModals();
      }
    });

    // Footer Email Click-to-Copy Interaction
    const copyBtn = document.getElementById('copy-email-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    if (copyBtn && copyFeedback) {
      let timer = null;
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || 'hello@kovastudio.dev';
        try {
          await navigator.clipboard.writeText(email);
          copyFeedback.textContent = 'Copied to clipboard';
        } catch {
          window.location.href = `mailto:${email}`;
          copyFeedback.textContent = 'Opening mail client';
        }
        copyFeedback.classList.add('is-copied');
        clearTimeout(timer);
        timer = setTimeout(() => {
          copyFeedback.textContent = 'Click to copy';
          copyFeedback.classList.remove('is-copied');
        }, 2600);
      });
    }
  }

  /* ==========================================================================
   * INITIALIZE ALL SYSTEMS
   * ========================================================================== */
  initStudioClock();
  initNavigation();
  initCursorPills();
  initScrollReveals();
  initHeroField();
  initProceduralCanvases();
  initRepulsionField();
  initAccordion();
  initModalsAndClipboard();
})();

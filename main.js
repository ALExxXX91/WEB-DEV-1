/* ============================================================================
 * FILE: main.js
 * PROJECT: Ranit Karmakar — Graphic Designer & AI-Driven Creative Portfolio
 * DESCRIPTION:
 *   Zero-dependency vanilla JS powering data-driven portfolio rendering from
 *   data/content.js, site-wide quantized #D4FF3F lime wireframe mouse-cursor
 *   grid trail backdrop (deferred post-FCP, DPR <= 1.5, idle auto-sleep),
 *   proof strip, filterable bento grid with WAI-ARIA roving tabindex,
 *   accessible Google Reviews carousel (with Pause/Play control), reusable
 *   3-block Case Study Inspector modal (Client & Problem, Deliverables,
 *   Outcome + Mockup slot), AI & Development Lab, Services & FAQ accordions,
 *   live Kolkata IST clock, working Project Brief form, and hover-gated
 *   procedural canvases.
 *
 * SYSTEMS:
 *   01. Content Hydration & Live IST Clock (Asia/Kolkata)
 *   02. Scroll-Aware Navigation, Mobile Drawer & Focus Trapping
 *   03. Floating Cursor-Replacement Pill (Exponential rAF Lerp)
 *   04. Scroll Clip-Path Reveals (IntersectionObserver)
 *   05. Deferred Hero Contour Accent & Accessible Client Reviews Carousel
 *   06. On-Demand Procedural Showreel & Project Canvases (Hover-Gated)
 *   07. Proof Strip, Category Filter Tabs, Bento Grid & AI/Dev Lab Renderer
 *   08. Proximity Glyph Repulsion, Services Accordion & FAQ Accordion
 *   09. 3-Block Case Study & Showreel Modals (Focus Trap + Escape Dismissal)
 *   10. Working Contact / Project Brief Form & Email Copy
 * ============================================================================ */

(() => {
  'use strict';

  const CONTENT = window.PORTFOLIO_CONTENT || {
    profile: {},
    showreel: { chapters: [] },
    categories: [],
    projects: [],
    labProjects: [],
    services: [],
    contact: { socials: [] },
  };

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
    });
  }

  document.documentElement.classList.add('js-enabled');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  /* Shared Accessible Focus Trap Helper for Open Modals & Mobile Drawer */
  function trapFocusInContainer(e, container) {
    if (e.key !== 'Tab' || !container) return;
    const focusable = Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ==========================================================================
   * 01. PROGRESSIVE ENTRANCE, PROFILE HYDRATION & LIVE IST CLOCK
   * ========================================================================== */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
    });
  });

  function hydrateStaticProfile() {
    const { profile, showreel, contact } = CONTENT;

    const navRoleEl = document.getElementById('site-nav-role');
    if (navRoleEl && profile.roleLine) {
      navRoleEl.textContent = profile.roleLine;
    }

    const statementEl = document.getElementById('hero-statement');
    if (statementEl && profile.heroStatement) {
      statementEl.textContent = profile.heroStatement;
    }

    const topReelLabel = document.getElementById('showreel-top-label');
    if (topReelLabel && showreel.topLabel) {
      topReelLabel.innerHTML = `<span class="rec-dot" aria-hidden="true"></span>${escapeHtml(showreel.topLabel)}`;
    }
    const durReelLabel = document.getElementById('showreel-duration-label');
    if (durReelLabel && showreel.durationLabel) durReelLabel.textContent = showreel.durationLabel;

    const botReelLabel = document.getElementById('showreel-bottom-label');
    if (botReelLabel && showreel.bottomLabel) botReelLabel.textContent = showreel.bottomLabel;

    const modalReelTitle = document.getElementById('showreel-modal-title');
    if (modalReelTitle && showreel.modalTitle) modalReelTitle.textContent = showreel.modalTitle;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn && profile.email) {
      copyBtn.dataset.email = profile.email;
      copyBtn.setAttribute('aria-label', `Copy email address ${profile.email} to clipboard`);
      const span = copyBtn.querySelector('span');
      if (span) span.textContent = profile.email;
    }

    const footerCreditEl = document.getElementById('footer-credit');
    if (footerCreditEl && profile.footerCredit) {
      footerCreditEl.textContent = profile.footerCredit;
    }

    const socialList = document.getElementById('social-links-list');
    if (socialList && Array.isArray(contact.socials)) {
      socialList.innerHTML = contact.socials
        .map(
          (s) => `
            <li>
              <a
                href="${escapeAttr(s.href)}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                aria-label="${escapeAttr(s.label)} profile (opens in new tab)"
              >
                <span class="text-link">${escapeHtml(s.label)}</span>
                <span class="mono-label" aria-hidden="true">↗</span>
              </a>
            </li>
          `
        )
        .join('');
    }
  }

  function initStudioClock() {
    const clockEl = document.getElementById('studio-clock');
    if (!clockEl) return;

    const tz = CONTENT.profile.timezone || 'Asia/Kolkata';
    const label = CONTENT.profile.timezoneLabel || 'IST';
    let formatter = null;
    try {
      formatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: tz,
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      formatter = null;
    }

    const update = () => {
      if (document.hidden) return;
      const now = new Date();
      if (formatter) {
        clockEl.textContent = `${label} ${formatter.format(now)}`;
      } else {
        const istDate = new Date(now.getTime() + 330 * 60000);
        clockEl.textContent = `${label} ${istDate.toISOString().slice(11, 19)}`;
      }
      clockEl.dateTime = now.toISOString();
    };

    update();
    setInterval(update, 1000);
  }

  /* ==========================================================================
   * 02. SCROLL-AWARE FLOATING NAV & MOBILE DRAWER (With Focus Trap)
   * ========================================================================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const trigger = document.getElementById('menu-trigger');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('[data-drawer-link]');

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking || !header) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        const threshold = window.innerHeight * 0.1;
        header.classList.toggle('is-scrolled', window.scrollY >= threshold);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!trigger || !drawer) return;

    const setDrawerState = (open) => {
      trigger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) {
        drawer.hidden = false;
        requestAnimationFrame(() => {
          drawer.classList.add('is-open');
          const firstLink = drawer.querySelector('a[href]');
          if (firstLink) firstLink.focus();
        });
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
      if (window.innerWidth >= 1024) return;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && trigger.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      if (!isOpen) return;
      if (e.key === 'Escape') {
        setDrawerState(false);
        trigger.focus();
      } else if (e.key === 'Tab') {
        trapFocusInContainer(e, drawer);
      }
    });
  }

  /* ==========================================================================
   * 03. CARD & SHOWREEL FLOATING CURSOR PILL (DESIGN.md §4.2 Lerp Physics)
   * ========================================================================== */
  function bindCursorPills(root = document) {
    if (!isFinePointer || prefersReducedMotion) return;

    const LERP_ALPHA = 0.09;
    const STOP_EPSILON = 0.05;

    root.querySelectorAll('[data-card-cursor]').forEach((surface) => {
      if (surface.dataset.cursorBound === 'true') return;
      const pill = surface.querySelector('[data-cursor-pill]');
      if (!pill) return;

      surface.dataset.cursorBound = 'true';

      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let active = false;
      let rafId = null;

      const tick = () => {
        if (prefersReducedMotion) {
          rafId = null;
          return;
        }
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
        if (prefersReducedMotion) return;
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
        if (prefersReducedMotion) return;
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
   * 04. SCROLL CLIP-PATH REVEALS (Zero-DOM-Churn Set Tracking)
   * ========================================================================== */
  let revealObserver = null;
  const pendingRevealCards = new Set();

  function revealCard(card) {
    card.classList.add('is-revealed');
    pendingRevealCards.delete(card);
    if (revealObserver) revealObserver.unobserve(card);
  }

  function observeRevealCards(immediateVisible = false) {
    const cards = Array.from(document.querySelectorAll('[data-reveal-card]'));
    pendingRevealCards.clear();
    if (!cards.length) return;

    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((c) => c.classList.add('is-revealed'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );

    cards.forEach((card) => {
      if (!card.classList.contains('is-revealed')) {
        pendingRevealCards.add(card);
        revealObserver.observe(card);
      }
    });

    const sweep = () => {
      if (!pendingRevealCards.size) return;
      const vh = window.innerHeight || 900;
      pendingRevealCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.98 && rect.bottom > 0) {
          revealCard(card);
        }
      });
    };

    if (immediateVisible) {
      requestAnimationFrame(() => requestAnimationFrame(sweep));
    } else {
      requestAnimationFrame(sweep);
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!pendingRevealCards.size) return;
      const vh = window.innerHeight || 900;
      pendingRevealCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          revealCard(card);
        }
      });
    },
    { passive: true }
  );

  /* ==========================================================================
   * 05. SITE-WIDE QUANTIZED LIME WIREFRAME GRID TRAIL & HERO CONTOUR ACCENT
   *     Full-viewport architectural grid with crisp #D4FF3F stroke-only pointer
   *     trail across every section (~1s smooth decay, auto-sleeps when idle,
   *     deferred post-FCP, DPR capped at 1.5, pauses on hidden tab / reduced motion).
   * ========================================================================== */
  const bgState = {
    mounted: false,
    mountedAfterFcp: false,
    backend: 'canvas2d-quantized-grid',
    running: false,
    reducedMotion: prefersReducedMotion,
    dpr: 1,
    activeCells: 0,
    framesRendered: 0,
  };
  window.__PORTFOLIO_BG_DEBUG = () => ({ ...bgState });

  function initAmbientBackground() {
    const canvas = document.getElementById('ambient-grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vw = 0;
    let vh = 0;
    let cellSize = 60;
    let cols = 24;
    let rows = 15;
    let lastCol = -1;
    let lastRow = -1;
    let rafId = null;
    let touchTimerId = null;

    const activeCells = new Map();

    // Organic Tetris-like neighbor offsets (connected stroke-only wireframe clusters)
    const clusterPatterns = [
      [
        [1, 0, 0.74, 960],
        [0, -1, 0.68, 1080],
        [1, -1, 0.58, 900],
      ],
      [
        [-1, 0, 0.72, 980],
        [0, 1, 0.7, 1100],
        [1, 0, 0.56, 880],
      ],
      [
        [0, -1, 0.76, 1040],
        [-1, -1, 0.6, 920],
        [0, 1, 0.64, 960],
      ],
      [
        [1, 0, 0.74, 1020],
        [0, 1, 0.68, 940],
        [-1, 0, 0.56, 880],
      ],
    ];

    const keyFor = (col, row) => row * 2048 + col;

    const drawBaseGrid = () => {
      ctx.clearRect(0, 0, vw, vh);
      if (!vw || !vh) return;

      ctx.strokeStyle = 'rgba(244, 244, 246, 0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let c = 1; c < cols; c++) {
        const x = Math.round(c * cellSize) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, vh);
      }

      for (let r = 1; r < rows; r++) {
        const y = Math.round(r * cellSize) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(vw, y);
      }

      ctx.stroke();
    };

    const igniteCell = (col, row, now, peak, duration) => {
      if (col < 0 || col >= cols || row < 0 || row >= rows) return;
      const key = keyFor(col, row);
      const existing = activeCells.get(key);
      let nextPeak = peak;
      if (existing) {
        const elapsed = (now - existing.startedAt) / existing.duration;
        const currentAlpha = elapsed < 1 ? existing.peak * Math.pow(1 - elapsed, 2.15) : 0;
        nextPeak = Math.max(currentAlpha, peak);
      }
      activeCells.set(key, {
        col,
        row,
        startedAt: now,
        duration,
        peak: nextPeak,
      });
    };

    const igniteCluster = (col, row, now, basePeak = 1, durationScale = 1) => {
      igniteCell(col, row, now, basePeak, 1020 * durationScale);
      const hash = Math.abs(col * 31 + row * 17) % clusterPatterns.length;
      const pattern = clusterPatterns[hash];
      for (let i = 0; i < pattern.length; i++) {
        const [dc, dr, weight, dur] = pattern[i];
        igniteCell(col + dc, row + dr, now, basePeak * weight, dur * durationScale);
      }
    };

    const drawFrame = (now) => {
      drawBaseGrid();
      bgState.framesRendered += 1;

      if (!activeCells.size) {
        bgState.activeCells = 0;
        return;
      }

      ctx.lineWidth = 1;
      activeCells.forEach((cell, key) => {
        const t = (now - cell.startedAt) / cell.duration;
        if (t >= 1) {
          activeCells.delete(key);
          return;
        }
        const decay = Math.pow(1 - Math.max(0, t), 2.15);
        const alpha = cell.peak * decay * 0.44;
        if (alpha < 0.004) {
          activeCells.delete(key);
          return;
        }

        const x0 = Math.round(cell.col * cellSize);
        const y0 = Math.round(cell.row * cellSize);
        const x1 = Math.round((cell.col + 1) * cellSize);
        const y1 = Math.round((cell.row + 1) * cellSize);

        ctx.strokeStyle = `rgba(212, 255, 63, ${alpha.toFixed(3)})`;
        ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0);
      });
      bgState.activeCells = activeCells.size;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      bgState.running = false;
    };

    const tick = (now) => {
      if (document.hidden || prefersReducedMotion) {
        stopLoop();
        return;
      }

      drawFrame(now);

      if (activeCells.size === 0) {
        stopLoop();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (prefersReducedMotion || document.hidden || rafId) return;
      bgState.running = true;
      rafId = requestAnimationFrame(tick);
    };

    const resize = () => {
      vw = window.innerWidth || document.documentElement.clientWidth || 1280;
      vh = window.innerHeight || document.documentElement.clientHeight || 800;

      const targetCols = vw >= 1200 ? 24 : vw >= 768 ? 16 : 8;
      cellSize = vw / targetCols;
      cols = Math.ceil(vw / cellSize);
      rows = Math.ceil(vh / cellSize);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      bgState.dpr = dpr;
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      activeCells.clear();
      bgState.activeCells = 0;
      lastCol = -1;
      lastRow = -1;
      drawBaseGrid();
    };

    const stopTouchAmbient = () => {
      if (touchTimerId) {
        clearInterval(touchTimerId);
        touchTimerId = null;
      }
    };

    const startTouchAmbient = () => {
      if (isFinePointer || prefersReducedMotion || touchTimerId) return;
      let pulseIndex = 0;
      const triggerPulse = () => {
        if (document.hidden || prefersReducedMotion || !cols || !rows) return;
        const c = (pulseIndex * 5 + 2) % Math.max(cols - 1, 1);
        const r = (pulseIndex * 3 + 2) % Math.max(rows - 1, 1);
        pulseIndex += 1;
        igniteCluster(c, r, performance.now(), 0.52, 1.35);
        ensureRunning();
      };
      touchTimerId = setInterval(triggerPulse, 2600);
    };

    const mount = () => {
      bgState.mounted = true;
      bgState.mountedAfterFcp = true;
      bgState.reducedMotion = prefersReducedMotion;

      if (isFinePointer) {
        window.addEventListener(
          'pointermove',
          (e) => {
            if (prefersReducedMotion || e.pointerType === 'touch' || !cellSize) return;
            const now = performance.now();
            const col = Math.floor(e.clientX / cellSize);
            const row = Math.floor(e.clientY / cellSize);

            if (col !== lastCol || row !== lastRow) {
              if (lastCol >= 0 && lastRow >= 0) {
                const dc = col - lastCol;
                const dr = row - lastRow;
                const steps = Math.min(Math.max(Math.abs(dc), Math.abs(dr)), 12);
                for (let s = 1; s <= steps; s++) {
                  const ic = Math.round(lastCol + (dc * s) / steps);
                  const ir = Math.round(lastRow + (dr * s) / steps);
                  const isFinal = s === steps;
                  igniteCluster(ic, ir, now, isFinal ? 1 : 0.78, isFinal ? 1 : 0.88);
                }
              } else {
                igniteCluster(col, row, now, 1, 1);
              }
              lastCol = col;
              lastRow = row;
              ensureRunning();
            }
          },
          { passive: true }
        );

        const resetCursorCell = () => {
          lastCol = -1;
          lastRow = -1;
        };
        document.addEventListener('mouseleave', resetCursorCell);
        window.addEventListener('blur', resetCursorCell);
      } else {
        startTouchAmbient();
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopLoop();
        } else if (!prefersReducedMotion && activeCells.size > 0) {
          ensureRunning();
        }
      });

      if (typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', (e) => {
          bgState.reducedMotion = e.matches;
          if (e.matches) {
            stopLoop();
            stopTouchAmbient();
            activeCells.clear();
            bgState.activeCells = 0;
            lastCol = -1;
            lastRow = -1;
            drawBaseGrid();
          } else if (!isFinePointer) {
            startTouchAmbient();
          }
        });
      }

      let resizeTimer = null;
      window.addEventListener(
        'resize',
        () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(resize, 120);
        },
        { passive: true }
      );

      resize();
    };

    // Defer mounting until after First Contentful Paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(mount, { timeout: 1000 });
        } else {
          setTimeout(mount, 140);
        }
      });
    });
  }

  function drawSmoothPolyline(ctx, pts) {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) * 0.5;
      const my = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }

  function initHeroContourField() {
    const canvas = document.getElementById('hero-contour-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let isCompact = false;

    const evaluatePoint = (u, v, t) => {
      const shearX = (v - 0.5) * width * 0.09;
      const px = u * width + shearX;
      const yBase = height * (0.16 + v * 0.68);
      const envelope = Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, u))), 0.78);
      const amp = Math.min(height * 0.17, 22);
      const ridge =
        Math.sin(u * 5.4 + t * 0.44 + v * 2.9) * Math.cos(u * 2.3 - t * 0.29 + v * 1.8) +
        0.45 * Math.sin(u * 8.6 - t * 0.36 + v * 3.7);
      return { x: px, y: yBase + ridge * amp * envelope };
    };

    const drawField = (t) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const lineCount = isCompact ? 11 : 17;
      const samples = isCompact ? 20 : 30;
      const accentIdxA = Math.floor(lineCount * 0.42);
      const accentIdxB = Math.floor(lineCount * 0.68);
      const grid = [];

      for (let i = 0; i < lineCount; i++) {
        const v = lineCount > 1 ? i / (lineCount - 1) : 0.5;
        const row = [];
        for (let s = 0; s <= samples; s++) {
          const u = -0.04 + (s / samples) * 1.08;
          row.push(evaluatePoint(u, v, t));
        }
        grid.push(row);
      }

      const meridianSteps = isCompact ? [5, 10, 15] : [6, 12, 18, 24];
      ctx.strokeStyle = 'rgba(244, 244, 246, 0.045)';
      ctx.lineWidth = 0.8;
      for (let m = 0; m < meridianSteps.length; m++) {
        const colIdx = meridianSteps[m];
        if (colIdx <= samples) {
          drawSmoothPolyline(ctx, grid.map((row) => row[colIdx]));
        }
      }

      for (let i = 0; i < lineCount; i++) {
        const v = lineCount > 1 ? i / (lineCount - 1) : 0.5;
        const centerBell = Math.sin(Math.PI * v);
        const isAccent = i === accentIdxA || i === accentIdxB;
        if (isAccent) {
          ctx.strokeStyle = i === accentIdxA ? 'rgba(212, 255, 63, 0.32)' : 'rgba(212, 255, 63, 0.2)';
          ctx.lineWidth = 1.05;
        } else {
          const alpha = 0.045 + centerBell * 0.11;
          ctx.strokeStyle = `rgba(244, 244, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
        }
        drawSmoothPolyline(ctx, grid[i]);
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      isCompact = (window.innerWidth || width) < 768;
      const dpr = isCompact ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawField(2.8);
    };

    const scheduleInit = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(resize, { timeout: 1000 });
      } else {
        setTimeout(resize, 160);
      }
    };

    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
      },
      { passive: true }
    );
    scheduleInit();
  }

  /* ==========================================================================
   * 05B. HERO CLIENT FEEDBACK PRESENTATION (Shuffled Verbatim Google Reviews)
   * ========================================================================== */
  function getInitials(name) {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return '';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initHeroTestimonials() {
    const wrapEl = document.getElementById('hero-testimonial-wrap');
    if (!wrapEl) return;

    const data = CONTENT.testimonials || {};
    const rawReviews = Array.isArray(data.reviews)
      ? data.reviews.filter((r) => r && String(r.name || '').trim() && String(r.text || '').trim())
      : [];
    if (!rawReviews.length) return;

    const reviews = rawReviews.length > 1 ? shuffleArray(rawReviews) : rawReviews;
    const total = reviews.length;
    const pad2 = (n) => String(n).padStart(2, '0');
    const googleUrl =
      String(data.googleBusinessUrl || '').trim() ||
      'https://maps.app.goo.gl/1Kc2XoVXD86DD2FLA';
    const ratingStr = String(data.overallRating || '5.0').trim();
    const reviewCount = Number(data.reviewCount) || total;

    let currentIdx = 0;
    let isHoveredOrFocused = false;
    let userPaused = prefersReducedMotion;
    let timerId = null;

    const starSvg =
      '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 1.2l2.06 4.18 4.61.67-3.34 3.25.79 4.59L8 11.72l-4.12 2.17.79-4.59L1.33 6.05l4.61-.67L8 1.2z"/></svg>';
    const pauseIcon =
      '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="2.8" height="10"/><rect x="9.2" y="3" width="2.8" height="10"/></svg>';
    const playIcon =
      '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M5 3L13 8L5 13V3Z"/></svg>';

    const buildCardInner = (review) => {
      const starCount = Math.max(1, Math.min(5, Number(review.stars) || 5));
      const starsHtml = starSvg.repeat(starCount);
      const businessLine = String(review.business || review.role || '').trim();
      const subtitle = businessLine ? `${businessLine} · Google Reviews` : 'Google Reviews';

      const rawQuote = String(review.text || '');
      const hasLeadingQuote = /^["“]/.test(rawQuote);
      const hasTrailingQuote = /["”]$/.test(rawQuote);
      const formattedQuote = `${hasLeadingQuote ? '' : '“'}${escapeHtml(rawQuote)}${hasTrailingQuote ? '' : '”'}`;

      return `
        <div class="feedback-card__meta">
          <span class="feedback-card__stars" aria-label="${starCount} out of 5 stars">${starsHtml}</span>
          <span class="feedback-card__badge" aria-hidden="true">Google Review ↗</span>
        </div>
        <blockquote class="feedback-card__quote">${formattedQuote}</blockquote>
        <div class="feedback-card__author-row">
          <span class="feedback-card__avatar" aria-hidden="true">${escapeHtml(getInitials(review.name))}</span>
          <div class="feedback-card__author">
            <span class="feedback-card__name">${escapeHtml(review.name)}</span>
            <span class="feedback-card__sub">${escapeHtml(subtitle)}</span>
          </div>
        </div>
      `;
    };

    const navControlsHtml =
      total > 1
        ? `
          <div class="feedback-nav" role="group" aria-label="Client review controls">
            <button
              type="button"
              class="feedback-nav__btn"
              id="feedback-pause-btn"
              aria-pressed="${userPaused ? 'true' : 'false'}"
              aria-label="${userPaused ? 'Resume automatic review rotation' : 'Pause automatic review rotation'}"
            >
              ${userPaused ? playIcon : pauseIcon}
            </button>
            <button type="button" class="feedback-nav__btn" id="feedback-prev-btn" aria-label="Previous client review">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M10.5 3.5L6 8L10.5 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" />
              </svg>
            </button>
            <button type="button" class="feedback-nav__btn" id="feedback-next-btn" aria-label="Next client review">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M5.5 3.5L10 8L5.5 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" />
              </svg>
            </button>
          </div>
        `
        : '';

    wrapEl.innerHTML = `
      <div class="feedback-header">
        <h2 class="feedback-header__title">Client feedback</h2>
        <span class="feedback-header__counter" id="feedback-counter" aria-live="off">
          <span class="feedback-header__counter-current" id="feedback-current-num">01</span> / ${pad2(total)}
        </span>
      </div>
      <a
        href="${escapeAttr(googleUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="feedback-card"
        id="hero-feedback-card"
        aria-label="Read client review on Google Business Profile (opens in new tab)"
      >
        ${buildCardInner(reviews[0])}
      </a>
      <div class="feedback-footer">
        <a
          href="${escapeAttr(googleUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="feedback-attribution"
          aria-label="View all ${escapeAttr(String(reviewCount))} Google Reviews rated ${escapeAttr(ratingStr)} stars (opens in new tab)"
        >
          <span>Google Reviews</span>
          <span aria-hidden="true">·</span>
          <strong>${escapeHtml(ratingStr)} ★ (${escapeHtml(String(reviewCount))})</strong>
          <span aria-hidden="true">↗</span>
        </a>
        ${navControlsHtml}
      </div>
    `;
    wrapEl.hidden = false;

    const cardEl = document.getElementById('hero-feedback-card');
    const counterEl = document.getElementById('feedback-counter');
    const currentNumEl = document.getElementById('feedback-current-num');
    const pauseBtn = document.getElementById('feedback-pause-btn');
    const prevBtn = document.getElementById('feedback-prev-btn');
    const nextBtn = document.getElementById('feedback-next-btn');

    const showReview = (nextIdx, isManual = false) => {
      const normalized = (nextIdx + total) % total;
      if (normalized === currentIdx) return;
      currentIdx = normalized;

      if (counterEl) {
        counterEl.setAttribute('aria-live', isManual ? 'polite' : 'off');
      }

      const applyUpdate = () => {
        if (cardEl) cardEl.innerHTML = buildCardInner(reviews[currentIdx]);
        if (currentNumEl) currentNumEl.textContent = pad2(currentIdx + 1);
      };

      if (prefersReducedMotion || !cardEl) {
        applyUpdate();
        return;
      }

      cardEl.classList.add('is-fading');
      setTimeout(() => {
        applyUpdate();
        cardEl.classList.remove('is-fading');
      }, 170);
    };

    const scheduleAutoShuffle = () => {
      clearInterval(timerId);
      if (total <= 1 || prefersReducedMotion || userPaused) return;
      timerId = setInterval(() => {
        if (!isHoveredOrFocused && !userPaused && !document.hidden && !prefersReducedMotion) {
          showReview(currentIdx + 1, false);
        }
      }, 10000);
    };

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        userPaused = !userPaused;
        pauseBtn.setAttribute('aria-pressed', String(userPaused));
        pauseBtn.setAttribute(
          'aria-label',
          userPaused ? 'Resume automatic review rotation' : 'Pause automatic review rotation'
        );
        pauseBtn.innerHTML = userPaused ? playIcon : pauseIcon;
        scheduleAutoShuffle();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showReview(currentIdx - 1, true);
        scheduleAutoShuffle();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showReview(currentIdx + 1, true);
        scheduleAutoShuffle();
      });
    }

    wrapEl.addEventListener('mouseenter', () => {
      isHoveredOrFocused = true;
    });
    wrapEl.addEventListener('mouseleave', () => {
      isHoveredOrFocused = false;
    });
    wrapEl.addEventListener('focusin', () => {
      isHoveredOrFocused = true;
    });
    wrapEl.addEventListener('focusout', () => {
      isHoveredOrFocused = false;
    });

    wrapEl.addEventListener('keydown', (e) => {
      if (total <= 1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showReview(currentIdx + 1, true);
        scheduleAutoShuffle();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showReview(currentIdx - 1, true);
        scheduleAutoShuffle();
      }
    });

    scheduleAutoShuffle();
  }

  /* ==========================================================================
   * 06. PROCEDURAL SWISS-GRID VISUALS (Showreel + 6 Discipline Artworks)
   *     Exported on window.drawPortfolioVisualScene so dedicated case-study
   *     detail pages share the exact same kinetic procedural visual engine!
   * ========================================================================== */
  function drawVisualScene(ctx, w, h, kind, t) {
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0D0D11';
    ctx.fillRect(0, 0, w, h);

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
      const lines = 16;
      for (let l = 0; l < lines; l++) {
        const ratio = l / (lines - 1);
        const yBase = h * (0.22 + ratio * 0.56);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const nx = x / w;
          const wave =
            Math.sin(nx * 6.2 + t * 1.15 + l * 0.35) * 18 +
            Math.cos(nx * 3.1 - t * 0.7 + l * 0.2) * 11;
          const y = yBase + wave * Math.sin(nx * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          l === Math.floor(lines / 2)
            ? '#D4FF3F'
            : `rgba(244, 244, 246, ${(0.11 + ratio * 0.22).toFixed(2)})`;
        ctx.lineWidth = l === Math.floor(lines / 2) ? 1.5 : 1;
        ctx.stroke();
      }

      const rx = w * (0.5 + Math.cos(t * 0.55) * 0.22);
      const ry = h * (0.5 + Math.sin(t * 0.75) * 0.14);
      ctx.strokeStyle = 'rgba(212, 255, 63, 0.72)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(rx, ry, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(rx - 2, ry - 2, 4, 4);
      return;
    }

    if (kind === 'graphic-identity') {
      const padX = w * 0.1;
      const padY = h * 0.13;
      const bw = (w - padX * 2) / 4;
      const bh = (h - padY * 2) / 3;

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const x = padX + c * bw;
          const y = padY + r * bh;
          const phase = Math.sin(t * 0.85 + c * 0.75 + r * 1.15);
          const inset = 5 + (phase * 0.5 + 0.5) * 5;
          const isAccent = (r === 1 && c === 2) || (r === 0 && c === 0);

          ctx.strokeStyle = isAccent ? '#D4FF3F' : 'rgba(244, 244, 246, 0.28)';
          ctx.lineWidth = isAccent ? 1.5 : 1;
          ctx.strokeRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);

          if (r === 1 && c === 2) {
            ctx.fillStyle = 'rgba(212, 255, 63, 0.14)';
            ctx.fillRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);
          }
        }
      }

      ctx.fillStyle = '#F4F4F6';
      ctx.font = `700 ${Math.max(16, Math.floor(Math.min(w, h) * 0.12))}px Syne, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Aa', padX + 16, padY + bh * 0.52);
      return;
    }

    if (kind === 'video-reel') {
      const bars = 38;
      const marginX = w * 0.1;
      const spanW = w - marginX * 2;
      const stepX = spanW / bars;
      const midY = h * 0.5;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.moveTo(marginX, midY);
      ctx.lineTo(w - marginX, midY);
      ctx.stroke();

      const playheadRatio = (t * 0.18) % 1;
      const playheadX = marginX + playheadRatio * spanW;

      for (let i = 0; i < bars; i++) {
        const x = marginX + i * stepX + stepX * 0.5;
        const amp =
          (Math.abs(Math.sin(i * 0.42 + t * 2.1)) * 0.65 +
            Math.abs(Math.cos(i * 0.9 - t * 1.4)) * 0.35) *
          (h * 0.26);
        const nearHead = Math.abs(x - playheadX) < stepX * 2.2;
        ctx.strokeStyle = nearHead ? '#D4FF3F' : 'rgba(244, 244, 246, 0.36)';
        ctx.lineWidth = nearHead ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(x, midY - amp);
        ctx.lineTo(x, midY + amp);
        ctx.stroke();
      }

      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(playheadX, h * 0.16);
      ctx.lineTo(playheadX, h * 0.84);
      ctx.stroke();
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(playheadX - 4, h * 0.15, 8, 5);
      return;
    }

    if (kind === 'ai-campaign') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.42;

      for (let i = 0; i < 14; i++) {
        const r = maxR * (0.18 + (i / 13) * 0.84);
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.08) {
          const wobble =
            Math.sin(a * 4 + t * 1.2 + i * 0.5) * (4 + i * 0.65) +
            Math.cos(a * 7 - t * 0.75) * 3;
          const px = cx + Math.cos(a) * (r + wobble);
          const py = cy + Math.sin(a) * (r * 0.74 + wobble * 0.6);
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

    if (kind === 'graphic-thumbnails') {
      const fx = w * 0.14;
      const fy = h * 0.16;
      const fw = w * 0.72;
      const fh = h * 0.68;

      ctx.strokeStyle = 'rgba(244, 244, 246, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(fx, fy, fw, fh);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(fx + fw / 3, fy);
      ctx.lineTo(fx + fw / 3, fy + fh);
      ctx.moveTo(fx + (fw * 2) / 3, fy);
      ctx.lineTo(fx + (fw * 2) / 3, fy + fh);
      ctx.moveTo(fx, fy + fh / 3);
      ctx.lineTo(fx + fw, fy + fh / 3);
      ctx.moveTo(fx, fy + (fh * 2) / 3);
      ctx.lineTo(fx + fw, fy + (fh * 2) / 3);
      ctx.stroke();

      const px = fx + (fw * 2) / 3 + Math.cos(t * 0.8) * 10;
      const py = fy + fh / 3 + Math.sin(t * 0.9) * 8;
      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 24 + Math.sin(t * 1.8) * 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(244, 244, 246, 0.75)';
      ctx.fillRect(fx + 22, fy + fh * 0.38, fw * 0.34, 8);
      ctx.fillStyle = 'rgba(244, 244, 246, 0.36)';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 18, fw * 0.26, 6);
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 34, fw * 0.14, 4);
      return;
    }

    if (kind === 'video-film') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      const lw = w * 0.78;
      const lh = h * 0.56;
      ctx.strokeStyle = 'rgba(244, 244, 246, 0.25)';
      ctx.strokeRect(-lw / 2, -lh / 2, lw, lh);

      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.24;
        const inner = Math.min(w, h) * 0.14;
        const outer = Math.min(w, h) * (0.24 + Math.sin(t * 1.5 + i * 0.5) * 0.06);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        ctx.strokeStyle = i % 6 === 0 ? '#D4FF3F' : 'rgba(244, 244, 246, 0.42)';
        ctx.lineWidth = i % 6 === 0 ? 1.8 : 1;
        ctx.stroke();
      }

      ctx.fillStyle = '#F4F4F6';
      ctx.font = `500 12px "IBM Plex Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('24 FPS', 0, 1);
      ctx.restore();
      return;
    }

    const colsGrid = 16;
    const rowsGrid = 9;
    const gapX = w / (colsGrid + 1);
    const gapY = h / (rowsGrid + 1);

    for (let r = 1; r <= rowsGrid; r++) {
      for (let c = 1; c <= colsGrid; c++) {
        const x = c * gapX;
        const y = r * gapY;
        const angle =
          Math.sin(c * 0.34 + t * 0.9) * Math.cos(r * 0.36 - t * 0.7) * Math.PI;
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

  window.drawPortfolioVisualScene = drawVisualScene;

  let canvasEntries = [];
  let canvasObserver = null;
  let canvasRafId = null;
  const canvasStartTime = performance.now();

  function ensureCanvasLoop() {
    if (canvasRafId || prefersReducedMotion || document.hidden) return;
    const anyActive = canvasEntries.some((item) => item.visible && item.active);
    if (!anyActive) return;

    const loop = (now) => {
      if (document.hidden || prefersReducedMotion) {
        canvasRafId = null;
        return;
      }
      const t = (now - canvasStartTime) * 0.001;
      let hasActive = false;
      for (let i = 0; i < canvasEntries.length; i++) {
        const item = canvasEntries[i];
        if (item.visible && item.active && item.width > 0) {
          hasActive = true;
          drawVisualScene(item.ctx, item.width, item.height, item.kind, t);
        }
      }
      canvasRafId = hasActive ? requestAnimationFrame(loop) : null;
    };

    canvasRafId = requestAnimationFrame(loop);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) ensureCanvasLoop();
  });

  function refreshProceduralCanvases() {
    if (canvasObserver) {
      canvasObserver.disconnect();
      canvasObserver = null;
    }

    canvasEntries = [];

    const register = (canvas, kind) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const host = canvas.closest('button, article, figure') || canvas.parentElement;
      const entry = {
        canvas,
        ctx,
        kind,
        width: 0,
        height: 0,
        visible: false,
        active: false,
        drawn: false,
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        entry.width = rect.width;
        entry.height = rect.height;
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawVisualScene(ctx, entry.width, entry.height, kind, 1.2);
        entry.drawn = true;
      };

      if (host && host.dataset.canvasHoverBound !== 'true') {
        host.dataset.canvasHoverBound = 'true';
        host.addEventListener('mouseenter', () => {
          entry.active = true;
          ensureCanvasLoop();
        });
        host.addEventListener('mouseleave', () => {
          entry.active = false;
        });
        host.addEventListener('focusin', () => {
          entry.active = true;
          ensureCanvasLoop();
        });
        host.addEventListener('focusout', () => {
          entry.active = false;
        });
      }

      entry.resize = resize;
      canvasEntries.push(entry);
    };

    register(document.getElementById('showreel-canvas'), 'showreel');
    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      register(canvas, canvas.dataset.visual || 'ai-editorial');
    });

    if ('IntersectionObserver' in window) {
      canvasObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const match = canvasEntries.find(
              (i) => i.canvas === entry.target || i.canvas.parentElement === entry.target
            );
            if (match) {
              match.visible = entry.isIntersecting;
              if (match.visible && !match.drawn) match.resize();
            }
          });
          ensureCanvasLoop();
        },
        { rootMargin: '160px 0px', threshold: 0.01 }
      );
      canvasEntries.forEach((item) =>
        canvasObserver.observe(item.canvas.parentElement || item.canvas)
      );
    } else {
      canvasEntries.forEach((item) => {
        item.visible = true;
        item.resize();
      });
    }
  }

  let canvasResizeTimer = null;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(canvasResizeTimer);
      canvasResizeTimer = setTimeout(() => {
        canvasEntries.forEach((i) => {
          if (i.visible || i.drawn) i.resize();
        });
      }, 150);
    },
    { passive: true }
  );

  /* ==========================================================================
   * 07. PROOF STRIP, CATEGORY FILTER TABS, BENTO GRID & AI/DEV LAB
   * ========================================================================== */
  function renderProofStrip() {
    const grid = document.getElementById('proof-strip-grid');
    const data = CONTENT.proofStrip;
    if (!grid || !data || !Array.isArray(data.groups)) return;

    grid.innerHTML = data.groups
      .map(
        (group) => `
          <div class="proof-strip__group">
            <h2 class="proof-strip__heading">${escapeHtml(group.heading)}</h2>
            <ul class="proof-strip__items">
              ${(group.items || [])
                .map((item) => `<li class="proof-strip__item">${escapeHtml(item)}</li>`)
                .join('')}
            </ul>
          </div>
        `
      )
      .join('');
  }
  let activeCategory = 'all';

  function renderFilterTabs() {
    const tabList = document.getElementById('work-filter-tabs');
    if (!tabList || !Array.isArray(CONTENT.categories)) return;

    const getCount = (catId) =>
      catId === 'all'
        ? CONTENT.projects.length
        : CONTENT.projects.filter((p) => p.category === catId).length;

    tabList.innerHTML = CONTENT.categories
      .map((cat) => {
        const isActive = cat.id === activeCategory;
        const count = String(getCount(cat.id)).padStart(2, '0');
        return `
          <button
            type="button"
            class="filter-tab${isActive ? ' is-active' : ''}"
            role="tab"
            aria-selected="${isActive ? 'true' : 'false'}"
            aria-controls="bento-grid"
            tabindex="${isActive ? '0' : '-1'}"
            data-filter="${escapeAttr(cat.id)}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-tab__count">${count}</span>
          </button>
        `;
      })
      .join('');

    const tabs = Array.from(tabList.querySelectorAll('.filter-tab'));
    const activateTab = (tab) => {
      const nextCat = tab.dataset.filter || 'all';
      if (nextCat === activeCategory) return;
      activeCategory = nextCat;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      renderProjectsGrid(true);
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));

      tab.addEventListener('keydown', (e) => {
        let targetIdx = null;
        if (e.key === 'ArrowRight') targetIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') targetIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') targetIdx = 0;
        else if (e.key === 'End') targetIdx = tabs.length - 1;

        if (targetIdx !== null) {
          e.preventDefault();
          const target = tabs[targetIdx];
          target.focus();
          activateTab(target);
        }
      });
    });
  }

  function renderProjectsGrid(isFilterSwitch = false) {
    const grid = document.getElementById('bento-grid');
    const statusEl = document.getElementById('work-count-status');
    if (!grid) return;

    const filtered =
      activeCategory === 'all'
        ? CONTENT.projects
        : CONTENT.projects.filter((p) => p.category === activeCategory);

    if (statusEl) {
      const catObj = CONTENT.categories.find((c) => c.id === activeCategory);
      const countStr = String(filtered.length).padStart(2, '0');
      const suffix = filtered.length === 1 ? 'project' : 'projects';
      statusEl.textContent =
        activeCategory === 'all'
          ? `Showing ${countStr} ${suffix}`
          : `Showing ${countStr} ${catObj ? catObj.label : ''} ${suffix}`;
    }

    grid.innerHTML = filtered
      .map((project, idx) => {
        const pos = idx % 4;
        const sizeClass = pos === 0 || pos === 3 ? 'bento-card--wide' : 'bento-card--compact';
        const detailHref = project.detailUrl || `work/${project.id}.html`;

        const mediaInner = project.mediaImage
          ? `<img class="project-image" src="${escapeAttr(project.mediaImage)}" alt="${escapeAttr(project.title)}" loading="lazy" decoding="async" />`
          : `<canvas class="project-canvas" data-visual="${escapeAttr(project.visualKind || 'ai-editorial')}" aria-hidden="true"></canvas>`;

        const tagsHtml = (project.tags || [])
          .map((tag) => `<li>${escapeHtml(tag)}</li>`)
          .join('');

        const typeBadgeHtml = project.projectType
          ? `<span class="bento-card__type-badge">${escapeHtml(project.projectType)}</span>`
          : `<span class="mono-label">${escapeHtml(project.year)}</span>`;

        return `
          <article class="bento-card ${sizeClass}" data-project-id="${escapeAttr(project.id)}" data-reveal-card>
            <div class="bento-card__header">
              <div class="bento-card__meta-row">
                <span class="mono-label">${escapeHtml(project.index)} · ${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.year)}</span>
                ${typeBadgeHtml}
              </div>
              <h3 class="bento-card__title">
                <a href="${escapeAttr(detailHref)}" class="bento-card__title-link">
                  ${escapeHtml(project.title)}
                </a>
              </h3>
              <p class="bento-card__excerpt">${escapeHtml(project.excerpt)}</p>
            </div>

            <button
              type="button"
              class="bento-card__media-trigger"
              data-card-cursor
              data-open-project="${escapeAttr(project.id)}"
              aria-label="Open quick preview for ${escapeAttr(project.title)}"
            >
              <div class="bento-card__media" data-reveal-media>
                ${mediaInner}
                <span class="media-tag mono-label" aria-hidden="true">${escapeHtml(project.mediaTag)}</span>
              </div>
              <span class="cursor-pill" data-cursor-pill aria-hidden="true">
                <span>Quick View</span>
                <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
                  <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" stroke-width="1.25" />
                </svg>
              </span>
            </button>

            <footer class="bento-card__footer">
              <ul class="tag-list" aria-label="Deliverables">${tagsHtml}</ul>
              <div class="bento-card__actions">
                <button
                  type="button"
                  class="bento-card__quick-btn"
                  data-open-project="${escapeAttr(project.id)}"
                  aria-label="Quick view 3-block case study for ${escapeAttr(project.title)}"
                >
                  Quick View
                </button>
                <a
                  href="${escapeAttr(detailHref)}"
                  class="bento-card__cta text-link"
                  aria-label="Read full case study page for ${escapeAttr(project.title)}"
                >
                  Case Study →
                </a>
              </div>
            </footer>
          </article>
        `;
      })
      .join('');

    bindCursorPills(grid);
    refreshProceduralCanvases();
    observeRevealCards(isFilterSwitch);
  }

  function renderLabSection() {
    const labGrid = document.getElementById('lab-grid');
    if (!labGrid || !Array.isArray(CONTENT.labProjects)) return;

    labGrid.innerHTML = CONTENT.labProjects
      .map((item) => {
        const highlightsHtml = (item.highlights || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join('');
        const stackHtml = (item.stack || [])
          .map((s) => `<li>${escapeHtml(s)}</li>`)
          .join('');
        const targetAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';

        return `
          <article class="lab-card" id="${escapeAttr(item.id)}">
            <div class="lab-card__top">
              <div class="lab-card__meta">
                <span class="mono-label">${escapeHtml(item.index)}</span>
                <span class="lab-card__status">
                  <span class="lab-card__status-dot" aria-hidden="true"></span>
                  <span>${escapeHtml(item.status)}</span>
                </span>
              </div>
              <p class="mono-label lab-card__category">${escapeHtml(item.category)}</p>
              <h3 class="lab-card__title">${escapeHtml(item.title)}</h3>
              <p class="lab-card__summary">${escapeHtml(item.summary)}</p>
              <ul class="lab-card__highlights" aria-label="Technical highlights">${highlightsHtml}</ul>
            </div>

            <footer class="lab-card__bottom">
              <ul class="tag-list" aria-label="Stack and methods">${stackHtml}</ul>
              <a
                href="${escapeAttr(item.href)}"
                class="lab-card__cta mono-label"${targetAttrs}
                aria-label="${escapeAttr(item.ctaLabel)} for ${escapeAttr(item.title)}"
              >
                <span class="text-link">${escapeHtml(item.ctaLabel)}</span>
              </a>
            </footer>
          </article>
        `;
      })
      .join('');
  }

  /* ==========================================================================
   * 08. PROXIMITY GLYPH REPULSION & DYNAMIC SERVICES ACCORDION
   * ========================================================================== */
  function initRepulsionField() {
    if (!isFinePointer) return;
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
      if (prefersReducedMotion) return;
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

  function renderAndInitServicesAccordion() {
    const container = document.getElementById('services-accordion');
    if (!container || !Array.isArray(CONTENT.services)) return;

    container.innerHTML = CONTENT.services
      .map((srv, idx) => {
        const isOpen = idx === 0;
        const triggerId = `service-trigger-${idx + 1}`;
        const panelId = `service-panel-${idx + 1}`;
        return `
          <div class="accordion-item${isOpen ? ' is-open' : ''}">
            <button
              type="button"
              id="${triggerId}"
              class="accordion-item__trigger"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              aria-controls="${panelId}"
            >
              <span class="mono-index">${escapeHtml(srv.index)}</span>
              <span class="accordion-item__title">${escapeHtml(srv.title)}</span>
              <span class="accordion-item__plus" aria-hidden="true"></span>
            </button>
            <div class="accordion-item__panel" id="${panelId}" role="region" aria-labelledby="${triggerId}"${isOpen ? '' : ' hidden'}>
              <span class="mono-label accordion-item__caps">${escapeHtml(srv.capabilities)}</span>
              <p>${escapeHtml(srv.description)}</p>
            </div>
          </div>
        `;
      })
      .join('');

    const items = container.querySelectorAll('.accordion-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-item__trigger');
      const panel = item.querySelector('.accordion-item__panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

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

  function renderAndInitFaqAccordion() {
    const container = document.getElementById('faq-accordion');
    if (!container || !Array.isArray(CONTENT.faqs)) return;

    container.innerHTML = CONTENT.faqs
      .map((faq, idx) => {
        const isOpen = idx === 0;
        const num = String(idx + 1).padStart(2, '0');
        const triggerId = `faq-trigger-${idx + 1}`;
        const panelId = `faq-panel-${idx + 1}`;
        return `
          <div class="accordion-item${isOpen ? ' is-open' : ''}">
            <button
              type="button"
              id="${triggerId}"
              class="accordion-item__trigger"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              aria-controls="${panelId}"
            >
              <span class="mono-index">${num}</span>
              <span class="accordion-item__title">${escapeHtml(faq.question)}</span>
              <span class="accordion-item__plus" aria-hidden="true"></span>
            </button>
            <div class="accordion-item__panel" id="${panelId}" role="region" aria-labelledby="${triggerId}"${isOpen ? '' : ' hidden'}>
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        `;
      })
      .join('');

    const items = container.querySelectorAll('.accordion-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-item__trigger');
      const panel = item.querySelector('.accordion-item__panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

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
   * 09. STRUCTURED CASE STUDY & SHOWREEL MODALS (Focus Trap + Reduced Motion)
   * ========================================================================== */
  function initModals() {
    let activeTrigger = null;
    let activeProjectCategory = null;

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

    const showreelBtn = document.getElementById('open-showreel');
    const showreelModal = document.getElementById('showreel-modal');
    const reelCanvas = document.getElementById('reel-modal-canvas');
    const reelPlayToggle = document.getElementById('reel-play-toggle');
    const reelProgress = document.getElementById('reel-progress-bar');
    const reelChapterLabel = document.getElementById('reel-chapter-label');

    const chapters =
      CONTENT.showreel && CONTENT.showreel.chapters && CONTENT.showreel.chapters.length
        ? CONTENT.showreel.chapters
        : [
            { kind: 'graphic-identity', label: '01 // GRAPHIC & PRESENTATION DESIGN' },
            { kind: 'video-reel', label: '02 // VIDEO PRODUCTION & MOTION' },
            { kind: 'ai-campaign', label: '03 // AI-ASSISTED VISUAL WORKFLOWS' },
            { kind: 'video-film', label: '04 // DIGITAL & COMMERCIAL EDITS' },
          ];

    let reelPlaying = true;
    let reelRaf = null;
    let reelElapsed = 0;
    let reelLastTs = 0;

    function syncReelButtonUI() {
      if (!reelPlayToggle) return;
      const lbl = reelPlayToggle.querySelector('.pill-btn__label');
      if (lbl) lbl.textContent = reelPlaying ? 'Pause' : 'Play';
      reelPlayToggle.setAttribute(
        'aria-label',
        reelPlaying ? 'Pause showreel preview' : 'Play showreel preview'
      );
    }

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

      reelPlaying = !prefersReducedMotion;
      reelElapsed = 0;
      reelLastTs = performance.now();
      syncReelButtonUI();

      const totalDuration = chapters.length * 4;

      const step = (now) => {
        const dt = Math.min((now - reelLastTs) * 0.001, 0.1);
        reelLastTs = now;
        if (reelPlaying && !document.hidden) {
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
        syncReelButtonUI();
      });
    }

    // Reusable 3-Block Case Study Modal (Mockup Slot + Client & Problem | Deliverables | Outcome)
    const projectModal = document.getElementById('project-modal');
    const metaEl = document.getElementById('project-modal-meta');
    const titleEl = document.getElementById('project-modal-title');
    const mockupEl = document.getElementById('project-modal-mockup');
    const problemEl = document.getElementById('project-modal-problem');
    const approachEl = document.getElementById('project-modal-approach');
    const deliverablesEl = document.getElementById('project-modal-deliverables');
    const outcomeEl = document.getElementById('project-modal-outcome');
    const outcomesEl = document.getElementById('project-modal-outcomes');
    const detailLinkEl = document.getElementById('project-modal-detail-link');

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-project]');
      if (!btn || !projectModal) return;

      const id = btn.dataset.openProject;
      const project = CONTENT.projects.find((p) => p.id === id);
      if (!project) return;

      const cs = project.caseStudy || {};
      activeProjectCategory = project.category;

      const typeSuffix = project.projectType ? ` · ${project.projectType}` : '';
      if (metaEl) {
        metaEl.textContent = `${project.index} · ${project.categoryLabel} · ${project.year}${typeSuffix}`;
      }
      if (titleEl) titleEl.textContent = project.title;

      if (mockupEl) {
        if (project.mediaImage) {
          mockupEl.classList.add('has-image');
          mockupEl.innerHTML = `<img src="${escapeAttr(project.mediaImage)}" alt="${escapeAttr(project.title)} preview" loading="lazy" decoding="async" />`;
        } else {
          mockupEl.classList.remove('has-image');
          const note =
            cs.mockupSlotNote ||
            'Placeholder visual — add an image path in mediaImage (data/content.js) to display real project mockups here.';
          mockupEl.innerHTML = `
            <div class="project-modal__mockup-placeholder">
              <span class="mono-label mono-label--accent">Mockup slot · ${escapeHtml(project.mediaTag || project.categoryLabel)}</span>
              <p>${escapeHtml(note)}</p>
            </div>
          `;
        }
      }

      if (problemEl) {
        problemEl.textContent = cs.clientProblemPlaceholder || cs.challenge || cs.overview || project.excerpt;
      }
      if (approachEl) {
        approachEl.textContent = cs.approach || '';
        approachEl.hidden = !cs.approach;
      }

      if (deliverablesEl) {
        const dels =
          Array.isArray(cs.deliverables) && cs.deliverables.length
            ? cs.deliverables
            : project.tags || [];
        deliverablesEl.innerHTML = dels.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
      }

      if (outcomeEl) {
        outcomeEl.textContent =
          cs.outcomeSummary ||
          'Placeholder outcome slot — replace with measurable client results once the real case study is added.';
      }

      if (outcomesEl) {
        outcomesEl.innerHTML = (cs.outcomes || [])
          .map(
            (o) => `
              <div class="outcome-cell">
                <dt class="mono-label">${escapeHtml(o.label)}</dt>
                <dd>${escapeHtml(o.value)}</dd>
              </div>
            `
          )
          .join('');
      }

      if (detailLinkEl) {
        detailLinkEl.href = project.detailUrl || `work/${project.id}.html`;
      }

      openModal(projectModal, btn);
    });

    const requestSimilarLink = projectModal
      ? projectModal.querySelector('a[href="#contact"]')
      : null;
    if (requestSimilarLink) {
      requestSimilarLink.addEventListener('click', () => {
        const categoryToService = {
          'graphic-design': 'Graphic Design',
          'video-production': 'Video Production',
          'ai-visuals': 'AI-Assisted Visual Design',
        };
        const targetService = categoryToService[activeProjectCategory];
        if (targetService) {
          document.querySelectorAll('#project-brief-form input[name="services"]').forEach((cb) => {
            cb.checked = cb.value === targetService;
          });
        }
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAllModals();
      });
    });

    document.addEventListener('keydown', (e) => {
      const openOverlay = document.querySelector('.modal-overlay:not([hidden])');
      if (!openOverlay) return;

      if (e.key === 'Escape') {
        closeAllModals();
      } else if (e.key === 'Tab') {
        const dialog = openOverlay.querySelector('.modal-dialog') || openOverlay;
        trapFocusInContainer(e, dialog);
      }
    });
  }

  /* ==========================================================================
   * 10. WORKING CONTACT / PROJECT BRIEF FORM & CLIPBOARD COPY
   * ========================================================================== */
  function initContactAndBriefForm() {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    if (copyBtn && copyFeedback) {
      let timer = null;
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || CONTENT.profile.email || 'ranitkarmakar69@gmail.com';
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

    const form = document.getElementById('project-brief-form');
    const errorEl = document.getElementById('brief-error');
    const confirmBox = document.getElementById('brief-confirmation');
    const confirmTitle = document.getElementById('brief-confirm-title');
    const confirmCopy = document.getElementById('brief-confirm-copy');
    const previewEl = document.getElementById('brief-preview-text');
    const mailtoLink = document.getElementById('brief-mailto-link');
    const copyBriefBtn = document.getElementById('brief-copy-summary');
    const resetBtn = document.getElementById('brief-reset-btn');
    const submitBtn = document.getElementById('brief-submit-btn');

    if (!form || !confirmBox) return;

    // Auto-preselect service scope if navigated from a dedicated case-study page (?service=...)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const requestedService = urlParams.get('service');
      if (requestedService) {
        const checkboxes = form.querySelectorAll('input[name="services"]');
        const hasMatch = Array.from(checkboxes).some((cb) => cb.value === requestedService);
        if (hasMatch) {
          checkboxes.forEach((cb) => {
            cb.checked = cb.value === requestedService;
          });
        }
      }
    } catch {}

    let lastFormattedBrief = '';

    const showError = (msg) => {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.hidden = false;
    };

    const clearError = () => {
      if (!errorEl) return;
      errorEl.textContent = '';
      errorEl.hidden = true;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();

      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const budget = String(formData.get('budget') || '').trim();
      const timeline = String(formData.get('timeline') || '').trim() || 'Flexible';
      const message = String(formData.get('message') || '').trim();
      const services = formData.getAll('services').map(String);

      if (!name) {
        showError('Please enter your name so I know who to reply to.');
        document.getElementById('brief-name')?.focus();
        return;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Please enter a valid email address.');
        document.getElementById('brief-email')?.focus();
        return;
      }

      if (!services.length) {
        showError('Please select at least one service scope.');
        return;
      }

      if (message.length < 10) {
        showError('Please share a brief overview of your project (at least 10 characters).');
        document.getElementById('brief-message')?.focus();
        return;
      }

      const recipient = CONTENT.profile.email || 'ranitkarmakar69@gmail.com';
      const subject = `Project Brief — ${services.join(' / ')} (${name})`;
      lastFormattedBrief = [
        `CLIENT: ${name} (${email})`,
        `SERVICES: ${services.join(', ')}`,
        `BUDGET: ${budget}`,
        `TIMELINE: ${timeline}`,
        ``,
        `PROJECT DETAILS:`,
        message,
      ].join('\n');

      const endpoint =
        CONTENT.contact && CONTENT.contact.formEndpoint ? CONTENT.contact.formEndpoint.trim() : '';

      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, services, budget, timeline, message }),
          });
          if (!res.ok) throw new Error('Endpoint error');
          confirmTitle.textContent = `Thanks, ${name}—your brief has been sent.`;
          confirmCopy.textContent = `I've received your inquiry and will reply within 24 hours (IST).`;
        } catch {
          confirmTitle.textContent = `Thanks, ${name}—your brief is ready to send.`;
          confirmCopy.textContent = `Direct form delivery was unavailable—use the email button or copy your formatted brief below.`;
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        confirmTitle.textContent = `Thanks, ${name}—your brief is formatted.`;
        confirmCopy.textContent = `Click below to launch your email client pre-filled to ${recipient}, or copy the brief directly.`;
      }

      if (previewEl) previewEl.textContent = lastFormattedBrief;
      if (mailtoLink) {
        mailtoLink.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastFormattedBrief)}`;
      }

      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', async () => {
        if (!lastFormattedBrief) return;
        const label = copyBriefBtn.querySelector('.pill-btn__label');
        try {
          await navigator.clipboard.writeText(lastFormattedBrief);
          if (label) label.textContent = 'Brief Copied ✓';
          setTimeout(() => {
            if (label) label.textContent = 'Copy Brief';
          }, 2200);
        } catch {
          if (label) label.textContent = 'Select Text Above';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        confirmBox.hidden = true;
        form.hidden = false;
        clearError();
        document.getElementById('brief-name')?.focus();
      });
    }
  }

  /* ==========================================================================
   * INITIALIZE ALL SYSTEMS
   * ========================================================================== */
  hydrateStaticProfile();
  initStudioClock();
  initNavigation();
  bindCursorPills(document);
  initAmbientBackground();
  initHeroTestimonials();
  initHeroContourField();
  renderProofStrip();
  renderFilterTabs();
  renderProjectsGrid(false);
  if (!document.getElementById('bento-grid')) {
    refreshProceduralCanvases();
    observeRevealCards(false);
  }
  renderLabSection();
  initRepulsionField();
  renderAndInitServicesAccordion();
  renderAndInitFaqAccordion();
  initModals();
  initContactAndBriefForm();
})();

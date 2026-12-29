/* ============================================================================
 * FILE: main.js
 * PROJECT: Ranit Karmakar — Graphic Designer, Video Producer & AI Visual Designer
 * DESCRIPTION:
 *   Zero-dependency vanilla JS powering data-driven portfolio rendering from
 *   data/content.js, cinematic ambient dust/contour background with scroll
 *   parallax and cursor displacement, hero topographic wireframe contour visual
 *   below client reviews, category filter tabs, live Kolkata IST clock, working
 *   Project Brief form, procedural Swiss-grid canvases, and DESIGN.md motion.
 *
 * SYSTEMS:
 *   01. Content Hydration & Live IST Clock (Asia/Kolkata)
 *   02. Scroll-Aware Navigation & Mobile Drawer
 *   03. Floating Cursor-Replacement Pill (Exponential rAF Lerp, alpha = 0.09)
 *   04. Scroll Clip-Path Reveals (IntersectionObserver)
 *   05. Cinematic Ambient Background, Hero Grid & Generative Contour Wireframe
 *   06. Procedural Showreel & Category-Tailored Project Canvases
 *   07. Dynamic Category Filter Tabs & Asymmetric Bento Renderer
 *   08. Proximity Glyph Repulsion Field & Dynamic Services Accordion
 *   09. Interactive Showreel & Case Study Modals
 *   10. Working Contact / Project Brief Form & Email Copy
 * ============================================================================ */

(() => {
  'use strict';

  const CONTENT = window.PORTFOLIO_CONTENT || {
    profile: {},
    showreel: { chapters: [] },
    categories: [],
    projects: [],
    services: [],
    contact: { socials: [] },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.documentElement.classList.add('js-enabled');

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
      statementEl.innerHTML = profile.heroStatement;
    }

    const metricsEl = document.getElementById('hero-metrics');
    if (metricsEl && Array.isArray(profile.highlights) && profile.highlights.length) {
      metricsEl.innerHTML = profile.highlights
        .map(
          (item) => `
            <div class="metric-item">
              <dt class="mono-label">${escapeHtml(item.label)}</dt>
              <dd class="metric-item__value">${escapeHtml(item.value)}</dd>
            </div>
          `
        )
        .join('');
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
              <a href="${escapeAttr(s.href)}" target="_blank" rel="noopener noreferrer" class="social-link">
                <span class="text-link">${escapeHtml(s.label)}</span>
                <span class="mono-label" aria-hidden="true">↗</span>
              </a>
            </li>
          `
        )
        .join('');
    }
  }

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

  function initStudioClock() {
    const clockEl = document.getElementById('studio-clock');
    if (!clockEl) return;

    const tz = CONTENT.profile.timezone || 'Asia/Kolkata';
    const label = CONTENT.profile.timezoneLabel || 'IST';

    const update = () => {
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: tz,
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(now);
        clockEl.textContent = `${label} ${formatted}`;
      } catch {
        // Fallback manual UTC+05:30 offset for IST
        const istDate = new Date(now.getTime() + 330 * 60000);
        clockEl.textContent = `${label} ${istDate.toISOString().slice(11, 19)}`;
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
      if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
        trigger.focus();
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
   * ========================================================================== */
  let revealObserver = null;

  function observeRevealCards(immediateVisible = false) {
    const cards = Array.from(document.querySelectorAll('[data-reveal-card]'));
    if (!cards.length) return;

    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    const revealCard = (card) => card.classList.add('is-revealed');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach(revealCard);
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );

    cards.forEach((card) => revealObserver.observe(card));

    const sweep = () => {
      const vh = window.innerHeight || 900;
      cards.forEach((card) => {
        if (card.classList.contains('is-revealed')) return;
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.98 && rect.bottom > 0) {
          revealCard(card);
          if (revealObserver) revealObserver.unobserve(card);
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
      const vh = window.innerHeight || 900;
      document.querySelectorAll('[data-reveal-card]:not(.is-revealed)').forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          card.classList.add('is-revealed');
        }
      });
    },
    { passive: true }
  );

  /* ==========================================================================
   * 05. AMBIENT CINEMATIC BACKGROUND, HERO GRID & GENERATIVE CONTOUR FIELD
   * ========================================================================== */
  const ambientPointer = {
    targetX: -9999,
    targetY: -9999,
    x: -9999,
    y: -9999,
    active: false,
    strength: 0,
  };

  if (isFinePointer && !prefersReducedMotion) {
    window.addEventListener(
      'pointermove',
      (e) => {
        ambientPointer.targetX = e.clientX;
        ambientPointer.targetY = e.clientY;
        if (!ambientPointer.active) {
          ambientPointer.x = e.clientX;
          ambientPointer.y = e.clientY;
          ambientPointer.active = true;
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      ambientPointer.active = false;
    });
  }

  function createSoftGlowSprite(r, g, b, peakAlpha) {
    const size = 64;
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    if (!octx) return offscreen;

    const half = size / 2;
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${peakAlpha})`);
    grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${(peakAlpha * 0.42).toFixed(4)})`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    return offscreen;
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

  function initAmbientBackground() {
    const canvas = document.getElementById('ambient-bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let isCompact = false;
    let particles = [];
    let softMotes = [];
    let smoothScrollY = window.scrollY || 0;
    let targetScrollY = smoothScrollY;

    const monoSprite = createSoftGlowSprite(244, 244, 246, 0.028);
    const limeSprite = createSoftGlowSprite(212, 255, 63, 0.022);

    window.addEventListener(
      'scroll',
      () => {
        targetScrollY = window.scrollY || 0;
      },
      { passive: true }
    );

    const seedField = () => {
      const dustCount = isCompact ? 14 : 34;
      const moteCount = isCompact ? 2 : 4;

      particles = Array.from({ length: dustCount }, (_, i) => ({
        x: ((i * 97 + 31) % 100) * 0.01 * width,
        y: ((i * 61 + 17) % 100) * 0.01 * height,
        vx: (Math.cos(i * 1.7) * 0.11 + 0.03) * (i % 2 === 0 ? 1 : -1),
        vy: -0.05 - (i % 5) * 0.022,
        radius: 0.7 + (i % 4) * 0.28,
        baseAlpha: 0.065 + (i % 5) * 0.026,
        depth: 0.3 + (i % 6) * 0.14,
        phase: i * 0.85,
        isAccent: i % 7 === 0,
        ox: 0,
        oy: 0,
      }));

      softMotes = Array.from({ length: moteCount }, (_, i) => ({
        x: width * (0.2 + i * 0.22),
        y: height * (0.24 + ((i * 37) % 60) * 0.01),
        radius: (isCompact ? 110 : 165) + (i % 3) * 38,
        speedX: (i % 2 === 0 ? 1 : -1) * 0.07,
        speedY: (i % 2 === 0 ? -1 : 1) * 0.045,
        depth: 0.2 + i * 0.12,
        phase: i * 1.4,
        isAccent: i === 1,
      }));
    };

    const renderFrame = (t, dtFactor) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      smoothScrollY += (targetScrollY - smoothScrollY) * Math.min(1, 0.09 * dtFactor);

      if (ambientPointer.active) {
        ambientPointer.x += (ambientPointer.targetX - ambientPointer.x) * Math.min(1, 0.075 * dtFactor);
        ambientPointer.y += (ambientPointer.targetY - ambientPointer.y) * Math.min(1, 0.075 * dtFactor);
        ambientPointer.strength += (1 - ambientPointer.strength) * Math.min(1, 0.06 * dtFactor);
      } else {
        ambientPointer.strength += (0 - ambientPointer.strength) * Math.min(1, 0.04 * dtFactor);
      }

      const wrapSpanY = height + 240;

      // 1. Soft atmospheric light motes (pre-rendered sprites, zero per-frame gradient alloc)
      for (let i = 0; i < softMotes.length; i++) {
        const m = softMotes[i];
        if (!prefersReducedMotion) {
          m.x += (m.speedX + Math.sin(t * 0.16 + m.phase) * 0.04) * dtFactor;
          m.y += (m.speedY + Math.cos(t * 0.13 + m.phase) * 0.03) * dtFactor;
          if (m.x < -m.radius) m.x = width + m.radius;
          if (m.x > width + m.radius) m.x = -m.radius;
          if (m.y < -m.radius) m.y = height + m.radius;
          if (m.y > height + m.radius) m.y = -m.radius;
        }
        const py =
          (((m.y - smoothScrollY * 0.065 * m.depth + 120) % wrapSpanY) + wrapSpanY) % wrapSpanY -
          120;
        const sprite = m.isAccent ? limeSprite : monoSprite;
        ctx.drawImage(sprite, m.x - m.radius, py - m.radius, m.radius * 2, m.radius * 2);
      }

      // 2. Subtle sweeping generative contour isolines across viewport
      const contourCount = isCompact ? 3 : 5;
      const stepX = isCompact ? 42 : 28;
      const cursorR2 = 230 * 230;

      for (let c = 0; c < contourCount; c++) {
        const ratio = (c + 0.5) / contourCount;
        const parallaxOffset = smoothScrollY * (0.045 + c * 0.022);
        const rawBaseY = height * (0.14 + ratio * 0.74) - parallaxOffset;
        const yAnchor = (((rawBaseY + 100) % (height + 200)) + (height + 200)) % (height + 200) - 100;

        const pts = [];
        for (let x = -stepX; x <= width + stepX; x += stepX) {
          const nx = x / Math.max(width, 1);
          let y =
            yAnchor +
            Math.sin(nx * 4.4 + t * 0.21 + c * 1.35) * (isCompact ? 18 : 28) +
            Math.cos(nx * 2.3 - t * 0.15 + c * 0.9) * (isCompact ? 12 : 19);

          if (ambientPointer.strength > 0.01 && !isCompact) {
            const dx = x - ambientPointer.x;
            const dy = y - ambientPointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < cursorR2) {
              const falloff = Math.exp(-d2 / (2 * 115 * 115)) * ambientPointer.strength;
              y += (dy >= 0 ? 1 : -1) * falloff * 14 + Math.sin(nx * 10 - t * 0.8) * falloff * 5;
            }
          }
          pts.push({ x, y });
        }

        const isLimeLine = c === contourCount - 2;
        ctx.strokeStyle = isLimeLine
          ? 'rgba(212, 255, 63, 0.036)'
          : `rgba(244, 244, 246, ${(0.021 + (c % 3) * 0.007).toFixed(3)})`;
        ctx.lineWidth = 1;
        drawSmoothPolyline(ctx, pts);
      }

      // 3. Slowly drifting low-opacity optical dust particles + cursor displacement & parallax
      const repelRadius = 185;
      const repelR2 = repelRadius * repelRadius;
      const dustWrapY = height + 40;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          const flowAngle = Math.sin(p.x * 0.0025 + t * 0.22 + p.phase) * 0.35;
          p.x += (p.vx + Math.cos(flowAngle) * 0.05) * dtFactor;
          p.y += (p.vy + Math.sin(flowAngle) * 0.04) * dtFactor;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        const parallaxY =
          (((p.y - smoothScrollY * (0.055 + p.depth * 0.11) + 20) % dustWrapY) + dustWrapY) %
            dustWrapY -
          20;

        if (ambientPointer.strength > 0.01 && !isCompact) {
          const dx = p.x + p.ox - ambientPointer.x;
          const dy = parallaxY + p.oy - ambientPointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < repelR2 && d2 > 0.01) {
            const dist = Math.sqrt(d2);
            const force = Math.pow(1 - dist / repelRadius, 1.65) * ambientPointer.strength;
            p.ox += (dx / dist) * force * 1.65 * dtFactor;
            p.oy += (dy / dist) * force * 1.65 * dtFactor;
          }
        }

        p.ox *= Math.pow(0.93, dtFactor);
        p.oy *= Math.pow(0.93, dtFactor);

        const rx = p.x + p.ox;
        const ry = parallaxY + p.oy;
        const shimmer = prefersReducedMotion ? 1 : 0.75 + 0.25 * Math.sin(t * 0.7 + p.phase);
        const alpha = (p.baseAlpha * shimmer).toFixed(3);

        ctx.fillStyle = p.isAccent
          ? `rgba(212, 255, 63, ${(Number(alpha) * 1.15).toFixed(3)})`
          : `rgba(244, 244, 246, ${alpha})`;
        ctx.beginPath();
        ctx.arc(rx, ry, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 800;
      isCompact = width < 768 || !isFinePointer;
      const dpr = isCompact ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedField();
      renderFrame(2.4, 1);
    };

    window.addEventListener('resize', resize);
    resize();

    if (prefersReducedMotion) return;

    let lastTs = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - lastTs) * 0.001, 0.05);
      lastTs = now;
      if (!document.hidden) {
        renderFrame(now * 0.001, dt * 60);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initHeroField() {
    const canvas = document.getElementById('hero-field');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      const step = width < 768 ? 48 : 64;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.014)';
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

      ctx.fillStyle = 'rgba(255, 255, 255, 0.028)';
      for (let x = step; x < width; x += step * 2) {
        for (let y = step; y < height; y += step * 2) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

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

    window.addEventListener('resize', resize);
    resize();
  }

  /* ==========================================================================
   * 05A. HERO GENERATIVE FLOWING WIREFRAME / CONTOUR FIELD (Below Reviews)
   *      Sculptural low-opacity topographic isolines with subtle #D4FF3F crest
   *      accents and smooth cursor-responsive wave distortion.
   * ========================================================================== */
  function initHeroContourField() {
    const canvas = document.getElementById('hero-contour-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let pageLeft = 0;
    let pageTop = 0;
    let isCompact = false;
    let isVisible = true;

    const updateBounds = () => {
      const rect = canvas.getBoundingClientRect();
      pageLeft = rect.left + (window.scrollX || 0);
      pageTop = rect.top + (window.scrollY || 0);
    };

    const evaluatePoint = (u, v, t, localPtrX, localPtrY, ptrWeight) => {
      const shearX = (v - 0.5) * width * 0.09;
      let px = u * width + shearX;
      const yBase = height * (0.16 + v * 0.68);
      const envelope = Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, u))), 0.78);

      const amp = Math.min(height * 0.17, 22);
      const ridge =
        Math.sin(u * 5.4 + t * 0.44 + v * 2.9) * Math.cos(u * 2.3 - t * 0.29 + v * 1.8) +
        0.45 * Math.sin(u * 8.6 - t * 0.36 + v * 3.7);

      let py = yBase + ridge * amp * envelope;
      let cursorBoost = 0;

      if (ptrWeight > 0.01) {
        const dx = px - localPtrX;
        const dy = py - localPtrY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 175 * 175) {
          const dist = Math.sqrt(d2);
          const influence = Math.exp(-d2 / (2 * 76 * 76)) * ptrWeight * envelope;
          py += Math.cos(dist * 0.048 - t * 1.6) * -13 * influence + (dy * 0.12) * influence;
          px += (dx * 0.07) * influence;
          cursorBoost = influence;
        }
      }

      return { x: px, y: py, boost: cursorBoost };
    };

    const drawField = (t) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const localPtrX = ambientPointer.x - (pageLeft - (window.scrollX || 0));
      const localPtrY = ambientPointer.y - (pageTop - (window.scrollY || 0));
      const ptrWeight = isCompact ? 0 : ambientPointer.strength;

      const lineCount = isCompact ? 11 : 19;
      const samples = isCompact ? 22 : 34;
      const accentIdxA = Math.floor(lineCount * 0.42);
      const accentIdxB = Math.floor(lineCount * 0.68);

      const grid = [];

      for (let i = 0; i < lineCount; i++) {
        const v = lineCount > 1 ? i / (lineCount - 1) : 0.5;
        const row = [];
        for (let s = 0; s <= samples; s++) {
          const u = -0.04 + (s / samples) * 1.08;
          row.push(evaluatePoint(u, v, t, localPtrX, localPtrY, ptrWeight));
        }
        grid.push(row);
      }

      // Faint transverse wireframe cross-meridians for sculptural 3D depth
      const meridianSteps = isCompact ? [6, 11, 16] : [6, 11, 17, 23, 28];
      ctx.strokeStyle = 'rgba(244, 244, 246, 0.042)';
      ctx.lineWidth = 0.8;
      for (let m = 0; m < meridianSteps.length; m++) {
        const colIdx = meridianSteps[m];
        if (colIdx <= samples) {
          const meridianPts = grid.map((row) => row[colIdx]);
          drawSmoothPolyline(ctx, meridianPts);
        }
      }

      // Primary flowing topographic contour strata
      for (let i = 0; i < lineCount; i++) {
        const v = lineCount > 1 ? i / (lineCount - 1) : 0.5;
        const centerBell = Math.sin(Math.PI * v);
        const row = grid[i];

        let maxBoost = 0;
        for (let k = 0; k < row.length; k++) {
          if (row[k].boost > maxBoost) maxBoost = row[k].boost;
        }

        const isAccent = i === accentIdxA || i === accentIdxB;
        if (isAccent) {
          const baseAccent = i === accentIdxA ? 0.28 : 0.19;
          const alpha = Math.min(0.45, baseAccent + maxBoost * 0.14);
          ctx.strokeStyle = `rgba(212, 255, 63, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.05;
        } else {
          const alpha = 0.042 + centerBell * 0.115 + maxBoost * 0.06;
          ctx.strokeStyle = `rgba(244, 244, 246, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
        }

        drawSmoothPolyline(ctx, row);
      }

      // Two delicate elevation telemetry nodes gliding along the lime crest strata
      const nodeDefs = [
        { rowIdx: accentIdxA, u: 0.22 + ((t * 0.032) % 0.56) },
        { rowIdx: accentIdxB, u: 0.78 - ((t * 0.026 + 0.21) % 0.56) },
      ];

      for (let n = 0; n < nodeDefs.length; n++) {
        const nd = nodeDefs[n];
        const v = lineCount > 1 ? nd.rowIdx / (lineCount - 1) : 0.5;
        const pt = evaluatePoint(nd.u, v, t, localPtrX, localPtrY, ptrWeight);
        ctx.fillStyle = 'rgba(212, 255, 63, 0.48)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(212, 255, 63, 0.22)';
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(pt.x - 4.5, pt.y);
        ctx.lineTo(pt.x + 4.5, pt.y);
        ctx.moveTo(pt.x, pt.y - 4.5);
        ctx.lineTo(pt.x, pt.y + 4.5);
        ctx.stroke();
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      isCompact = (window.innerWidth || width) < 768;
      const dpr = isCompact ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateBounds();
      drawField(2.8);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('load', resize);
    requestAnimationFrame(resize);

    if ('ResizeObserver' in window && canvas.parentElement) {
      let roQueued = false;
      const ro = new ResizeObserver(() => {
        if (roQueued) return;
        roQueued = true;
        requestAnimationFrame(() => {
          roQueued = false;
          resize();
        });
      });
      ro.observe(canvas.parentElement);
    }

    if (prefersReducedMotion) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) updateBounds();
          });
        },
        { threshold: 0.01 }
      );
      io.observe(canvas.parentElement || canvas);
    }

    const start = performance.now();
    const loop = (now) => {
      if (isVisible && !document.hidden && width > 0 && height > 0) {
        drawField((now - start) * 0.001 + 2.8);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ==========================================================================
   * 05B. HERO CLIENT FEEDBACK PRESENTATION (Shuffled Verbatim Google Reviews)
   *      Displays one review at a time with 01 / 06 pagination, Prev/Next
   *      controls, calm unhurried shuffle, and direct link to Google Business.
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
      ? data.reviews.filter(
          (r) => r && String(r.name || '').trim() && String(r.text || '').trim()
        )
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
    let isPaused = false;
    let timerId = null;

    const starSvg =
      '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 1.2l2.06 4.18 4.61.67-3.34 3.25.79 4.59L8 11.72l-4.12 2.17.79-4.59L1.33 6.05l4.61-.67L8 1.2z"/></svg>';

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
          <div class="feedback-nav" role="group" aria-label="Testimonial navigation">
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
        <h2 class="feedback-header__title">CLIENT FEEDBACK</h2>
        <span class="feedback-header__counter" aria-live="polite">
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
    const currentNumEl = document.getElementById('feedback-current-num');
    const prevBtn = document.getElementById('feedback-prev-btn');
    const nextBtn = document.getElementById('feedback-next-btn');

    const showReview = (nextIdx) => {
      const normalized = (nextIdx + total) % total;
      if (normalized === currentIdx) return;
      currentIdx = normalized;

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
      }, 210);
    };

    // Calm, unhurried shuffle rotation (10s interval; pauses on hover/focus)
    const scheduleAutoShuffle = () => {
      clearInterval(timerId);
      if (total <= 1 || prefersReducedMotion) return;
      timerId = setInterval(() => {
        if (!isPaused && !document.hidden) showReview(currentIdx + 1);
      }, 10000);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showReview(currentIdx - 1);
        scheduleAutoShuffle();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showReview(currentIdx + 1);
        scheduleAutoShuffle();
      });
    }

    wrapEl.addEventListener('mouseenter', () => {
      isPaused = true;
    });
    wrapEl.addEventListener('mouseleave', () => {
      isPaused = false;
    });
    wrapEl.addEventListener('focusin', () => {
      isPaused = true;
    });
    wrapEl.addEventListener('focusout', () => {
      isPaused = false;
    });

    wrapEl.addEventListener('keydown', (e) => {
      if (total <= 1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showReview(currentIdx + 1);
        scheduleAutoShuffle();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showReview(currentIdx - 1);
        scheduleAutoShuffle();
      }
    });

    scheduleAutoShuffle();
  }

  /* ==========================================================================
   * 06. PROCEDURAL SWISS-GRID VISUALS (Showreel + 6 Discipline Artworks)
   * ========================================================================== */
  function drawVisualScene(ctx, w, h, kind, t) {
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0D0D11';
    ctx.fillRect(0, 0, w, h);

    // Base 12x6 hairline architectural grid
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
      // Multi-discipline kinetic waveform + editorial crop reticle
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
      // Swiss Modular Poster Grid & Brand Proportion System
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
      // Commercial Video Editing Timeline, Audio Bars & Moving Playhead
      const bars = 38;
      const marginX = w * 0.1;
      const spanW = w - marginX * 2;
      const stepX = spanW / bars;
      const midY = h * 0.5;

      // Timeline track guide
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

      // Vertical playhead marker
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
      // Latent-Space Harmonic Contour Topography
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
      // Rule-of-Thirds Thumbnail Framing & Focal Hierarchy Crosshairs
      const fx = w * 0.14;
      const fy = h * 0.16;
      const fw = w * 0.72;
      const fh = h * 0.68;

      ctx.strokeStyle = 'rgba(244, 244, 246, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(fx, fy, fw, fh);

      // Thirds lines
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

      // Focal target pulse
      const px = fx + (fw * 2) / 3 + Math.cos(t * 0.8) * 10;
      const py = fy + fh / 3 + Math.sin(t * 0.9) * 8;
      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 24 + Math.sin(t * 1.8) * 4, 0, Math.PI * 2);
      ctx.stroke();

      // Headline block bars on left third
      ctx.fillStyle = 'rgba(244, 244, 246, 0.75)';
      ctx.fillRect(fx + 22, fy + fh * 0.38, fw * 0.34, 8);
      ctx.fillStyle = 'rgba(244, 244, 246, 0.36)';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 18, fw * 0.26, 6);
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 34, fw * 0.14, 4);
      return;
    }

    if (kind === 'video-film') {
      // Widescreen Cinema Frame Guides & Radial Shutter Gauge
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      // Letterbox safe area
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

    // Default / 'ai-editorial': Directional Vector Flow Lattice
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

  let canvasEntries = [];
  let canvasObserver = null;
  let canvasLoopStarted = false;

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
      canvasEntries.push(entry);
    };

    register(document.getElementById('showreel-canvas'), 'showreel');
    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      register(canvas, canvas.dataset.visual || 'ai-editorial');
    });

    canvasEntries.forEach((item) => item.resize());

    if (prefersReducedMotion) return;

    if ('IntersectionObserver' in window) {
      canvasObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const match = canvasEntries.find(
              (i) => i.canvas === entry.target || i.canvas.parentElement === entry.target
            );
            if (match) {
              match.visible = entry.isIntersecting;
              if (match.visible && match.width === 0) match.resize();
            }
          });
        },
        { threshold: 0.02 }
      );
      canvasEntries.forEach((item) => canvasObserver.observe(item.canvas.parentElement || item.canvas));
    } else {
      canvasEntries.forEach((item) => {
        item.visible = true;
      });
    }

    if (!canvasLoopStarted) {
      canvasLoopStarted = true;
      const startTime = performance.now();
      const loop = (now) => {
        const t = (now - startTime) * 0.001;
        if (!document.hidden) {
          canvasEntries.forEach((item) => {
            if (item.visible && item.width > 0) {
              drawVisualScene(item.ctx, item.width, item.height, item.kind, t);
            }
          });
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  window.addEventListener('resize', () => canvasEntries.forEach((i) => i.resize()));
  window.addEventListener('load', () => canvasEntries.forEach((i) => i.resize()));

  /* ==========================================================================
   * 07. CATEGORY FILTER TABS & DYNAMIC BENTO GRID RENDERER
   * ========================================================================== */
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
            data-filter="${escapeAttr(cat.id)}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-tab__count">${count}</span>
          </button>
        `;
      })
      .join('');

    const tabs = Array.from(tabList.querySelectorAll('.filter-tab'));
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        const nextCat = tab.dataset.filter || 'all';
        if (nextCat === activeCategory) return;
        activeCategory = nextCat;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderProjectsGrid(true);
      });

      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const target = tabs[(idx + dir + tabs.length) % tabs.length];
          target.focus();
          target.click();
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
        // Assign asymmetric card media proportion matching repeating 7/5 & 5/7 cadence
        const pos = idx % 4;
        const sizeClass = pos === 0 || pos === 3 ? 'bento-card--wide' : 'bento-card--compact';

        const mediaInner = project.mediaImage
          ? `<img class="project-image" src="${escapeAttr(project.mediaImage)}" alt="${escapeAttr(project.title)}" loading="lazy" />`
          : `<canvas class="project-canvas" data-visual="${escapeAttr(project.visualKind || 'ai-editorial')}" aria-hidden="true"></canvas>`;

        const tagsHtml = (project.tags || [])
          .map((tag) => `<li>${escapeHtml(tag)}</li>`)
          .join('');

        return `
          <article class="bento-card ${sizeClass}" data-project-id="${escapeAttr(project.id)}" data-reveal-card>
            <div class="bento-card__header">
              <div class="bento-card__meta-row">
                <span class="mono-label">${escapeHtml(project.index)} // ${escapeHtml(project.categoryLabel)}</span>
                <span class="mono-label">${escapeHtml(project.year)}</span>
              </div>
              <h3 class="bento-card__title">
                <button type="button" class="bento-card__title-btn" data-open-project="${escapeAttr(project.id)}">
                  ${escapeHtml(project.title)}
                </button>
              </h3>
              <p class="bento-card__excerpt">${escapeHtml(project.excerpt)}</p>
            </div>

            <button
              type="button"
              class="bento-card__media-trigger"
              data-card-cursor
              data-open-project="${escapeAttr(project.id)}"
              aria-label="Inspect case study for ${escapeAttr(project.title)}"
            >
              <div class="bento-card__media" data-reveal-media>
                ${mediaInner}
                <span class="media-tag mono-label">${escapeHtml(project.mediaTag)}</span>
              </div>
              <span class="cursor-pill" data-cursor-pill aria-hidden="true">
                <span>View Case</span>
                <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
                  <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" stroke-width="1.25" />
                </svg>
              </span>
            </button>

            <footer class="bento-card__footer">
              <ul class="tag-list" aria-label="Deliverables">${tagsHtml}</ul>
              <button type="button" class="bento-card__cta mono-label" data-open-project="${escapeAttr(project.id)}">
                Inspect ↗
              </button>
            </footer>
          </article>
        `;
      })
      .join('');

    bindCursorPills(grid);
    refreshProceduralCanvases();
    observeRevealCards(isFilterSwitch);
  }

  /* ==========================================================================
   * 08. PROXIMITY GLYPH REPULSION & DYNAMIC SERVICES ACCORDION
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

  function renderAndInitServicesAccordion() {
    const container = document.getElementById('services-accordion');
    if (!container || !Array.isArray(CONTENT.services)) return;

    container.innerHTML = CONTENT.services
      .map((srv, idx) => {
        const isOpen = idx === 0;
        const panelId = `service-panel-${idx + 1}`;
        return `
          <div class="accordion-item${isOpen ? ' is-open' : ''}">
            <button
              type="button"
              class="accordion-item__trigger"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              aria-controls="${panelId}"
            >
              <span class="mono-index">${escapeHtml(srv.index)}</span>
              <span class="accordion-item__title">${escapeHtml(srv.title)}</span>
              <span class="accordion-item__plus" aria-hidden="true"></span>
            </button>
            <div class="accordion-item__panel" id="${panelId}"${isOpen ? '' : ' hidden'}>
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

  /* ==========================================================================
   * 09. INTERACTIVE SHOWREEL MODAL & CASE STUDY INSPECTOR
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

    // Showreel Lightbox Playback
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
            { kind: 'graphic-identity', label: '01 // GRAPHIC DESIGN & IDENTITY' },
            { kind: 'video-reel', label: '02 // VIDEO PRODUCTION & MOTION' },
            { kind: 'ai-campaign', label: '03 // AI-ASSISTED VISUAL DESIGN' },
            { kind: 'video-film', label: '04 // COMMERCIAL CUTS & TITLES' },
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

      const totalDuration = chapters.length * 4;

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

    // Event-delegated Case Study Inspector (supports dynamic filter re-renders)
    const projectModal = document.getElementById('project-modal');
    const metaEl = document.getElementById('project-modal-meta');
    const titleEl = document.getElementById('project-modal-title');
    const summaryEl = document.getElementById('project-modal-summary');
    const challengeEl = document.getElementById('project-modal-challenge');
    const archEl = document.getElementById('project-modal-architecture');
    const outcomesEl = document.getElementById('project-modal-outcomes');

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-project]');
      if (!btn || !projectModal) return;

      const id = btn.dataset.openProject;
      const project = CONTENT.projects.find((p) => p.id === id);
      if (!project) return;

      const cs = project.caseStudy || {};
      activeProjectCategory = project.category;

      metaEl.textContent = `${project.index} // ${project.categoryLabel.toUpperCase()} — ${project.year}`;
      titleEl.textContent = project.title;
      summaryEl.textContent = cs.summary || project.excerpt;
      challengeEl.textContent = cs.challenge || '';
      archEl.textContent = cs.approach || '';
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

      openModal(projectModal, btn);
    });

    // When clicking "Request Similar Project" inside Case Study modal, pre-select matching service in Brief Form
    const requestSimilarLink = projectModal ? projectModal.querySelector('a[href="#contact"]') : null;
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
      if (e.key === 'Escape') {
        const open = document.querySelector('.modal-overlay:not([hidden])');
        if (open) closeAllModals();
      }
    });
  }

  /* ==========================================================================
   * 10. WORKING CONTACT / PROJECT BRIEF FORM & CLIPBOARD COPY
   * ========================================================================== */
  function initContactAndBriefForm() {
    // Email Click-to-Copy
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

    // Working Project Brief Form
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

      const endpoint = CONTENT.contact && CONTENT.contact.formEndpoint ? CONTENT.contact.formEndpoint.trim() : '';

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
  initHeroField();
  initHeroTestimonials();
  initHeroContourField();
  renderFilterTabs();
  renderProjectsGrid(false);
  initRepulsionField();
  renderAndInitServicesAccordion();
  initModals();
  initContactAndBriefForm();
})();

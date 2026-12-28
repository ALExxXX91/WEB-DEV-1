/* ============================================================================
 * FILE: main.js
 * PROJECT: Ranit Karmakar — Portfolio Website
 * DESCRIPTION:
 *   Zero-dependency vanilla JS powering the single site-wide interactive
 *   dot-grid background (cursor shift + neon green illumination on desktop,
 *   slow subtle wave on touch devices, visibility pause, reduced-motion
 *   support), data-driven content hydration from data/content.js, conditional
 *   showreel display, shuffled verbatim Google reviews, category filtering,
 *   services accordion, accessible modals, and the working Project Brief form.
 *
 * SYSTEMS:
 *   01. Progressive Entrance & Content Hydration (Profile, Facts, About, Socials)
 *   02. Scroll-Aware Navigation & Mobile Drawer
 *   03. Single Site-Wide Interactive Dot-Grid Canvas
 *   04. Hero Google Reviews Carousel
 *   05. Floating Cursor Pill on Project/Showreel Media (Fine Pointer)
 *   06. Scroll Clip-Path Reveals (IntersectionObserver)
 *   07. Conditional Showreel Section (Only Shown When Real Video Exists)
 *   08. Procedural Project Preview Canvases & Category Filter Grid
 *   09. Services Hairline Accordion
 *   10. Accessible Modals (Showreel Video & Case Study Inspector)
 *   11. Working Project Brief Form & Email Clipboard Copy
 * ============================================================================ */

(() => {
  'use strict';

  const CONTENT = window.PORTFOLIO_CONTENT || {
    profile: {},
    testimonials: { reviews: [] },
    showreel: {},
    categories: [],
    projects: [],
    services: [],
    about: {},
    contact: { socials: [] },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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

  /* ==========================================================================
   * 01. PROGRESSIVE ENTRANCE & CONTENT HYDRATION
   * ========================================================================== */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
    });
  });

  function hydrateContent() {
    const { profile, about, contact } = CONTENT;

    const disciplinesEl = document.getElementById('hero-disciplines');
    if (disciplinesEl && Array.isArray(profile.disciplines) && profile.disciplines.length) {
      disciplinesEl.innerHTML = profile.disciplines
        .map((d) => escapeHtml(d))
        .join(' <span aria-hidden="true">&middot;</span> ');
    }

    const statementEl = document.getElementById('hero-statement');
    if (statementEl && profile.heroStatement) {
      statementEl.textContent = profile.heroStatement;
    }

    const factsEl = document.getElementById('hero-facts');
    if (factsEl && Array.isArray(profile.facts) && profile.facts.length) {
      factsEl.innerHTML = `<p class="hero__facts-text">${profile.facts
        .map((f) => `<span>${escapeHtml(f)}</span>`)
        .join('<span class="fact-sep" aria-hidden="true">&middot;</span>')}</p>`;
    }

    // About section hydration
    if (about) {
      const aboutEyebrow = document.getElementById('about-eyebrow');
      const aboutHeading = document.getElementById('about-heading');
      const aboutProse = document.getElementById('about-prose');
      const aboutFacts = document.getElementById('about-facts');

      if (aboutEyebrow && about.eyebrow) aboutEyebrow.textContent = about.eyebrow;
      if (aboutHeading && about.heading) aboutHeading.textContent = about.heading;
      if (aboutProse && Array.isArray(about.paragraphs) && about.paragraphs.length) {
        aboutProse.innerHTML = about.paragraphs
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
      }
      if (aboutFacts && Array.isArray(about.details) && about.details.length) {
        aboutFacts.innerHTML = about.details
          .map(
            (item) => `
              <div class="about-fact">
                <dt>${escapeHtml(item.label)}</dt>
                <dd>${escapeHtml(item.value)}</dd>
              </div>
            `
          )
          .join('');
      }
    }

    // Contact email & social links
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn && profile.email) {
      copyBtn.dataset.email = profile.email;
      copyBtn.setAttribute('aria-label', `Copy email address ${profile.email} to clipboard`);
      const span = copyBtn.querySelector('span');
      if (span) span.textContent = profile.email;
    }

    const socialList = document.getElementById('social-links-list');
    if (socialList && Array.isArray(contact.socials)) {
      socialList.innerHTML = contact.socials
        .map(
          (s) => `
            <li>
              <a href="${escapeAttr(s.href)}" target="_blank" rel="noopener noreferrer" class="social-link">
                <span class="text-link">${escapeHtml(s.label)}</span>
                <span class="social-link__arrow" aria-hidden="true">&#8599;</span>
              </a>
            </li>
          `
        )
        .join('');
    }
  }

  /* ==========================================================================
   * 02. SCROLL-AWARE NAVIGATION & MOBILE DRAWER
   * ========================================================================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const trigger = document.getElementById('menu-trigger');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('[data-drawer-link]');

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY >= 24);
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
        }, 380);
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
   * 03. SINGLE SITE-WIDE INTERACTIVE DOT-GRID BACKGROUND
   *     - Desktop (fine pointer): dots near cursor shift gently & glow neon green
   *     - Touch screens: slow, subtle diagonal wave across the dot grid
   *     - Pauses cleanly when tab is hidden; static single frame for reduced motion
   * ========================================================================== */
  function initDotGridBackground() {
    const canvas = document.getElementById('dot-grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let spacing = 28;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;
    let totalDots = 0;

    // Flat typed arrays for smooth per-dot phosphor decay & zero GC churn
    let energies = new Float32Array(0);
    let shiftX = new Float32Array(0);
    let shiftY = new Float32Array(0);

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    let rafId = null;
    let lastTs = 0;
    let waveTime = 0;

    const BASE_RADIUS = 1.2;
    const BASE_ALPHA = 0.17;
    const INFLUENCE_RADIUS = 195;
    const MAX_SHIFT = 9;

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          pointer.targetX = e.clientX;
          pointer.targetY = e.clientY;
          if (!pointer.active) {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
          }
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        pointer.active = false;
      });
    }

    const rebuildGrid = () => {
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 800;
      spacing = width < 768 ? 24 : 28;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.floor(width / spacing) + 1;
      rows = Math.floor(height / spacing) + 1;
      offsetX = (width - (cols - 1) * spacing) * 0.5;
      offsetY = (height - (rows - 1) * spacing) * 0.5;
      totalDots = cols * rows;

      energies = new Float32Array(totalDots);
      shiftX = new Float32Array(totalDots);
      shiftY = new Float32Array(totalDots);
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(244, 244, 246, ${BASE_ALPHA})`;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          ctx.moveTo(x + BASE_RADIUS, y);
          ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const renderFrame = (dt) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const dtFactor = Math.min(dt * 60, 2.2);

      if (isFinePointer) {
        if (pointer.active) {
          pointer.x += (pointer.targetX - pointer.x) * Math.min(1, 0.22 * dtFactor);
          pointer.y += (pointer.targetY - pointer.y) * Math.min(1, 0.22 * dtFactor);
          pointer.strength += (1 - pointer.strength) * Math.min(1, 0.14 * dtFactor);
        } else {
          pointer.strength += (0 - pointer.strength) * Math.min(1, 0.08 * dtFactor);
        }

        const rSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
        const decay = Math.pow(0.88, dtFactor);
        const rise = Math.min(1, 0.28 * dtFactor);

        // First pass: batch all resting dots in a single fill call
        ctx.fillStyle = `rgba(244, 244, 246, ${BASE_ALPHA})`;
        ctx.beginPath();

        const litIndices = [];

        for (let r = 0; r < rows; r++) {
          const gy = offsetY + r * spacing;
          const rowOffset = r * cols;
          for (let c = 0; c < cols; c++) {
            const idx = rowOffset + c;
            const gx = offsetX + c * spacing;

            let targetEnergy = 0;
            let targetOx = 0;
            let targetOy = 0;

            if (pointer.strength > 0.01) {
              const dx = gx - pointer.x;
              const dy = gy - pointer.y;
              const d2 = dx * dx + dy * dy;

              if (d2 < rSq) {
                const dist = Math.sqrt(d2);
                const norm = 1 - dist / INFLUENCE_RADIUS;
                targetEnergy = norm * norm * pointer.strength;

                if (dist > 0.5) {
                  const push = Math.sin(norm * Math.PI) * MAX_SHIFT * pointer.strength;
                  targetOx = (dx / dist) * push;
                  targetOy = (dy / dist) * push;
                }
              }
            }

            const curE = energies[idx];
            const nextE = targetEnergy > curE ? curE + (targetEnergy - curE) * rise : curE * decay;
            energies[idx] = nextE < 0.005 ? 0 : nextE;

            const nextOx = shiftX[idx] + (targetOx - shiftX[idx]) * rise;
            const nextOy = shiftY[idx] + (targetOy - shiftY[idx]) * rise;
            shiftX[idx] = Math.abs(nextOx) < 0.03 ? 0 : nextOx;
            shiftY[idx] = Math.abs(nextOy) < 0.03 ? 0 : nextOy;

            if (energies[idx] > 0.01) {
              litIndices.push(idx);
            } else {
              const px = gx + shiftX[idx];
              const py = gy + shiftY[idx];
              ctx.moveTo(px + BASE_RADIUS, py);
              ctx.arc(px, py, BASE_RADIUS, 0, Math.PI * 2);
            }
          }
        }
        ctx.fill();

        // Second pass: illuminated neon-green dots near pointer
        for (let i = 0; i < litIndices.length; i++) {
          const idx = litIndices[i];
          const r = Math.floor(idx / cols);
          const c = idx - r * cols;
          const e = energies[idx];
          const px = offsetX + c * spacing + shiftX[idx];
          const py = offsetY + r * spacing + shiftY[idx];

          const red = Math.round(244 + (212 - 244) * e);
          const green = Math.round(244 + (255 - 244) * e);
          const blue = Math.round(246 + (63 - 246) * e);
          const alpha = BASE_ALPHA + e * 0.74;
          const radius = BASE_RADIUS + e * 1.05;

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Touch screens: slow, subtle diagonal neon-green wave
        waveTime += dt * 0.72;

        ctx.fillStyle = `rgba(244, 244, 246, ${BASE_ALPHA})`;
        ctx.beginPath();

        const waveDots = [];

        for (let r = 0; r < rows; r++) {
          const gy = offsetY + r * spacing;
          for (let c = 0; c < cols; c++) {
            const gx = offsetX + c * spacing;
            const phase = gx * 0.0105 + gy * 0.0085 - waveTime;
            const s = Math.sin(phase);
            if (s > 0.15) {
              const crest = Math.pow((s - 0.15) / 0.85, 2.2);
              waveDots.push({
                x: gx + crest * 2.4,
                y: gy - crest * 1.8,
                crest,
              });
            } else {
              ctx.moveTo(gx + BASE_RADIUS, gy);
              ctx.arc(gx, gy, BASE_RADIUS, 0, Math.PI * 2);
            }
          }
        }
        ctx.fill();

        for (let i = 0; i < waveDots.length; i++) {
          const d = waveDots[i];
          const e = d.crest;
          const red = Math.round(244 + (212 - 244) * e);
          const green = Math.round(244 + (255 - 244) * e);
          const blue = Math.round(246 + (63 - 246) * e);
          const alpha = BASE_ALPHA + e * 0.34;
          const radius = BASE_RADIUS + e * 0.55;

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      const dt = lastTs ? Math.min((now - lastTs) * 0.001, 0.05) : 0.016;
      lastTs = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || rafId) return;
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    window.addEventListener('resize', () => {
      rebuildGrid();
      if (prefersReducedMotion) drawStaticGrid();
    });

    rebuildGrid();
    if (prefersReducedMotion) {
      drawStaticGrid();
    } else {
      startLoop();
    }
  }

  /* ==========================================================================
   * 04. HERO GOOGLE REVIEWS CAROUSEL (Verbatim Feedback)
   * ========================================================================== */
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
    const googleUrl =
      String(data.googleBusinessUrl || '').trim() ||
      'https://maps.app.goo.gl/1Kc2XoVXD86DD2FLA';
    const ratingStr = String(data.overallRating || '5.0').trim();
    const reviewCount = Number(data.reviewCount) || total;

    let currentIdx = 0;
    let isPaused = false;
    let timerId = null;

    const starSvg =
      '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 1.2l2.06 4.18 4.61.67-3.34 3.25.79 4.59L8 11.72l-4.12 2.17.79-4.59L1.33 6.05l4.61-.67L8 1.2z"/></svg>';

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
          <span class="feedback-card__badge" aria-hidden="true">Google Review &#8599;</span>
        </div>
        <blockquote class="feedback-card__quote">${formattedQuote}</blockquote>
        <div class="feedback-card__author">
          <span class="feedback-card__name">${escapeHtml(review.name)}</span>
          <span class="feedback-card__sub">${escapeHtml(subtitle)}</span>
        </div>
      `;
    };

    const navControlsHtml =
      total > 1
        ? `
          <div class="feedback-nav" role="group" aria-label="Review navigation">
            <button type="button" class="feedback-nav__btn" id="feedback-prev-btn" aria-label="Previous client review">
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M10.5 3.5L6 8L10.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
              </svg>
            </button>
            <button type="button" class="feedback-nav__btn" id="feedback-next-btn" aria-label="Next client review">
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M5.5 3.5L10 8L5.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
              </svg>
            </button>
          </div>
        `
        : '';

    wrapEl.innerHTML = `
      <div class="feedback-header">
        <h2 class="feedback-header__title">Client feedback</h2>
        <span class="feedback-header__counter" aria-live="polite">
          <span class="feedback-header__counter-current" id="feedback-current-num">1</span> / ${total}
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
          <span aria-hidden="true">&middot;</span>
          <strong>${escapeHtml(ratingStr)} &#9733; (${escapeHtml(String(reviewCount))})</strong>
          <span aria-hidden="true">&#8599;</span>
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
        if (currentNumEl) currentNumEl.textContent = String(currentIdx + 1);
      };

      if (prefersReducedMotion || !cardEl) {
        applyUpdate();
        return;
      }

      cardEl.classList.add('is-fading');
      setTimeout(() => {
        applyUpdate();
        cardEl.classList.remove('is-fading');
      }, 200);
    };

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
   * 05. FLOATING CURSOR PILL ON MEDIA SURFACES (Fine Pointer Only)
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
   * 06. SCROLL CLIP-PATH REVEALS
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
      { threshold: 0.02, rootMargin: '0px 0px 80px 0px' }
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
   * 07. CONDITIONAL SHOWREEL (Shown Only When a Real Video File Is Added)
   * ========================================================================== */
  function initConditionalShowreel() {
    const showreelSection = document.getElementById('showreel');
    const navItems = document.querySelectorAll('[data-showreel-nav]');
    const previewVideo = document.getElementById('showreel-preview-video');
    const modalVideo = document.getElementById('reel-modal-video');
    const summaryEl = document.getElementById('showreel-summary');
    const modalTitleEl = document.getElementById('showreel-modal-title');

    const reelData = CONTENT.showreel || {};
    const videoSrc = String(reelData.videoSrc || '').trim();
    const hasRealVideo = videoSrc.length > 0;

    if (showreelSection) showreelSection.hidden = !hasRealVideo;
    navItems.forEach((el) => {
      el.hidden = !hasRealVideo;
    });

    if (!hasRealVideo) return;

    if (summaryEl && reelData.summary) summaryEl.textContent = reelData.summary;
    if (modalTitleEl && reelData.modalTitle) modalTitleEl.textContent = reelData.modalTitle;

    const poster = String(reelData.posterImage || '').trim();
    if (previewVideo) {
      previewVideo.src = videoSrc;
      if (poster) previewVideo.poster = poster;
      if (!prefersReducedMotion) {
        previewVideo.autoplay = true;
        previewVideo.play().catch(() => {});
      }
    }
    if (modalVideo) {
      modalVideo.src = videoSrc;
      if (poster) modalVideo.poster = poster;
    }
  }

  /* ==========================================================================
   * 08. PROCEDURAL PROJECT PREVIEW ARTWORKS & CATEGORY FILTER GRID
   * ========================================================================== */
  function drawProjectVisual(ctx, w, h, kind, t) {
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0F0F13';
    ctx.fillRect(0, 0, w, h);

    // Subtle structural grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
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

    if (kind === 'graphic-identity') {
      const padX = w * 0.1;
      const padY = h * 0.14;
      const bw = (w - padX * 2) / 4;
      const bh = (h - padY * 2) / 3;

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const x = padX + c * bw;
          const y = padY + r * bh;
          const phase = Math.sin(t * 0.8 + c * 0.7 + r * 1.1);
          const inset = 5 + (phase * 0.5 + 0.5) * 4;
          const isAccent = (r === 1 && c === 2) || (r === 0 && c === 0);

          ctx.strokeStyle = isAccent ? '#D4FF3F' : 'rgba(245, 245, 247, 0.24)';
          ctx.lineWidth = isAccent ? 1.5 : 1;
          ctx.strokeRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);

          if (r === 1 && c === 2) {
            ctx.fillStyle = 'rgba(212, 255, 63, 0.14)';
            ctx.fillRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);
          }
        }
      }

      ctx.fillStyle = '#F5F5F7';
      ctx.font = `700 ${Math.max(18, Math.floor(Math.min(w, h) * 0.12))}px "Schibsted Grotesk", sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Aa', padX + 16, padY + bh * 0.52);
      return;
    }

    if (kind === 'video-reel') {
      const bars = 36;
      const marginX = w * 0.1;
      const spanW = w - marginX * 2;
      const stepX = spanW / bars;
      const midY = h * 0.5;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(marginX, midY);
      ctx.lineTo(w - marginX, midY);
      ctx.stroke();

      const playheadX = marginX + ((t * 0.16) % 1) * spanW;

      for (let i = 0; i < bars; i++) {
        const x = marginX + i * stepX + stepX * 0.5;
        const amp =
          (Math.abs(Math.sin(i * 0.42 + t * 1.8)) * 0.65 +
            Math.abs(Math.cos(i * 0.9 - t * 1.2)) * 0.35) *
          (h * 0.25);
        const nearHead = Math.abs(x - playheadX) < stepX * 2.2;
        ctx.strokeStyle = nearHead ? '#D4FF3F' : 'rgba(245, 245, 247, 0.32)';
        ctx.lineWidth = nearHead ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(x, midY - amp);
        ctx.lineTo(x, midY + amp);
        ctx.stroke();
      }

      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(playheadX, h * 0.18);
      ctx.lineTo(playheadX, h * 0.82);
      ctx.stroke();
      return;
    }

    if (kind === 'ai-campaign') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.4;

      for (let i = 0; i < 12; i++) {
        const r = maxR * (0.2 + (i / 11) * 0.82);
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.08) {
          const wobble =
            Math.sin(a * 4 + t * 1.0 + i * 0.5) * (4 + i * 0.6) +
            Math.cos(a * 7 - t * 0.65) * 2.5;
          const px = cx + Math.cos(a) * (r + wobble);
          const py = cy + Math.sin(a) * (r * 0.74 + wobble * 0.6);
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle =
          i === 8
            ? '#D4FF3F'
            : `rgba(245, 245, 247, ${(0.1 + (i / 12) * 0.25).toFixed(2)})`;
        ctx.lineWidth = i === 8 ? 1.5 : 1;
        ctx.stroke();
      }
      return;
    }

    if (kind === 'graphic-thumbnails') {
      const fx = w * 0.14;
      const fy = h * 0.16;
      const fw = w * 0.72;
      const fh = h * 0.68;

      ctx.strokeStyle = 'rgba(245, 245, 247, 0.3)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(fx, fy, fw, fh);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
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

      const px = fx + (fw * 2) / 3 + Math.cos(t * 0.7) * 8;
      const py = fy + fh / 3 + Math.sin(t * 0.8) * 7;
      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 22 + Math.sin(t * 1.6) * 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(245, 245, 247, 0.72)';
      ctx.fillRect(fx + 22, fy + fh * 0.38, fw * 0.34, 8);
      ctx.fillStyle = 'rgba(245, 245, 247, 0.34)';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 18, fw * 0.25, 6);
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(fx + 22, fy + fh * 0.38 + 34, fw * 0.14, 4);
      return;
    }

    if (kind === 'video-film') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      const lw = w * 0.76;
      const lh = h * 0.54;
      ctx.strokeStyle = 'rgba(245, 245, 247, 0.22)';
      ctx.strokeRect(-lw / 2, -lh / 2, lw, lh);

      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.22;
        const inner = Math.min(w, h) * 0.13;
        const outer = Math.min(w, h) * (0.23 + Math.sin(t * 1.4 + i * 0.5) * 0.05);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        ctx.strokeStyle = i % 6 === 0 ? '#D4FF3F' : 'rgba(245, 245, 247, 0.38)';
        ctx.lineWidth = i % 6 === 0 ? 1.8 : 1;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Default / 'ai-editorial'
    const colsGrid = 14;
    const rowsGrid = 8;
    const gapX = w / (colsGrid + 1);
    const gapY = h / (rowsGrid + 1);

    for (let r = 1; r <= rowsGrid; r++) {
      for (let c = 1; c <= colsGrid; c++) {
        const x = c * gapX;
        const y = r * gapY;
        const angle =
          Math.sin(c * 0.34 + t * 0.85) * Math.cos(r * 0.36 - t * 0.65) * Math.PI;
        const len = Math.min(gapX, gapY) * 0.4;
        const isHighlight = Math.abs(Math.sin(angle)) > 0.88;

        ctx.beginPath();
        ctx.moveTo(x - Math.cos(angle) * len, y - Math.sin(angle) * len);
        ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        ctx.strokeStyle = isHighlight ? '#D4FF3F' : 'rgba(245, 245, 247, 0.3)';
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

    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const kind = canvas.dataset.visual || 'ai-editorial';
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
        drawProjectVisual(ctx, entry.width, entry.height, kind, 1.2);
      };

      entry.resize = resize;
      canvasEntries.push(entry);
    });

    canvasEntries.forEach((item) => item.resize());

    if (prefersReducedMotion || !canvasEntries.length) return;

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
      canvasEntries.forEach((item) =>
        canvasObserver.observe(item.canvas.parentElement || item.canvas)
      );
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
              drawProjectVisual(item.ctx, item.width, item.height, item.kind, t);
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
        const count = getCount(cat.id);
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
      const suffix = filtered.length === 1 ? 'project' : 'projects';
      statusEl.textContent =
        activeCategory === 'all'
          ? `Showing ${filtered.length} ${suffix}`
          : `Showing ${filtered.length} ${catObj ? catObj.label : ''} ${suffix}`;
    }

    grid.innerHTML = filtered
      .map((project, idx) => {
        const pos = idx % 4;
        const sizeClass = pos === 0 || pos === 3 ? 'bento-card--wide' : 'bento-card--compact';

        const mediaInner = project.mediaImage
          ? `<img class="project-image" src="${escapeAttr(project.mediaImage)}" alt="${escapeAttr(project.title)}" loading="lazy" />`
          : `<canvas class="project-canvas" data-visual="${escapeAttr(project.visualKind || 'ai-editorial')}" aria-hidden="true"></canvas>`;

        const tagsText = (project.tags || []).map((t) => escapeHtml(t)).join(' · ');

        return `
          <article class="bento-card ${sizeClass}" data-project-id="${escapeAttr(project.id)}" data-reveal-card>
            <button
              type="button"
              class="bento-card__media-trigger"
              data-card-cursor
              data-open-project="${escapeAttr(project.id)}"
              aria-label="Read case study for ${escapeAttr(project.title)}"
            >
              <div class="bento-card__media" data-reveal-media>
                ${mediaInner}
              </div>
              <span class="cursor-pill" data-cursor-pill aria-hidden="true">
                <span>View Case</span>
                <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
                  <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" stroke-width="1.25" />
                </svg>
              </span>
            </button>

            <div class="bento-card__body">
              <div class="bento-card__meta-row">
                <span class="label-meta">${escapeHtml(project.categoryLabel)}</span>
                <span class="label-meta">${escapeHtml(project.year)}</span>
              </div>
              <h3 class="bento-card__title">
                <button type="button" class="bento-card__title-btn" data-open-project="${escapeAttr(project.id)}">
                  ${escapeHtml(project.title)}
                </button>
              </h3>
              <p class="bento-card__excerpt">${escapeHtml(project.excerpt)}</p>
            </div>

            <footer class="bento-card__footer">
              <span class="bento-card__tags">${tagsText}</span>
              <button type="button" class="bento-card__cta" data-open-project="${escapeAttr(project.id)}">
                Read case study &#8599;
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
   * 09. SERVICES HAIRLINE ACCORDION
   * ========================================================================== */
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
              <span class="accordion-item__title">${escapeHtml(srv.title)}</span>
              <span class="accordion-item__plus" aria-hidden="true"></span>
            </button>
            <div class="accordion-item__panel" id="${panelId}"${isOpen ? '' : ' hidden'}>
              <span class="accordion-item__caps">${escapeHtml(srv.capabilities)}</span>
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
   * 10. ACCESSIBLE MODALS (Showreel Video & Case Study Inspector)
   * ========================================================================== */
  function initModals() {
    let activeTrigger = null;
    let activeProjectCategory = null;

    const showreelBtn = document.getElementById('open-showreel');
    const showreelModal = document.getElementById('showreel-modal');
    const modalVideo = document.getElementById('reel-modal-video');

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
      if (modalVideo) {
        modalVideo.pause();
      }
      if (activeTrigger && typeof activeTrigger.focus === 'function') {
        activeTrigger.focus();
        activeTrigger = null;
      }
    };

    if (showreelBtn && showreelModal) {
      showreelBtn.addEventListener('click', () => {
        openModal(showreelModal, showreelBtn);
        if (modalVideo && modalVideo.src) {
          modalVideo.currentTime = 0;
          modalVideo.play().catch(() => {});
        }
      });
    }

    // Event-delegated Case Study Inspector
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

      metaEl.textContent = `${project.categoryLabel} · ${project.year}`;
      titleEl.textContent = project.title;
      summaryEl.textContent = cs.summary || project.excerpt;
      challengeEl.textContent = cs.challenge || '';
      archEl.textContent = cs.approach || '';
      outcomesEl.innerHTML = (cs.outcomes || [])
        .map(
          (o) => `
            <div class="outcome-cell">
              <dt>${escapeHtml(o.label)}</dt>
              <dd>${escapeHtml(o.value)}</dd>
            </div>
          `
        )
        .join('');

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
      if (e.key === 'Escape') {
        const open = document.querySelector('.modal-overlay:not([hidden])');
        if (open) closeAllModals();
      }
    });
  }

  /* ==========================================================================
   * 11. WORKING CONTACT / PROJECT BRIEF FORM & CLIPBOARD COPY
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
        `Client: ${name} (${email})`,
        `Services: ${services.join(', ')}`,
        `Budget: ${budget}`,
        `Timeline: ${timeline}`,
        '',
        'Project details:',
        message,
      ].join('\n');

      const endpoint =
        CONTENT.contact && CONTENT.contact.formEndpoint
          ? CONTENT.contact.formEndpoint.trim()
          : '';

      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, services, budget, timeline, message }),
          });
          if (!res.ok) throw new Error('Endpoint error');
          confirmTitle.textContent = `Thanks, ${name} — your brief has been sent.`;
          confirmCopy.textContent = `I've received your message and will reply soon.`;
        } catch {
          confirmTitle.textContent = `Thanks, ${name} — your brief is ready to send.`;
          confirmCopy.textContent =
            'Direct form delivery was unavailable — use the email button or copy your brief below.';
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        confirmTitle.textContent = `Thanks, ${name} — your brief is ready.`;
        confirmCopy.textContent = `Click below to open your email client pre-filled to ${recipient}, or copy the brief directly.`;
      }

      if (previewEl) previewEl.textContent = lastFormattedBrief;
      if (mailtoLink) {
        mailtoLink.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastFormattedBrief)}`;
      }

      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', async () => {
        if (!lastFormattedBrief) return;
        const label = copyBriefBtn.querySelector('.btn__label');
        try {
          await navigator.clipboard.writeText(lastFormattedBrief);
          if (label) label.textContent = 'Brief Copied';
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
  hydrateContent();
  initNavigation();
  initDotGridBackground();
  initHeroTestimonials();
  initConditionalShowreel();
  bindCursorPills(document);
  renderFilterTabs();
  renderProjectsGrid(false);
  renderAndInitServicesAccordion();
  initModals();
  initContactAndBriefForm();
})();

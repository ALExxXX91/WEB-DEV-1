/* ============================================================================
 * FILE: main.js
 * PROJECT: Ranit Karmakar — Portfolio (Unslopped 9-Pass Pass)
 * DESCRIPTION:
 *   Zero-dependency vanilla JS powering data-driven hydration from
 *   data/content.js, scroll-aware navigation & mobile drawer, verbatim Google
 *   reviews carousel, calm static procedural previews (no distracting idle
 *   loops), category filter tabs, services accordion, accessible modals
 *   (including interactive showreel lightbox), and working Project Brief form.
 * ============================================================================ */

(() => {
  'use strict';

  const CONTENT = window.PORTFOLIO_CONTENT || {
    profile: {},
    testimonials: { reviews: [] },
    showreel: { chapters: [] },
    categories: [],
    projects: [],
    services: [],
    contact: { socials: [] },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const ICON_ARROW_UP_RIGHT =
    '<svg class="icon-16" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ==========================================================================
   * 01. SINGLE LOAD ENTRANCE & CONTENT HYDRATION
   * ========================================================================== */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('is-ready');
    });
  });

  function hydrateProfile() {
    const { profile, showreel, contact } = CONTENT;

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

    const topReelLabel = document.getElementById('showreel-top-label');
    if (topReelLabel && showreel.title) topReelLabel.textContent = showreel.title;

    const durReelLabel = document.getElementById('showreel-duration-label');
    if (durReelLabel && showreel.durationLabel) durReelLabel.textContent = showreel.durationLabel;

    const botReelLabel = document.getElementById('showreel-bottom-label');
    if (botReelLabel && showreel.subtitle) botReelLabel.textContent = showreel.subtitle;

    const modalReelTitle = document.getElementById('showreel-modal-title');
    if (modalReelTitle && showreel.modalTitle) modalReelTitle.textContent = showreel.modalTitle;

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
                <span class="social-link__icon" aria-hidden="true">${ICON_ARROW_UP_RIGHT}</span>
              </a>
            </li>
          `
        )
        .join('');
    }
  }

  /* ==========================================================================
   * 02. NAVIGATION & MOBILE DRAWER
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
        }, 220);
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
   * 03. HERO VERBATIM GOOGLE REVIEWS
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

    const starSvg =
      '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 1.5l1.95 3.96 4.37.64-3.16 3.08.75 4.35L8 11.47l-3.91 2.06.75-4.35L1.68 6.1l4.37-.64L8 1.5z"/></svg>';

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
          <span class="feedback-card__badge" aria-hidden="true"><span>Google</span>${ICON_ARROW_UP_RIGHT}</span>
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
              <svg class="icon-16" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button type="button" class="feedback-nav__btn" id="feedback-next-btn" aria-label="Next client review">
              <svg class="icon-16" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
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
          ${ICON_ARROW_UP_RIGHT}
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
      }, 150);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => showReview(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showReview(currentIdx + 1));

    wrapEl.addEventListener('keydown', (e) => {
      if (total <= 1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showReview(currentIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showReview(currentIdx - 1);
      }
    });
  }

  /* ==========================================================================
   * 04. CALM PROCEDURAL PREVIEWS (Static on Page, Animated Only in Modal Play)
   * ========================================================================== */
  function drawVisualScene(ctx, w, h, kind, t) {
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#131316';
    ctx.fillRect(0, 0, w, h);

    // Muted editorial hairline grid
    ctx.strokeStyle = 'rgba(238, 237, 233, 0.045)';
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
      const lines = 12;
      for (let l = 0; l < lines; l++) {
        const ratio = l / (lines - 1);
        const yBase = h * (0.24 + ratio * 0.52);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const nx = x / w;
          const wave =
            Math.sin(nx * 5.8 + t * 1.05 + l * 0.35) * 16 +
            Math.cos(nx * 2.9 - t * 0.6 + l * 0.2) * 10;
          const y = yBase + wave * Math.sin(nx * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          l === Math.floor(lines / 2)
            ? '#D4FF3F'
            : `rgba(238, 237, 233, ${(0.08 + ratio * 0.18).toFixed(2)})`;
        ctx.lineWidth = l === Math.floor(lines / 2) ? 1.5 : 1;
        ctx.stroke();
      }
      return;
    }

    if (kind === 'graphic-identity') {
      const padX = w * 0.1;
      const padY = h * 0.14;
      const bw = (w - padX * 2) / 4;
      const bh = (h - padY * 2) / 3;

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const x = padX + c * bw;
          const y = padY + r * bh;
          const inset = 6;
          const isAccent = r === 1 && c === 2;

          ctx.strokeStyle = isAccent ? '#D4FF3F' : 'rgba(238, 237, 233, 0.22)';
          ctx.lineWidth = isAccent ? 1.5 : 1;
          ctx.strokeRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);

          if (isAccent) {
            ctx.fillStyle = 'rgba(212, 255, 63, 0.12)';
            ctx.fillRect(x + inset, y + inset, bw - inset * 2, bh - inset * 2);
          }
        }
      }

      ctx.fillStyle = '#EEEDE9';
      ctx.font = `500 ${Math.max(18, Math.floor(Math.min(w, h) * 0.12))}px "Instrument Sans", sans-serif`;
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

      ctx.strokeStyle = 'rgba(238, 237, 233, 0.12)';
      ctx.beginPath();
      ctx.moveTo(marginX, midY);
      ctx.lineTo(w - marginX, midY);
      ctx.stroke();

      const playheadX = marginX + ((t * 0.16 + 0.34) % 1) * spanW;

      for (let i = 0; i < bars; i++) {
        const x = marginX + i * stepX + stepX * 0.5;
        const amp =
          (Math.abs(Math.sin(i * 0.42 + t * 1.4)) * 0.65 +
            Math.abs(Math.cos(i * 0.9 - t * 1.1)) * 0.35) *
          (h * 0.25);
        const nearHead = Math.abs(x - playheadX) < stepX * 2;
        ctx.strokeStyle = nearHead ? '#D4FF3F' : 'rgba(238, 237, 233, 0.28)';
        ctx.lineWidth = nearHead ? 2 : 1.25;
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

      for (let i = 0; i < 11; i++) {
        const r = maxR * (0.2 + (i / 10) * 0.82);
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.08) {
          const wobble =
            Math.sin(a * 4 + t * 0.9 + i * 0.5) * (4 + i * 0.55) +
            Math.cos(a * 7 - t * 0.6) * 2.5;
          const px = cx + Math.cos(a) * (r + wobble);
          const py = cy + Math.sin(a) * (r * 0.74 + wobble * 0.6);
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle =
          i === 8
            ? '#D4FF3F'
            : `rgba(238, 237, 233, ${(0.09 + (i / 11) * 0.22).toFixed(2)})`;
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

      ctx.strokeStyle = 'rgba(238, 237, 233, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(fx, fy, fw, fh);

      ctx.strokeStyle = 'rgba(238, 237, 233, 0.1)';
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

      const px = fx + (fw * 2) / 3;
      const py = fy + fh / 3;
      ctx.strokeStyle = '#D4FF3F';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(238, 237, 233, 0.72)';
      ctx.fillRect(fx + 20, fy + fh * 0.38, fw * 0.34, 8);
      ctx.fillStyle = 'rgba(238, 237, 233, 0.32)';
      ctx.fillRect(fx + 20, fy + fh * 0.38 + 16, fw * 0.24, 6);
      ctx.fillStyle = '#D4FF3F';
      ctx.fillRect(fx + 20, fy + fh * 0.38 + 30, fw * 0.14, 4);
      return;
    }

    if (kind === 'video-film') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      const lw = w * 0.76;
      const lh = h * 0.54;
      ctx.strokeStyle = 'rgba(238, 237, 233, 0.2)';
      ctx.strokeRect(-lw / 2, -lh / 2, lw, lh);

      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.2;
        const inner = Math.min(w, h) * 0.13;
        const outer = Math.min(w, h) * (0.23 + Math.sin(t + i * 0.5) * 0.04);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        ctx.strokeStyle = i % 6 === 0 ? '#D4FF3F' : 'rgba(238, 237, 233, 0.34)';
        ctx.lineWidth = i % 6 === 0 ? 1.5 : 1;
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
          Math.sin(c * 0.34 + t * 0.7) * Math.cos(r * 0.36 - t * 0.5) * Math.PI;
        const len = Math.min(gapX, gapY) * 0.38;
        const isHighlight = Math.abs(Math.sin(angle)) > 0.9;

        ctx.beginPath();
        ctx.moveTo(x - Math.cos(angle) * len, y - Math.sin(angle) * len);
        ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        ctx.strokeStyle = isHighlight ? '#D4FF3F' : 'rgba(238, 237, 233, 0.26)';
        ctx.lineWidth = isHighlight ? 1.5 : 1;
        ctx.stroke();
      }
    }
  }

  let canvasEntries = [];

  function drawAllStaticCanvases() {
    canvasEntries = [];

    const register = (canvas, kind) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resizeAndDraw = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const parent = canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawVisualScene(ctx, rect.width, rect.height, kind, 1.4);
      };

      canvasEntries.push(resizeAndDraw);
      resizeAndDraw();
    };

    register(document.getElementById('showreel-canvas'), 'showreel');
    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      register(canvas, canvas.dataset.visual || 'ai-editorial');
    });
  }

  window.addEventListener('resize', () => canvasEntries.forEach((fn) => fn()));
  window.addEventListener('load', () => canvasEntries.forEach((fn) => fn()));

  /* ==========================================================================
   * 05. CATEGORY FILTER TABS & PROJECT GRID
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
            <span class="filter-tab__count tabular">${count}</span>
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
        renderProjectsGrid();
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

  function renderProjectsGrid() {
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
          : `Showing ${filtered.length} ${catObj ? catObj.label.toLowerCase() : ''} ${suffix}`;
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
          <article class="bento-card ${sizeClass}" data-project-id="${escapeAttr(project.id)}">
            <button
              type="button"
              class="bento-card__media-trigger"
              data-open-project="${escapeAttr(project.id)}"
              aria-label="Read case study for ${escapeAttr(project.title)}"
            >
              <div class="bento-card__media">${mediaInner}</div>
            </button>

            <div class="bento-card__header">
              <div class="bento-card__meta-row">
                <span class="meta-text">${escapeHtml(project.categoryLabel)}</span>
                <span class="meta-text tabular">${escapeHtml(project.year)}</span>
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
                <span>View case study</span>
                ${ICON_ARROW_UP_RIGHT}
              </button>
            </footer>
          </article>
        `;
      })
      .join('');

    drawAllStaticCanvases();
  }

  /* ==========================================================================
   * 06. SERVICES ACCORDION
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
   * 07. ACCESSIBLE MODALS (Showreel Lightbox & Case Study Inspector)
   * ========================================================================== */
  function initModals() {
    let activeTrigger = null;
    let activeProjectCategory = null;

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
            { kind: 'graphic-identity', label: 'Graphic design & identity' },
            { kind: 'video-reel', label: 'Video production & motion' },
            { kind: 'ai-campaign', label: 'AI-assisted visual design' },
            { kind: 'video-film', label: 'Commercial cuts & titles' },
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
      if (reelPlayToggle) {
        const lbl = reelPlayToggle.querySelector('.btn__label');
        if (lbl) lbl.textContent = reelPlaying ? 'Pause' : 'Play';
      }

      const totalDuration = chapters.length * 4;

      const step = (now) => {
        const dt = Math.min((now - reelLastTs) * 0.001, 0.1);
        reelLastTs = now;
        if (reelPlaying && !document.hidden) {
          reelElapsed = (reelElapsed + dt) % totalDuration;
        }
        const chapterIdx = Math.floor(reelElapsed / 4) % chapters.length;
        const chapter = chapters[chapterIdx];

        drawVisualScene(ctx, w, h, chapter.kind, reelElapsed * 1.1);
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
        const lbl = reelPlayToggle.querySelector('.btn__label');
        if (lbl) lbl.textContent = reelPlaying ? 'Pause' : 'Play';
      });
    }

    // Case study modal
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
          'graphic-design': 'Graphic design',
          'video-production': 'Video production',
          'ai-visuals': 'AI-assisted visual design',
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
   * 08. WORKING CONTACT / PROJECT BRIEF FORM & CLIPBOARD COPY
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
        showError('Enter your name so I know who to reply to');
        document.getElementById('brief-name')?.focus();
        return;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Enter a valid email address');
        document.getElementById('brief-email')?.focus();
        return;
      }

      if (!services.length) {
        showError('Select at least one service scope');
        return;
      }

      if (message.length < 10) {
        showError('Share a short overview of your project (at least 10 characters)');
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
          confirmTitle.textContent = `Thanks, ${name} — your brief has been sent`;
          confirmCopy.textContent = 'I received your inquiry and will reply soon.';
        } catch {
          confirmTitle.textContent = `Thanks, ${name} — your brief is ready to send`;
          confirmCopy.textContent =
            'Direct form delivery was unavailable — use the email button or copy your brief below.';
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        confirmTitle.textContent = `Thanks, ${name} — your brief is formatted`;
        confirmCopy.textContent = `Open your email client pre-filled to ${recipient}, or copy the brief below.`;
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
          if (label) label.textContent = 'Brief copied';
          setTimeout(() => {
            if (label) label.textContent = 'Copy brief';
          }, 2200);
        } catch {
          if (label) label.textContent = 'Select text above';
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
   * INITIALIZE
   * ========================================================================== */
  hydrateProfile();
  initNavigation();
  initHeroTestimonials();
  renderFilterTabs();
  renderProjectsGrid();
  renderAndInitServicesAccordion();
  initModals();
  initContactAndBriefForm();
})();

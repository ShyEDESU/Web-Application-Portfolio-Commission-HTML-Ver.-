/* ==========================================================================
   CJ Multimedia Portfolio — Main Vanilla JS Application
   ========================================================================== */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ARTIST = DATA.ARTIST_PROFILE;
  const DISCIPLINES = DATA.DISCIPLINES;
  const PROJECTS = DATA.PROJECTS;
  const sfx = window.studioSfx;

  const SVG_ICONS = {
    mail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    volOn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>',
    volOff: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    layers: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    'arrow-down-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7 10 10"/><path d="M17 7v10H7"/></svg>',
    'arrow-up-right': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    'arrow-up': '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    'chevron-left': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    'chevron-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    'check-circle': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    send: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>',
    zoomIn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    zoomOut: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  };

  function getSocialIconSvg(platform, size) {
    const s = size || 18;
    if (platform === 'instagram') {
      return (
        '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>' +
        '<circle cx="12" cy="12" r="4.25"/>' +
        '<circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/>' +
        '</svg>'
      );
    }
    if (platform === 'tiktok') {
      return (
        '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M14 3.5v10.75a3.75 3.75 0 1 1-3.25-3.71"/>' +
        '<path d="M14 3.5c.6 2.8 2.45 4.65 5.25 5"/>' +
        '</svg>'
      );
    }
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2.25" y="4.75" width="19.5" height="14.5" rx="4.2"/>' +
      '<polygon points="10.25,9.25 15.75,12 10.25,14.75" fill="currentColor" stroke="none"/>' +
      '</svg>'
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Hydrate static icon slots
  document.querySelectorAll('[data-icon]').forEach(function (el) {
    const key = el.getAttribute('data-icon');
    if (key && SVG_ICONS[key]) el.innerHTML = SVG_ICONS[key];
  });

  // =========================================================================
  // Toast Notifications
  // =========================================================================
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  // =========================================================================
  // Scroll Reveal Observer
  // =========================================================================
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealObserver =
    !reducedMotion && typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
        )
      : null;

  function observeReveals(root) {
    const scope = root || document;
    scope.querySelectorAll('.reveal').forEach(function (el) {
      const delay = Number(el.getAttribute('data-delay') || 0);
      if (delay > 0) el.style.transitionDelay = delay + 'ms';
      if (!revealObserver) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // =========================================================================
  // Header Controls (SFX Toggle, Motion Toggle, Mobile Nav)
  // =========================================================================
  let motionEnabled = !reducedMotion;
  let sfxEnabled = true;
  try {
    sfxEnabled = window.localStorage.getItem('cj-ui-sfx') !== 'false';
  } catch (e) {
    // ignore private mode
  }
  if (sfx) sfx.setEnabled(sfxEnabled);

  const heroController = window.initHeroCanvas(
    document.getElementById('hero-canvas'),
    motionEnabled
  );

  const sfxBtn = document.getElementById('sfx-toggle-btn');
  const motionBtn = document.getElementById('motion-toggle-btn');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');

  function syncHeaderButtons() {
    if (sfxBtn) {
      sfxBtn.innerHTML = sfxEnabled ? SVG_ICONS.volOn : SVG_ICONS.volOff;
      sfxBtn.style.color = sfxEnabled ? 'var(--accent-mint)' : 'var(--text-muted)';
      sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
      sfxBtn.setAttribute('title', sfxEnabled ? 'Mute UI click sounds' : 'Enable UI click sounds');
    }
    if (motionBtn) {
      motionBtn.innerHTML = SVG_ICONS.sparkles;
      motionBtn.style.color = motionEnabled ? 'var(--accent-mint)' : 'var(--text-muted)';
      motionBtn.setAttribute('aria-pressed', String(motionEnabled));
      motionBtn.setAttribute(
        'title',
        motionEnabled ? 'Pause ambient canvas motion' : 'Enable ambient canvas motion'
      );
    }
    if (mobileMenuBtn && mobileNavPanel) {
      const isOpen = !mobileNavPanel.hidden;
      mobileMenuBtn.innerHTML = isOpen ? SVG_ICONS.close : SVG_ICONS.menu;
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }
  }

  if (sfxBtn) {
    sfxBtn.addEventListener('click', function () {
      sfxEnabled = !sfxEnabled;
      if (sfx) {
        sfx.setEnabled(sfxEnabled);
        if (sfxEnabled) sfx.playOpen();
      }
      try {
        window.localStorage.setItem('cj-ui-sfx', String(sfxEnabled));
      } catch (e) {}
      syncHeaderButtons();
      showToast(sfxEnabled ? 'UI click sounds enabled' : 'UI click sounds muted');
    });
  }

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionEnabled = !motionEnabled;
      heroController.setMotionEnabled(motionEnabled);
      syncHeaderButtons();
      showToast(motionEnabled ? 'Ambient backdrop motion enabled' : 'Ambient backdrop motion paused');
    });
  }

  if (mobileMenuBtn && mobileNavPanel) {
    mobileMenuBtn.addEventListener('click', function () {
      mobileNavPanel.hidden = !mobileNavPanel.hidden;
      syncHeaderButtons();
    });
    mobileNavPanel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNavPanel.hidden = true;
        syncHeaderButtons();
      });
    });
  }

  syncHeaderButtons();

  // Global tactile click SFX
  window.addEventListener(
    'pointerdown',
    function (e) {
      if (e.button !== 0 || !sfx) return;
      const target = e.target;
      if (!target || !target.closest) return;
      if (target.closest('[data-sfx-toggle="true"]')) return;
      if (target.closest('.studio-video-element')) return;
      const isInteractive = Boolean(
        target.closest('button, a, input, textarea, select, [role="tab"], [role="button"]')
      );
      sfx.playClick(isInteractive);
    },
    { passive: true }
  );

  // =========================================================================
  // Hydrate Profile, About & Footer
  // =========================================================================
  document.getElementById('hero-availability').textContent = ARTIST.availability;
  document.getElementById('hero-tagline').textContent = ARTIST.tagline;
  document.getElementById('about-artist-name').textContent = ARTIST.name;
  document.getElementById('about-artist-meta').textContent =
    ARTIST.title + ' · ' + ARTIST.location;

  const aboutBioEl = document.getElementById('about-bio');
  aboutBioEl.innerHTML = ARTIST.bio
    .map(function (p, i) {
      return '<div class="reveal" data-delay="' + (80 + i * 90) + '"><p>' + escapeHtml(p) + '</p></div>';
    })
    .join('');

  document.getElementById('about-toolkit').innerHTML = ARTIST.toolkit
    .map(function (tool) {
      return '<span class="toolkit-chip">' + escapeHtml(tool) + '</span>';
    })
    .join('');

  document.getElementById('capabilities-grid').innerHTML = ARTIST.capabilities
    .map(function (cap, idx) {
      return (
        '<div class="reveal" data-delay="' + idx * 70 + '">' +
        '  <article class="capability-card">' +
        '    <div class="capability-card-top">' +
        '      <span class="capability-index">0' + (idx + 1) + '</span>' +
        '      <span class="capability-tool">' + escapeHtml(cap.software) + '</span>' +
        '    </div>' +
        '    <h3>' + escapeHtml(cap.title) + '</h3>' +
        '    <p>' + escapeHtml(cap.detail) + '</p>' +
        '  </article>' +
        '</div>'
      );
    })
    .join('');

  document.getElementById('about-socials-grid').innerHTML = ARTIST.socials
    .map(function (s) {
      return (
        '<a href="' + escapeHtml(s.href) + '" target="_blank" rel="noreferrer noopener" class="social-link-card" data-tone="' + escapeHtml(s.tone) + '">' +
        '  <div class="social-link-main">' +
        '    <span class="social-icon-badge">' + getSocialIconSvg(s.platform, 18) + '</span>' +
        '    <div style="min-width: 0">' +
        '      <div class="social-link-title">' + escapeHtml(s.label) + '</div>' +
        '      <div class="social-link-meta">' + escapeHtml(s.handle + ' · ' + s.note) + '</div>' +
        '    </div>' +
        '  </div>' +
        '  <span class="social-link-arrow">' + SVG_ICONS['arrow-up-right'] + '</span>' +
        '</a>'
      );
    })
    .join('');

  // Footer
  document.getElementById('footer-brand-name').textContent = ARTIST.name;
  document.getElementById('footer-brand-role').textContent = ARTIST.title;
  document.getElementById('footer-availability-text').textContent = ARTIST.availability;
  document.getElementById('footer-copyright').textContent =
    '© ' + new Date().getFullYear() + ' ' + ARTIST.name + ' — Motion Graphics, VFX, 3D Animation & Artworks.';

  if (ARTIST.email && ARTIST.email.trim()) {
    const emailLi = document.createElement('li');
    emailLi.innerHTML =
      '<a href="mailto:' + escapeHtml(ARTIST.email) + '" class="footer-nav-link footer-email-link">' +
      SVG_ICONS.mail +
      '<span>' + escapeHtml(ARTIST.email) + '</span></a>';
    document.getElementById('footer-nav-list').appendChild(emailLi);
  }

  document.getElementById('footer-social-list').innerHTML = ARTIST.socials
    .map(function (s) {
      return (
        '<a href="' + escapeHtml(s.href) + '" target="_blank" rel="noreferrer noopener" class="footer-social-item" data-tone="' + escapeHtml(s.tone) + '">' +
        '  <span class="footer-social-icon">' + getSocialIconSvg(s.platform, 15) + '</span>' +
        '  <span class="footer-social-text">' +
        '    <span class="footer-social-label">' + escapeHtml(s.label) + '</span>' +
        '    <span class="footer-social-note">' + escapeHtml(s.handle + ' · ' + s.note) + '</span>' +
        '  </span>' +
        '  <span class="footer-social-arrow">' + SVG_ICONS['arrow-up-right'] + '</span>' +
        '</a>'
      );
    })
    .join('');

  // =========================================================================
  // Work Archive & Offscreen Video Timestamp Thumbnails
  // =========================================================================
  const DISCIPLINE_LABELS = {
    interactive: 'Interactive',
    audio: 'Audio',
    motion: 'Motion',
    visual: 'Visual',
  };

  let activeDiscipline = 'all';
  let searchQuery = '';

  const controlsWrap = document.getElementById('archive-controls-wrap');
  const filterPillsEl = document.getElementById('filter-pills');
  const searchInput = document.getElementById('work-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchKbdHint = document.getElementById('search-kbd-hint');
  const workGrid = document.getElementById('work-grid');
  const workEmptyState = document.getElementById('work-empty-state');

  if (searchClearBtn) searchClearBtn.innerHTML = SVG_ICONS.close;

  function captureVideoThumbnail(slotEl, videoUrl, timeSec, title) {
    const safeTime = Math.max(0.1, Number(timeSec) || 6);
    const probe = document.createElement('video');
    probe.muted = true;
    probe.playsInline = true;
    probe.preload = 'auto';
    probe.src = encodeURI(videoUrl);

    function cleanup() {
      probe.onloadedmetadata = null;
      probe.onseeked = null;
      probe.onerror = null;
      probe.removeAttribute('src');
      probe.load();
    }

    probe.onloadedmetadata = function () {
      const dur = Number.isFinite(probe.duration) && probe.duration > 0 ? probe.duration : safeTime + 1;
      probe.currentTime = Math.min(safeTime, Math.max(0.1, dur - 0.3));
    };

    probe.onseeked = function () {
      try {
        const w = probe.videoWidth || 1280;
        const h = probe.videoHeight || 720;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(probe, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          const img = document.createElement('img');
          img.src = dataUrl;
          img.alt = title + ' video frame preview';
          img.className = 'card-preview-media ready';
          img.draggable = false;
          slotEl.innerHTML = '';
          slotEl.appendChild(img);
        }
      } catch (err) {
        // Fallback for strict file:// double-click contexts
        const v = document.createElement('video');
        v.src = encodeURI(videoUrl) + '#t=' + safeTime;
        v.preload = 'metadata';
        v.muted = true;
        v.playsInline = true;
        v.disablePictureInPicture = true;
        v.className = 'card-preview-media ready';
        slotEl.innerHTML = '';
        slotEl.appendChild(v);
      } finally {
        cleanup();
      }
    };

    probe.onerror = cleanup;
  }

  function renderFilters() {
    if (PROJECTS.length <= 1) {
      controlsWrap.hidden = true;
      return;
    }
    controlsWrap.hidden = false;

    const counts = { all: PROJECTS.length, interactive: 0, audio: 0, motion: 0, visual: 0 };
    PROJECTS.forEach(function (p) {
      if (counts[p.discipline] !== undefined) counts[p.discipline] += 1;
    });

    filterPillsEl.innerHTML = DISCIPLINES.filter(function (d) {
      return d.id === 'all' || counts[d.id] > 0;
    })
      .map(function (d) {
        const active = d.id === activeDiscipline;
        return (
          '<button type="button" role="tab" aria-selected="' + active + '" class="filter-pill ' + (active ? 'active' : '') + '" data-disc="' + d.id + '">' +
          '<span>' + escapeHtml(d.label) + '</span>' +
          '<span class="filter-count">' + counts[d.id] + '</span>' +
          '</button>'
        );
      })
      .join('');

    filterPillsEl.querySelectorAll('.filter-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeDiscipline = btn.getAttribute('data-disc');
        renderFilters();
        renderWorks();
      });
    });
  }

  function renderWorks() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter(function (p) {
      if (activeDiscipline !== 'all' && p.discipline !== activeDiscipline) return false;
      if (!q) return true;
      const haystack = [p.title, p.subtitle, p.discipline, p.client]
        .concat(p.tags || [], p.tools || [])
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      workGrid.innerHTML = '';
      workEmptyState.hidden = false;
      workEmptyState.innerHTML =
        '<p>No works matched <strong>“' + escapeHtml(searchQuery) + '”</strong> in this category.</p>' +
        '<button type="button" id="reset-filters-btn" class="btn btn-secondary btn-sm">Reset Filters</button>';
      document.getElementById('reset-filters-btn').addEventListener('click', function () {
        activeDiscipline = 'all';
        searchQuery = '';
        searchInput.value = '';
        searchClearBtn.style.display = 'none';
        searchKbdHint.style.display = 'inline-block';
        renderFilters();
        renderWorks();
      });
      return;
    }

    workEmptyState.hidden = true;
    const isSingle = filtered.length === 1;
    workGrid.className = 'work-grid' + (isSingle ? ' single-item' : '');

    workGrid.innerHTML = filtered
      .map(function (project, idx) {
        const discLabel = DISCIPLINE_LABELS[project.discipline] || project.discipline;
        const discIcon = project.discipline === 'visual' ? SVG_ICONS.layers : SVG_ICONS.play;
        const tagsHtml = (project.tags || [])
          .slice(0, isSingle ? 4 : 3)
          .map(function (t) {
            return '<span class="tag-chip">' + escapeHtml(t) + '</span>';
          })
          .join('');

        let mediaHtml = '<div class="card-preview-placeholder" aria-hidden="true"></div>';
        if (project.thumbnailUrl) {
          mediaHtml =
            '<img src="' + encodeURI(project.thumbnailUrl) + '" alt="' + escapeHtml(project.title) + '" class="card-preview-media ready" />';
        } else if (project.frames && project.frames[0] && project.frames[0].imageUrl) {
          mediaHtml =
            '<img src="' + encodeURI(project.frames[0].imageUrl) + '" alt="' + escapeHtml(project.frames[0].title) + '" class="card-preview-media ready" />';
        }

        return (
          '<div class="reveal" data-delay="' + Math.min(idx * 55, 220) + '">' +
          '  <button type="button" class="project-card ' + (isSingle ? 'featured-single' : '') + '" data-slug="' + escapeHtml(project.slug) + '" aria-label="Open ' + escapeHtml(project.title) + '">' +
          '    <div class="card-preview">' +
          '      <div class="js-preview-slot" style="width:100%;height:100%">' + mediaHtml + '</div>' +
          '      <div class="card-badge-row">' +
          '        <span class="card-chip">' + discIcon + '<span>' + escapeHtml(discLabel) + '</span></span>' +
          '        <span class="card-chip">' + escapeHtml(project.year) + '</span>' +
          '      </div>' +
          '      <span class="card-open-hint"><span>' + (project.videoUrl ? 'Play Video' : 'Inspect') + '</span>' + SVG_ICONS['arrow-up-right'] + '</span>' +
          '    </div>' +
          '    <div class="card-body">' +
          '      <div class="card-title-row">' +
          '        <h3 class="card-title">' + escapeHtml(project.title) + '</h3>' +
          '        <span class="card-index">#' + escapeHtml(project.id) + '</span>' +
          '      </div>' +
          '      <p class="card-subtitle">' + escapeHtml(project.subtitle) + '</p>' +
          (isSingle ? '<p class="card-featured-desc">' + escapeHtml(project.description) + '</p>' : '') +
          '      <div class="card-tags">' + tagsHtml + '</div>' +
          '    </div>' +
          '  </button>' +
          '</div>'
        );
      })
      .join('');

    workGrid.querySelectorAll('.project-card').forEach(function (card) {
      const slug = card.getAttribute('data-slug');
      const project = PROJECTS.find(function (p) {
        return p.slug === slug;
      });
      if (!project) return;
      if (!project.thumbnailUrl && project.videoUrl) {
        const slot = card.querySelector('.js-preview-slot');
        if (slot) captureVideoThumbnail(slot, project.videoUrl, project.thumbnailTimeSec, project.title);
      }
      card.addEventListener('click', function () {
        openProject(project);
      });
    });

    observeReveals(workGrid);
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      searchClearBtn.style.display = searchQuery ? 'inline-flex' : 'none';
      searchKbdHint.style.display = searchQuery ? 'none' : 'inline-block';
      renderWorks();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', function () {
      searchQuery = '';
      searchInput.value = '';
      searchClearBtn.style.display = 'none';
      searchKbdHint.style.display = 'inline-block';
      renderWorks();
    });
  }

  // =========================================================================
  // Studio Modal (Video Player + Visual Plate Zoom/Pan Inspector)
  // =========================================================================
  const modalBackdrop = document.getElementById('media-modal-backdrop');
  const modalStageArea = document.getElementById('modal-stage-area');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  modalPrevBtn.innerHTML = SVG_ICONS['chevron-left'];
  modalNextBtn.innerHTML = SVG_ICONS['chevron-right'];
  modalCloseBtn.innerHTML = SVG_ICONS.close;

  if (PROJECTS.length <= 1) {
    modalPrevBtn.hidden = true;
    modalNextBtn.hidden = true;
  }

  let selectedProject = null;
  let activePlayerCleanup = null;

  function mountVisualInspector(container, frames) {
    let idx = 0;
    let zoomed = false;
    let offset = { x: 0, y: 0 };
    let dragging = false;
    let dragStart = { x: 0, y: 0 };

    function render() {
      const curr = frames[idx] || frames[0];
      if (!curr) return;
      const tabsHtml = frames
        .map(function (f, i) {
          return (
            '<button type="button" role="tab" aria-selected="' + (i === idx) + '" class="plate-tab ' + (i === idx ? 'active' : '') + '" data-idx="' + i + '">Plate 0' + (i + 1) + '</button>'
          );
        })
        .join('');

      const imgHtml = curr.imageUrl
        ? '<img src="' + encodeURI(curr.imageUrl) + '" alt="' + escapeHtml(curr.title) + '" style="max-width:100%;max-height:100%;object-fit:contain" draggable="false" />'
        : '<div class="card-preview-placeholder" style="width:100%;height:100%"></div>';

      container.innerHTML =
        '<div class="visual-inspector">' +
        '  <div class="visual-viewport ' + (zoomed ? 'zoomed' : '') + '">' +
        '    <div class="visual-plate-holder" style="transform:' + (zoomed ? 'translate(' + offset.x + 'px,' + offset.y + 'px) scale(1.75)' : 'translate(0,0) scale(1)') + '">' +
        imgHtml +
        '    </div>' +
        '  </div>' +
        '  <div class="visual-toolbar">' +
        '    <div class="plate-tabs" role="tablist">' + tabsHtml + '</div>' +
        '    <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap">' +
        '      <span class="tag-chip">' + escapeHtml(curr.specs || '') + '</span>' +
        '      <button type="button" class="btn btn-secondary btn-sm js-zoom-btn">' +
        (zoomed ? SVG_ICONS.zoomOut : SVG_ICONS.zoomIn) +
        '<span>' + (zoomed ? 'Reset 1.0x' : 'Inspect 1.75x') + '</span>' +
        '      </button>' +
        '    </div>' +
        '  </div>' +
        '  <div style="padding:0.65rem 1.25rem;border-top:1px solid var(--border-subtle);font-size:0.84rem;color:var(--text-secondary);background:#0b0d12">' +
        '    <strong style="color:var(--text-primary)">' + escapeHtml(curr.title) + ':</strong> ' + escapeHtml(curr.caption || '') +
        '  </div>' +
        '</div>';

      const viewport = container.querySelector('.visual-viewport');
      const holder = container.querySelector('.visual-plate-holder');
      container.querySelectorAll('.plate-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          idx = Number(tab.getAttribute('data-idx'));
          zoomed = false;
          offset = { x: 0, y: 0 };
          render();
        });
      });

      container.querySelector('.js-zoom-btn').addEventListener('click', function () {
        zoomed = !zoomed;
        if (!zoomed) offset = { x: 0, y: 0 };
        render();
      });

      viewport.addEventListener('pointerdown', function (e) {
        if (!zoomed) return;
        dragging = true;
        dragStart = { x: e.clientX - offset.x, y: e.clientY - offset.y };
      });
      viewport.addEventListener('pointermove', function (e) {
        if (!dragging || !zoomed) return;
        offset = {
          x: Math.max(-180, Math.min(180, e.clientX - dragStart.x)),
          y: Math.max(-130, Math.min(130, e.clientY - dragStart.y)),
        };
        holder.style.transform = 'translate(' + offset.x + 'px,' + offset.y + 'px) scale(1.75)';
      });
      viewport.addEventListener('pointerup', function () {
        dragging = false;
      });
      viewport.addEventListener('pointerleave', function () {
        dragging = false;
      });
    }

    render();
  }

  function openProject(project, skipSound) {
    if (!project) return;
    if (!skipSound && sfx) sfx.playOpen();
    selectedProject = project;
    if (window.location.hash !== '#work/' + project.slug) {
      window.history.replaceState(null, '', '#work/' + project.slug);
    }

    document.getElementById('modal-id-chip').textContent = '#' + project.id;
    document.getElementById('modal-discipline-chip').textContent = project.discipline.toUpperCase();
    document.getElementById('modal-format-label').textContent = project.durationOrFormat || '';
    document.getElementById('modal-project-title').textContent = project.title;
    document.getElementById('modal-project-subtitle').textContent = project.subtitle;
    document.getElementById('modal-project-description').textContent = project.description;
    document.getElementById('modal-project-notes').innerHTML =
      '<strong style="color:var(--text-secondary)">Studio Notes:</strong> ' +
      escapeHtml(project.processNotes || '');

    document.getElementById('modal-tags').innerHTML = (project.tags || [])
      .map(function (t) {
        return '<span class="tag-chip">' + escapeHtml(t) + '</span>';
      })
      .join('');

    document.getElementById('modal-spec-role').textContent = project.role;
    document.getElementById('modal-spec-client').textContent = project.client;
    document.getElementById('modal-spec-year').textContent = project.year;
    document.getElementById('modal-spec-tools').textContent = (project.tools || []).join(' · ');

    if (activePlayerCleanup) {
      activePlayerCleanup.destroy();
      activePlayerCleanup = null;
    }
    modalStageArea.innerHTML = '';

    if (project.videoUrl) {
      activePlayerCleanup = window.mountVideoPlayer(modalStageArea, project.videoUrl, project.title);
    } else if (project.frames && project.frames.length) {
      mountVisualInspector(modalStageArea, project.frames);
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    if (!selectedProject) return;
    if (sfx) sfx.playClose();
    selectedProject = null;
    if (activePlayerCleanup) {
      activePlayerCleanup.destroy();
      activePlayerCleanup = null;
    }
    modalStageArea.innerHTML = '';
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (window.location.hash.indexOf('#work/') === 0) {
      window.history.replaceState(null, '', '#work');
    }
  }

  modalBackdrop.addEventListener('click', function (e) {
    if (e.target === modalBackdrop) closeProject();
  });
  modalCloseBtn.addEventListener('click', closeProject);

  modalPrevBtn.addEventListener('click', function () {
    if (!selectedProject || PROJECTS.length <= 1) return;
    const i = PROJECTS.findIndex(function (p) {
      return p.slug === selectedProject.slug;
    });
    openProject(PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], true);
  });

  modalNextBtn.addEventListener('click', function () {
    if (!selectedProject || PROJECTS.length <= 1) return;
    const i = PROJECTS.findIndex(function (p) {
      return p.slug === selectedProject.slug;
    });
    openProject(PROJECTS[(i + 1) % PROJECTS.length], true);
  });

  // =========================================================================
  // Animated Contact / Commission Drawer (DM-First + Optional Email)
  // =========================================================================
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerEmailBox = document.getElementById('drawer-email-box');
  const drawerEmailText = document.getElementById('drawer-email-text');
  const drawerCopyEmailBtn = document.getElementById('drawer-copy-email-btn');
  const drawerChannelsLabel = document.getElementById('drawer-channels-label');
  const drawerSocialChips = document.getElementById('drawer-social-chips');
  const drawerBody = document.getElementById('drawer-body');

  drawerCloseBtn.innerHTML = SVG_ICONS.close;

  const hasEmail = Boolean(ARTIST.email && ARTIST.email.trim());
  const instagramChannels = ARTIST.socials.filter(function (s) {
    return s.platform === 'instagram';
  });

  if (hasEmail) {
    drawerEmailBox.hidden = false;
    drawerEmailText.textContent = ARTIST.email;
    drawerCopyEmailBtn.innerHTML = SVG_ICONS.copy + '<span>Copy</span>';
    drawerChannelsLabel.textContent = 'Social Channels';
    drawerCopyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(ARTIST.email)
          .then(function () {
            drawerCopyEmailBtn.innerHTML = SVG_ICONS.check + '<span>Copied</span>';
            showToast('Copied ' + ARTIST.email + ' to clipboard');
            window.setTimeout(function () {
              drawerCopyEmailBtn.innerHTML = SVG_ICONS.copy + '<span>Copy</span>';
            }, 2000);
          })
          .catch(function () {
            showToast('Email: ' + ARTIST.email);
          });
      }
    });
  }

  drawerSocialChips.innerHTML = ARTIST.socials
    .map(function (s) {
      return (
        '<a href="' + escapeHtml(s.href) + '" target="_blank" rel="noreferrer noopener" class="choice-chip social-chip" title="' + escapeHtml(s.label + ' (' + s.note + ')') + '">' +
        getSocialIconSvg(s.platform, 13) +
        '<span>' + escapeHtml(s.label) + '</span>' +
        SVG_ICONS['arrow-up-right'] +
        '</a>'
      );
    })
    .join('');

  const SCOPES = [
    'Motion Graphics & VFX',
    'Video Editing & Cuts',
    '3D Animation (Blender)',
    'Digital Artwork & Cover Art',
  ];
  const TIMELINES = ['2–4 Weeks', '1–2 Months', 'Ongoing / Flexible'];

  const inquiryState = {
    name: '',
    contactHandle: '',
    selectedScopes: ['Motion Graphics & VFX'],
    timeline: TIMELINES[0],
    brief: '',
    error: '',
    submitted: false,
    copiedBrief: false,
  };

  function buildFormattedBrief() {
    return [
      'Project Inquiry for ' + ARTIST.name,
      'From: ' + inquiryState.name.trim() + ' (' + inquiryState.contactHandle.trim() + ')',
      'Scope: ' + (inquiryState.selectedScopes.join(', ') || 'General Multimedia'),
      'Timeline: ' + inquiryState.timeline,
      '',
      'Brief:',
      inquiryState.brief.trim(),
    ].join('\n');
  }

  function renderDrawerBody() {
    if (inquiryState.submitted) {
      const formatted = buildFormattedBrief();
      const mailtoHref = hasEmail
        ? 'mailto:' +
          ARTIST.email +
          '?subject=' +
          encodeURIComponent('Project Inquiry — ' + (inquiryState.name.trim() || 'New Client')) +
          '&body=' +
          encodeURIComponent(formatted)
        : '';

      const igButtonsHtml = instagramChannels
        .map(function (ig) {
          return (
            '<a href="' + escapeHtml(ig.href) + '" target="_blank" rel="noreferrer noopener" class="btn btn-primary btn-sm">' +
            getSocialIconSvg('instagram', 14) +
            '<span>DM ' + escapeHtml(ig.handle) + '</span>' +
            SVG_ICONS['arrow-up-right'] +
            '</a>'
          );
        })
        .join('');

      const emailBtnHtml = hasEmail
        ? '<a href="' + escapeHtml(mailtoHref) + '" class="btn btn-secondary btn-sm">' + SVG_ICONS.mail + '<span>Open Email App</span></a>'
        : '';

      drawerBody.innerHTML =
        '<div class="inquiry-success-card">' +
        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem">' +
        '    <h3 style="color:var(--accent-mint)">' + (inquiryState.copiedBrief ? 'Brief Copied for DM' : 'Brief Ready to Send') + '</h3>' +
        '    <span class="tag-chip">' + escapeHtml(inquiryState.timeline) + '</span>' +
        '  </div>' +
        '  <p style="font-size:0.88rem;color:var(--text-secondary)">Your brief is formatted and copied. Open one of CJ\'s Instagram accounts below and paste it directly in DM:</p>' +
        '  <pre class="inquiry-preview-box">' + escapeHtml(formatted) + '</pre>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:0.55rem">' +
        igButtonsHtml +
        emailBtnHtml +
        '    <button type="button" id="drawer-copy-brief-btn" class="btn btn-secondary btn-sm">' +
        (inquiryState.copiedBrief ? SVG_ICONS.check : SVG_ICONS.copy) +
        '<span>' + (inquiryState.copiedBrief ? 'Copied' : 'Copy Brief') + '</span>' +
        '    </button>' +
        '  </div>' +
        '  <button type="button" id="drawer-edit-brief-btn" class="btn btn-ghost btn-sm" style="align-self:flex-start;margin-top:0.25rem">Edit Inquiry Details</button>' +
        '</div>';

      document.getElementById('drawer-copy-brief-btn').addEventListener('click', function () {
        if (!navigator.clipboard) {
          showToast('Select and copy the brief text manually.');
          return;
        }
        navigator.clipboard
          .writeText(formatted)
          .then(function () {
            inquiryState.copiedBrief = true;
            renderDrawerBody();
            showToast('Formatted brief copied — ready to paste into DM');
          })
          .catch(function () {
            showToast('Select and copy the brief text manually.');
          });
      });

      document.getElementById('drawer-edit-brief-btn').addEventListener('click', function () {
        inquiryState.submitted = false;
        inquiryState.copiedBrief = false;
        renderDrawerBody();
      });
      return;
    }

    const scopesHtml = SCOPES.map(function (sc) {
      const sel = inquiryState.selectedScopes.indexOf(sc) !== -1;
      return (
        '<button type="button" aria-pressed="' + sel + '" class="choice-chip js-scope-chip ' + (sel ? 'selected' : '') + '" data-scope="' + escapeHtml(sc) + '">' +
        (sel ? SVG_ICONS.check : '') +
        '<span>' + escapeHtml(sc) + '</span></button>'
      );
    }).join('');

    const timelinesHtml = TIMELINES.map(function (tm) {
      const sel = inquiryState.timeline === tm;
      return (
        '<button type="button" aria-pressed="' + sel + '" class="choice-chip js-timeline-chip ' + (sel ? 'selected' : '') + '" data-timeline="' + escapeHtml(tm) + '">' +
        (sel ? SVG_ICONS.check : '') +
        '<span>' + escapeHtml(tm) + '</span></button>'
      );
    }).join('');

    drawerBody.innerHTML =
      '<form id="contact-form" style="display:flex;flex-direction:column;gap:1.05rem" novalidate>' +
      '  <div class="form-field"><span class="form-label">Medium / Scope</span><div class="chip-select-group">' + scopesHtml + '</div></div>' +
      '  <div class="form-field"><span class="form-label">Estimated Timeline</span><div class="chip-select-group">' + timelinesHtml + '</div></div>' +
      '  <div class="form-field"><label for="contact-name" class="form-label">Name / Studio</label>' +
      '    <input id="contact-name" type="text" class="form-input" placeholder="Alex Rivera" value="' + escapeHtml(inquiryState.name) + '" /></div>' +
      '  <div class="form-field"><label for="contact-handle" class="form-label">Your @Handle or Email</label>' +
      '    <input id="contact-handle" type="text" class="form-input" placeholder="@alex.edits or alex@studio.com" value="' + escapeHtml(inquiryState.contactHandle) + '" /></div>' +
      '  <div class="form-field"><label for="contact-brief" class="form-label">Project Brief</label>' +
      '    <textarea id="contact-brief" rows="4" class="form-textarea" placeholder="Tell me about the concept, video/artwork style, and references...">' + escapeHtml(inquiryState.brief) + '</textarea></div>' +
      (inquiryState.error ? '<p class="form-error" role="alert">' + escapeHtml(inquiryState.error) + '</p>' : '') +
      '  <button type="submit" class="btn btn-primary" style="margin-top:0.25rem">' + SVG_ICONS.send + '<span>Copy Brief &amp; Open DM</span></button>' +
      '</form>';

    drawerBody.querySelectorAll('.js-scope-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-scope');
        const idx = inquiryState.selectedScopes.indexOf(val);
        if (idx !== -1) inquiryState.selectedScopes.splice(idx, 1);
        else inquiryState.selectedScopes.push(val);
        renderDrawerBody();
      });
    });

    drawerBody.querySelectorAll('.js-timeline-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inquiryState.timeline = btn.getAttribute('data-timeline');
        renderDrawerBody();
      });
    });

    const nameInput = document.getElementById('contact-name');
    const handleInput = document.getElementById('contact-handle');
    const briefInput = document.getElementById('contact-brief');

    nameInput.addEventListener('input', function () {
      inquiryState.name = nameInput.value;
    });
    handleInput.addEventListener('input', function () {
      inquiryState.contactHandle = handleInput.value;
    });
    briefInput.addEventListener('input', function () {
      inquiryState.brief = briefInput.value;
    });

    document.getElementById('contact-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!inquiryState.name.trim()) {
        inquiryState.error = 'Please enter your name or studio.';
        renderDrawerBody();
        return;
      }
      if (!inquiryState.contactHandle.trim()) {
        inquiryState.error = 'Please enter your Instagram @handle or email so CJ can reply.';
        renderDrawerBody();
        return;
      }
      if (!inquiryState.brief.trim()) {
        inquiryState.error = 'Please include a short description of your project.';
        renderDrawerBody();
        return;
      }
      inquiryState.error = '';
      inquiryState.submitted = true;
      const formatted = buildFormattedBrief();
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(formatted)
          .then(function () {
            inquiryState.copiedBrief = true;
            renderDrawerBody();
            showToast('Brief copied! Pick an Instagram channel below to paste & DM.');
          })
          .catch(function () {
            renderDrawerBody();
            showToast('Brief ready — send via Instagram DM.');
          });
      } else {
        renderDrawerBody();
        showToast('Brief ready — send via Instagram DM.');
      }
    });
  }

  function openDrawer() {
    if (sfx) sfx.playOpen();
    if (mobileNavPanel && !mobileNavPanel.hidden) {
      mobileNavPanel.hidden = true;
      syncHeaderButtons();
    }
    drawerBackdrop.classList.add('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawerBackdrop.classList.contains('is-open')) return;
    if (sfx) sfx.playClose();
    drawerBackdrop.classList.remove('is-open');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    if (!selectedProject) document.body.style.overflow = '';
  }

  drawerBackdrop.addEventListener('click', function (e) {
    if (e.target === drawerBackdrop) closeDrawer();
  });
  drawerCloseBtn.addEventListener('click', closeDrawer);

  document.getElementById('header-inquire-btn').addEventListener('click', openDrawer);
  document.getElementById('hero-contact-btn').addEventListener('click', openDrawer);
  document.getElementById('banner-contact-btn').addEventListener('click', openDrawer);
  document.getElementById('footer-contact-btn').addEventListener('click', openDrawer);

  document.getElementById('hero-watch-btn').addEventListener('click', function () {
    const featured =
      PROJECTS.find(function (p) {
        return p.featured;
      }) || PROJECTS[0];
    if (featured) openProject(featured);
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', function (e) {
    const target = e.target;
    const isInput =
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    if (e.key === '/' && !isInput && searchInput && !controlsWrap.hidden) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape') {
      if (drawerBackdrop.classList.contains('is-open')) closeDrawer();
      else if (selectedProject) closeProject();
    } else if (selectedProject && PROJECTS.length > 1 && !isInput) {
      if (e.key === 'ArrowLeft') modalPrevBtn.click();
      else if (e.key === 'ArrowRight') modalNextBtn.click();
    }
  });

  // Hash deep-linking
  function checkHash() {
    const h = window.location.hash;
    if (h.indexOf('#work/') === 0) {
      const slug = h.slice('#work/'.length);
      const match = PROJECTS.find(function (p) {
        return p.slug === slug;
      });
      if (match) openProject(match, true);
    } else if (selectedProject) {
      closeProject();
    }
  }
  window.addEventListener('hashchange', checkHash);

  // Initial render
  renderFilters();
  renderWorks();
  renderDrawerBody();
  observeReveals(document);
  checkHash();
})();

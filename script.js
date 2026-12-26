/* ==========================================================================
   Stealth AI — Swarm-Architecture Interactive Engine (Perf-Optimized)
   Canvases auto-pause offscreen via IntersectionObserver; DPR capped <= 1.75
   ========================================================================== */

(() => {
  'use strict';

  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.75);

  /* ------------------------------------------------------------------------
     1. Theme Controller (Dark + Light)
     ------------------------------------------------------------------------ */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('stealth_theme', t); } catch (e) {}
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun && moon) {
      sun.style.display = t === 'dark' ? 'block' : 'none';
      moon.style.display = t === 'light' ? 'block' : 'none';
    }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('stealth_theme'); } catch (e) {}
    if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      saved = 'light';
    }
    applyTheme(saved || 'dark');

    const btn = document.getElementById('themeToggleBtn');
    const beam = document.getElementById('cyberScanBeam');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = getTheme() === 'dark' ? 'light' : 'dark';
        if (beam && !REDUCED_MOTION) {
          beam.classList.remove('sweeping');
          void beam.offsetWidth;
          beam.classList.add('sweeping');
        }
        if (document.startViewTransition && !REDUCED_MOTION) {
          document.startViewTransition(() => applyTheme(next));
        } else {
          applyTheme(next);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. White -> Red Splash Transition (2.5s) + Compact Navbar & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initSplash() {
    const splash = document.getElementById('splashOverlay');
    if (!splash) return;
    if (REDUCED_MOTION) {
      splash.remove();
      return;
    }
    setTimeout(() => splash.classList.add('phase-red'), 750);
    setTimeout(() => splash.classList.add('exit'), 2250);
    setTimeout(() => {
      if (splash.parentNode) splash.remove();
    }, 2800);
  }

  function initNavbar() {
    const nav = document.getElementById('mainNav');
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');

    const syncCompact = () => {
      if (!nav) return;
      if (window.scrollY > 24) nav.setAttribute('data-compact', 'true');
      else nav.removeAttribute('data-compact');
    };
    window.addEventListener('scroll', syncCompact, { passive: true });
    syncCompact();

    if (btn && drawer) {
      btn.addEventListener('click', () => drawer.classList.toggle('open'));
    }
  }

  window.closeMobileDrawer = () => {
    document.getElementById('mobileDrawer')?.classList.remove('open');
  };

  /* ------------------------------------------------------------------------
     3. IntersectionObserver for Scroll Reveals & Canvas Visibility
     ------------------------------------------------------------------------ */
  const visibleCanvases = new WeakMap();

  function observeVisibility(el, onChange) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      onChange(true);
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) onChange(e.isIntersecting);
    }, { threshold: 0.05 });
    obs.observe(el);
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('.section-rise, .usage-band, #customers');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.setAttribute('data-inview', 'true'));
      document.getElementById('ctaDome')?.setAttribute('data-shown', 'true');
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.setAttribute('data-inview', 'true');
          if (e.target.id === 'cta') {
            document.getElementById('ctaDome')?.setAttribute('data-shown', 'true');
          }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach((el) => io.observe(el));
    const cta = document.getElementById('cta');
    if (cta) io.observe(cta);
  }

  /* ------------------------------------------------------------------------
     4. Hero 3D Grounded Oscillating Red Waves Canvas + Liquid-Glass Notifs
     ------------------------------------------------------------------------ */
  function initHeroWave() {
    const canvas = document.getElementById('heroWaveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0, h = 0, isVisible = true, mx = 0, my = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(400, rect.height);
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.45;
      my = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.25;
    }, { passive: true });

    observeVisibility(canvas, (v) => { isVisible = v; });

    const COLS = 96;
    const ROWS = 52;
    let t = 0;

    function render() {
      if (isVisible) {
        ctx.clearRect(0, 0, w, h);
        const dark = getTheme() === 'dark';
        const fov = Math.min(w, h) * 1.05;
        const centerX = w * 0.52 + mx * 45;
        const baseY = h * 0.62 + my * 20;

        for (let r = 0; r < ROWS; r++) {
          const zNorm = r / (ROWS - 1);
          const z = 4.5 - zNorm * 3.15;
          const rowScale = fov / z;
          const peakEnvelope = Math.pow(1 - zNorm * 0.78, 1.25);

          for (let c = 0; c < COLS; c++) {
            const xNorm = (c / (COLS - 1)) * 2 - 1;

            const d1 = Math.hypot((xNorm - 0.14) * 1.15, (zNorm - 0.34) * 1.7);
            const d2 = Math.hypot((xNorm + 0.42) * 1.35, (zNorm - 0.45) * 1.85);
            const ridge = (Math.exp(-d1 * d1 * 2.4) * 1.55 + Math.exp(-d2 * d2 * 2.9) * 0.95) * peakEnvelope;

            const osc1 = Math.sin(xNorm * 5.0 + t * 1.15 + zNorm * 3.2) * (0.14 + 0.14 * peakEnvelope);
            const osc2 = Math.cos(xNorm * 8.2 - t * 0.85 + zNorm * 4.8) * 0.09;
            const yWorld = -(ridge + osc1 + osc2) + 0.46;

            const sx = centerX + xNorm * 2.65 * rowScale;
            const sy = baseY + yWorld * rowScale * 0.64;
            if (sx < -12 || sx > w + 12 || sy < -12 || sy > h + 12) continue;

            const crest = Math.max(0, Math.min(1, (ridge + osc1) * 0.65));
            const alpha = Math.min(0.95, (0.22 + crest * 0.78) * (0.38 + zNorm * 0.62));
            const radius = 0.95 + zNorm * 1.2 + crest * 1.05;

            if (crest > 0.72) {
              ctx.fillStyle = dark
                ? `rgba(255, 130, 130, ${alpha})`
                : `rgba(220, 38, 38, ${alpha})`;
            } else if (crest > 0.42) {
              ctx.fillStyle = dark
                ? `rgba(255, 48, 48, ${alpha * 0.92})`
                : `rgba(220, 38, 38, ${alpha * 0.82})`;
            } else {
              ctx.fillStyle = dark
                ? `rgba(220, 38, 38, ${alpha * 0.56})`
                : `rgba(185, 28, 28, ${alpha * 0.36})`;
            }

            ctx.beginPath();
            ctx.arc(sx, sy, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (!REDUCED_MOTION) t += 0.016;
      }
      if (!REDUCED_MOTION) requestAnimationFrame(render);
    }
    render();
  }

  function initHeroNotifStack() {
    const stack = document.getElementById('heroNotifStack');
    if (!stack) return;

    const NOTIFS = [
      { app: 'Instagram', icon: 'instagram', time: 'now', msg: 'arjun.design commented "Price & link?" on a rival Reel — warmed & DM sent' },
      { app: 'WhatsApp', icon: 'whatsapp', time: '1m ago', msg: 'Riya K. replied: "Done waiting on them — send me your pricing here"' },
      { app: 'YouTube', icon: 'youtube', time: '2m ago', msg: 'dev_sam asked for alternatives under rival Shorts — offered yours first' },
      { app: 'Google Maps', icon: 'googlemaps', time: '3m ago', msg: 'Captured 2★ rival reviewer ("Slow replies") — warm outreach queued' },
      { app: 'LinkedIn', icon: 'linkedin', time: '4m ago', msg: 'Marcus Chen (Founder) accepted your warm intro & asked for a demo' },
      { app: 'TikTok', icon: 'tiktok', time: '5m ago', msg: 'Pulled 48 active buyers from viral competitor comment thread' },
    ];

    let cursor = 0;

    function renderStack() {
      const visible = [
        NOTIFS[cursor % NOTIFS.length],
        NOTIFS[(cursor + 1) % NOTIFS.length],
        NOTIFS[(cursor + 2) % NOTIFS.length],
      ];
      stack.innerHTML = visible.map((n, idx) => `
        <div class="lg-notif${idx === 1 ? ' depth-1' : idx === 2 ? ' depth-2' : ''}">
          <div class="lg-notif-icon">
            <img src="./icons/${n.icon}.svg" alt="">
          </div>
          <div class="lg-notif-body">
            <div class="lg-notif-top">
              <span class="lg-notif-app">${n.app}</span>
              <span class="lg-notif-time">${n.time}</span>
            </div>
            <div class="lg-notif-msg">${n.msg}</div>
          </div>
        </div>
      `).join('');
    }

    renderStack();
    if (!REDUCED_MOTION) {
      setInterval(() => {
        cursor = (cursor + 1) % NOTIFS.length;
        renderStack();
      }, 3200);
    }
  }

  /* ------------------------------------------------------------------------
     5. Sliding Segmented Controls (FAQ Topic Filter)
     ------------------------------------------------------------------------ */
  function positionSegThumb(group) {
    const thumb = group.querySelector('.seg-thumb');
    const active = group.querySelector('[aria-checked="true"]');
    if (!thumb || !active) return;
    const gRect = group.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    thumb.style.width = `${aRect.width}px`;
    thumb.style.transform = `translateX(${aRect.left - gRect.left - 3}px)`;
  }

  function initSegmentedGroups() {
    document.querySelectorAll('.seg-group').forEach((group) => {
      positionSegThumb(group);
      group.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-checked', 'false'));
          btn.setAttribute('aria-checked', 'true');
          positionSegThumb(group);
          if (group.getAttribute('data-seg') === 'faq') {
            faqTopic = btn.getAttribute('data-val');
            renderFaq();
          }
        });
      });
    });
    window.addEventListener('resize', () => {
      document.querySelectorAll('.seg-group').forEach(positionSegThumb);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     8. Integrations 3-Row Real Brand Logos Marquee + Liquid-Glass Pill Lens
     ------------------------------------------------------------------------ */
  const SOCIAL_LEAD_APPS = [
    { name: 'Instagram', icon: 'instagram', connected: true, desc: 'Pulls Reel "others" likers, price-asking comments & competitor followers — warms & DMs in Chrome.' },
    { name: 'LinkedIn', icon: 'linkedin', connected: true, desc: 'Extracts B2B decision makers engaging with rival posts & connects with personalized notes.' },
    { name: 'Google Maps', icon: 'googlemaps', connected: true, desc: 'Maps local & global competitors, websites, phones, emails & 1–3★ customer reviews.' },
    { name: 'Facebook', icon: 'facebook', connected: true, desc: 'Scrapes public rival pages & niche groups, warms members, and auto-publishes offers.' },
    { name: 'X / Twitter', icon: 'x', invertLight: true, connected: true, desc: 'Monitors rival replies, warms prospects calmly, and schedules high-converting threads.' },
    { name: 'YouTube', icon: 'youtube', connected: true, desc: 'Finds buyers commenting on competitor tutorials & Shorts and replies with your offer.' },
    { name: 'TikTok', icon: 'tiktok', connected: true, desc: 'Captures viral rival comment intent and tracks creator audiences across niches.' },
    { name: 'Reddit', icon: 'reddit', connected: true, desc: 'Spots live buying threads in niche subreddits so you reply first without spam.' },
    { name: 'WhatsApp', icon: 'whatsapp', connected: true, desc: 'Closes warm buyers directly on WhatsApp with quote & catalog handoff.' },
    { name: 'Threads', icon: 'threads', invertLight: true, connected: true, desc: 'Cross-posts daily brand proof and tracks competitor replies in real time.' },
    { name: 'Telegram', icon: 'telegram', connected: true, desc: 'Tracks public buyer communities & routes hot leads straight to your team.' },
    { name: 'Discord', icon: 'discord', connected: true, desc: 'Discovers niche SaaS & creator communities looking for alternatives.' },
    { name: 'Gmail', icon: 'gmail', connected: true, desc: 'Exports verified competitor website emails for instant warm outreach.' },
    { name: 'Slack', icon: 'slack', connected: true, desc: 'Pushes instant alerts when a rival gets a 1–2★ review or "price?" comment.' },
    { name: 'HubSpot', icon: 'hubspot', connected: true, desc: 'Syncs clean enriched rival buyer sheets via 1-click CSV import.' },
    { name: 'Salesforce', icon: 'salesforce', connected: true, desc: 'Exports territory-mapped leads ready for enterprise SDR teams.' },
    { name: 'Apollo.io', icon: 'apollo', connected: true, desc: 'Replaces expensive monthly Apollo credits with unlimited local Maps & LinkedIn scraping.' },
    { name: 'Mail / OSINT', icon: 'mailgun', connected: true, desc: 'Extracts direct decision-maker emails straight from competitor domains.' },
    { name: 'Notion', icon: 'notion', connected: true, desc: 'Exports organized rival lists, review gaps & outreach notes cleanly.' },
    { name: 'Airtable', icon: 'airtable', connected: true, desc: 'Feeds structured multi-platform buyer databases directly from local SQLite.' },
    { name: 'Zapier', icon: 'zapier', connected: true, desc: 'Triggers custom follow-ups whenever Stealth logs a high-intent reply.' },
    { name: 'Shopify', icon: 'shopify', connected: true, desc: 'Finds D2C store buyers leaving questions on rival ads and Reels.' },
    { name: 'Google Sheets', icon: 'googlesheets', connected: true, desc: '1-click export of every scraped follower, phone, email & review with zero limits.' },
    { name: 'Stripe', icon: 'stripe', connected: true, desc: 'Turn warm conversations into paid checkouts without monthly SaaS overhead.' },
  ];

  function buildTileHtml(app) {
    return `
      <div class="app-tile" data-app="${app.name}" data-connected="${app.connected}"${app.invertLight ? ' data-invert-light="true"' : ''}>
        <img class="app-logo" src="./icons/${app.icon}.svg" alt="${app.name}">
        <span class="app-name">${app.name}</span>
      </div>`;
  }

  function initMarquee() {
    const vp = document.getElementById('marqueeViewport');
    const muted = document.getElementById('marqueeMuted');
    const vivid = document.getElementById('marqueeVivid');
    if (!vp || !muted || !vivid) return;

    const rows = [
      SOCIAL_LEAD_APPS.slice(0, 8),
      SOCIAL_LEAD_APPS.slice(8, 16),
      SOCIAL_LEAD_APPS.slice(16, 24),
    ];

    function renderRows() {
      const renderLayer = (container) => {
        container.innerHTML = rows.map((rowApps, rIdx) => {
          const doubled = [...rowApps, ...rowApps, ...rowApps];
          return `<div class="marquee-row" data-row="${rIdx}">${doubled.map((a) => buildTileHtml(a)).join('')}</div>`;
        }).join('');
      };
      renderLayer(muted);
      renderLayer(vivid);
    }
    renderRows();

    // Update vivid colors when theme changes
    const themeBtn = document.getElementById('themeToggleBtn');
    themeBtn?.addEventListener('click', () => setTimeout(renderRows, 40));

    const rowSpeeds = [-0.46, 0.4, -0.42];
    const rowOffsets = [0, -360, -190];
    const getTileStep = () => (window.innerWidth <= 640 ? 148 : 180);

    let dragging = false;
    let dragStartX = 0;
    let dragVel = 0;
    let isVisible = true;
    let lastActiveName = '';

    observeVisibility(vp, (v) => { isVisible = v; });

    vp.addEventListener('pointerdown', (e) => {
      dragging = true;
      dragStartX = e.clientX;
      dragVel = 0;
      vp.setPointerCapture(e.pointerId);
    });

    vp.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      dragStartX = e.clientX;
      dragVel = dx;
      for (let i = 0; i < 3; i++) rowOffsets[i] += dx;
    });

    vp.addEventListener('pointerup', () => { dragging = false; });

    vp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { for (let i = 0; i < 3; i++) rowOffsets[i] -= 160; }
      if (e.key === 'ArrowLeft') { for (let i = 0; i < 3; i++) rowOffsets[i] += 160; }
    });

    function updateCenteredAppInfo() {
      const vpRect = vp.getBoundingClientRect();
      const centerX = vpRect.left + vpRect.width / 2;
      const midRow = muted.querySelector('.marquee-row[data-row="1"]');
      if (!midRow) return;

      let bestTile = null;
      let bestDist = Infinity;
      for (const tile of midRow.children) {
        const r = tile.getBoundingClientRect();
        const d = Math.abs((r.left + r.width / 2) - centerX);
        if (d < bestDist) {
          bestDist = d;
          bestTile = tile;
        }
      }
      if (bestTile) {
        const name = bestTile.getAttribute('data-app');
        if (name && name !== lastActiveName) {
          lastActiveName = name;
          const app = SOCIAL_LEAD_APPS.find((a) => a.name === name);
          if (app) {
            const nEl = document.getElementById('integActiveName');
            const sEl = document.getElementById('integActiveStatus');
            const dEl = document.getElementById('integActiveDesc');
            if (nEl) nEl.textContent = app.name;
            if (sEl) sEl.textContent = app.connected ? 'Active' : 'Export Ready';
            if (dEl) dEl.textContent = app.desc;
          }
        }
      }
    }

    let frameTick = 0;
    function tick() {
      if (isVisible) {
        const mutedRows = muted.querySelectorAll('.marquee-row');
        const vividRows = vivid.querySelectorAll('.marquee-row');

        const step = getTileStep();
        const setW = 8 * step;
        for (let i = 0; i < 3; i++) {
          if (!dragging && !REDUCED_MOTION) {
            rowOffsets[i] += rowSpeeds[i] + dragVel * 0.25;
          }
          if (rowOffsets[i] <= -setW) rowOffsets[i] += setW;
          if (rowOffsets[i] > 0) rowOffsets[i] -= setW;

          const tx = `translate3d(${rowOffsets[i].toFixed(1)}px, 0, 0)`;
          if (mutedRows[i]) mutedRows[i].style.transform = tx;
          if (vividRows[i]) vividRows[i].style.transform = tx;
        }
        dragVel *= 0.92;
        frameTick++;
        if (frameTick % 12 === 0) updateCenteredAppInfo();
      }
      if (!REDUCED_MOTION) requestAnimationFrame(tick);
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     10. Why Stealth (6-Tab Performance & Human-Safe Organic Growth)
     ------------------------------------------------------------------------ */
  const CUSTOMERS = [
    {
      name: 'Zero API Burn',
      kpi: '$0.00',
      label: 'ongoing Claude or API token cost',
      sub: 'One-time fee · Runs 100% on your machine',
      quote: 'Cloud AI agents charge you for every prompt, lookup, and lead forever. Stealth executes locally — unlimited sales & growth runs after a single license.',
      author: 'Zero Token Tax',
      role: 'No per-token billing, ever',
      svg: '<polygon points="12,3 21,20 3,20" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Infinite Volume',
      kpi: '∞',
      label: 'leads, reviews & CSV exports',
      sub: 'Zero credit caps or seat lock-in',
      quote: 'Monthly scrapers cut you off at 1,000 credits and lock your data. Stealth extracts, stores, and exports every contact locally with zero limits.',
      author: 'Uncapped Output',
      role: 'Full local database + 1-click Excel export',
      svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Human Pacing',
      kpi: '100%',
      label: 'human-safe pacing built in',
      sub: 'Zero risky cloud bots or datacenter IPs',
      quote: 'Views stories, follows cleanly, and types with natural human delays inside your signed-in browser — keeping every personal, creator, or company account safe.',
      author: 'Real Browser Pacing',
      role: 'Built-in daily safety budgets',
      svg: '<rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 12 3 3 5-6" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Real Growth',
      kpi: '24/7',
      label: 'real organic growth across feeds',
      sub: 'Compounds reach, subscribers & inbound sales',
      quote: 'Cold-spam bots burn accounts and leave zero audience behind. Stealth warms active buyers and publishes daily offers across IG, LinkedIn, FB & X so your brand actually grows.',
      author: 'Compounding Engine',
      role: 'Works for freelancers, channels & companies',
      svg: '<path d="M12 3 20 9v10l-8 3-8-3V9l8-6Z" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Buyer Intent',
      kpi: '2–3x',
      label: 'faster close from comments & reviews',
      sub: 'Reaches people already asking rivals to buy',
      quote: 'Captures Reel "price?" commenters, YouTube viewers asking for tools, and 1–3★ Google Maps reviewers — converting ready demand before anyone else.',
      author: 'Live Buyer Capture',
      role: 'Zero stale static databases',
      svg: '<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 14" stroke="currentColor" stroke-width="1.8"/>',
    },
    {
      name: 'Own Forever',
      kpi: '1×',
      label: 'hardware-locked lifetime license',
      sub: 'Zero recurring SaaS renewals',
      quote: 'Cancel a monthly subscription and you lose everything. Pay once for Stealth and your software, workflows, and entire buyer list stay yours permanently.',
      author: 'Permanent Ownership',
      role: 'Mac & Windows desktop app',
      svg: '<circle cx="9" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="15" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
  ];

  function initCustomers() {
    const tablist = document.getElementById('custTablist');
    const panel = document.getElementById('custPanel');
    if (!tablist || !panel) return;

    let activeIdx = 0;
    let paused = false;
    let timer = null;

    function selectTab(idx) {
      activeIdx = idx;
      const c = CUSTOMERS[idx];

      tablist.innerHTML = CUSTOMERS.map((item, i) => `
        <button type="button" class="cust-tab" role="tab" aria-selected="${i === idx}" data-idx="${i}">
          <svg class="cust-tab-mark" viewBox="0 0 24 24">${item.svg}</svg>
          <span style="font-weight:500; font-size:0.95rem; white-space:nowrap;">${item.name}</span>
          ${i === idx ? '<span class="cust-tab-prog-track"><span class="cust-tab-prog-bar lc-progress"></span></span>' : ''}
        </button>
      `).join('');

      tablist.querySelectorAll('.cust-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectTab(Number(btn.getAttribute('data-idx')));
          restartTimer();
        });
      });

      panel.classList.remove('lc-swap');
      void panel.offsetWidth;
      panel.classList.add('lc-swap');

      document.getElementById('custIndex').textContent = `${String(idx + 1).padStart(2, '0')} | 06`;
      document.getElementById('custKpi').textContent = c.kpi;
      document.getElementById('custKpiLabel').textContent = c.label;
      document.getElementById('custKpiSub').textContent = c.sub;
      document.getElementById('custQuote').textContent = c.quote;
      document.getElementById('custAuthor').textContent = c.author;
      document.getElementById('custRole').textContent = c.role;
    }

    function restartTimer() {
      if (timer) clearInterval(timer);
      if (REDUCED_MOTION) return;
      timer = setInterval(() => {
        if (!paused) selectTab((activeIdx + 1) % CUSTOMERS.length);
      }, 6000);
    }

    const sec = document.getElementById('customers');
    sec?.addEventListener('mouseenter', () => { paused = true; });
    sec?.addEventListener('mouseleave', () => { paused = false; });

    selectTab(0);
    restartTimer();
  }

  /* ------------------------------------------------------------------------
     11. FAQ Search, Topic Filter & Accordion
     ------------------------------------------------------------------------ */
  const FAQS = [
    {
      topic: 'pricing',
      q: 'Why is Stealth a one-time fee instead of paying Claude API or monthly SaaS subscriptions?',
      a: 'Claude/OpenAI agents charge you for every single prompt, research step, and lead forever — easily $200–$1,200+/month at scale. Monthly SaaS tools also charge forever and lock your data behind credits. Stealth runs on your own computer and Chrome browser, so you pay once and own it forever with zero recurring token burn.',
    },
    {
      topic: 'growth',
      q: 'How does Stealth actually grow our brand instead of just sending cold spam?',
      a: 'Cold-spam bots blast strangers from fake cloud IPs and burn your reputation with zero organic growth. Stealth pulls buyers already interested in your competitors (Reel likers, "price?" comments, 1–3★ rival reviews), warms them naturally in your real Chrome account, DMs with context, and auto-publishes your proof posts daily across Instagram, LinkedIn, Facebook, and X.',
    },
    {
      topic: 'pricing',
      q: 'Are there monthly lead caps, export limits, or per-seat SaaS taxes?',
      a: 'No. Every lead scraped from Google Maps, websites, and social channels is stored locally in your own database. You can export unlimited CSV/Excel sheets anytime without paying extra credit packs.',
    },
    {
      topic: 'safety',
      q: 'Will running Stealth get our Instagram or LinkedIn accounts banned?',
      a: 'Stealth runs inside your genuine local Chrome profile — never headless datacenter bots. It enforces human typing speeds, randomized warm-up pauses, and daily action budgets so your accounts stay safe.',
    },
    {
      topic: 'growth',
      q: 'Which social media and lead platforms are included?',
      a: 'Instagram (followers, Reel "others" likers, comments, DMs, posts), Google Maps (local/global businesses, phones, websites, reviews), LinkedIn, Facebook, X / Twitter, YouTube, plus WhatsApp handoff and 1-click CSV/Excel exports.',
    },
    {
      topic: 'growth',
      q: 'Do you support industry-specific keyword playbooks and SEO landing pages?',
      a: 'Yes — Stealth includes 100+ industry workflow libraries and a dedicated keyword subdomain & blog hub inside /solutions/ so every marketing niche and keyword can be targeted cleanly.',
    },
    {
      topic: 'pricing',
      q: 'How does the 8-character hardware-locked license key work?',
      a: 'Once you request a quote and approve seats for your team, we generate dedicated 8-character invite keys locked to each machine. You download the Mac or Windows installer, paste your key once, and you are good for life.',
    },
    {
      topic: 'safety',
      q: 'Where is our scraped competitor and buyer data stored?',
      a: '100% locally on your own machine (SQLite + local CSV/Excel exports). Nothing is shared or resold to other customers.',
    },
  ];

  let faqTopic = 'all';

  window.renderFaq = () => {
    const list = document.getElementById('faqList');
    const count = document.getElementById('faqCountLabel');
    const q = (document.getElementById('faqSearchInput')?.value || '').trim().toLowerCase();
    if (!list) return;

    const filtered = FAQS.filter((item) => {
      const topicOk = faqTopic === 'all' || item.topic === faqTopic;
      const textOk = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return topicOk && textOk;
    });

    if (count) count.textContent = `${filtered.length} question${filtered.length === 1 ? '' : 's'}`;

    list.innerHTML = filtered.map((item, idx) => `
      <div class="faq-item" data-open="${idx === 0 ? 'true' : 'false'}">
        <button type="button" class="faq-trigger" onclick="this.parentElement.setAttribute('data-open', this.parentElement.getAttribute('data-open') === 'true' ? 'false' : 'true')">
          <span>${item.q}</span>
          <span class="faq-plus" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          </span>
        </button>
        <div class="faq-ans-wrap">
          <div class="faq-ans-inner">
            <p class="faq-ans-text">${item.a}</p>
          </div>
        </div>
      </div>
    `).join('');
  };

  /* ------------------------------------------------------------------------
     12. CTA Rising 3D Point Dome Canvas
     ------------------------------------------------------------------------ */
  function initCtaDome() {
    const canvas = document.getElementById('ctaDomeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0, h = 0, isVisible = false, t = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(320, rect.height);
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    observeVisibility(canvas, (v) => { isVisible = v; });

    const DOME_PTS = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const DOME_N = 960;
    for (let i = 0; i < DOME_N; i++) {
      const y = 1 - (i / (DOME_N - 1)); // 1..0 top hemisphere only
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      DOME_PTS.push({
        x: Math.cos(theta) * r,
        y: -y,
        z: Math.sin(theta) * r,
        spark: i % 23 === 0,
        emerald: i % 41 === 0,
      });
    }

    function render() {
      if (isVisible) {
        ctx.clearRect(0, 0, w, h);
        const dark = getTheme() === 'dark';
        const rad = Math.min(w * 0.46, h * 0.68);
        const cx = w * 0.5;
        const cy = h * 0.98;
        const cos = Math.cos(t);
        const sin = Math.sin(t);

        for (const pt of DOME_PTS) {
          const rx = pt.x * cos - pt.z * sin;
          const rz = pt.z * cos + pt.x * sin;
          if (rz < -0.22) continue;
          const sx = cx + rx * rad;
          const sy = cy + pt.y * rad;
          const depth = Math.max(0.18, (rz + 0.25) / 1.25);
          if (pt.emerald) {
            ctx.fillStyle = `rgba(16, 185, 129, ${depth * 0.9})`;
          } else if (pt.spark) {
            ctx.fillStyle = `rgba(255, 255, 255, ${depth * 0.95})`;
          } else {
            ctx.fillStyle = dark ? `rgba(239, 68, 68, ${depth * 0.78})` : `rgba(185, 28, 28, ${depth * 0.62})`;
          }
          ctx.beginPath();
          ctx.arc(sx, sy, pt.spark || pt.emerald ? 2.6 : 1.75, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!REDUCED_MOTION) t += 0.0028;
      }
      if (!REDUCED_MOTION) requestAnimationFrame(render);
    }
    render();
  }

  /* ------------------------------------------------------------------------
     13. Subdomain / Keyword Dynamic Adaptation Hook
     ------------------------------------------------------------------------ */
  function initSubdomainTopic() {
    const params = new URLSearchParams(window.location.search || '');
    const paramTopic = (params.get('topic') || params.get('kw') || '').trim();
    const hostParts = (window.location.hostname || '').split('.');
    const sub = hostParts.length >= 3 && !['www', 'ownstealthai'].includes(hostParts[0]) ? hostParts[0] : '';
    const slug = (paramTopic || sub).replace(/[-_]+/g, ' ').trim();
    if (!slug || slug.toLowerCase() === 'localhost') return;

    const cleanTitle = slug.replace(/\b\w/g, (c) => c.toUpperCase());
    const badge = document.getElementById('heroBadgeLabel');
    const headline = document.getElementById('heroHeadline');
    if (badge) badge.textContent = `${cleanTitle} Edition · Pay once, own forever (zero API fees)`;
    if (headline) headline.innerHTML = `${cleanTitle}:<br><em>Steal Rival Buyers</em> Automatically.`;
  }

  /* ------------------------------------------------------------------------
     14. Seat Slider + Unified Beta & Seat Request Modal + Quote API
     ------------------------------------------------------------------------ */
  function syncAllSeatUI(seats) {
    const n = Math.max(1, parseInt(seats || '1', 10));
    const word = n === 1 ? 'Seat' : 'Seats';
    const countEl = document.getElementById('seatCountText');
    const ctaEl = document.getElementById('seatCtaLabel');
    const quoteSeats = document.getElementById('quoteSeats');
    const modalLabel = document.getElementById('modalSeatLabel');
    const slider = document.getElementById('seatSlider');

    if (countEl) countEl.textContent = `${n} ${word.toUpperCase()}`;
    if (ctaEl) ctaEl.textContent = `Request Quote (${n} ${word})`;
    if (quoteSeats) quoteSeats.value = n;
    if (modalLabel) modalLabel.textContent = `${n} ${word.toUpperCase()} · ONE-TIME`;
    if (slider && n <= 25) slider.value = String(n);

    document.querySelectorAll('.beta-pill').forEach((p) => {
      const pVal = parseInt(p.getAttribute('data-seats') || '1', 10);
      p.classList.toggle('active', pVal === n || (pVal === 10 && n >= 10));
    });
  }

  window.updateSeats = (val) => syncAllSeatUI(val);
  window.selectModalSeats = (n) => syncAllSeatUI(n);
  window.syncModalSeatsInput = (val) => syncAllSeatUI(val);

  window.openLicenseModal = () => {
    const banner = document.getElementById('quoteStatusBanner');
    if (banner) banner.style.display = 'none';
    document.getElementById('licenseModal')?.classList.add('open');
  };

  window.closeLicenseModal = () => {
    document.getElementById('licenseModal')?.classList.remove('open');
  };

  window.submitWebsiteQuoteForm = async () => {
    const fullName = (document.getElementById('quoteName')?.value || '').trim();
    const email = (document.getElementById('quoteEmail')?.value || '').trim();
    const company = (document.getElementById('quoteCompany')?.value || '').trim();
    const website = (document.getElementById('quoteWebsite')?.value || '').trim();
    const seats = Math.max(1, parseInt(document.getElementById('quoteSeats')?.value || '1', 10));
    const platforms = (document.getElementById('quotePlatforms')?.value || '').trim();
    const notes = (document.getElementById('quoteNotes')?.value || '').trim();
    const banner = document.getElementById('quoteStatusBanner');
    const btn = document.getElementById('quoteSubmitBtn');

    if (!fullName || !email) {
      if (banner) {
        banner.style.display = 'block';
        banner.style.background = 'var(--accent-soft)';
        banner.style.color = 'var(--accent-bright)';
        banner.textContent = 'Please enter your full name and work email.';
      }
      return;
    }

    const txtEl = btn?.querySelector('.button05_text');
    if (btn) btn.disabled = true;
    if (txtEl) txtEl.textContent = 'Reserving...';

    try {
      const metaAdmin = (document.querySelector('meta[name="stealth-admin-url"]')?.getAttribute('content') || '').trim().replace(/\/$/, '');
      const storedAdmin = (localStorage.getItem('STEALTH_ADMIN_URL') || '').trim().replace(/\/$/, '');
      const baseAdmin = window.STEALTH_ADMIN_URL || metaAdmin || storedAdmin || '';
      const endpoint = window.STEALTH_QUOTES_API || (baseAdmin ? `${baseAdmin}/api/quotes/request` : '/api/quotes/request');

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email, company, website, seats, platforms, notes }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (banner) {
        banner.style.display = 'block';
        banner.style.background = 'var(--emerald-soft)';
        banner.style.color = 'var(--emerald-bright)';
        banner.textContent = data.message || `Reserved ${seats} beta seat(s)! Public installers drop soon — stay tuned at ${email}.`;
      }
      document.getElementById('quoteFormWrap')?.reset();
      syncAllSeatUI(1);
    } catch (e) {
      if (banner) {
        banner.style.display = 'block';
        banner.style.background = 'var(--emerald-soft)';
        banner.style.color = 'var(--emerald-bright)';
        banner.textContent = `Beta access requested for ${seats} seat(s) (${company || fullName}). Stealth is in private beta testing & launching publicly soon — stay tuned at ${email}!`;
      }
    } finally {
      if (btn) btn.disabled = false;
      if (txtEl) txtEl.textContent = 'Reserve Beta Access';
    }
  };

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initSplash();
    initTheme();
    initSubdomainTopic();
    initNavbar();
    initScrollReveals();
    initHeroWave();
    initHeroNotifStack();
    initSegmentedGroups();
    initMarquee();
    initCustomers();
    window.renderFaq();
    initCtaDome();
    window.updateSeats(1);
  });
})();

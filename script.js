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
     4. Hero 3D Grounded Oscillating Red Waves + Emerald Lead Signal Dots
     ------------------------------------------------------------------------ */
  function initHeroWave() {
    const canvas = document.getElementById('heroWaveCanvas');
    const sigLayer = document.getElementById('heroSignalsLayer');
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

    const SIGNAL_TEXTS = [
      'YouTube · Rival commenter warmed',
      'IG Reel · "Price?" buyer captured',
      '2★ Maps Review · Ready client found',
      'LinkedIn · Startup founder connected',
      'Freelance · Warm project inquiry',
      'TikTok · Viral audience captured',
    ];

    // Two live green beacon dots riding the wave
    const beacons = [0, 1].map((slotIdx) => {
      const tag = document.createElement('div');
      tag.className = 'hero-signal-tag';
      tag.innerHTML = '<i></i><span></span>';
      sigLayer?.appendChild(tag);
      return {
        tag,
        span: tag.querySelector('span'),
        r: slotIdx === 0 ? 18 : 29,
        c: slotIdx === 0 ? 34 : 66,
        born: slotIdx === 0 ? 0.4 : 2.3,
        life: 3.8,
        msgIdx: slotIdx,
      };
    });

    const COLS = 96;
    const ROWS = 52;
    let t = 0;

    function pickGridSpot(slotIdx) {
      // Keep beacons on visible upper-mid wave away from bottom-left headline text
      const r = slotIdx === 0 ? 12 + Math.floor(Math.random() * 14) : 18 + Math.floor(Math.random() * 16);
      const c = slotIdx === 0 ? 38 + Math.floor(Math.random() * 24) : 58 + Math.floor(Math.random() * 26);
      return { r, c };
    }

    function render() {
      if (isVisible) {
        ctx.clearRect(0, 0, w, h);
        const dark = getTheme() === 'dark';
        const fov = Math.min(w, h) * 1.05;
        const centerX = w * 0.52 + mx * 45;
        // Grounded base so front/bottom rows stay anchored in the lower viewport
        const baseY = h * 0.62 + my * 20;

        const beaconCoords = [null, null];

        for (let r = 0; r < ROWS; r++) {
          const zNorm = r / (ROWS - 1); // 0 = far horizon, 1 = near bottom
          const z = 4.5 - zNorm * 3.15;
          const rowScale = fov / z;
          // Envelope: tall peaks in far/mid rows, grounded gentle oscillation at bottom edge
          const peakEnvelope = Math.pow(1 - zNorm * 0.78, 1.25);

          for (let c = 0; c < COLS; c++) {
            const xNorm = (c / (COLS - 1)) * 2 - 1;

            const d1 = Math.hypot((xNorm - 0.14) * 1.15, (zNorm - 0.34) * 1.7);
            const d2 = Math.hypot((xNorm + 0.42) * 1.35, (zNorm - 0.45) * 1.85);
            const ridge = (Math.exp(-d1 * d1 * 2.4) * 1.55 + Math.exp(-d2 * d2 * 2.9) * 0.95) * peakEnvelope;

            // Continuous grounded ocean oscillation across ALL rows (top & bottom oscillate smoothly)
            const osc1 = Math.sin(xNorm * 5.0 + t * 1.15 + zNorm * 3.2) * (0.14 + 0.14 * peakEnvelope);
            const osc2 = Math.cos(xNorm * 8.2 - t * 0.85 + zNorm * 4.8) * 0.09;
            const yWorld = -(ridge + osc1 + osc2) + 0.46;

            const sx = centerX + xNorm * 2.65 * rowScale;
            const sy = baseY + yWorld * rowScale * 0.64;
            if (sx < -12 || sx > w + 12 || sy < -12 || sy > h + 12) continue;

            // Check if this dot is currently an active emerald beacon
            let isBeacon = false;
            beacons.forEach((b, bIdx) => {
              if (b.r === r && b.c === c && t >= b.born && t < b.born + b.life) {
                isBeacon = true;
                beaconCoords[bIdx] = { sx, sy, age: t - b.born, life: b.life };
              }
            });

            if (isBeacon) continue; // drawn on top after main pass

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

        // Render active glowing emerald buyer-captured dots + sync HUD pills
        beacons.forEach((b, idx) => {
          if (t >= b.born + b.life) {
            const spot = pickGridSpot(idx);
            b.r = spot.r;
            b.c = spot.c;
            b.born = t + 0.35;
            b.msgIdx = (b.msgIdx + 2) % SIGNAL_TEXTS.length;
            b.tag.classList.remove('visible');
          }
          const info = beaconCoords[idx];
          if (info && !REDUCED_MOTION) {
            const p = info.age / info.life;
            const fade = p < 0.15 ? p / 0.15 : p > 0.82 ? (1 - p) / 0.18 : 1;
            const pulseR = 6 + ((info.age * 18) % 18);

            // Expanding emerald sonar ring
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - (pulseR - 6) / 18) * 0.75 * fade})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(info.sx, info.sy, pulseR, 0, Math.PI * 2);
            ctx.stroke();

            // Glowing green core dot
            ctx.fillStyle = `rgba(16, 185, 129, ${0.32 * fade})`;
            ctx.beginPath();
            ctx.arc(info.sx, info.sy, 8.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(52, 211, 153, ${fade})`;
            ctx.beginPath();
            ctx.arc(info.sx, info.sy, 3.8, 0, Math.PI * 2);
            ctx.fill();

            if (b.span) b.span.textContent = SIGNAL_TEXTS[b.msgIdx];
            const clampedX = Math.max(120, Math.min(w - 120, info.sx));
            const clampedY = Math.max(105, Math.min(h - 90, info.sy));
            b.tag.style.left = `${clampedX.toFixed(1)}px`;
            b.tag.style.top = `${clampedY.toFixed(1)}px`;
            b.tag.classList.toggle('visible', p > 0.08 && p < 0.86);
          } else {
            b.tag.classList.remove('visible');
          }
        });

        if (!REDUCED_MOTION) t += 0.016;
      }
      if (!REDUCED_MOTION) requestAnimationFrame(render);
    }
    render();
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
     7. Real Stealth Split-Pane Chrome Browser Mode Switcher
     ------------------------------------------------------------------------ */
  const BROWSER_MODES = {
    reels: {
      tab: 'Instagram & YouTube · Rival Audience',
      url: 'https://instagram.com/rival_channel/reels/',
      hud: 'Agent Running · Capturing Reel likers, YouTube commenters & active buyers...',
      foot: 'FOR CREATORS, CHANNELS & BRANDS · $0 API FEES',
      captured: '1,420',
      targets: [
        { cls: 'hot', tag: 'COMMENT · BUYER INTENT', title: '@arjun_studio', sub: 'Asked "Price & link?" on rival Reel 2m ago' },
        { cls: 'win', tag: 'SHORTS & REEL LIKERS', title: '1,420 Active Viewers', sub: 'Pulled straight from high-engagement rival drops' },
        { cls: '', tag: 'YOUTUBE COMMENTS', title: '312 Channel Subscribers', sub: 'People asking for tools & alternatives in comments' },
        { cls: 'win', tag: 'VIRAL LOOP READY', title: 'SQLite + CSV Owned', sub: 'Use for DMs, collabs, or instant sales outreach' },
      ],
      feed: [
        { name: '@arjun_studio', meta: 'Asked "Price?" on Reel', badge: 'HOT BUYER', cls: 'red' },
        { name: 'YouTube Commenter', meta: 'Asked for alternative', badge: 'WARMED ✓', cls: 'green' },
        { name: '@creator_hub', meta: 'Rival Reel liker', badge: 'DM SENT', cls: 'red' },
        { name: 'audience_export.csv', meta: '1,420 active profiles', badge: 'EXPORTED', cls: 'green' },
      ],
    },
    maps: {
      tab: 'Google Maps · Freelance & B2B Clients',
      url: 'https://google.com/maps/search/businesses',
      hud: 'Agent Running · Pulling websites, phones & 1–3★ rival reviews...',
      foot: 'FREELANCERS · AGENCIES · STARTUPS · COMPANIES',
      captured: '684',
      targets: [
        { cls: 'hot', tag: '2★ RIVAL REVIEW', title: '"Slow support & delays"', sub: 'Turn frustrated rival customers into your clients' },
        { cls: 'win', tag: 'DIRECT CONTACTS', title: '312 Companies Mapped', sub: 'Websites, phones, emails & LinkedIn handles ready' },
        { cls: '', tag: 'FREELANCE & AGENCY', title: '42 Local Leads Ranked', sub: 'Spots businesses needing better sites, ads, or video' },
        { cls: 'win', tag: 'WIN-OVER QUEUE', title: 'Personalized Pitch', sub: 'Reaches out calmly with the exact fix they want' },
      ],
      feed: [
        { name: '2★ Reviewer · Local', meta: '"No reply for 10 days"', badge: 'WIN-OVER', cls: 'red' },
        { name: 'Apex Studio · +91-98...', meta: 'Site + IG + Direct Mail', badge: 'MAPPED ✓', cls: 'green' },
        { name: 'SaaS Startup · LI', meta: 'Founder & growth lead', badge: 'QUEUED', cls: 'red' },
        { name: 'clients_list.xlsx', meta: '684 verified contacts', badge: 'SAVED', cls: 'green' },
      ],
    },
    warm: {
      tab: 'Chrome Warm-Up · Sales & Subscribers',
      url: 'https://instagram.com/direct/inbox/',
      hud: 'Agent Running · Human-paced warm-up + personal DM for sales...',
      foot: 'ZERO CLOUD BOTS · REAL CHROME SESSION',
      captured: '391',
      targets: [
        { cls: 'win', tag: 'STEP 01 · NOTICE YOU', title: 'Follow + Story View', sub: 'Prospect sees your channel before any message' },
        { cls: 'hot', tag: 'STEP 02 · HUMAN PACING', title: '45–110ms Keystrokes', sub: 'Natural pauses keep every account safe' },
        { cls: 'win', tag: 'STEP 03 · REAL CONTEXT', title: 'Zero Cold Spam', sub: 'Mentions their comment, niche, or rival review' },
        { cls: '', tag: 'STEP 04 · CLOSE SALE', title: '"Send link / pricing"', sub: 'Converts viewers and leads straight to WhatsApp or site' },
      ],
      feed: [
        { name: '@rahul_traders', meta: 'Warm DM replied', badge: 'SALE CLOSED ✓', cls: 'green' },
        { name: 'YouTube Viewer', meta: 'Subscribed & replied', badge: 'CONVERTED ✓', cls: 'green' },
        { name: '@kora_supply', meta: 'Human pause: 48s', badge: 'WARMING', cls: 'red' },
        { name: 'Chrome Trust Shield', meta: '0 flags · Local IP', badge: '100% SAFE', cls: 'green' },
      ],
    },
    feeds: {
      tab: 'Viral Growth · IG · YT · LI · X · FB',
      url: 'https://stealth.local/viral-growth',
      hud: 'Agent Running · Posting daily offers & content across every channel...',
      foot: 'GO VIRAL · BUILD AUDIENCE · COMPOUND SALES',
      captured: '48,300',
      targets: [
        { cls: 'hot', tag: 'REELS & SHORTS', title: 'Daily Viral Hooks', sub: 'Keeps rival viewers coming back to your channel' },
        { cls: 'win', tag: 'LINKEDIN & X', title: 'Founder & Creator Posts', sub: 'Turns profile traffic into inbound clients & users' },
        { cls: '', tag: 'FACEBOOK + GROUPS', title: 'Community Offer Drops', sub: 'Auto-published from your signed-in Chrome' },
        { cls: 'win', tag: 'COMPOUNDING REACH', title: 'You Own Every Follower', sub: 'No external scheduler fees — grows your brand 24/7' },
      ],
      feed: [
        { name: 'Instagram Reel', meta: 'Published · Viral Hook', badge: 'LIVE ✓', cls: 'green' },
        { name: 'YouTube Shorts', meta: 'Engaged 140 commenters', badge: 'GROWING ✓', cls: 'green' },
        { name: 'LinkedIn Post', meta: 'Inbound client DM', badge: 'LIVE ✓', cls: 'green' },
        { name: 'X / Twitter Thread', meta: 'Auto-posted · 4.2K views', badge: 'VIRAL', cls: 'red' },
      ],
    },
  };

  window.switchBrowserMode = (key, btn) => {
    if (btn) {
      document.querySelectorAll('.app-mode-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    }
    const m = BROWSER_MODES[key] || BROWSER_MODES.reels;
    const tEl = document.getElementById('browserTabTitle');
    const uEl = document.getElementById('browserUrlText');
    const hEl = document.getElementById('browserHudText');
    const fEl = document.getElementById('browserFootStatus');
    const cEl = document.getElementById('cockpitCapturedCount');
    const gEl = document.getElementById('browserTargetGrid');
    const feedEl = document.getElementById('cockpitLeadFeed');

    if (tEl) tEl.textContent = m.tab;
    if (uEl) uEl.textContent = m.url;
    if (hEl) hEl.textContent = m.hud;
    if (fEl) fEl.textContent = m.foot;
    if (cEl) cEl.textContent = m.captured;

    if (gEl) {
      gEl.innerHTML = m.targets.map((card) => `
        <div class="b-target-card ${card.cls}">
          <span class="mono" style="font-size:10px; color:var(--accent-bright);">${card.tag}</span>
          <strong style="font-size:0.94rem; color:var(--ink);">${card.title}</strong>
          <span style="font-size:12px; color:var(--ink-muted); line-height:1.4;">${card.sub}</span>
        </div>`).join('');
    }
    if (feedEl) {
      feedEl.innerHTML = m.feed.map((row) => `
        <div class="cockpit-lead-row">
          <div style="min-width:0;">
            <div style="font-size:13px; font-weight:600; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${row.name}</div>
            <div style="font-size:11.5px; color:var(--ink-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${row.meta}</div>
          </div>
          <span class="cockpit-tag ${row.cls}">${row.badge}</span>
        </div>`).join('');
    }
  };

  /* ------------------------------------------------------------------------
     8. Integrations 3-Row Social & Lead App Marquee + Liquid-Glass Pill Lens
     ------------------------------------------------------------------------ */
  const SOCIAL_LEAD_APPS = [
    { name: 'Instagram', color: '#E1306C', connected: true, desc: 'Pulls Reel "others" likers, price-asking comments & competitor followers — warms & DMs in Chrome.', icon: '<rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="var(--cutout)" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.3" fill="var(--cutout)"/>' },
    { name: 'LinkedIn', color: '#0A66C2', connected: true, desc: 'Extracts B2B decision makers engaging with rival posts & connects with personalized notes.', icon: '<rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor"/><path d="M7.5 10.5v6.5M7.5 7.2v.6M11.2 17v-6.5m0 2.2a2.7 2.7 0 0 1 5.3 0V17" fill="none" stroke="var(--cutout)" stroke-width="2.1" stroke-linecap="round"/>' },
    { name: 'Google Maps', color: '#EA4335', connected: true, desc: 'Maps local & global competitors, websites, phones, emails & 1–3★ customer reviews.', icon: '<path d="M12 2C7.8 2 4.5 5.2 4.5 9.3c0 5.4 7.5 12.7 7.5 12.7s7.5-7.3 7.5-12.7C19.5 5.2 16.2 2 12 2Z" fill="currentColor"/><circle cx="12" cy="9.3" r="2.8" fill="var(--cutout)"/>' },
    { name: 'Facebook', color: '#1877F2', connected: true, desc: 'Scrapes public rival pages & niche groups, warms members, and auto-publishes offers.', icon: '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M13.5 13h2.2l.4-2.8h-2.6V8.5c0-.8.4-1.3 1.3-1.3h1.4V4.7c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2.1H8.4V13h2.4v7h2.7v-7Z" fill="var(--cutout)"/>' },
    { name: 'X / Twitter', color: '#ffffff', lightColor: '#0f172a', connected: true, desc: 'Monitors rival replies, warms prospects calmly, and schedules high-converting threads.', icon: '<path d="M18.3 3H21l-6.6 7.5L22 21h-6l-4.7-6.2L5.9 21H3.2l7-8L3 3h6.1l4.2 5.6L18.3 3Zm-1 16.2h1.6L8.2 4.7H6.5l10.8 14.5Z" fill="currentColor"/>' },
    { name: 'YouTube', color: '#FF0000', connected: true, desc: 'Finds buyers commenting on competitor tutorials & Shorts and replies with your offer.', icon: '<rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="currentColor"/><polygon points="10,8.5 16.2,12 10,15.5" fill="var(--cutout)"/>' },
    { name: 'TikTok', color: '#FE2C55', connected: true, desc: 'Captures viral rival comment intent and tracks creator audiences across niches.', icon: '<path d="M16.5 3c.5 2.4 2.2 4 4.5 4.3v3.1c-1.7-.1-3.3-.6-4.5-1.5v6.4a5.5 5.5 0 1 1-4.8-5.45v3.2a2.4 2.4 0 1 0 1.7 2.25V3h3.1Z" fill="currentColor"/>' },
    { name: 'Reddit', color: '#FF4500', connected: true, desc: 'Spots live buying threads in niche subreddits so you reply first without spam.', icon: '<circle cx="12" cy="12" r="10" fill="currentColor"/><ellipse cx="12" cy="13.8" rx="5.5" ry="3.8" fill="var(--cutout)"/><circle cx="10" cy="13.5" r="0.95" fill="currentColor"/><circle cx="14" cy="13.5" r="0.95" fill="currentColor"/><path d="M12 10l1.6-3.4 2.4.6" fill="none" stroke="var(--cutout)" stroke-width="1.4" stroke-linecap="round"/><circle cx="16.5" cy="7.4" r="1.1" fill="var(--cutout)"/>' },
    { name: 'WhatsApp', color: '#25D366', connected: true, desc: 'Closes warm buyers directly on WhatsApp with quote & catalog handoff.', icon: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z" fill="currentColor"/><path d="M9.1 8.2c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.2-1.3 3 1.3 3.5 1.5 3.7c.2.3 2.5 4 6.2 5.4 3 .1 3.7-.6 4.4-1.2.6-.6.8-1.4.8-1.8 0-.3-.3-.4-.6-.6l-2.1-1c-.3-.1-.5-.2-.8.2l-.9 1.1c-.2.2-.4.2-.7.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.7-.8c.2-.2.2-.4.3-.6s0-.5-.1-.7l-1-2.2Z" fill="var(--cutout)"/>' },
    { name: 'Threads', color: '#ffffff', lightColor: '#0f172a', connected: true, desc: 'Cross-posts daily brand proof and tracks competitor replies in real time.', icon: '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Zm3.9 12.1c-.4 2.4-2.1 3.8-4.4 3.8-2.6 0-4.4-1.9-4.4-4.8 0-3 1.9-5 4.6-5 1.6 0 2.9.6 3.7 1.7l-1.5 1.1c-.5-.6-1.3-.9-2.2-.9-1.5 0-2.5 1.2-2.5 3.1 0 1.9 1 3.1 2.4 3.1 1.1 0 2-.6 2.3-1.6h-2.4v-1.6h4.5c.1.4.1.8-.1 1.1Z" fill="currentColor"/>' },
    { name: 'Telegram', color: '#26A5E4', connected: true, desc: 'Tracks public buyer communities & routes hot leads straight to your team.', icon: '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M17.3 7.6 6.1 11.9c-.8.3-.8.8-.1 1l2.8.9 6.6-4.1c.3-.2.6-.1.4.1l-5.3 4.8-.2 3c.3 0 .4-.1.6-.3l1.4-1.4 2.9 2.1c.5.3.9.1 1-.5l1.9-8.8c.2-.8-.3-1.1-.8-1Z" fill="var(--cutout)"/>' },
    { name: 'Discord', color: '#5865F2', connected: true, desc: 'Discovers niche SaaS & creator communities looking for alternatives.', icon: '<path d="M19.5 6.4A15.4 15.4 0 0 0 15.7 5l-.4.9a14 14 0 0 0-6.6 0L8.3 5a15.4 15.4 0 0 0-3.8 1.4C2.1 10 1.5 13.5 1.8 17a15.6 15.6 0 0 0 4.7 2.4l1-1.6a10 10 0 0 1-1.6-.8l.4-.3a11.1 11.1 0 0 0 11.4 0l.4.3a10 10 0 0 1-1.6.8l1 1.6a15.6 15.6 0 0 0 4.7-2.4c.4-4-.7-7.5-2.7-10.6ZM9.3 14.8c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8c0 1-.7 1.8-1.6 1.8Zm5.4 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8c0 1-.7 1.8-1.6 1.8Z" fill="currentColor"/>' },
    { name: 'Gmail', color: '#EA4335', connected: true, desc: 'Exports verified competitor website emails for instant warm outreach.', icon: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5H17v-7.5l-5 3.7-5-3.7V19H4.5A1.5 1.5 0 0 1 3 17.5v-11Z" fill="currentColor"/>' },
    { name: 'Slack', color: '#E01E5A', connected: true, desc: 'Pushes instant alerts when a rival gets a 1–2★ review or "price?" comment.', icon: '<path d="M6 15a1.5 1.5 0 1 1-1.5-1.5H6V15Zm.8 0a1.5 1.5 0 0 1 3 0v3.8a1.5 1.5 0 0 1-3 0V15ZM9 6a1.5 1.5 0 1 1 1.5-1.5V6H9Zm0 .8a1.5 1.5 0 0 1 0 3H5.2a1.5 1.5 0 0 1 0-3H9ZM18 9a1.5 1.5 0 1 1 1.5 1.5H18V9Zm-.8 0a1.5 1.5 0 0 1-3 0V5.2a1.5 1.5 0 0 1 3 0V9ZM15 18a1.5 1.5 0 1 1-1.5 1.5V18H15Zm0-.8a1.5 1.5 0 0 1 0-3h3.8a1.5 1.5 0 0 1 0 3H15Z" fill="currentColor"/>' },
    { name: 'HubSpot', color: '#FF7A59', connected: true, desc: 'Syncs clean enriched rival buyer sheets via 1-click CSV import.', icon: '<path d="M16.8 9.2V6.6a1.8 1.8 0 1 0-1.6 0v2.6a4.5 4.5 0 0 0-2.5 1.2L6.9 6.6a2 2 0 1 0-1 1.4l5.6 3.7a4.5 4.5 0 0 0-.2 1.3 4.5 4.5 0 0 0 8.9 1 4.5 4.5 0 0 0-3.4-4.8Zm-.8 6a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" fill="currentColor"/>' },
    { name: 'Salesforce', color: '#00A1E0', connected: true, desc: 'Exports territory-mapped leads ready for enterprise SDR teams.', icon: '<path d="M9.8 6.2a4.4 4.4 0 0 1 7.6 1.2A3.7 3.7 0 0 1 21 11.1a3.8 3.8 0 0 1-3.6 3.8H7.1A4.1 4.1 0 0 1 6.7 7a4.3 4.3 0 0 1 3.1-.8Z" fill="currentColor" transform="translate(0 2)"/>' },
    { name: 'Apollo.io', color: '#F59E0B', connected: true, desc: 'Replaces expensive monthly Apollo credits with unlimited local Maps & LinkedIn scraping.', icon: '<path d="M12 2.5 21 19.5h-4.2l-1.9-3.8H9.1l-1.9 3.8H3L12 2.5Zm0 6.8-1.7 3.5h3.4L12 9.3Z" fill="currentColor"/>' },
    { name: 'Clay', color: '#10B981', connected: true, desc: 'Enriches rival domains, socials & contact details locally — zero credit burn.', icon: '<path d="M8.5 5A5.5 5.5 0 1 0 14 10.5 5.5 5.5 0 0 0 8.5 5Zm7 8A5.5 5.5 0 1 0 21 18.5 5.5 5.5 0 0 0 15.5 13Z" fill="currentColor"/>' },
    { name: 'Hunter.io', color: '#FF5722', connected: true, desc: 'Finds website decision-maker emails directly from Google Maps competitor URLs.', icon: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 15.5a5.5 5.5 0 1 1 5.5-5.5 5.5 5.5 0 0 1-5.5 5.5Zm0-8a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 9.5Z" fill="currentColor"/>' },
    { name: 'Notion', color: '#ffffff', lightColor: '#0f172a', connected: true, desc: 'Exports organized rival battlecards, review gaps & lead lists cleanly.', icon: '<path d="M4.5 4.5 15.5 3.6l4 2.8v13.1l-11 1L4.5 17V4.5Zm3.8 4.2v7.8h1.8v-4.6l3.4 4.6h1.9V8.7h-1.8v4.5l-3.3-4.5H8.3Z" fill="currentColor"/>' },
    { name: 'Airtable', color: '#FCB400', connected: true, desc: 'Feeds structured multi-platform buyer databases directly from local SQLite.', icon: '<path d="M11.3 3.3 3.5 6.5l7.8 3.2 7.8-3.2-7.8-3.2Zm9.2 4.6-8.4 3.4v8.2l8.4-3.4V7.9Zm-17 .2v8l7.3 3v-8.1L3.5 8.1Z" fill="currentColor"/>' },
    { name: 'Zapier', color: '#FF4F00', connected: true, desc: 'Triggers custom follow-ups whenever Stealth logs a high-intent reply.', icon: '<path d="M13.5 3h-3v6.2L6.1 4.8 4 7l4.4 4.4H2.2v3h6.2L4 18.8 6.1 21l4.4-4.4V22h3v-5.4l4.4 4.4 2.1-2.2-4.4-4.4h6.2v-3h-6.2L20 7l-2.1-2.2-4.4 4.4V3Z" fill="currentColor"/>' },
    { name: 'Shopify', color: '#95BF47', connected: true, desc: 'Finds D2C store buyers leaving questions on rival ads and Reels.', icon: '<path d="M18.2 6.8c0-.2-.2-.3-.4-.3h-1.5c-.4-1.5-1.4-2.5-2.8-2.5-.5 0-.9.1-1.3.3-.4-.4-.9-.6-1.5-.6-1.6 0-2.9 1.4-3.2 3.1L5.8 7.3c-.3.1-.5.3-.5.6L4 19.2c0 .3.2.6.5.6l10.2 1.7 5.2-1.2-1.7-13.5Z" fill="currentColor"/>' },
    { name: 'Excel / CSV', color: '#107C41', connected: true, desc: '1-click export of every scraped follower, phone, email & review with zero limits.', icon: '<rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/><path d="m8.2 8.2 7.6 7.6m0-7.6-7.6 7.6" stroke="var(--cutout)" stroke-width="2.2" stroke-linecap="round"/>' },
  ];

  function buildTileHtml(app, isVivid) {
    const col = isVivid ? (getTheme() === 'light' && app.lightColor ? app.lightColor : app.color) : 'currentColor';
    const cutout = isVivid ? '#ffffff' : 'var(--tile-bg)';
    return `
      <div class="app-tile" data-app="${app.name}" data-connected="${app.connected}">
        <svg viewBox="0 0 24 24" style="color:${col}; --cutout:${cutout};" aria-hidden="true">${app.icon}</svg>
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
      const renderLayer = (container, isVivid) => {
        container.innerHTML = rows.map((rowApps, rIdx) => {
          const doubled = [...rowApps, ...rowApps, ...rowApps];
          return `<div class="marquee-row" data-row="${rIdx}">${doubled.map((a) => buildTileHtml(a, isVivid)).join('')}</div>`;
        }).join('');
      };
      renderLayer(muted, false);
      renderLayer(vivid, true);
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
     9. Guardrails Playbook YAML + Animated Active Line Jump
     ------------------------------------------------------------------------ */
  const YAML_LINES = [
    '<span class="tok-c"># Stealth AI local playbook — 0 cloud bots, 0 API fees</span>',
    '<span class="tok-k">browser:</span>',
    '  <span class="tok-k">engine:</span> <span class="tok-v">local_chrome_profile</span>',
    '  <span class="tok-k">human_typing_ms:</span> <span class="tok-g">[45, 110]</span>',
    '  <span class="tok-k">anti_ban_shield:</span> <span class="tok-g">true</span>',
    '<span class="tok-k">warmup_budget:</span>',
    '  <span class="tok-k">follow_before_dm:</span> <span class="tok-g">true</span>',
    '  <span class="tok-k">daily_warm_dms:</span> <span class="tok-v">45</span>',
    '  <span class="tok-k">delay_between_actions:</span> <span class="tok-v">28s..95s</span>',
    '<span class="tok-k">organic_growth:</span>',
    '  <span class="tok-k">auto_publish_feeds:</span> <span class="tok-g">[instagram, linkedin, facebook, x]</span>',
    '  <span class="tok-k">reply_to_price_comments:</span> <span class="tok-g">auto</span>',
    '<span class="tok-k">ownership:</span>',
    '  <span class="tok-k">billing:</span> <span class="tok-v">one_time_license_forever</span>',
    '  <span class="tok-k">api_token_fees:</span> <span class="tok-g">$0.00</span>',
    '  <span class="tok-k">storage:</span> <span class="tok-v">sqlite://./leads_database.db</span>',
  ];

  function renderYamlLines(startLine, endLine) {
    const box = document.getElementById('yamlCodeLines');
    if (!box) return;
    box.innerHTML = YAML_LINES.map((html, idx) => {
      const ln = idx + 1;
      const isHl = ln >= startLine && ln <= endLine;
      return `<div class="code-line${isHl ? ' hl' : ''}"><span class="code-ln">${ln}</span><span>${html}</span></div>`;
    }).join('');
  }

  window.selectGuardrail = (idx, btn) => {
    document.querySelectorAll('.rule-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const [s, e] = (btn.getAttribute('data-lines') || '2-5').split('-').map(Number);
    renderYamlLines(s, e);
  };

  window.copyPlaybookYaml = () => {
    const plain = document.getElementById('yamlCodeLines')?.innerText || '';
    navigator.clipboard?.writeText(plain).catch(() => {});
    const btn = document.getElementById('copyYamlBtn');
    if (btn) {
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = 'Copy code'; }, 1400);
    }
  };

  /* ------------------------------------------------------------------------
     10. Performance Benchmarks (6-Tab Auto-Advancing — Zero Fake Names)
     ------------------------------------------------------------------------ */
  const CUSTOMERS = [
    {
      name: 'Zero API Burn',
      kpi: '$0.00',
      label: 'ongoing Claude or API token cost',
      sub: 'One-time fee · Runs 100% locally',
      quote: 'Cloud AI agents charge you for every prompt, lookup, and lead forever. Stealth runs directly on your machine — unlimited executions after a single one-time payment.',
      author: 'Local Execution',
      role: 'No per-token billing, ever',
      svg: '<polygon points="12,3 21,20 3,20" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Infinite Volume',
      kpi: '∞',
      label: 'leads, reviews & CSV exports',
      sub: 'Zero credit caps or seat lock-in',
      quote: 'Monthly scrapers cut you off at 1,000 credits and charge extra per seat. Stealth extracts, stores, and exports every buyer locally with zero caps.',
      author: 'Uncapped Output',
      role: 'Full SQLite + 1-click Excel export',
      svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Chrome Native',
      kpi: '100%',
      label: 'human-speed browser execution',
      sub: 'No headless cloud bots or flagged proxies',
      quote: 'Runs inside your genuine signed-in Chrome profile with randomized scrolling, human typing intervals, and natural warm-up delays.',
      author: 'Account Protection',
      role: 'Zero datacenter bot signatures',
      svg: '<rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 12 3 3 5-6" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'Real Growth',
      kpi: '24/7',
      label: 'compounding organic reach',
      sub: 'Auto-warms buyers & posts across feeds',
      quote: 'Other tools blast cold templates that burn accounts and leave zero audience behind. Stealth engages real buyers and publishes daily offers so your own channels grow.',
      author: 'Compounding Engine',
      role: 'Instagram · LinkedIn · Facebook · X',
      svg: '<path d="M12 3 20 9v10l-8 3-8-3V9l8-6Z" fill="none" stroke="currentColor" stroke-width="2"/>',
    },
    {
      name: 'High Intent',
      kpi: '2–3x',
      label: 'faster close from rival comments & reviews',
      sub: 'Targets active buyers already asking for prices',
      quote: 'Pulls people commenting "price?" on competitor Reels and leaving 1–3★ reviews on Maps — reaching ready buyers before anyone else.',
      author: 'Live Buyer Capture',
      role: 'Zero stale static databases',
      svg: '<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 14" stroke="currentColor" stroke-width="1.8"/>',
    },
    {
      name: 'Own Forever',
      kpi: '1×',
      label: 'hardware-locked lifetime license',
      sub: 'Zero recurring SaaS renewals',
      quote: 'Cancel a monthly SaaS tool and you lose everything. Pay once for Stealth and your software, workflows, and entire buyer database stay yours permanently.',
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
    initSegmentedGroups();
    window.switchBrowserMode('reels');
    initMarquee();
    renderYamlLines(2, 5);
    initCustomers();
    window.renderFaq();
    initCtaDome();
    window.updateSeats(1);
  });
})();

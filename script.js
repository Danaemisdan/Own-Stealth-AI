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
    const GREEN_ANCHORS = [
      { r: 10, c: 58 }, { r: 12, c: 64 }, { r: 14, c: 44 }, { r: 14, c: 72 },
      { r: 16, c: 78 }, { r: 18, c: 24 }, { r: 18, c: 52 }, { r: 20, c: 82 },
      { r: 22, c: 70 }, { r: 24, c: 38 }, { r: 24, c: 64 }, { r: 28, c: 48 },
      { r: 28, c: 76 }, { r: 30, c: 84 }, { r: 32, c: 30 }, { r: 32, c: 58 },
      { r: 36, c: 44 }, { r: 36, c: 70 },
    ];
    const greenLookup = new Map();
    const beacons = GREEN_ANCHORS.map((a, idx) => {
      const b = { id: idx, r: a.r, c: a.c, x: -999, y: -999, onScreen: false };
      greenLookup.set(`${a.r},${a.c}`, b);
      return b;
    });
    window.__stealthWaveBeacons = beacons;
    window.__stealthActiveWaveDotIds = new Set();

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
            const gBeacon = greenLookup.get(`${r},${c}`);

            if (sx < -12 || sx > w + 12 || sy < -12 || sy > h + 12) {
              if (gBeacon) gBeacon.onScreen = false;
              continue;
            }

            if (gBeacon) {
              gBeacon.x = sx;
              gBeacon.y = sy;
              gBeacon.onScreen = true;
              const isSelected = window.__stealthActiveWaveDotIds.has(gBeacon.id);
              const pulse = 0.72 + 0.28 * Math.sin(t * 2.8 + gBeacon.id);
              ctx.fillStyle = `rgba(16, 185, 129, ${isSelected ? 0.32 : 0.2 * pulse})`;
              ctx.beginPath();
              ctx.arc(sx, sy, isSelected ? 9 : 6.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = `rgba(52, 211, 153, ${isSelected ? 1 : 0.88})`;
              ctx.beginPath();
              ctx.arc(sx, sy, isSelected ? 3.8 : 2.9, 0, Math.PI * 2);
              ctx.fill();
              continue;
            }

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
        window.__stealthSyncWaveNotifs?.();
        if (!REDUCED_MOTION) t += 0.016;
      }
      if (!REDUCED_MOTION) requestAnimationFrame(render);
    }
    render();
  }

  function initHeroNotifStack() {
    const stack = document.getElementById('heroNotifStack');
    const heroEl = document.getElementById('top');
    const contentEl = heroEl?.querySelector('.ok-h26-hero-content');
    if (!stack || !heroEl) return;

    const NOTIFS = [
      { app: 'Instagram', icon: 'instagram', time: 'now', msg: 'Buyer commented "Price?" on competitor Reel — warmed & DM sent' },
      { app: 'WhatsApp', icon: 'whatsapp', time: 'now', msg: 'Qualified lead replied directly asking for package details' },
      { app: 'YouTube', icon: 'youtube', time: '1m ago', msg: 'Viewer asked for tool recommendation on rival video — replied first' },
      { app: 'Google Maps', icon: 'googlemaps', time: '2m ago', msg: 'Captured 2★ competitor review lead — warm offer queued' },
      { app: 'LinkedIn', icon: 'linkedin', time: '2m ago', msg: 'Founder accepted warm intro & requested a walkthrough' },
      { app: 'TikTok', icon: 'tiktok', time: '3m ago', msg: 'Active buyers pulled from viral competitor comment thread' },
    ];

    const activeItems = [];
    let msgIdx = 0;

    function getSafeBeacons() {
      const beacons = window.__stealthWaveBeacons || [];
      const hRect = heroEl.getBoundingClientRect();
      const cRect = contentEl?.getBoundingClientRect();
      const mobile = hRect.width < 768;
      const cardW = mobile ? 266 : 312;
      const cardH = 88;
      const halfW = cardW / 2;

      return beacons.filter((b) => {
        if (!b.onScreen) return false;
        if (b.x < halfW + 16 || b.x > hRect.width - halfW - 16) return false;
        if (b.y < 146 || b.y > hRect.height - 22) return false;
        if (!mobile && cRect) {
          const cx1 = cRect.left - hRect.left - 18;
          const cy1 = cRect.top - hRect.top - 18;
          const cx2 = cRect.right - hRect.left + 18;
          const cy2 = cRect.bottom - hRect.top + 18;
          const nx1 = b.x - halfW;
          const nx2 = b.x + halfW;
          const ny1 = b.y - cardH - 16;
          const ny2 = b.y;
          const overlapsCopy = !(nx2 < cx1 || nx1 > cx2 || ny2 < cy1 || ny1 > cy2);
          if (overlapsCopy) return false;
        }
        return true;
      });
    }

    function pickRandomBeacon(candidates) {
      const occupiedIds = new Set(activeItems.map((it) => it.beacon.id));
      const free = candidates.filter((b) => !occupiedIds.has(b.id));
      if (!free.length) return null;

      if (activeItems.length === 0) {
        return free[Math.floor(Math.random() * free.length)];
      }

      const MIN_DIST = 235;
      const MAX_DIST = 620;
      const spaced = free.filter((b) => {
        let minD = Infinity;
        for (const a of activeItems) {
          const dx = Math.abs(b.x - a.beacon.x);
          const dy = Math.abs(b.y - a.beacon.y);
          const noOverlap = dx > 255 || dy > 105;
          if (!noOverlap) return false;
          const dist = Math.hypot(dx, dy);
          if (dist < minD) minD = dist;
        }
        return minD >= MIN_DIST && minD <= MAX_DIST;
      });

      const pool = spaced.length ? spaced : free.filter((b) => activeItems.every((a) => Math.hypot(b.x - a.beacon.x, b.y - a.beacon.y) >= 180));
      if (!pool.length) return null;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function spawnOne() {
      const maxActive = window.innerWidth < 768 ? 1 : 3;
      if (activeItems.length >= maxActive) return;

      const safe = getSafeBeacons();
      const beacon = pickRandomBeacon(safe);
      if (!beacon) return;

      const n = NOTIFS[msgIdx % NOTIFS.length];
      msgIdx++;

      const el = document.createElement('div');
      el.className = 'lg-notif';
      el.style.left = `${beacon.x.toFixed(1)}px`;
      el.style.top = `${beacon.y.toFixed(1)}px`;
      el.innerHTML = `
        <span class="lg-notif-beacon" aria-hidden="true"></span>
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
      `;

      stack.appendChild(el);
      const item = { el, beacon };
      activeItems.push(item);
      window.__stealthActiveWaveDotIds.add(beacon.id);

      const dwellMs = 3400 + Math.random() * 1200;
      setTimeout(() => {
        el.classList.add('exiting');
        window.__stealthActiveWaveDotIds.delete(beacon.id);
        setTimeout(() => {
          el.remove();
          const idx = activeItems.indexOf(item);
          if (idx !== -1) activeItems.splice(idx, 1);
        }, 680);
      }, dwellMs);
    }

    window.__stealthSyncWaveNotifs = () => {
      for (const item of activeItems) {
        if (!item.beacon.onScreen) continue;
        item.el.style.left = `${item.beacon.x.toFixed(1)}px`;
        item.el.style.top = `${item.beacon.y.toFixed(1)}px`;
      }
    };

    requestAnimationFrame(() => {
      spawnOne();
      if (!REDUCED_MOTION) {
        setTimeout(spawnOne, 900);
        setTimeout(spawnOne, 1800);
      }
    });

    if (!REDUCED_MOTION) {
      const loop = () => {
        spawnOne();
        setTimeout(loop, 1450 + Math.random() * 850);
      };
      setTimeout(loop, 2400);
    }
  }

  /* ------------------------------------------------------------------------
     4B. 5-Step Process Stepper + Liquid Pill Ruler + Self-Drawing Line Art
     ------------------------------------------------------------------------ */
  const PROCESS_STEPS = [
    {
      num: '01',
      label: 'Target',
      kicker: 'Audience Capture',
      badge: 'Step 01 · Targeting',
      title: 'Drop any competitor handle, reel, or niche.',
      desc: 'Point Stealth at competing YouTube channels, Instagram pages, Google Maps listings, or LinkedIn threads — zero cloud API keys or manual spreadsheets.',
      highlights: ['IG & TikTok rivals', 'YouTube & Shorts', 'Google Maps 1–3★ gaps'],
      svg: `
        <svg class="ps-lineart-svg" viewBox="0 0 380 220" aria-hidden="true">
          <circle class="ps-draw ps-draw--dim" pathLength="100" style="--d:0" cx="190" cy="110" r="82" />
          <circle class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" cx="190" cy="110" r="54" />
          <circle class="ps-draw ps-draw--accent" pathLength="100" style="--d:2" cx="190" cy="110" r="24" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" x1="88" y1="110" x2="292" y2="110" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" x1="190" y1="14" x2="190" y2="206" />
          <rect class="ps-draw" pathLength="100" style="--d:3" x="24" y="34" width="92" height="38" rx="8" />
          <line class="ps-draw ps-draw--accent" pathLength="100" style="--d:4" x1="116" y1="53" x2="168" y2="92" />
          <rect class="ps-draw" pathLength="100" style="--d:3" x="264" y="34" width="92" height="38" rx="8" />
          <line class="ps-draw ps-draw--accent" pathLength="100" style="--d:4" x1="264" y1="53" x2="212" y2="92" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:4" x="24" y="148" width="92" height="38" rx="8" />
          <line class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" x1="116" y1="167" x2="168" y2="128" />
          <circle class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" cx="190" cy="110" r="6" />
          <text class="ps-art-text ps-draw-fill" style="--d:3" x="40" y="57">Instagram</text>
          <text class="ps-art-text ps-draw-fill" style="--d:3" x="284" y="57">YouTube</text>
          <text class="ps-art-text ps-draw-fill" style="--d:4" x="38" y="171">Google Maps</text>
        </svg>
      `,
    },
    {
      num: '02',
      label: 'Extract',
      kicker: 'Intent Harvest',
      badge: 'Step 02 · Live Intent',
      title: 'Pull active buyers before anyone else replies.',
      desc: 'Capture prospects commenting "price?", liking competitor Reels, posting 1–3★ rival reviews, or subscribing right now into your structured local table.',
      highlights: ['"Price?" commenters', 'Liker & follower feeds', '1-click local CSV'],
      svg: `
        <svg class="ps-lineart-svg" viewBox="0 0 380 220" aria-hidden="true">
          <rect class="ps-draw" pathLength="100" style="--d:0" x="44" y="22" width="84" height="30" rx="6" />
          <rect class="ps-draw ps-draw--accent" pathLength="100" style="--d:1" x="148" y="22" width="84" height="30" rx="6" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:1" x="252" y="22" width="84" height="30" rx="6" />
          <path class="ps-draw" pathLength="100" style="--d:2" d="M 76 66 L 304 66 L 216 124 L 216 146 L 164 146 L 164 124 Z" />
          <line class="ps-draw ps-draw--accent" pathLength="100" style="--d:3" x1="190" y1="146" x2="190" y2="164" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:4" x="88" y="164" width="204" height="40" rx="8" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:5" x1="104" y1="184" x2="196" y2="184" />
          <line class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" x1="214" y1="184" x2="274" y2="184" />
          <text class="ps-art-text ps-draw-fill" style="--d:1" x="62" y="40">"Price?"</text>
          <text class="ps-art-text ps-draw-fill" style="--d:1" x="166" y="40">1–3★ Gap</text>
          <text class="ps-art-text ps-draw-fill" style="--d:2" x="266" y="40">Reel Likes</text>
        </svg>
      `,
    },
    {
      num: '03',
      label: 'Warm',
      kicker: 'Chrome Warming',
      badge: 'Step 03 · Human Pacing',
      title: 'Engage at human speed inside your real Chrome.',
      desc: 'No datacenter bots or flagged proxy farms. Stealth visits profiles, watches stories, likes, and replies straight inside your logged-in Chrome browser.',
      highlights: ['Real Chrome profile', 'Randomized delays', 'Zero cloud proxies'],
      svg: `
        <svg class="ps-lineart-svg" viewBox="0 0 380 220" aria-hidden="true">
          <rect class="ps-draw" pathLength="100" style="--d:0" x="42" y="24" width="296" height="172" rx="12" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" x1="42" y1="54" x2="338" y2="54" />
          <circle class="ps-draw ps-draw--accent" pathLength="100" style="--d:1" cx="62" cy="39" r="4" />
          <circle class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" cx="76" cy="39" r="4" />
          <circle class="ps-draw ps-draw--emerald" pathLength="100" style="--d:1" cx="90" cy="39" r="4" />
          <path class="ps-draw ps-draw--accent" pathLength="100" style="--d:2" d="M 68 126 C 98 76, 130 168, 162 118 C 194 68, 224 166, 256 112 C 282 72, 304 128, 314 116" />
          <circle class="ps-draw ps-draw--emerald" pathLength="100" style="--d:4" cx="162" cy="118" r="7" />
          <circle class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" cx="256" cy="112" r="7" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:4" x1="72" y1="170" x2="308" y2="170" />
          <text class="ps-art-text ps-draw-fill" style="--d:3" x="114" y="42">Your Chrome Profile</text>
          <text class="ps-art-text ps-draw-fill" style="--d:4" x="72" y="186">Human pacing: natural 18–47s delays</text>
        </svg>
      `,
    },
    {
      num: '04',
      label: 'Close',
      kicker: 'Revenue Engine',
      badge: 'Step 04 · Direct Close',
      title: 'Turn warm attention into booked sales & growth.',
      desc: 'Send context-rich DMs, WhatsApp handoffs, and creator collaborations triggered by what the prospect actually did — built for freelancers, startups, and teams.',
      highlights: ['Context DMs & replies', 'WhatsApp & CRM push', 'Zero cold blast feel'],
      svg: `
        <svg class="ps-lineart-svg" viewBox="0 0 380 220" aria-hidden="true">
          <rect class="ps-draw" pathLength="100" style="--d:0" x="46" y="34" width="166" height="58" rx="12" />
          <path class="ps-draw" pathLength="100" style="--d:1" d="M 68 92 L 60 110 L 88 92" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:2" x1="66" y1="56" x2="188" y2="56" />
          <line class="ps-draw ps-draw--accent" pathLength="100" style="--d:2" x1="66" y1="72" x2="150" y2="72" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:3" x="168" y="108" width="166" height="64" rx="12" />
          <path class="ps-draw ps-draw--emerald" pathLength="100" style="--d:4" d="M 304 172 L 314 190 L 284 172" />
          <circle class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" cx="298" cy="140" r="14" />
          <polyline class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" points="291,140 296,145 306,135" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:4" x1="186" y1="132" x2="270" y2="132" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:4" x1="186" y1="148" x2="254" y2="148" />
          <text class="ps-art-text ps-draw-fill" style="--d:4" x="186" y="198">Warm reply booked</text>
        </svg>
      `,
    },
    {
      num: '05',
      label: 'Compound',
      kicker: 'Own Forever',
      badge: 'Step 05 · Lifetime Scale',
      title: 'Auto-publish daily. Pay once. Own forever.',
      desc: 'No Claude token bill creeping up every month. No artificial lead limits. Publish daily, export unlimited leads, and compound your channel or revenue permanently.',
      highlights: ['$0 monthly API tax', 'Daily content loop', 'Unlimited lifetime exports'],
      svg: `
        <svg class="ps-lineart-svg" viewBox="0 0 380 220" aria-hidden="true">
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:0" x1="48" y1="182" x2="336" y2="182" />
          <line class="ps-draw ps-draw--dim" pathLength="100" style="--d:0" x1="48" y1="30" x2="48" y2="182" />
          <rect class="ps-draw ps-draw--dim" pathLength="100" style="--d:1" x="72" y="148" width="36" height="34" rx="4" />
          <rect class="ps-draw ps-draw--dim" pathLength="100" style="--d:2" x="126" y="122" width="36" height="60" rx="4" />
          <rect class="ps-draw ps-draw--accent" pathLength="100" style="--d:3" x="180" y="92" width="36" height="90" rx="4" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:4" x="234" y="60" width="36" height="122" rx="4" />
          <rect class="ps-draw ps-draw--emerald" pathLength="100" style="--d:5" x="288" y="34" width="36" height="148" rx="4" />
          <path class="ps-draw ps-draw--accent" pathLength="100" style="--d:4" d="M 76 138 Q 178 112 308 32" />
          <polyline class="ps-draw ps-draw--accent" pathLength="100" style="--d:5" points="294,30 308,32 306,46" />
          <text class="ps-art-text ps-draw-fill" style="--d:5" x="88" y="202">Pay once — growth compounds forever</text>
        </svg>
      `,
    },
  ];

  function initProcessStepper() {
    const outer = document.getElementById('process');
    const rulerSurface = document.getElementById('psRulerSurface');
    const ticksHost = document.getElementById('psRulerTicks');
    const stepsRow = document.getElementById('psStepsRow');
    const liquidPill = document.getElementById('psLiquidPill');
    const liquidNeck = document.getElementById('psLiquidNeck');
    const copyCol = document.getElementById('psCopyCol');
    const counterEl = document.getElementById('psCounter');
    const kickerEl = document.getElementById('psKicker');
    const titleEl = document.getElementById('psStepTitle');
    const descEl = document.getElementById('psStepDesc');
    const listEl = document.getElementById('psHighlights');
    const badgeEl = document.getElementById('psArtBadge');
    const artCanvas = document.getElementById('psArtCanvas');
    const prevBtn = document.getElementById('psPrevBtn');
    const nextBtn = document.getElementById('psNextBtn');
    if (!outer || !stepsRow || !ticksHost || !artCanvas) return;

    const TICK_COUNT = 49; // indices 0, 12, 24, 36, 48 align with the 5 steps
    ticksHost.innerHTML = Array.from({ length: TICK_COUNT }, (_, i) => {
      const major = i % 12 === 0 ? ' major' : '';
      return `<span class="ps-tick${major}" data-ti="${i}"></span>`;
    }).join('');
    const tickEls = Array.from(ticksHost.querySelectorAll('.ps-tick'));

    stepsRow.innerHTML = PROCESS_STEPS.map((s, idx) => `
      <button type="button" class="ps-step-btn" role="tab" aria-selected="${idx === 0}" data-step="${idx}">
        <span class="ps-step-orb">${s.num}</span>
        <span class="ps-step-label">${s.label}</span>
      </button>
    `).join('');
    const stepBtns = Array.from(stepsRow.querySelectorAll('.ps-step-btn'));

    let activeIdx = 0;
    let lastPillX = null;
    let neckTimer = null;
    let manualLockUntil = 0;

    function updateTicks(idx) {
      const anchor = idx * 12;
      tickEls.forEach((el, ti) => {
        const dist = Math.abs(ti - anchor);
        const swell = Math.max(0, 1 - dist / 7);
        el.style.transform = `scaleY(${(1 + swell * 1.18).toFixed(2)})`;
        el.classList.toggle('hot', dist <= 3);
      });
    }

    function positionLiquidPill(idx, animateNeck) {
      const btn = stepBtns[idx];
      const orb = btn?.querySelector('.ps-step-orb');
      if (!orb || !rulerSurface || !liquidPill) return;
      const surfRect = rulerSurface.getBoundingClientRect();
      const orbRect = orb.getBoundingClientRect();
      if (!surfRect.width) return;

      const targetX = orbRect.left - surfRect.left + orbRect.width / 2;
      liquidPill.style.left = `${targetX.toFixed(1)}px`;

      if (liquidNeck) {
        if (animateNeck && lastPillX !== null && Math.abs(targetX - lastPillX) > 4 && !REDUCED_MOTION) {
          const midX = (targetX + lastPillX) / 2;
          const span = Math.min(180, Math.abs(targetX - lastPillX) * 0.52 + 46);
          liquidNeck.style.left = `${midX.toFixed(1)}px`;
          liquidNeck.style.width = `${span.toFixed(1)}px`;
          if (neckTimer) clearTimeout(neckTimer);
          neckTimer = setTimeout(() => {
            liquidNeck.style.left = `${targetX.toFixed(1)}px`;
            liquidNeck.style.width = '50px';
          }, 150);
        } else {
          liquidNeck.style.left = `${targetX.toFixed(1)}px`;
          liquidNeck.style.width = '50px';
        }
      }
      lastPillX = targetX;
    }

    function applyStep(idx, options = {}) {
      const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx));
      if (clamped === activeIdx && !options.force) return;
      activeIdx = clamped;
      const s = PROCESS_STEPS[clamped];

      stepBtns.forEach((b, i) => {
        b.setAttribute('aria-selected', i === clamped ? 'true' : 'false');
        b.classList.toggle('passed', i < clamped);
      });

      if (copyCol && !options.skipAnim) {
        copyCol.classList.remove('ps-swap');
        void copyCol.offsetWidth;
        copyCol.classList.add('ps-swap');
      }

      if (counterEl) counterEl.textContent = `${s.num} / 05`;
      if (kickerEl) kickerEl.textContent = s.kicker;
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      if (listEl) listEl.innerHTML = s.highlights.map((h) => `<li>${h}</li>`).join('');
      if (badgeEl) badgeEl.textContent = s.badge;
      artCanvas.innerHTML = s.svg;

      if (prevBtn) prevBtn.disabled = clamped === 0;
      if (nextBtn) {
        const span = nextBtn.querySelector('span');
        if (span) span.textContent = clamped === PROCESS_STEPS.length - 1 ? 'Start Free' : 'Next Step';
      }

      updateTicks(clamped);
      positionLiquidPill(clamped, !options.skipAnim);
    }

    function jumpToStep(idx) {
      manualLockUntil = performance.now() + 850;
      applyStep(idx);
      if (window.innerWidth >= 960) {
        const scrollable = outer.offsetHeight - window.innerHeight;
        if (scrollable > 120) {
          const topStart = window.scrollY + outer.getBoundingClientRect().top - 64;
          const frac = idx / (PROCESS_STEPS.length - 1);
          window.scrollTo({
            top: Math.max(0, topStart + scrollable * frac * 0.92),
            behavior: REDUCED_MOTION ? 'auto' : 'smooth',
          });
        }
      }
    }

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => jumpToStep(Number(btn.getAttribute('data-step'))));
    });

    prevBtn?.addEventListener('click', () => {
      if (activeIdx > 0) jumpToStep(activeIdx - 1);
    });

    nextBtn?.addEventListener('click', () => {
      if (activeIdx < PROCESS_STEPS.length - 1) jumpToStep(activeIdx + 1);
      else window.openLicenseModal?.('quote');
    });

    rulerSurface?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpToStep((activeIdx + 1) % PROCESS_STEPS.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpToStep((activeIdx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
      }
    });

    const onScroll = () => {
      if (window.innerWidth < 960 || performance.now() < manualLockUntil) return;
      const rect = outer.getBoundingClientRect();
      const total = Math.max(1, outer.offsetHeight - window.innerHeight * 0.85);
      const passed = -rect.top + 80;
      if (passed < -40 || passed > total + 120) return;
      const progress = Math.max(0, Math.min(0.999, passed / total));
      const targetIdx = Math.min(PROCESS_STEPS.length - 1, Math.floor(progress * PROCESS_STEPS.length));
      if (targetIdx !== activeIdx) applyStep(targetIdx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => positionLiquidPill(activeIdx, false), { passive: true });
    window.addEventListener('load', () => positionLiquidPill(activeIdx, false), { once: true });

    applyStep(0, { force: true, skipAnim: true });
    requestAnimationFrame(() => positionLiquidPill(0, false));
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
     14. Seat Selector + Clean Reserve Access Modal
     ------------------------------------------------------------------------ */
  let selectedSeatCount = 1;

  function syncAllSeatUI(seats) {
    const n = Math.max(1, parseInt(seats || '1', 10));
    selectedSeatCount = n;
    const word = n === 1 ? 'Seat' : 'Seats';
    const countEl = document.getElementById('seatCountText');
    const ctaEl = document.getElementById('seatCtaLabel');
    const modalLabel = document.getElementById('modalSeatLabel');
    const slider = document.getElementById('seatSlider');

    if (countEl) countEl.textContent = `${n} ${word}`;
    if (ctaEl) ctaEl.textContent = `Request Quote (${n} ${word})`;
    if (modalLabel) modalLabel.textContent = n >= 10 ? '10+ Seats' : `${n} ${word}`;
    if (slider && n <= 25) slider.value = String(n);

    document.querySelectorAll('.beta-pill').forEach((p) => {
      const pVal = parseInt(p.getAttribute('data-seats') || '1', 10);
      p.classList.toggle('active', pVal === n || (pVal === 10 && n >= 10));
    });
  }

  window.updateSeats = (val) => syncAllSeatUI(val);
  window.selectModalSeats = (n) => syncAllSeatUI(n);

  window.openLicenseModal = () => {
    const banner = document.getElementById('quoteStatusBanner');
    const btn = document.getElementById('quoteSubmitBtn');
    const txtEl = btn?.querySelector('.button05_text');
    const innerEl = btn?.querySelector('.button05_inner');
    if (banner) banner.style.display = 'none';
    if (btn) btn.disabled = false;
    if (txtEl) txtEl.textContent = 'Reserve Access';
    if (innerEl) innerEl.setAttribute('data-text', 'Reserve Access');
    document.getElementById('licenseModal')?.classList.add('open');
  };

  window.closeLicenseModal = () => {
    document.getElementById('licenseModal')?.classList.remove('open');
  };

  window.submitWebsiteQuoteForm = async () => {
    const email = (document.getElementById('quoteEmail')?.value || '').trim();
    const seats = selectedSeatCount || 1;
    const banner = document.getElementById('quoteStatusBanner');
    const btn = document.getElementById('quoteSubmitBtn');
    const txtEl = btn?.querySelector('.button05_text');
    const innerEl = btn?.querySelector('.button05_inner');

    if (banner) {
      banner.style.display = 'block';
      banner.style.background = 'var(--emerald-soft)';
      banner.style.color = 'var(--emerald-bright)';
      banner.textContent = email
        ? `For now, beta access is reserved for a limited number of people (${seats} seat${seats === 1 ? '' : 's'} noted). We'll let you know at ${email} as soon as spots open.`
        : `For now, beta access is reserved for a limited number of people (${seats} seat${seats === 1 ? '' : 's'} noted). Add your email above if you want us to let you know when spots open.`;
    }
    if (txtEl) txtEl.textContent = 'Access Reserved';
    if (innerEl) innerEl.setAttribute('data-text', 'Access Reserved');

    try {
      const metaAdmin = (document.querySelector('meta[name="stealth-admin-url"]')?.getAttribute('content') || '').trim().replace(/\/$/, '');
      const storedAdmin = (localStorage.getItem('STEALTH_ADMIN_URL') || '').trim().replace(/\/$/, '');
      const baseAdmin = window.STEALTH_ADMIN_URL || metaAdmin || storedAdmin || '';
      const endpoint = window.STEALTH_QUOTES_API || (baseAdmin ? `${baseAdmin}/api/quotes/request` : '');
      if (endpoint && email) {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, seats }),
        }).catch(() => {});
      }
    } catch (e) {}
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
    initProcessStepper();
    initSegmentedGroups();
    initMarquee();
    initCustomers();
    window.renderFaq();
    initCtaDome();
    window.updateSeats(1);
  });
})();

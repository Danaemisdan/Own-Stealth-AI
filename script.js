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
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.setAttribute('data-inview', 'true');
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
      { app: 'Instagram', icon: 'instagram', time: 'now', msg: 'New comment on rival Reel: "How much?" — DM sent' },
      { app: 'WhatsApp', icon: 'whatsapp', time: 'now', msg: 'Lead replied: "Send pricing & availability today"' },
      { app: 'YouTube', icon: 'youtube', time: '1m ago', msg: 'Subscriber gained from competitor video reply' },
      { app: 'Google Maps', icon: 'googlemaps', time: '2m ago', msg: 'New 2★ review found nearby — intro offer queued' },
      { app: 'LinkedIn', icon: 'linkedin', time: '2m ago', msg: 'Founder accepted connection & viewed your profile' },
      { app: 'TikTok', icon: 'tiktok', time: '3m ago', msg: '14 active buyers captured from trending thread' },
    ];

    const activeItems = [];
    let msgIdx = 0;

    function getSafeBeacons() {
      const beacons = window.__stealthWaveBeacons || [];
      const hRect = heroEl.getBoundingClientRect();
      const cRect = contentEl?.getBoundingClientRect();
      const mobile = hRect.width < 768;
      const cardW = mobile ? 266 : 312;
      const cardH = 92;
      const halfW = cardW / 2;

      return beacons.filter((b) => {
        if (!b.onScreen) return false;
        if (b.x < halfW + 24 || b.x > hRect.width - halfW - 24) return false;
        if (b.y < 162 || b.y > hRect.height - 26) return false;
        if (!mobile && cRect) {
          const cx1 = cRect.left - hRect.left - 22;
          const cy1 = cRect.top - hRect.top - 22;
          const cx2 = cRect.right - hRect.left + 22;
          const cy2 = cRect.bottom - hRect.top + 22;
          const nx1 = b.x - halfW;
          const nx2 = b.x + halfW;
          const ny1 = b.y - cardH - 18;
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

      const MIN_DIST = 265;
      const MAX_DIST = 610;
      const nonOverlapping = free.filter((b) => {
        for (const a of activeItems) {
          const dx = Math.abs(b.x - a.beacon.x);
          const dy = Math.abs(b.y - a.beacon.y);
          if (dx <= 346 && dy <= 118) return false;
        }
        return true;
      });
      if (!nonOverlapping.length) return null;

      const spaced = nonOverlapping.filter((b) => {
        let minD = Infinity;
        for (const a of activeItems) {
          const dist = Math.hypot(b.x - a.beacon.x, b.y - a.beacon.y);
          if (dist < minD) minD = dist;
        }
        return minD >= MIN_DIST && minD <= MAX_DIST;
      });

      const pool = spaced.length ? spaced : nonOverlapping;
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

      const dwellMs = 3600 + Math.random() * 1100;
      setTimeout(() => {
        el.classList.add('exiting');
        window.__stealthActiveWaveDotIds.delete(beacon.id);
        setTimeout(() => {
          el.remove();
          const idx = activeItems.indexOf(item);
          if (idx !== -1) activeItems.splice(idx, 1);
        }, 740);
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
        setTimeout(spawnOne, 950);
        setTimeout(spawnOne, 1900);
      }
    });

    if (!REDUCED_MOTION) {
      const loop = () => {
        spawnOne();
        setTimeout(loop, 1500 + Math.random() * 850);
      };
      setTimeout(loop, 2500);
    }
  }

  /* ------------------------------------------------------------------------
     4B. 5-Step Process Stepper (Capsule Sliding Pill + Isometric Line Art)
     ------------------------------------------------------------------------ */
  const PS_HALFTONE_DEF = `
    <defs>
      <pattern id="psHalftone" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="1.8" cy="1.8" r="0.65" fill="currentColor" opacity="0.28" />
      </pattern>
    </defs>
  `;

  const PROCESS_STEPS = [
    {
      num: '1',
      pillLabel: 'Target rivals',
      title: 'Target rivals',
      desc: 'Add any competitor Instagram account, YouTube channel, or Maps listing in seconds.',
      svg: `
        <svg class="ps-art" viewBox="0 0 600 440" aria-hidden="true">
          ${PS_HALFTONE_DEF}
          <path class="ps-d" d="M 54 220 L 546 220 M 148 110 L 502 152 M 148 330 L 502 288" />
          <!-- Back layer window: Maps -->
          <polygon class="ps-w" style="--g:1" points="396,112 514,122 514,322 396,332" />
          <polygon class="ps-h" style="--g:1" points="408,128 502,136 502,306 408,314" />
          <polygon class="ps-l" pathLength="100" style="--g:1" points="396,112 514,122 514,322 396,332" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:2" cx="455" cy="212" r="24" />
          <circle class="ps-l" pathLength="100" style="--g:2" cx="455" cy="212" r="8" />
          <!-- Middle layer window: YouTube -->
          <polygon class="ps-w" style="--g:3" points="306,102 434,114 434,330 306,342" />
          <polygon class="ps-l" pathLength="100" style="--g:3" points="306,102 434,114 434,330 306,342" />
          <rect class="ps-h" style="--g:4" x="322" y="156" width="96" height="62" rx="4" />
          <polygon class="ps-l ps-accent" pathLength="100" style="--g:4" points="360,174 360,202 386,188" />
          <line class="ps-z" pathLength="100" style="--g:4" x1="322" y1="242" x2="412" y2="245" />
          <line class="ps-z" pathLength="100" style="--g:5" x1="322" y1="262" x2="390" y2="264" />
          <!-- Front main browser window: Competitor feed -->
          <polygon class="ps-w" style="--g:5" points="86,114 274,98 274,344 86,328" />
          <polygon class="ps-l" pathLength="100" style="--g:5" points="86,114 274,98 274,344 86,328" />
          <line class="ps-z" pathLength="100" style="--g:6" x1="86" y1="146" x2="274" y2="132" />
          <circle class="ps-l" pathLength="100" style="--g:6" cx="106" cy="128" r="3" />
          <circle class="ps-l" pathLength="100" style="--g:6" cx="118" cy="127" r="3" />
          <circle class="ps-l" pathLength="100" style="--g:6" cx="130" cy="126" r="3" />
          <!-- Halftone radar & crosshair inside main frame -->
          <circle class="ps-h" style="--g:7" cx="180" cy="232" r="56" />
          <circle class="ps-l" pathLength="100" style="--g:7" cx="180" cy="232" r="56" />
          <circle class="ps-l ps-accent" pathLength="100" style="--g:8" cx="180" cy="232" r="34" />
          <circle class="ps-l" pathLength="100" style="--g:8" cx="180" cy="232" r="12" />
          <line class="ps-z" pathLength="100" style="--g:8" x1="112" y1="232" x2="248" y2="232" />
          <line class="ps-z" pathLength="100" style="--g:8" x1="180" y1="164" x2="180" y2="300" />
          <text class="ps-t" style="--g:5" x="148" y="84">Competitor channels</text>
          <text class="ps-t" style="--g:7" x="342" y="84">Live target feeds</text>
        </svg>
      `,
    },
    {
      num: '2',
      pillLabel: 'Spot buyers',
      title: 'Spot active buyers',
      desc: 'Pull people asking for pricing, liking rival posts, or leaving 1–3★ competitor reviews right now.',
      svg: `
        <svg class="ps-art" viewBox="0 0 600 440" aria-hidden="true">
          ${PS_HALFTONE_DEF}
          <path class="ps-d" d="M 70 156 L 530 156 M 110 296 L 490 296" />
          <!-- Left floating signal cards -->
          <rect class="ps-w" style="--g:1" x="74" y="86" width="144" height="58" rx="8" />
          <rect class="ps-h" style="--g:1" x="82" y="94" width="128" height="42" rx="4" />
          <rect class="ps-l ps-accent" pathLength="100" style="--g:1" x="74" y="86" width="144" height="58" rx="8" />
          <line class="ps-z" pathLength="100" style="--g:2" x1="92" y1="108" x2="176" y2="108" />
          <line class="ps-z" pathLength="100" style="--g:2" x1="92" y1="122" x2="152" y2="122" />

          <rect class="ps-w" style="--g:2" x="228" y="74" width="144" height="58" rx="8" />
          <rect class="ps-l" pathLength="100" style="--g:2" x="228" y="74" width="144" height="58" rx="8" />
          <line class="ps-z" pathLength="100" style="--g:3" x1="246" y1="96" x2="334" y2="96" />
          <line class="ps-z" pathLength="100" style="--g:3" x1="246" y1="110" x2="306" y2="110" />

          <rect class="ps-w" style="--g:3" x="382" y="86" width="144" height="58" rx="8" />
          <rect class="ps-l ps-emerald" pathLength="100" style="--g:3" x="382" y="86" width="144" height="58" rx="8" />
          <line class="ps-z" pathLength="100" style="--g:4" x1="400" y1="108" x2="486" y2="108" />
          <line class="ps-z" pathLength="100" style="--g:4" x1="400" y1="122" x2="458" y2="122" />

          <!-- Isometric Funnel Stage -->
          <polygon class="ps-w" style="--g:4" points="146,174 454,174 338,256 262,256" />
          <polygon class="ps-h" style="--g:4" points="166,184 434,184 332,248 268,248" />
          <polygon class="ps-l" pathLength="100" style="--g:4" points="146,174 454,174 338,256 262,256" />

          <!-- Structured output card below -->
          <rect class="ps-w" style="--g:6" x="150" y="284" width="300" height="106" rx="10" />
          <rect class="ps-l" pathLength="100" style="--g:6" x="150" y="284" width="300" height="106" rx="10" />
          <line class="ps-z" pathLength="100" style="--g:7" x1="176" y1="316" x2="366" y2="316" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:7" cx="406" cy="316" r="8" />
          <line class="ps-z" pathLength="100" style="--g:8" x1="176" y1="344" x2="342" y2="344" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:8" cx="406" cy="344" r="8" />
          <line class="ps-z" pathLength="100" style="--g:9" x1="176" y1="370" x2="380" y2="370" />
          <text class="ps-t" style="--g:3" x="108" y="68">"How much?"</text>
          <text class="ps-t" style="--g:4" x="268" y="56">1–3★ review</text>
          <text class="ps-t" style="--g:4" x="424" y="68">Reel likes</text>
        </svg>
      `,
    },
    {
      num: '3',
      pillLabel: 'Build trust',
      title: 'Warm buyers naturally',
      desc: 'Engage at genuine human speed directly from your signed-in local browser session with zero cloud bots.',
      svg: `
        <svg class="ps-art" viewBox="0 0 600 440" aria-hidden="true">
          ${PS_HALFTONE_DEF}
          <path class="ps-d" d="M 52 220 L 548 220 M 300 54 L 300 386" />
          <!-- Isometric main local session card -->
          <rect class="ps-w" style="--g:1" x="88" y="76" width="424" height="278" rx="14" />
          <rect class="ps-l" pathLength="100" style="--g:1" x="88" y="76" width="424" height="278" rx="14" />
          <line class="ps-z" pathLength="100" style="--g:2" x1="88" y1="114" x2="512" y2="114" />
          <circle class="ps-l ps-accent" pathLength="100" style="--g:2" cx="114" cy="95" r="4" />
          <circle class="ps-l" pathLength="100" style="--g:2" cx="130" cy="95" r="4" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:2" cx="146" cy="95" r="4" />
          <!-- Address capsule -->
          <rect class="ps-z" pathLength="100" style="--g:3" x="174" y="86" width="218" height="18" rx="9" />
          <!-- Left halftone avatar panel -->
          <rect class="ps-h" style="--g:4" x="114" y="138" width="128" height="190" rx="8" />
          <rect class="ps-z" pathLength="100" style="--g:4" x="114" y="138" width="128" height="190" rx="8" />
          <circle class="ps-l" pathLength="100" style="--g:5" cx="178" cy="196" r="24" />
          <path class="ps-l" pathLength="100" style="--g:5" d="M 142 262 C 142 238, 214 238, 214 262" />
          <!-- Right organic sine wave curve -->
          <rect class="ps-w" style="--g:5" x="266" y="138" width="222" height="190" rx="8" />
          <rect class="ps-l" pathLength="100" style="--g:5" x="266" y="138" width="222" height="190" rx="8" />
          <path class="ps-l ps-accent" pathLength="100" style="--g:6" d="M 284 242 C 314 178, 344 294, 376 226 C 408 164, 438 278, 470 212" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:7" cx="376" cy="226" r="7" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:8" cx="470" cy="212" r="7" />
          <line class="ps-z" pathLength="100" style="--g:7" x1="286" y1="298" x2="466" y2="298" />
          <text class="ps-t" style="--g:6" x="304" y="166">Natural pacing curve</text>
        </svg>
      `,
    },
    {
      num: '4',
      pillLabel: 'Close deals',
      title: 'Turn interest into sales',
      desc: 'Send timely, context-aware DMs on Instagram, LinkedIn, or WhatsApp while buyer intent is hottest.',
      svg: `
        <svg class="ps-art" viewBox="0 0 600 440" aria-hidden="true">
          ${PS_HALFTONE_DEF}
          <path class="ps-d" d="M 80 120 L 520 320 M 80 320 L 520 120" />
          <!-- Back layered CRM card -->
          <rect class="ps-w" style="--g:1" x="258" y="88" width="256" height="184" rx="12" />
          <rect class="ps-h" style="--g:1" x="272" y="102" width="228" height="156" rx="8" />
          <rect class="ps-l" pathLength="100" style="--g:1" x="258" y="88" width="256" height="184" rx="12" />
          <!-- Incoming question bubble -->
          <rect class="ps-w" style="--g:3" x="84" y="104" width="234" height="86" rx="12" />
          <rect class="ps-l" pathLength="100" style="--g:3" x="84" y="104" width="234" height="86" rx="12" />
          <path class="ps-l" pathLength="100" style="--g:4" d="M 114 190 L 100 214 L 140 190" />
          <line class="ps-z" pathLength="100" style="--g:4" x1="108" y1="136" x2="274" y2="136" />
          <line class="ps-z" pathLength="100" style="--g:5" x1="108" y1="158" x2="232" y2="158" />
          <!-- Warm reply + closed deal card front -->
          <rect class="ps-w" style="--g:6" x="218" y="218" width="292" height="126" rx="14" />
          <rect class="ps-l ps-emerald" pathLength="100" style="--g:6" x="218" y="218" width="292" height="126" rx="14" />
          <line class="ps-z" pathLength="100" style="--g:7" x1="246" y1="258" x2="404" y2="258" />
          <line class="ps-z" pathLength="100" style="--g:7" x1="246" y1="282" x2="378" y2="282" />
          <line class="ps-z" pathLength="100" style="--g:8" x1="246" y1="306" x2="340" y2="306" />
          <circle class="ps-h" style="--g:8" cx="458" cy="282" r="24" />
          <circle class="ps-l ps-emerald" pathLength="100" style="--g:8" cx="458" cy="282" r="24" />
          <polyline class="ps-l ps-emerald" pathLength="100" style="--g:9" points="446,282 454,290 472,272" />
          <text class="ps-t" style="--g:5" x="110" y="92">Buyer DM</text>
          <text class="ps-t" style="--g:8" x="234" y="366">Warm reply -> closed sale</text>
        </svg>
      `,
    },
    {
      num: '5',
      pillLabel: 'Scale forever',
      title: 'Compound growth forever',
      desc: 'Publish daily, export unlimited buyer lists locally, and scale permanently without monthly API fees.',
      svg: `
        <svg class="ps-art" viewBox="0 0 600 440" aria-hidden="true">
          ${PS_HALFTONE_DEF}
          <path class="ps-d" d="M 88 334 L 516 334 M 88 274 L 516 274 M 88 214 L 516 214 M 88 154 L 516 154" />
          <!-- Axis -->
          <line class="ps-z" pathLength="100" style="--g:1" x1="94" y1="334" x2="510" y2="334" />
          <line class="ps-z" pathLength="100" style="--g:1" x1="94" y1="86" x2="94" y2="334" />
          <!-- Rising 3D bars with halftone shading -->
          <rect class="ps-w" style="--g:2" x="128" y="276" width="52" height="58" rx="5" />
          <rect class="ps-l" pathLength="100" style="--g:2" x="128" y="276" width="52" height="58" rx="5" />
          <rect class="ps-w" style="--g:3" x="204" y="232" width="52" height="102" rx="5" />
          <rect class="ps-h" style="--g:3" x="210" y="238" width="40" height="90" rx="3" />
          <rect class="ps-l" pathLength="100" style="--g:3" x="204" y="232" width="52" height="102" rx="5" />
          <rect class="ps-w" style="--g:4" x="280" y="182" width="52" height="152" rx="5" />
          <rect class="ps-h" style="--g:4" x="286" y="188" width="40" height="140" rx="3" />
          <rect class="ps-l ps-accent" pathLength="100" style="--g:4" x="280" y="182" width="52" height="152" rx="5" />
          <rect class="ps-w" style="--g:5" x="356" y="132" width="52" height="202" rx="5" />
          <rect class="ps-h" style="--g:5" x="362" y="138" width="40" height="190" rx="3" />
          <rect class="ps-l ps-emerald" pathLength="100" style="--g:5" x="356" y="132" width="52" height="202" rx="5" />
          <rect class="ps-w" style="--g:6" x="432" y="88" width="52" height="246" rx="5" />
          <rect class="ps-h" style="--g:6" x="438" y="94" width="40" height="234" rx="3" />
          <rect class="ps-l ps-emerald" pathLength="100" style="--g:6" x="432" y="88" width="52" height="246" rx="5" />
          <!-- Exponential growth line -->
          <path class="ps-l ps-accent" pathLength="100" style="--g:7" d="M 118 264 Q 290 220 462 72" />
          <polyline class="ps-l ps-accent" pathLength="100" style="--g:8" points="444,70 462,72 458,90" />
          <text class="ps-t" style="--g:8" x="150" y="368">Zero API tax · Compounding reach &amp; exports</text>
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
    const circleBadge = document.getElementById('psCircleBadge');
    const copyCol = document.getElementById('psCopyCol');
    const titleEl = document.getElementById('psStepTitle');
    const descEl = document.getElementById('psStepDesc');
    const artCanvas = document.getElementById('psArtCanvas');
    if (!outer || !stepsRow || !ticksHost || !artCanvas) return;

    const TICK_COUNT = 54;
    ticksHost.innerHTML = Array.from({ length: TICK_COUNT }, (_, i) =>
      `<span class="ps-tick" data-ti="${i}"></span>`
    ).join('');
    const tickEls = Array.from(ticksHost.querySelectorAll('.ps-tick'));

    stepsRow.innerHTML = PROCESS_STEPS.map((s, idx) => `
      <button type="button" class="ps-node-btn" role="tab" aria-selected="${idx === 0}" data-step="${idx}">
        <span class="ps-node-dot">${s.num}</span>
        <span class="ps-node-name">${s.pillLabel}</span>
      </button>
    `).join('');
    const stepBtns = Array.from(stepsRow.querySelectorAll('.ps-node-btn'));

    let activeIdx = 0;
    let lastPillCenter = null;
    let neckTimer = null;
    let manualLockUntil = 0;
    let targetProgress = 0;
    let smoothedProgress = 0;
    let stepperVisible = true;
    observeVisibility(outer, (v) => { stepperVisible = v; });

    function syncCapsuleAndTicks(animateNeck) {
      const btn = stepBtns[activeIdx];
      if (!btn || !rulerSurface || !liquidPill) return;
      const surfWidth = rulerSurface.clientWidth;
      const widthPx = btn.offsetWidth + 2;
      const leftPx = stepsRow.offsetLeft + btn.offsetLeft - 1;
      if (!surfWidth || !widthPx) return;

      const centerPx = leftPx + widthPx / 2;
      liquidPill.style.left = `${leftPx.toFixed(1)}px`;
      liquidPill.style.width = `${widthPx.toFixed(1)}px`;

      if (liquidNeck) {
        if (animateNeck && lastPillCenter !== null && Math.abs(centerPx - lastPillCenter) > 8 && !REDUCED_MOTION) {
          const neckLeft = Math.min(lastPillCenter, centerPx) - 18;
          const neckSpan = Math.max(44, Math.min(210, Math.abs(centerPx - lastPillCenter) * 0.65 + 42));
          liquidNeck.style.left = `${neckLeft.toFixed(1)}px`;
          liquidNeck.style.width = `${neckSpan.toFixed(1)}px`;
          if (neckTimer) clearTimeout(neckTimer);
          neckTimer = setTimeout(() => {
            liquidNeck.style.left = `${(centerPx - 22).toFixed(1)}px`;
            liquidNeck.style.width = '44px';
          }, 150);
        } else {
          liquidNeck.style.left = `${(centerPx - 22).toFixed(1)}px`;
          liquidNeck.style.width = '44px';
        }
      }
      lastPillCenter = centerPx;

      // Hide ruler ticks covered by any step button & swell ticks flanking the pill
      const surfRect = rulerSurface.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const btnBoxes = stepBtns.map((b) => b.getBoundingClientRect());
      const pillRight = btnRect.right;
      tickEls.forEach((tick) => {
        const tRect = tick.getBoundingClientRect();
        const tx = tRect.left + tRect.width / 2;
        const isCovered = btnBoxes.some((box) => tx >= box.left - 4 && tx <= box.right + 4);
        tick.classList.toggle('covered', isCovered);
        if (!isCovered && surfRect.width) {
          const distEdge = Math.min(Math.abs(tx - btnRect.left), Math.abs(tx - pillRight));
          const swell = Math.max(0, 1 - distEdge / 68);
          tick.style.transform = `scaleY(${(1 + swell * 0.55).toFixed(2)})`;
          tick.classList.toggle('hot', distEdge < 34);
        }
      });
    }

    function applyStep(idx, options = {}) {
      const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx));
      if (clamped === activeIdx && !options.force) return;
      activeIdx = clamped;
      const s = PROCESS_STEPS[clamped];

      stepBtns.forEach((b, i) => {
        b.setAttribute('aria-selected', i === clamped ? 'true' : 'false');
      });

      if (copyCol && !options.skipAnim) {
        copyCol.classList.remove('ps-swap');
        void copyCol.offsetWidth;
        copyCol.classList.add('ps-swap');
      }

      if (circleBadge) circleBadge.textContent = s.num;
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      artCanvas.innerHTML = s.svg;

      requestAnimationFrame(() => syncCapsuleAndTicks(!options.skipAnim));
    }

    function jumpToStep(idx) {
      manualLockUntil = performance.now() + 900;
      targetProgress = idx / (PROCESS_STEPS.length - 1);
      smoothedProgress = targetProgress;
      applyStep(idx);
      const scrollable = outer.offsetHeight - window.innerHeight * 0.85;
      if (scrollable > 100) {
        const topStart = window.scrollY + outer.getBoundingClientRect().top - 58;
        const frac = idx / (PROCESS_STEPS.length - 1);
        window.scrollTo({
          top: Math.max(0, topStart + scrollable * frac * 0.92),
          behavior: REDUCED_MOTION ? 'auto' : 'smooth',
        });
      }
    }

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => jumpToStep(Number(btn.getAttribute('data-step'))));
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

    const onWheelLock = (e) => {
      if (REDUCED_MOTION || performance.now() < manualLockUntil) return;
      const rect = outer.getBoundingClientRect();
      const stickyFrame = outer.querySelector('.process-sticky-frame');
      const frameH = stickyFrame?.offsetHeight || 620;
      const inStickyZone = rect.top <= 62 && rect.bottom >= frameH + 70;
      if (!inStickyZone) return;

      // Normalize huge trackpad / fast wheel flicks so user sees every step at constant pace
      const MAX_STEP_PX = 42;
      if (Math.abs(e.deltaY) > MAX_STEP_PX) {
        e.preventDefault();
        window.scrollBy({ top: Math.sign(e.deltaY) * MAX_STEP_PX, behavior: 'auto' });
      }
    };
    window.addEventListener('wheel', onWheelLock, { passive: false });

    const onScroll = () => {
      if (performance.now() < manualLockUntil) return;
      const rect = outer.getBoundingClientRect();
      const total = Math.max(1, outer.offsetHeight - window.innerHeight * 0.85);
      const passed = -rect.top + 80;
      targetProgress = Math.max(0, Math.min(0.999, passed / total));
    };

    function stepLoop() {
      if (stepperVisible && performance.now() >= manualLockUntil) {
        const diff = targetProgress - smoothedProgress;
        if (Math.abs(diff) > 0.002) {
          // Uniform constant max pace so scrolling fast or slow steps smoothly 1->5
          const maxStep = 0.015;
          smoothedProgress += Math.sign(diff) * Math.min(Math.abs(diff), maxStep);
          const nextIdx = Math.min(PROCESS_STEPS.length - 1, Math.floor(smoothedProgress * PROCESS_STEPS.length));
          if (nextIdx !== activeIdx) applyStep(nextIdx);
        }
      }
      if (!REDUCED_MOTION) requestAnimationFrame(stepLoop);
    }
    if (!REDUCED_MOTION) requestAnimationFrame(stepLoop);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => syncCapsuleAndTicks(false), { passive: true });
    window.addEventListener('load', () => syncCapsuleAndTicks(false), { once: true });

    applyStep(0, { force: true, skipAnim: true });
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
    { name: 'Instagram', icon: 'instagram', connected: true, desc: 'Pulls Reel "others" likers, price-asking comments & competitor followers — warms & DMs straight from your browser session.' },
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
        selectTab((activeIdx + 1) % CUSTOMERS.length);
      }, 3400);
    }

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
      a: 'Claude/OpenAI agents charge you for every single prompt, research step, and lead forever — easily $200–$1,200+/month at scale. Monthly SaaS tools also charge forever and lock your data behind credits. Stealth runs locally on your own computer, so you pay once and own it forever with zero recurring token burn.',
    },
    {
      topic: 'growth',
      q: 'How does Stealth actually grow our brand instead of just sending cold spam?',
      a: 'Cold-spam bots blast strangers from fake cloud IPs and burn your reputation with zero organic growth. Stealth pulls buyers already interested in your competitors (Reel likers, "price?" comments, 1–3★ rival reviews), warms them naturally inside your real session, DMs with context, and auto-publishes your proof posts daily across Instagram, LinkedIn, Facebook, and X.',
    },
    {
      topic: 'pricing',
      q: 'Are there monthly lead caps, export limits, or per-seat SaaS taxes?',
      a: 'No. Every lead scraped from Google Maps, websites, and social channels is stored locally in your own database. You can export unlimited CSV/Excel sheets anytime without paying extra credit packs.',
    },
    {
      topic: 'safety',
      q: 'Will running Stealth get our Instagram or LinkedIn accounts banned?',
      a: 'Stealth runs inside your genuine local browser profile — never headless datacenter bots. It enforces human typing speeds, randomized warm-up pauses, and daily action budgets so your accounts stay safe.',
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
     11B. Interactive Spaced Dot-Matrix Gain Chart (#gainParticlesCanvas)
     Hover/pointer disturbs nearby dots; springs return each dot to its spot.
     ------------------------------------------------------------------------ */
  function initGainParticles() {
    const canvas = document.getElementById('gainParticlesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0, h = 0, isVisible = false;
    let pointerX = -9999, pointerY = -9999;
    let dots = [];

    function curveYNorm(u) {
      if (u <= 0.28) return 0.90 - (u / 0.28) * 0.12;
      if (u <= 0.62) return 0.78 - ((u - 0.28) / 0.34) * 0.32;
      return 0.46 - ((u - 0.62) / 0.38) * 0.40;
    }

    function buildGrid() {
      dots = [];
      const spacing = 11;
      for (let hx = 6; hx < w - 4; hx += spacing) {
        const u = hx / Math.max(1, w);
        const topY = curveYNorm(u) * h;
        const zone = u < 0.28 ? 'api' : u < 0.62 ? 'saas' : 'stealth';
        for (let hy = h - 6; hy >= topY; hy -= spacing) {
          dots.push({
            hx, hy,
            x: hx, y: hy,
            vx: 0, vy: 0,
            zone,
          });
        }
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(300, rect.width);
      h = Math.max(160, rect.height);
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      buildGrid();
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    observeVisibility(canvas, (v) => { isVisible = v; });

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => {
      pointerX = -9999;
      pointerY = -9999;
    });
    canvas.addEventListener('touchmove', (e) => {
      if (!e.touches.length) return;
      const r = canvas.getBoundingClientRect();
      pointerX = e.touches[0].clientX - r.left;
      pointerY = e.touches[0].clientY - r.top;
    }, { passive: true });
    canvas.addEventListener('touchend', () => {
      pointerX = -9999;
      pointerY = -9999;
    });

    function render() {
      if (isVisible) {
        ctx.clearRect(0, 0, w, h);
        const dark = getTheme() === 'dark';
        const repelR = 70;

        for (const d of dots) {
          if (!REDUCED_MOTION) {
            const dx = d.x - pointerX;
            const dy = d.y - pointerY;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelR * repelR && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repelR) * 5.4;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
            // Spring back cleanly to exact grid home position
            d.vx = (d.vx + (d.hx - d.x) * 0.11) * 0.78;
            d.vy = (d.vy + (d.hy - d.y) * 0.11) * 0.78;
            d.x += d.vx;
            d.y += d.vy;
          }

          if (d.zone === 'api') {
            ctx.fillStyle = dark ? 'rgba(96, 165, 250, 0.56)' : 'rgba(59, 130, 246, 0.58)';
          } else if (d.zone === 'saas') {
            ctx.fillStyle = dark ? 'rgba(245, 158, 11, 0.6)' : 'rgba(217, 119, 6, 0.6)';
          } else {
            ctx.fillStyle = dark ? 'rgba(239, 68, 68, 0.88)' : 'rgba(220, 38, 38, 0.84)';
          }

          ctx.beginPath();
          ctx.arc(d.x, d.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp white trend line connecting top of dots
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60;
          const x = u * w;
          const y = curveYNorm(u) * h;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.88)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      if (!REDUCED_MOTION) requestAnimationFrame(render);
    }
    render();
  }

  /* ------------------------------------------------------------------------
     12. Footer CTA Smart Text Scramble
     ------------------------------------------------------------------------ */
  function initFooterScramble() {
    const el = document.getElementById('ctaScrambleHeadline');
    if (!el) return;

    const PHRASES = [
      "Capture Your Competitor's Audience.",
      'Grow Your Business Without Limits.',
      'Increase Sales For Your Services & Products.',
      'Turn Rival Viewers Into Daily Buyers.',
      'Scale Creators, Freelancers & Teams.',
    ];
    const GLYPHS = 'abcdefghijkmnpqrstuvwxyz';
    let idx = 0;
    let raf = 0;
    let isVisible = false;

    observeVisibility(el, (v) => { isVisible = v; });

    function scrambleTo(target) {
      if (REDUCED_MOTION) {
        el.textContent = target;
        return;
      }
      cancelAnimationFrame(raf);
      const from = el.textContent || '';
      const len = Math.max(from.length, target.length);
      let frame = 0;
      const TOTAL = 26;

      function step() {
        let out = '';
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          if (ch === ' ' || ch === '.' || ch === '&' || ch === "'") {
            out += ch;
            continue;
          }
          const revealAt = (i / Math.max(1, len)) * (TOTAL * 0.72);
          if (frame >= revealAt + 6) {
            out += ch;
          } else if (frame >= revealAt) {
            const g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            out += ch === ch.toUpperCase() ? g.toUpperCase() : g;
          } else {
            out += from[i] || GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
        el.textContent = out;
        frame++;
        if (frame <= TOTAL + 8) {
          raf = requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      }
      raf = requestAnimationFrame(step);
    }

    if (!REDUCED_MOTION) {
      setInterval(() => {
        if (!isVisible) return;
        idx = (idx + 1) % PHRASES.length;
        scrambleTo(PHRASES[idx]);
      }, 3600);
    }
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
    initGainParticles();
    initFooterScramble();
    window.updateSeats(1);
  });
})();

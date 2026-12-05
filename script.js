// Stealth AI — Red + Green Light Theme Motion Explainer + Neural Voices + Red Word Karaoke Subtitles

const SVG_DEFS = `
  <defs>
    <filter id="cardShadow" x="-8%" y="-12%" width="116%" height="132%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.06"/>
    </filter>
    <linearGradient id="reelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
  </defs>`;

const STEALTH_HUB_SVG = (cx, cy, label = 'STEALTH') => `
  <g transform="translate(${cx},${cy})">
    <circle cx="0" cy="0" r="38" fill="rgba(220,38,38,0.06)"/>
    <circle cx="0" cy="0" r="31" fill="#ffffff" stroke="#dc2626" stroke-width="2" filter="url(#cardShadow)"/>
    <image href="./stealth-logo.png" x="-15" y="-20" width="30" height="30"/>
    <text x="0" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="800" fill="#dc2626">${label}</text>
  </g>`;

const SCENES = {
  1: {
    title: '01 / Map Competitors Locally & Worldwide',
    audio: './audio/step1.mp3',
    fallbackWords: 'Stealth finds every competitor nearby or anywhere globally straight from Google Maps—visiting their websites and collecting every social profile so your competition hands you organic growth from day one.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        <!-- Left Google Maps & Global Radar Frame -->
        <g transform="translate(24,22)">
          <rect width="346" height="266" rx="16" fill="url(#mapBg)" stroke="#e2e8f0" stroke-width="1.5" filter="url(#cardShadow)"/>
          <!-- Subtle Map Grid -->
          <g stroke="#e2e8f0" stroke-width="1" opacity="0.75">
            <line x1="16" y1="74" x2="330" y2="74"/><line x1="16" y1="142" x2="330" y2="142"/><line x1="16" y1="210" x2="330" y2="210"/>
            <line x1="86" y1="48" x2="86" y2="254"/><line x1="173" y1="48" x2="173" y2="254"/><line x1="260" y1="48" x2="260" y2="254"/>
          </g>
          <!-- Map Search Top Pill -->
          <rect x="14" y="14" width="318" height="32" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <circle cx="30" cy="30" r="5" fill="#dc2626"/>
          <text x="43" y="34" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">Google Maps · Nearby &amp; Global Rivals</text>
          <rect x="266" y="20" width="58" height="20" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
          <text x="295" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#059669">LIVE</text>

          <!-- Radar Sweep Centered at (173, 158) -->
          <circle cx="173" cy="158" r="92" fill="rgba(220,38,38,0.03)" stroke="#fecaca" stroke-width="1.3"/>
          <circle cx="173" cy="158" r="54" fill="none" stroke="#a7f3d0" stroke-dasharray="4 4" stroke-width="1.3"/>
          <path style="transform-origin: 173px 158px; animation: spinAnim 4.2s linear infinite;" d="M173 158 L173 66 A92 92 0 0 1 255 112 Z" fill="rgba(220,38,38,0.12)"/>

          ${STEALTH_HUB_SVG(173, 158, 'STEALTH')}

          <!-- Map Pin Cards -->
          <g class="pop-card-1">
            <circle cx="94" cy="96" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
            <rect x="24" y="64" width="128" height="36" rx="8" fill="#ffffff" stroke="#fecaca" filter="url(#cardShadow)"/>
            <text x="34" y="79" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Apex Studio · 4.2★</text>
            <text x="34" y="92" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#059669">Website + 4 Socials</text>
          </g>
          <g class="pop-card-2">
            <circle cx="258" cy="108" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
            <rect x="206" y="72" width="126" height="36" rx="8" fill="#ffffff" stroke="#fecaca" filter="url(#cardShadow)"/>
            <text x="216" y="87" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Craft Exports · 3.8★</text>
            <text x="216" y="100" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#dc2626">IG · LI · Maps Reviews</text>
          </g>
          <g class="pop-card-3">
            <circle cx="98" cy="222" r="7" fill="#059669" stroke="#ffffff" stroke-width="2"/>
            <rect x="26" y="210" width="136" height="36" rx="8" fill="#ffffff" stroke="#a7f3d0" filter="url(#cardShadow)"/>
            <text x="36" y="225" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Global Hub · London</text>
            <text x="36" y="238" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#059669">28K Rival Followers</text>
          </g>
        </g>

        <!-- Streams from Radar to Extracted Intelligence -->
        <path class="stream-dash" d="M 374 96 C 420 96, 434 72, 488 72" stroke="#dc2626" stroke-width="2" fill="none"/>
        <path class="stream-dash" d="M 374 155 L 488 155" stroke="#059669" stroke-width="2" fill="none"/>
        <path class="stream-dash" d="M 374 214 C 420 214, 434 238, 488 238" stroke="#059669" stroke-width="2" fill="none"/>

        <g transform="translate(494,38)">
          <g class="pop-card-2">
            <rect width="342" height="68" rx="13" fill="#ffffff" stroke="#fecaca" filter="url(#cardShadow)"/>
            <circle cx="32" cy="34" r="15" fill="#fef2f2" stroke="#fecaca"/>
            <text x="32" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#dc2626">01</text>
            <text x="58" y="30" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">Google Maps Discovery</text>
            <text x="58" y="48" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Finds local &amp; global competitors by niche</text>
          </g>
        </g>
        <g transform="translate(494,121)">
          <g class="pop-card-3">
            <rect width="342" height="68" rx="13" fill="#ffffff" stroke="#e2e8f0" filter="url(#cardShadow)"/>
            <circle cx="32" cy="34" r="15" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="32" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#059669">02</text>
            <text x="58" y="30" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">Websites + Every Social Found</text>
            <text x="58" y="48" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Pulls phones, emails, IG, LinkedIn, FB &amp; YT</text>
          </g>
        </g>
        <g transform="translate(494,204)">
          <g class="pop-card-4">
            <rect width="342" height="68" rx="13" fill="#ecfdf5" stroke="#6ee7b7" filter="url(#cardShadow)"/>
            <circle cx="32" cy="34" r="15" fill="#059669"/>
            <text x="32" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#ffffff">03</text>
            <text x="58" y="30" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#065f46">24 Competitors Mapped</text>
            <text x="58" y="48" font-family="Inter, sans-serif" font-size="11" fill="#047857">Organic growth pipeline ready &rarr;</text>
          </g>
        </g>
      </svg>`
  },
  2: {
    title: '02 / Pull Followers, Comments & Competitor Reviews',
    audio: './audio/step2.mp3',
    fallbackWords: 'Look inside every competitor’s ecosystem. Stealth pulls their followers, hidden reel likers, interested commenters, and even their customer reviews—showing you exactly where rivals are stronger or falling short.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        <!-- Left Enriched Competitor Signal Card -->
        <g transform="translate(20,18)">
          <rect width="318" height="274" rx="16" fill="#ffffff" stroke="#fecaca" stroke-width="1.5" filter="url(#cardShadow)"/>
          <!-- Header -->
          <circle cx="30" cy="28" r="12" fill="#dc2626"/>
          <text x="30" y="32" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#fff">CP</text>
          <text x="48" y="32" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">@competitor_page</text>
          <rect x="218" y="18" width="84" height="20" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="260" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#475569">IG + MAPS</text>

          <!-- Styled Mini Reel Preview Card -->
          <rect x="16" y="50" width="124" height="148" rx="11" fill="url(#reelGrad)"/>
          <rect x="24" y="58" width="60" height="16" rx="5" fill="rgba(255,255,255,0.16)"/>
          <text x="54" y="69" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#ffffff">14.2K VIEWS</text>
          <circle cx="78" cy="118" r="20" fill="rgba(255,255,255,0.94)"/>
          <polygon points="73,110 73,126 88,118" fill="#dc2626"/>
          <!-- Comment Quote Chip inside Reel -->
          <rect x="22" y="158" width="112" height="32" rx="7" fill="rgba(255,255,255,0.95)"/>
          <text x="28" y="171" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#0f172a">"Price &amp; bulk quote?"</text>
          <text x="28" y="183" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#dc2626">312 comments live</text>

          <!-- 3 Competitor Signals Right Sub-column -->
          <g transform="translate(150,50)">
            <g class="pop-card-1">
              <rect width="152" height="44" rx="9" fill="#fef2f2" stroke="#fecaca"/>
              <text x="10" y="17" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="800" fill="#dc2626">FOLLOWERS + LIKERS</text>
              <text x="10" y="33" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">1,420 hidden buyers</text>
            </g>
          </g>
          <g transform="translate(150,102)">
            <g class="pop-card-2">
              <rect width="152" height="44" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
              <text x="10" y="17" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="800" fill="#059669">INTERESTED COMMENTS</text>
              <text x="10" y="33" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">312 price askers</text>
            </g>
          </g>
          <g transform="translate(150,154)">
            <g class="pop-card-3">
              <rect width="152" height="44" rx="9" fill="#fffbeb" stroke="#fde68a"/>
              <text x="10" y="17" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="800" fill="#b45309">RIVAL REVIEWS · 3.4★</text>
              <text x="10" y="33" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#78350f">"Slow reply &amp; late"</text>
            </g>
          </g>

          <!-- Bottom Liker Engagement Bar -->
          <path d="M26 226c-4-4-9-1-9 4 0 5 9 10 9 10s9-5 9-10c0-5-5-7-9-4z" fill="#dc2626"/>
          <text x="42" y="232" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#334155">Liked by raj &amp;</text>
          <rect x="118" y="218" width="60" height="22" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="148" y="233" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#dc2626">others</text>
          <text x="16" y="258" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#64748b">Extracts followers, likers &amp; review gaps together</text>

          <g transform="translate(88,162)">
            <g class="cursor-tap">
              <polygon points="0,0 0,18 4.5,13.5 9,21.5 11.5,20 7,12 14,12" fill="#0f172a" stroke="#ffffff" stroke-width="1.4"/>
            </g>
          </g>
        </g>

        <!-- Flow Streams + Hub -->
        <path class="stream-dash" d="M 342 155 L 386 155" stroke="#dc2626" stroke-width="2.2" fill="none"/>
        ${STEALTH_HUB_SVG(422, 155, 'EXTRACTS')}
        <path class="stream-dash" d="M 458 155 L 496 155" stroke="#059669" stroke-width="2.2" fill="none"/>

        <!-- Right Organic Buyer Pipeline -->
        <g transform="translate(500,18)">
          <rect width="340" height="274" rx="16" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.6" filter="url(#cardShadow)"/>
          <text x="20" y="30" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#059669">ORGANIC BUYER PIPELINE</text>
          <rect x="220" y="16" width="102" height="20" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/>
          <text x="271" y="29" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="800" fill="#065f46">RIVAL INTEL</text>

          <text x="20" y="70" font-family="Inter, sans-serif" font-size="34" font-weight="800" fill="#0f172a">2,595 Leads</text>
          <text x="20" y="90" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Ranked by intent, comments &amp; competitor weaknesses</text>

          <g transform="translate(18,108)">
            <g class="pop-card-1">
              <rect width="304" height="46" rx="10" fill="#fef2f2" stroke="#fecaca"/>
              <circle cx="22" cy="23" r="12" fill="#dc2626"/><text x="22" y="27" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#fff">AK</text>
              <text x="42" y="20" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#0f172a">@arjun_garments</text>
              <text x="42" y="35" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">Commented "Price?" on Reel</text>
              <text x="292" y="26" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#dc2626">HOT INTENT</text>
            </g>
          </g>
          <g transform="translate(18,162)">
            <g class="pop-card-2">
              <rect width="304" height="46" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
              <circle cx="22" cy="23" r="12" fill="#059669"/><text x="22" y="27" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#fff">ME</text>
              <text x="42" y="20" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#065f46">@mehta_exports</text>
              <text x="42" y="35" font-family="Inter, sans-serif" font-size="9.5" fill="#047857">Rival follower + post liker</text>
              <text x="292" y="26" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#059669">SAVED ✓</text>
            </g>
          </g>
          <g transform="translate(18,216)">
            <g class="pop-card-3">
              <rect width="304" height="46" rx="10" fill="#fffbeb" stroke="#fde68a"/>
              <circle cx="22" cy="23" r="12" fill="#b45309"/><text x="22" y="27" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#fff">PK</text>
              <text x="42" y="20" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#78350f">Priya K. · 2★ Rival Review</text>
              <text x="42" y="35" font-family="Inter, sans-serif" font-size="9.5" fill="#92400e">"Rival took 2 weeks to reply"</text>
              <text x="292" y="26" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#b45309">WIN-OVER</text>
            </g>
          </g>
        </g>
      </svg>`
  },
  3: {
    title: '03 / Warm Them Up Calmly Before Pitching',
    audio: './audio/step3.mp3',
    fallbackWords: 'Nobody replies to cold outbound spam. Because Stealth knows who follows your rival, what they asked, and why competitors let them down, it warms them up quietly in your own Chrome browser at human speed.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        ${STEALTH_HUB_SVG(115, 130, 'WARMS UP')}
        <g transform="translate(26,186)">
          <rect width="178" height="72" rx="12" fill="#ffffff" stroke="#e2e8f0" filter="url(#cardShadow)"/>
          <circle cx="22" cy="24" r="5" fill="#059669" class="pulse-dot"/>
          <text x="34" y="28" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#059669">YOUR CHROME</text>
          <text x="16" y="47" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Calm human pacing</text>
          <text x="16" y="61" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">Zero cold blast bots</text>
        </g>

        <path class="stream-dash" d="M 155 130 C 198 130, 206 66, 250 66" stroke="#dc2626" stroke-width="2" fill="none"/>
        <path class="stream-dash" d="M 155 130 C 198 130, 206 154, 250 154" stroke="#059669" stroke-width="2" fill="none"/>
        <path class="stream-dash" d="M 155 130 C 198 130, 206 240, 250 240" stroke="#059669" stroke-width="2" fill="none"/>

        <g transform="translate(254,30)">
          <g transform="translate(0,0)">
            <g class="pop-card-1">
              <rect width="578" height="70" rx="13" fill="#ffffff" stroke="#fecaca" stroke-width="1.4" filter="url(#cardShadow)"/>
              <circle cx="36" cy="35" r="17" fill="#dc2626"/><text x="36" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#fff">AK</text>
              <text x="66" y="30" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#0f172a">@arjun_garments · Follower &amp; Reel Commenter</text>
              <text x="66" y="49" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Asked price on @competitor_page &rarr; followed from your feed</text>
              <rect x="454" y="20" width="106" height="30" rx="8" fill="#dc2626"/>
              <text x="507" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#ffffff">FOLLOWED ✓</text>
            </g>
          </g>

          <g transform="translate(0,88)">
            <g class="pop-card-2">
              <rect width="578" height="70" rx="13" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5" filter="url(#cardShadow)"/>
              <circle cx="36" cy="35" r="17" fill="#059669"/><text x="36" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#fff">VR</text>
              <text x="66" y="30" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#0f172a">Vikram Rao · 2★ Rival Reviewer (Google Maps)</text>
              <text x="66" y="49" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Context: Disappointed with slow rival turnaround &rarr; profile warmed</text>
              <rect x="444" y="20" width="114" height="30" rx="8" fill="#ecfdf5" stroke="#059669"/>
              <text x="501" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#059669">WARMED ✓</text>
            </g>
          </g>

          <g transform="translate(0,176)">
            <g class="pop-card-3">
              <rect width="578" height="70" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" filter="url(#cardShadow)"/>
              <circle cx="36" cy="35" r="17" fill="#0f172a"/><text x="36" y="39" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#fff">ST</text>
              <text x="66" y="30" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#0f172a">Natural Human Delays Built In</text>
              <text x="66" y="49" font-family="Inter, sans-serif" font-size="11" fill="#64748b">They see your brand organically before any DM lands</text>
              <rect x="378" y="29" width="180" height="12" rx="6" fill="#e2e8f0"/>
              <rect class="bar-fill" x="378" y="29" width="144" height="12" rx="6" fill="#059669"/>
            </g>
          </g>
        </g>
      </svg>`
  },
  4: {
    title: '04 / Win Buyers Over With Context-Aware DMs',
    audio: './audio/step4.mp3',
    fallbackWords: 'The second a prospect asks a competitor for pricing—or leaves a review complaining about delays or poor support—Stealth sends a warm, personal message tailored to what they need, turning rival leads into your sales.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        <!-- Left Dual Competitor Triggers -->
        <g transform="translate(24,34)">
          <g class="pop-card-1">
            <rect width="272" height="106" rx="14" fill="#ffffff" stroke="#fecaca" stroke-width="1.6" filter="url(#cardShadow)"/>
            <text x="18" y="26" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#dc2626">ASKED ON RIVAL POST</text>
            <text x="18" y="54" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">"Price &amp; delivery time?"</text>
            <text x="18" y="80" font-family="Inter, sans-serif" font-size="11" fill="#64748b">@rahul_traders · Commented 2m ago</text>
          </g>
        </g>

        <g transform="translate(24,162)">
          <g class="pop-card-2">
            <rect width="272" height="112" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="1.6" filter="url(#cardShadow)"/>
            <text x="18" y="26" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#b45309">RIVAL REVIEW GAP · 2★</text>
            <text x="18" y="54" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#78350f">"Delayed 10 days, no reply"</text>
            <text x="18" y="80" font-family="Inter, sans-serif" font-size="11" fill="#92400e">Stealth solves their exact complaint</text>
          </g>
        </g>

        <path class="stream-dash" d="M 302 88 C 344 88, 344 155, 384 155" stroke="#dc2626" stroke-width="2.2" fill="none"/>
        <path class="stream-dash" d="M 302 218 C 344 218, 344 155, 384 155" stroke="#d97706" stroke-width="2.2" fill="none"/>
        ${STEALTH_HUB_SVG(418, 155, 'WARM DM')}
        <path class="stream-dash" d="M 454 155 L 502 155" stroke="#059669" stroke-width="2.4" fill="none"/>

        <g transform="translate(506,26)">
          <g class="pop-card-3">
            <rect width="330" height="148" rx="15" fill="#0f172a" filter="url(#cardShadow)"/>
            <text x="20" y="28" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#34d399">SENT BY STEALTH · WARM CONTEXT ✓</text>
            <text x="20" y="56" font-family="Inter, sans-serif" font-size="12" fill="#f8fafc">"Hey Rahul — saw your question &amp; note</text>
            <text x="20" y="76" font-family="Inter, sans-serif" font-size="12" fill="#f8fafc">about slow rival replies. We guarantee</text>
            <text x="20" y="96" font-family="Inter, sans-serif" font-size="12" fill="#f8fafc">48h dispatch &amp; direct WhatsApp updates.</text>
            <text x="20" y="116" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Want me to send our catalog?"</text>
          </g>
        </g>

        <g transform="translate(506,192)">
          <g class="pop-card-4">
            <g class="float-bob">
              <rect width="330" height="86" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="1.6" filter="url(#cardShadow)"/>
              <text x="20" y="28" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">WARM BUYER REPLIED</text>
              <text x="20" y="52" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#065f46">"Yes! Already done waiting on them</text>
              <text x="20" y="70" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#047857">&mdash; send pricing on WhatsApp."</text>
            </g>
          </g>
        </g>
      </svg>`
  },
  5: {
    title: '05 / Stay Top-of-Mind Across Every Feed',
    audio: './audio/step5.mp3',
    fallbackWords: 'Once warmed buyers recognize your name, Stealth shares your offers, proof, and reels across Instagram, LinkedIn, Facebook, and X—compounding organic growth straight from your competitors’ market.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        <g transform="translate(26,30)">
          <g class="float-bob">
            <rect width="234" height="248" rx="16" fill="#ffffff" stroke="#fecaca" stroke-width="1.8" filter="url(#cardShadow)"/>
            <rect x="16" y="16" width="202" height="122" rx="11" fill="#fef2f2" stroke="#fecaca"/>
            <text x="117" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="800" fill="#dc2626">ORGANIC PROOF POST</text>
            <text x="117" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#991b1b">48h Delivery Promise</text>
            <text x="117" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#dc2626">Backed by 4.9★ Buyer Reviews</text>
            <rect x="16" y="152" width="160" height="9" rx="4.5" fill="#cbd5e1"/>
            <rect x="16" y="170" width="122" height="9" rx="4.5" fill="#e2e8f0"/>
            <rect x="16" y="198" width="202" height="32" rx="8" fill="#dc2626"/>
            <text x="117" y="218" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#ffffff">AUTO-PUBLISHED &rarr;</text>
          </g>
        </g>

        <path class="stream-dash" d="M 266 154 L 318 154" stroke="#dc2626" stroke-width="2.2" fill="none"/>
        ${STEALTH_HUB_SVG(354, 154, 'PUBLISHES')}
        <path class="stream-dash" d="M 390 154 C 420 154, 430 82, 468 82" stroke="#059669" stroke-width="2" fill="none"/>
        <path class="stream-dash" d="M 390 154 C 420 154, 430 222, 468 222" stroke="#059669" stroke-width="2" fill="none"/>

        <g transform="translate(474,24)">
          <g class="pop-card-1">
            <rect width="176" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" filter="url(#cardShadow)"/>
            <text x="18" y="30" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">Instagram</text>
            <text x="18" y="52" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Reels for rival likers</text>
            <rect x="18" y="76" width="90" height="24" rx="7" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="63" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">LIVE ✓</text>
          </g>
        </g>
        <g transform="translate(664,24)">
          <g class="pop-card-2">
            <rect width="176" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" filter="url(#cardShadow)"/>
            <text x="18" y="30" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">LinkedIn</text>
            <text x="18" y="52" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Targeted B2B buyers</text>
            <rect x="18" y="76" width="90" height="24" rx="7" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="63" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">LIVE ✓</text>
          </g>
        </g>
        <g transform="translate(474,162)">
          <g class="pop-card-3">
            <rect width="176" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" filter="url(#cardShadow)"/>
            <text x="18" y="30" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">Facebook</text>
            <text x="18" y="52" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Pages &amp; local buyers</text>
            <rect x="18" y="76" width="90" height="24" rx="7" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="63" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">LIVE ✓</text>
          </g>
        </g>
        <g transform="translate(664,162)">
          <g class="pop-card-4">
            <rect width="176" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" filter="url(#cardShadow)"/>
            <text x="18" y="30" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">X / Twitter</text>
            <text x="18" y="52" font-family="Inter, sans-serif" font-size="11" fill="#64748b">Auto-posted in seconds</text>
            <rect x="18" y="76" width="90" height="24" rx="7" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="63" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">LIVE ✓</text>
          </g>
        </g>
      </svg>`
  },
  6: {
    title: '06 / Own Every Lead Locally For ₹2,500 Once',
    audio: './audio/step6.mp3',
    fallbackWords: 'Download your entire enriched buyer list to Excel in one click, pause or resume anytime on your own computer, and grow organically from competition with zero monthly fees. Start free—or own Stealth forever for twenty-five hundred rupees once.',
    svg: `
      <svg class="motion-svg" viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg">
        ${SVG_DEFS}
        <g transform="translate(28,32)">
          <g class="pop-card-1">
            <rect width="348" height="246" rx="16" fill="#ffffff" stroke="#fecaca" stroke-width="1.6" filter="url(#cardShadow)"/>
            <image href="./stealth-logo.png" x="24" y="22" width="24" height="24"/>
            <text x="56" y="38" font-family="JetBrains Mono, monospace" font-size="10" font-weight="800" fill="#dc2626">ORGANIC GROWTH FOREVER</text>
            <text x="24" y="78" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8" text-decoration="line-through">Monthly SaaS Bots: ₹25,000 / mo</text>
            <rect x="24" y="98" width="300" height="122" rx="13" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
            <text x="42" y="146" font-family="Inter, sans-serif" font-size="38" font-weight="800" fill="#0f172a">₹2,500</text>
            <text x="42" y="174" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#059669">ONE-TIME FOREVER · START FREE ₹0</text>
            <text x="42" y="198" font-family="Inter, sans-serif" font-size="11" fill="#047857">Runs locally · Zero recurring subscriptions</text>
          </g>
        </g>

        <g transform="translate(404,32)">
          <g class="pop-card-2">
            <rect width="428" height="132" rx="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" filter="url(#cardShadow)"/>
            <text x="22" y="28" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800" fill="#059669">1-CLICK EXCEL EXPORT · BUYERS_LIST.XLSX</text>
            <line x1="22" y1="42" x2="406" y2="42" stroke="#e2e8f0"/>
            <text x="22" y="62" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0f172a">@arjun_garments</text>
            <text x="172" y="62" font-family="Inter, sans-serif" font-size="10.5" fill="#64748b">Asked price</text>
            <text x="310" y="62" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#dc2626">WARM DM SENT</text>
            <line x1="22" y1="74" x2="406" y2="74" stroke="#f1f5f9"/>
            <text x="22" y="94" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0f172a">Priya K.</text>
            <text x="172" y="94" font-family="Inter, sans-serif" font-size="10.5" fill="#64748b">2★ Rival Review</text>
            <text x="310" y="94" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#059669">REPLIED ✓</text>
            <line x1="22" y1="106" x2="406" y2="106" stroke="#f1f5f9"/>
          </g>
        </g>

        <g transform="translate(404,180)">
          <g class="pop-card-3">
            <g class="float-bob">
              <rect width="428" height="98" rx="15" fill="#0f172a" filter="url(#cardShadow)"/>
              <text x="22" y="34" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="800" fill="#34d399">PAUSE &amp; RESUME ANYTIME</text>
              <text x="22" y="62" font-family="Inter, sans-serif" font-size="15.5" font-weight="800" fill="#ffffff">Export Full Sheet &amp; Keep Every Lead &darr;</text>
              <text x="22" y="81" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">Competes organically without cold spam bots</text>
            </g>
          </g>
        </g>
      </svg>`
  }
};

const LANG_CATALOG = [
  { code: 'en', name: 'English', native: 'Global' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'en-ng', name: 'Nigerian English', native: 'Nigeria' },
  { code: 'zh', name: 'Chinese', native: '中文' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', name: 'Korean', native: '한국어' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'th', name: 'Thai', native: 'ไทย' },
];

let LANG_MANIFEST = {};
let TIMINGS_BY_LANG = {};
let activeLang = 'en';
let userRegion = { country: 'Your Area', langs: ['en', 'hi', 'te', 'ta'] };
let activeStep = 1;
let isDemoPlaying = false;
let currentAudio = null;
let silentTimer = null;
let karaokeFrame = null;
let silentStartMs = 0;
let modalPlan = 'free';

function detectUserRegion() {
  const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
  const nav = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();

  if (tz.includes('kolkata') || tz.includes('calcutta') || nav.includes('-in')) {
    return { country: 'India', langs: ['hi', 'te', 'ta', 'en'] };
  }
  if (tz.includes('lagos') || nav.includes('-ng')) {
    return { country: 'Nigeria', langs: ['en-ng', 'en'] };
  }
  if (tz.includes('tokyo') || nav.startsWith('ja')) {
    return { country: 'Japan', langs: ['ja', 'en'] };
  }
  if (tz.includes('shanghai') || tz.includes('hong_kong') || tz.includes('taipei') || nav.startsWith('zh')) {
    return { country: 'China', langs: ['zh', 'en'] };
  }
  if (tz.includes('seoul') || nav.startsWith('ko')) {
    return { country: 'Korea', langs: ['ko', 'en'] };
  }
  if (tz.includes('rome') || nav.startsWith('it')) {
    return { country: 'Italy', langs: ['it', 'en'] };
  }
  if (tz.includes('madrid') || tz.includes('mexico') || tz.includes('buenos_aires') || tz.includes('bogota') || tz.includes('lima') || nav.startsWith('es')) {
    return { country: 'Spanish Region', langs: ['es', 'en'] };
  }
  if (tz.includes('paris') || nav.startsWith('fr')) {
    return { country: 'France', langs: ['fr', 'en'] };
  }
  if (tz.includes('berlin') || tz.includes('vienna') || nav.startsWith('de')) {
    return { country: 'Germany', langs: ['de', 'en'] };
  }
  if (tz.includes('sao_paulo') || tz.includes('lisbon') || nav.startsWith('pt')) {
    return { country: 'Brazil / Portugal', langs: ['pt', 'en'] };
  }
  if (tz.includes('dubai') || tz.includes('riyadh') || tz.includes('cairo') || nav.startsWith('ar')) {
    return { country: 'Middle East', langs: ['ar', 'en'] };
  }
  if (tz.includes('moscow') || nav.startsWith('ru')) {
    return { country: 'Russia', langs: ['ru', 'en'] };
  }
  if (tz.includes('jakarta') || nav.startsWith('id')) {
    return { country: 'Indonesia', langs: ['id', 'en'] };
  }
  if (tz.includes('istanbul') || nav.startsWith('tr')) {
    return { country: 'Turkey', langs: ['tr', 'en'] };
  }
  if (tz.includes('ho_chi_minh') || tz.includes('saigon') || nav.startsWith('vi')) {
    return { country: 'Vietnam', langs: ['vi', 'en'] };
  }
  if (tz.includes('bangkok') || nav.startsWith('th')) {
    return { country: 'Thailand', langs: ['th', 'en'] };
  }
  return { country: 'Global', langs: ['en', 'hi', 'es', 'zh'] };
}

function getLangMeta(code) {
  return LANG_CATALOG.find(l => l.code === code) || { code, name: code.toUpperCase(), native: '' };
}

async function ensureLangLoaded(code) {
  if (!TIMINGS_BY_LANG[code]) {
    try {
      const res = await fetch(`./audio/${code}/timings.json`);
      if (res.ok) {
        TIMINGS_BY_LANG[code] = await res.json();
      } else if (code === 'en') {
        const res2 = await fetch('./audio/timings.json');
        if (res2.ok) TIMINGS_BY_LANG[code] = await res2.json();
      }
    } catch (e) {}
  }
}

window.setDemoLang = async function(code, closeMenu = true) {
  activeLang = code;
  const meta = getLangMeta(code);
  const labelEl = document.getElementById('activeLangLabel');
  if (labelEl) labelEl.textContent = meta.native && meta.native !== meta.name ? `${meta.name} (${meta.native})` : meta.name;

  const hintEl = document.getElementById('centerPlayHint');
  if (hintEl) hintEl.textContent = `Click to watch how Stealth works · Voice: ${meta.name}`;

  renderLangSelectors(document.getElementById('langSearchInput')?.value || '');
  if (closeMenu) document.getElementById('langPopover')?.classList.remove('open');

  await ensureLangLoaded(code);
  const subBox = document.getElementById('subtitleKaraoke');
  if (subBox) subBox.removeAttribute('data-built-step');
  renderKaraokeWords(activeStep, -1);

  if (isDemoPlaying) {
    playCurrentScene();
  }
};

window.toggleLangMenu = function(forceOpen) {
  const pop = document.getElementById('langPopover');
  if (!pop) return;
  const next = typeof forceOpen === 'boolean' ? forceOpen : !pop.classList.contains('open');
  pop.classList.toggle('open', next);
  if (next) {
    setTimeout(() => document.getElementById('langSearchInput')?.focus(), 40);
  }
};

window.filterLanguages = function(q) {
  renderLangSelectors(q || '');
};

function renderLangSelectors(filterQuery = '') {
  const q = filterQuery.trim().toLowerCase();

  // Suggested near user chips (inside center overlay + inside popover)
  const centerLabel = document.getElementById('centerGeoLabel');
  const geoTitle = document.getElementById('langGeoTitle');
  if (centerLabel) centerLabel.textContent = `Near you (${userRegion.country}):`;
  if (geoTitle) geoTitle.textContent = `Suggested near you (${userRegion.country})`;

  const centerChips = document.getElementById('centerLangChips');
  if (centerChips) {
    centerChips.innerHTML = userRegion.langs.map(code => {
      const m = getLangMeta(code);
      const isAct = code === activeLang ? ' active' : '';
      const disp = m.native && m.native !== m.name && !['Global', 'Nigeria'].includes(m.native)
        ? `${m.native} ${m.name}`
        : m.name;
      return `<button type="button" class="c-lang-chip${isAct}" onclick="setDemoLang('${code}', false)">${disp}</button>`;
    }).join('');
  }

  const geoChips = document.getElementById('langGeoChips');
  if (geoChips) {
    geoChips.innerHTML = userRegion.langs.map(code => {
      const m = getLangMeta(code);
      const isAct = code === activeLang ? ' active' : '';
      return `<button type="button" class="geo-chip${isAct}" onclick="setDemoLang('${code}', true)">${m.name} · ${m.native}</button>`;
    }).join('');
  }

  const allBox = document.getElementById('langAllList');
  if (allBox) {
    const filtered = LANG_CATALOG.filter(l =>
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.native.toLowerCase().includes(q) ||
      l.code.toLowerCase().includes(q)
    );
    allBox.innerHTML = filtered.length
      ? filtered.map(l => {
          const isAct = l.code === activeLang ? ' active' : '';
          return `<button type="button" class="lang-opt${isAct}" onclick="setDemoLang('${l.code}', true)"><strong>${l.name}</strong><span>${l.native}</span></button>`;
        }).join('')
      : `<div style="grid-column:1/-1;padding:12px;text-align:center;color:#94a3b8;font-size:0.78rem;">No matching language found</div>`;
  }
}

document.addEventListener('click', (e) => {
  const pop = document.getElementById('langPopover');
  const wrap = document.querySelector('.lang-picker-wrap');
  const dock = document.querySelector('.center-lang-dock');
  if (pop && pop.classList.contains('open')) {
    if (!wrap?.contains(e.target) && !dock?.contains(e.target)) {
      pop.classList.remove('open');
    }
  }
});

fetch('./audio/languages.json')
  .then(r => (r.ok ? r.json() : {}))
  .then(data => {
    LANG_MANIFEST = data || {};
    renderKaraokeWords(activeStep, -1);
  })
  .catch(() => {});

function getStepWords(stepNum) {
  const timedMap = TIMINGS_BY_LANG[activeLang] || {};
  const timed = timedMap[String(stepNum)];
  const manifestText = LANG_MANIFEST[activeLang]?.steps?.[stepNum - 1];
  const fallbackStr = manifestText || SCENES[stepNum].fallbackWords;
  const rawTokens = fallbackStr.split(/\s+/).filter(Boolean);

  if (Array.isArray(timed) && timed.length > 0) {
    return timed.map((item, i) => {
      if (activeLang === 'en') {
        const pun = rawTokens[i] || item.w;
        const cleanRaw = pun.replace(/[^a-zA-Z0-9']/g, '').toLowerCase();
        const cleanItem = item.w.replace(/[^a-zA-Z0-9']/g, '').toLowerCase();
        return { w: (cleanRaw && cleanRaw === cleanItem) ? pun : item.w, t: item.t, e: item.e };
      }
      return item;
    });
  }
  return rawTokens.map((w, i) => ({ w, t: i * 0.36, e: (i + 1) * 0.36 }));
}

function renderKaraokeWords(stepNum, currentSec) {
  const container = document.getElementById('subtitleKaraoke');
  if (!container) return;
  const words = getStepWords(stepNum);
  const buildKey = `${activeLang}:${stepNum}`;

  if (container.getAttribute('data-built-step') !== buildKey) {
    container.setAttribute('data-built-step', buildKey);
    const noSpace = ['zh', 'ja', 'th'].includes(activeLang);
    container.innerHTML = words
      .map((item, idx) => `<span class="w" data-i="${idx}">${item.w}</span>`)
      .join(noSpace ? '' : ' ');
  }

  const spans = container.querySelectorAll('span.w');
  let activeIdx = -1;
  if (currentSec >= 0) {
    for (let i = 0; i < words.length; i++) {
      if (currentSec >= words[i].t) activeIdx = i;
      else break;
    }
  }

  spans.forEach((sp, i) => {
    sp.classList.toggle('active', i === activeIdx);
    sp.classList.toggle('spoken', activeIdx >= 0 && i < activeIdx);
  });
}

function clearTimersAndAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.onended = null;
    currentAudio.ontimeupdate = null;
    currentAudio = null;
  }
  if (silentTimer) {
    clearTimeout(silentTimer);
    silentTimer = null;
  }
  if (karaokeFrame) {
    cancelAnimationFrame(karaokeFrame);
    karaokeFrame = null;
  }
  document.getElementById('eqBars')?.classList.remove('on');
}

function resetProgressBars() {
  for (let i = 1; i <= 6; i++) {
    const p = document.getElementById(`prog${i}`);
    if (p) {
      p.style.transition = 'none';
      p.style.width = i < activeStep ? '100%' : '0%';
    }
  }
}

function syncControlsUI() {
  const centerWrap = document.getElementById('centerPlayWrap');
  const viewportWrap = document.getElementById('motionViewportWrap');
  const topBtn = document.getElementById('topPlayToggle');
  const topText = document.getElementById('topPlayText');
  if (centerWrap) centerWrap.classList.toggle('hidden', isDemoPlaying);
  if (viewportWrap) viewportWrap.classList.toggle('paused', !isDemoPlaying);
  if (topBtn) {
    topBtn.classList.toggle('hidden', !isDemoPlaying);
    topBtn.classList.toggle('playing', isDemoPlaying);
  }
  if (topText) topText.textContent = isDemoPlaying ? 'Pause Demo' : 'Play Demo';
}

window.jumpToScene = function(stepNum, autoPlay = false) {
  const s = SCENES[stepNum];
  if (!s) return;
  activeStep = stepNum;

  document.querySelectorAll('.ch-tab').forEach(btn => {
    btn.classList.toggle('active', Number(btn.getAttribute('data-step')) === stepNum);
  });
  resetProgressBars();

  document.getElementById('stageHeaderTitle').textContent = s.title;
  document.getElementById('motionViewport').innerHTML = s.svg;
  const subBox = document.getElementById('subtitleKaraoke');
  if (subBox) subBox.removeAttribute('data-built-step');
  renderKaraokeWords(stepNum, -1);

  if (autoPlay) {
    isDemoPlaying = true;
    syncControlsUI();
    playCurrentScene();
  } else if (isDemoPlaying) {
    playCurrentScene();
  }
};

function startAudioKaraokeLoop(audio, progEl) {
  function tick() {
    if (!isDemoPlaying || currentAudio !== audio) return;
    const t = audio.currentTime || 0;
    renderKaraokeWords(activeStep, t);
    if (audio.duration && progEl) {
      progEl.style.transition = 'none';
      progEl.style.width = `${Math.min(100, (t / audio.duration) * 100)}%`;
    }
    karaokeFrame = requestAnimationFrame(tick);
  }
  karaokeFrame = requestAnimationFrame(tick);
}

function startSilentKaraokeFallback(durationSec, progEl) {
  silentStartMs = performance.now();
  function tick() {
    if (!isDemoPlaying) return;
    const elapsed = (performance.now() - silentStartMs) / 1000;
    renderKaraokeWords(activeStep, elapsed);
    if (progEl) {
      progEl.style.transition = 'none';
      progEl.style.width = `${Math.min(100, (elapsed / durationSec) * 100)}%`;
    }
    if (elapsed < durationSec) {
      karaokeFrame = requestAnimationFrame(tick);
    }
  }
  karaokeFrame = requestAnimationFrame(tick);
}

function playCurrentScene() {
  clearTimersAndAudio();
  if (!isDemoPlaying) return;

  const s = SCENES[activeStep];
  const prog = document.getElementById(`prog${activeStep}`);
  const audioUrl = activeLang === 'en' ? s.audio : `./audio/${activeLang}/step${activeStep}.mp3`;
  const audio = new Audio(audioUrl);
  currentAudio = audio;
  document.getElementById('eqBars')?.classList.add('on');

  audio.onended = () => {
    document.getElementById('eqBars')?.classList.remove('on');
    if (prog) prog.style.width = '100%';
    if (!isDemoPlaying) return;
    if (activeStep < 6) {
      jumpToScene(activeStep + 1, true);
    } else {
      isDemoPlaying = false;
      syncControlsUI();
    }
  };

  audio.play().then(() => {
    startAudioKaraokeLoop(audio, prog);
  }).catch(() => {
    const words = getStepWords(activeStep);
    const dur = Math.max(5.5, (words[words.length - 1]?.e || 6) + 0.6);
    startSilentKaraokeFallback(dur, prog);
    silentTimer = setTimeout(() => {
      if (!isDemoPlaying) return;
      if (activeStep < 6) {
        jumpToScene(activeStep + 1, true);
      } else {
        isDemoPlaying = false;
        syncControlsUI();
      }
    }, dur * 1000);
  });
}

window.toggleDemoPlay = function() {
  if (isDemoPlaying) {
    isDemoPlaying = false;
    clearTimersAndAudio();
    syncControlsUI();
  } else {
    isDemoPlaying = true;
    syncControlsUI();
    playCurrentScene();
  }
};

window.playDemoWithVoice = function() {
  document.getElementById('tour')?.scrollIntoView({ behavior: 'smooth' });
  isDemoPlaying = true;
  syncControlsUI();
  jumpToScene(1, true);
};

// Free Trial + Lifetime Pricing Controls
window.updateSeats = function(val) {
  const seats = Math.max(1, parseInt(val || '1', 10));
  const total = `₹${(seats * 2500).toLocaleString('en-IN')}`;
  const seatWord = seats === 1 ? 'Seat' : 'Seats';

  const countEl = document.getElementById('seatCountText');
  const totalEl = document.getElementById('seatTotalText');
  const ctaEl = document.getElementById('seatCtaLabel');
  const orderSeats = document.getElementById('orderSeats');

  if (countEl) countEl.textContent = `${seats} ${seatWord.toUpperCase()}`;
  if (totalEl) totalEl.textContent = total;
  if (ctaEl) ctaEl.textContent = `Unlock ${seats} ${seatWord} Forever (${total})`;
  if (orderSeats) orderSeats.value = seats;
  renderOrderSummary();
};

window.setModalPlan = function(plan) {
  modalPlan = plan === 'lifetime' ? 'lifetime' : 'free';
  document.getElementById('optFree')?.classList.toggle('active', modalPlan === 'free');
  document.getElementById('optLife')?.classList.toggle('active', modalPlan === 'lifetime');
  const wrap = document.getElementById('modalSeatsWrap');
  if (wrap) wrap.style.display = modalPlan === 'lifetime' ? 'flex' : 'none';
  renderOrderSummary();
};

window.openLicenseModal = function(plan = 'free') {
  setModalPlan(plan);
  document.getElementById('licenseModal')?.classList.add('open');
};

window.closeLicenseModal = function() {
  document.getElementById('licenseModal')?.classList.remove('open');
};

window.renderOrderSummary = function() {
  const comp = (document.getElementById('orderCompany')?.value || '').trim() || 'Business';
  const email = (document.getElementById('orderEmail')?.value || '').trim() || 'email@domain.com';
  const seats = Math.max(1, parseInt(document.getElementById('orderSeats')?.value || '1', 10));
  const total = (seats * 2500).toLocaleString('en-IN');
  const pre = document.getElementById('orderSummaryPre');
  if (!pre) return;

  pre.textContent = modalPlan === 'free'
    ? `STEALTH AI // FREE TRIAL
BUSINESS: ${comp}
EMAIL: ${email}
PLAN: START FOR FREE (₹0 TODAY)`
    : `STEALTH AI // LIFETIME LICENSE
BUSINESS: ${comp}
EMAIL: ${email}
SEATS: ${seats} x ₹2,500 INR (ONE-TIME FOREVER)
TOTAL DUE: ₹${total} INR (₹0/MONTH)`;
};

window.copySummary = async function() {
  const pre = document.getElementById('orderSummaryPre');
  const btn = document.getElementById('copyBtn');
  if (!pre || !btn) return;
  try {
    await navigator.clipboard.writeText(pre.textContent);
    btn.querySelector('span').textContent = 'Copied to Clipboard';
    setTimeout(() => {
      btn.querySelector('span').textContent = 'Copy Request Summary';
    }, 2000);
  } catch (e) {}
};

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.1 });

// Exact 21st.dev @floodesign Cold Email Crowd Hero Engine — Stealth AI Adaptation (28 Unique Human Characters + Slow Warm Outreach Pacing)
const PEEP_ASSETS = Array.from({ length: 28 }, (_, i) => `./crowd_peeps/p${String(i + 1).padStart(2, '0')}.svg`);

const CROWD_DATA = [
  {
    tag: 'IG Comment',
    tc: 'caution',
    signal: 'Arjun on @apex_prints: "Delivery time?"',
    lab: 'Warm Reply',
    line: 'Saw your question on their post — we ship same day in your city',
    rtag: 'Interested',
    rc: 'route',
    reply: 'Glad you texted! Share pricing here',
  },
  {
    tag: 'Maps Review',
    tc: 'caution',
    signal: 'Riya rated rival 2★: "Slow to reply"',
    lab: 'Review Lead',
    line: 'Noticed the delay you had — our team replies in under 10 mins',
    rtag: 'Warm Lead',
    rc: 'route',
    reply: 'Needed someone responsive, let’s talk!',
  },
  {
    tag: 'IG Follower',
    tc: 'route',
    signal: 'Priya follows 2 local rivals & liked 4 posts',
    lab: 'Follower DM',
    line: 'Saw you follow studio suppliers — here is our wholesale catalog',
    rtag: 'Question',
    rc: 'plain',
    reply: 'Thanks! Do you offer bulk rates?',
  },
  {
    tag: 'Google Maps',
    tc: 'route',
    signal: 'Rohit found via rival site & LinkedIn',
    lab: 'Warm DM',
    line: 'Mapped similar stores nearby — want to compare specs & pricing?',
    rtag: 'Replied',
    rc: 'route',
    reply: 'Much cleaner offer — ping on WhatsApp',
  },
];

function initCrowdHero() {
  const root = document.querySelector('.rch');
  if (!root) return;

  const $ = (sel) => root.querySelector(sel);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seed = (Math.random() * 1e9) | 0;
  const rnd = () => {
    seed = (seed + 1831565813) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const canvas = $('.fx');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = root.clientWidth;
  let h = root.clientHeight;
  const isMob = () => w <= 640;

  const size = () => {
    w = root.clientWidth;
    h = root.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(root);

  const ac = getComputedStyle(root).getPropertyValue('--ac').trim() || '220, 38, 38';
  const colPrimary = `rgb(${ac})`;
  const colAlpha = (a) => `rgba(${ac},${a})`;
  const colEmAlpha = (a) => `rgba(5,150,105,${a})`;

  const beaconY = () => (isMob() ? 392 : 434);
  const crowdTop = () => (isMob() ? 452 : 492);
  const crowdHeight = () => Math.max(220, h - crowdTop());

  // Shuffled unique asset deck so neighboring characters never repeat on screen
  const shuffledDeck = [...PEEP_ASSETS];
  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
  }
  let deckPtr = 0;
  const nextUniqueAsset = () => {
    const src = shuffledDeck[deckPtr % shuffledDeck.length];
    deckPtr++;
    return src;
  };

  const crowdEl = $('.crowd');
  crowdEl.innerHTML = '';
  const peeps = [];

  const filterFor = (p) =>
    `blur(${Math.max(0, (0.72 - p.depth) * 1.9).toFixed(2)}px) contrast(${(0.42 + 0.56 * p.depth).toFixed(2)}) brightness(${(1 / (0.72 + 0.28 * p.depth)).toFixed(2)})`;

  const peepCount = isMob() ? 28 : 52;
  const tierSizes = [0, 1, 2].map((r) => Math.ceil((peepCount - r) / 3));

  function placePeep(p, init, idx = 0) {
    const row = p.row ?? (idx % 3); // 0 = back, 1 = mid, 2 = front
    p.row = row;
    p.depth = Math.min(1, Math.max(0, row * 0.45 + rnd() * 0.12));
    p.t = 34 + p.depth * 56;
    const baseW = isMob() ? 130 : 186;
    const spanW = isMob() ? 26 : 36;
    p.w = baseW + p.depth * spanW;
    p.h = p.w * 1.35;
    // Sink bottom transparent margin + extra chest-crop past bottom so NO torso ever floats in mid-air
    p.sink = Math.round(p.h * (isMob() ? (0.15 + p.depth * 0.19) : (0.148 + p.depth * 0.21)));
    p.dir = rnd() < 0.5 ? 1 : -1;
    p.speed = 54 / (15 + rnd() * 22);

    if (init) {
      const slotIdx = (idx / 3) | 0;
      const countInRow = Math.max(1, tierSizes[row]);
      const basePct = -3 + ((slotIdx + (row * 0.35)) / countInRow) * 106;
      p.x = basePct + (rnd() - 0.5) * 3.5;
    } else {
      p.x = p.dir > 0 ? -9 : 109;
    }

    p.v = 1;
    p.state = 'walk';
    p.reached = false;
    p.ph = rnd() * 6.283;
    p.f = 1.15 + p.speed * 0.2;
    p.bob = 0;
    p.px = (p.x / 100) * w;
    p.baseZ = 10 + Math.round(p.depth * 80);
    p.el.className = 'pw';
    p.el.style.cssText = `bottom:0;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.baseZ}`;
    if (!p.fixedSrc) p.fixedSrc = nextUniqueAsset();
    p.img.src = p.fixedSrc;
    p.img.style.filter = filterFor(p);
    p.img.style.transform = `scaleX(${p.dir})`;
  }

  for (let idx = 0; idx < peepCount; idx++) {
    const div = document.createElement('div');
    div.innerHTML =
      '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
    crowdEl.appendChild(div);
    const item = {
      el: div,
      pe: div.firstChild,
      hp: div.firstChild.firstChild,
      img: div.querySelector('img'),
    };
    placePeep(item, true, idx);
    peeps.push(item);
  }

  const getHead = (p) => [p.px, h - p.h * 0.72 + p.sink + p.bob];

  const slots = [0, 1, 2].map(() => {
    const tDiv = document.createElement('div');
    tDiv.className = 'tip';
    tDiv.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
    root.appendChild(tDiv);
    return { tip: tDiv, box: tDiv.querySelector('.tbox'), p: null };
  });

  const btile = $('.btile');
  const cbox = $('.cbox');
  const cLab = $('.cbox .lab');
  const cTxt = $('.cbox .txt');
  let activeCompose = null;

  const popEl = (el, show) => {
    if (reduced) {
      el.style.transform = `scale(${show ? 1 : 0})`;
      el.style.opacity = show ? '1' : '0';
      return;
    }
    el.animate(
      show
        ? [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1.06)', opacity: 1, offset: 0.7 },
            { transform: 'scale(1)', opacity: 1 },
          ]
        : [
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(0)', opacity: 0 },
          ],
      {
        duration: show ? 360 : 190,
        easing: show ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'ease-in',
        fill: 'forwards',
      }
    );
  };

  const flipTip = (slot) => {
    const d = slot.d;
    const setHtml = () => {
      slot.box.className = 'tbox reply';
      slot.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`;
    };
    if (reduced) {
      setHtml();
      return;
    }
    const anim = slot.box.animate(
      [{ transform: 'perspective(500px) rotateX(0deg)' }, { transform: 'perspective(500px) rotateX(90deg)' }],
      { duration: 130, easing: 'ease-in' }
    );
    anim.onfinish = () => {
      setHtml();
      slot.box.animate(
        [
          { transform: 'perspective(500px) rotateX(-90deg)' },
          { transform: 'perspective(500px) rotateX(8deg)', offset: 0.72 },
          { transform: 'perspective(500px) rotateX(0deg)' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    };
  };

  const hopPeep = (p) => {
    if (reduced) return;
    p.hp.animate(
      [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-14px) scale(1.05)', offset: 0.45 },
        { transform: 'translateY(0) scale(1)' },
      ],
      { duration: 560, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' }
    );
  };

  const bumpBeacon = (s) => {
    if (reduced) return;
    btile.animate(
      [{ transform: 'scale(1)' }, { transform: `scale(${s})`, offset: 0.4 }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' }
    );
  };

  const hitPhrase = (cls) => {
    if (reduced) return;
    const el = root.querySelector('.' + cls);
    if (!el) return;
    el.classList.remove('hit');
    void el.offsetWidth;
    el.classList.add('hit');
  };

  let sideToggle = 1;
  let dataIdx = 0;
  let nextLaunch = 0.5;

  function pickCandidate() {
    const busyXs = slots.filter((s) => s.p).map((s) => s.p.px);
    const mid = w / 2;
    const minGap = isMob() ? 180 : 380;
    const minCenter = isMob() ? 55 : 120;
    let pool = peeps.filter((s) => {
      if (s.state !== 'walk' || s.reached || s.depth < 0.35) return false;
      const fut = s.px + ((s.dir * s.speed) / 100) * w * 2.4;
      const minXFrac = isMob() ? 0.25 : 0.14;
      const maxXFrac = isMob() ? 0.75 : 0.86;
      return (
        s.px > w * minXFrac &&
        s.px < w * maxXFrac &&
        fut > w * (minXFrac - 0.03) &&
        fut < w * (maxXFrac + 0.03) &&
        Math.abs(s.px - mid) > minCenter &&
        busyXs.every((bx) => Math.abs(bx - s.px) > minGap)
      );
    });
    const sidePool = pool.filter((s) => (s.px - mid) * sideToggle > 0);
    if (sidePool.length) pool = sidePool;
    if (!pool.length) return null;
    sideToggle = -sideToggle;
    return pool[(rnd() * pool.length) | 0];
  }

  function launchSequence(now) {
    const slot = slots.find((s) => !s.p);
    if (!slot) {
      nextLaunch = now + 0.2;
      return;
    }
    const peep = pickCandidate();
    if (!peep) {
      nextLaunch = now + 0.3;
      return;
    }
    slot.p = peep;
    slot.d = CROWD_DATA[dataIdx++ % CROWD_DATA.length];
    slot.t0 = now;
    slot.st = 0;
    slot.ly = 0;
    nextLaunch = now + 5.2; // Calm pacing: one clear outreach story at a time
    peep.state = 'locked';
    peep.el.style.zIndex = 200;
    peep.img.style.filter = 'none';
    peep.img.style.transform = `scaleX(${peep.dir}) scale(1.07)`;
  }

  const drawEnvelope = (cx, cy, rot, sc) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(sc, sc);
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);
    ctx.shadowColor = colAlpha(0.55);
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = colPrimary;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.roundRect(-15, -10.5, 30, 21, 4);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12.5, -7.5);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(12.5, -7.5);
    ctx.stroke();
    ctx.restore();
  };

  function drawReach(slot, age, tSec, hx, hy) {
    const peep = slot.p;
    const Xtop = beaconY();
    const startPt = [w / 2, Xtop];
    const ctrlPt = [(startPt[0] + hx) / 2, Math.min(Xtop, hy) - (26 + Math.abs(hx - startPt[0]) * 0.07)];
    const bez = (t) => {
      const k = 1 - t;
      return [
        k * k * startPt[0] + 2 * k * t * ctrlPt[0] + t * t * hx,
        k * k * startPt[1] + 2 * k * t * ctrlPt[1] + t * t * hy,
      ];
    };
    const strokeSeg = (t0, t1, steps) => {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = bez(t0 + ((t1 - t0) * i) / steps);
        i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1]);
      }
      ctx.stroke();
    };

    ctx.strokeStyle = colPrimary;
    ctx.lineCap = 'round';

    if (age < 5.65) {
      const rad = peep.w * 0.27;
      const dt = Math.min(1, age / 0.7);
      const u = 1 - Math.pow(1 - dt, 3);
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(tSec * 0.85);
      ctx.globalAlpha = 0.9 * dt;
      ctx.lineWidth = 2;
      ctx.setLineDash([rad * 0.5, rad * 0.285]);
      ctx.beginPath();
      ctx.arc(0, 0, rad * (2.2 - 1.2 * u), 0, 6.2832);
      ctx.stroke();
      ctx.restore();
    }

    if (age < 8.6) {
      ctx.save();
      ctx.lineWidth = 1.2;
      if (age < 5.65) {
        ctx.globalAlpha = 0.55;
        ctx.setLineDash([3, 6]);
        ctx.lineDashOffset = -tSec * 16;
        strokeSeg(0, Math.min(1, age / 0.9), 28);
      } else {
        ctx.globalAlpha = 0.35 * Math.min(1, (8.6 - age) / 0.5);
        strokeSeg(0, 1, 28);
      }
      ctx.restore();
    }

    if (age >= 4.45 && age < 5.65) {
      const ft = ease((age - 4.45) / 1.2);
      ctx.save();
      ctx.shadowColor = colAlpha(0.8);
      ctx.shadowBlur = 14;
      for (let k = 0; k < 14; k++) {
        const a = ft - (0.46 * k) / 14;
        const b = ft - (0.46 * (k + 1)) / 14;
        if (a <= 0) break;
        const alpha = 1 - k / 14;
        ctx.globalAlpha = alpha * 0.22;
        ctx.lineWidth = 16 * alpha;
        strokeSeg(Math.max(0, b), a, 3);
        ctx.globalAlpha = alpha * 0.95;
        ctx.lineWidth = 6 * alpha + 1;
        strokeSeg(Math.max(0, b), a, 3);
      }
      ctx.restore();
      const pt = bez(ft);
      const pt2 = bez(Math.min(1, ft + 0.02));
      const dx = pt2[0] - pt[0];
      drawEnvelope(
        pt[0],
        pt[1],
        Math.atan2(pt2[1] - pt[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.6,
        Math.min(1, (age - 4.45) / 0.2)
      );
    }

    if (age >= 5.65 && age < 6.45) {
      const ft = (age - 5.65) / 0.8;
      const u = 1 - Math.pow(1 - ft, 3);
      ctx.save();
      ctx.strokeStyle = '#059669';
      ctx.globalAlpha = 1 - ft;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(hx, hy, peep.w * 0.2 + u * peep.w * 0.32, 0, 6.2832);
      ctx.stroke();
      ctx.lineWidth = 2;
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * 6.2832 + slot.t0;
        const r1 = peep.w * 0.3 + u * peep.w * 0.22;
        const r2 = r1 + 12 * (1 - ft);
        ctx.beginPath();
        ctx.moveTo(hx + Math.cos(ang) * r1, hy + Math.sin(ang) * r1);
        ctx.lineTo(hx + Math.cos(ang) * r2, hy + Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (age >= 7.6 && age < 8.5) {
      const ft = 1 - ease((age - 7.6) / 0.9);
      ctx.save();
      ctx.strokeStyle = '#059669';
      for (let k = 0; k < 8; k++) {
        const a = ft + (0.22 * k) / 8;
        const b = ft + (0.22 * (k + 1)) / 8;
        if (a >= 1) break;
        ctx.globalAlpha = (1 - k / 8) * 0.75;
        ctx.lineWidth = 3 * (1 - k / 10);
        strokeSeg(a, Math.min(1, b), 3);
      }
      const pt = bez(ft);
      ctx.globalAlpha = 1;
      ctx.shadowColor = colEmAlpha(0.8);
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 6, 0, 6.2832);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 2.4, 0, 6.2832);
      ctx.fill();
      ctx.restore();
    }
  }

  let hl = 0;
  let ca = 0;
  const onPointerMove = (e) => {
    ca = (e.clientX - root.getBoundingClientRect().left) / Math.max(1, w) - 0.5;
  };
  window.addEventListener('pointermove', onPointerMove);

  function tick(now, dt, paint) {
    hl += (ca - hl) * Math.min(1, dt * 4);
    for (const p of peeps) {
      const targetV = p.state === 'walk' ? 1 : p.state === 'locked' ? 0.45 : 0;
      p.v += (targetV - p.v) * Math.min(1, dt * 5);
      p.x += p.dir * p.speed * p.v * dt;
      if ((p.x > 111 || p.x < -11) && p.state === 'walk') {
        placePeep(p, false);
      }
      const osc = Math.sin(now * Math.PI * p.f + p.ph);
      p.bob = -Math.abs(osc) * (1.5 + 2.5 * p.depth) * p.v;
      p.px = (p.x / 100) * w - hl * p.depth * w * 0.02;
      if (paint) {
        p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(p.sink + p.bob).toFixed(1)}px,0) rotate(${(osc * 0.6 * p.v).toFixed(2)}deg)`;
      }
    }

    if (now >= nextLaunch) launchSequence(now);
    if (paint) ctx.clearRect(0, 0, w, h);

    for (const slot of slots) {
      if (!slot.p) continue;
      const age = now - slot.t0;
      const peep = slot.p;
      const data = slot.d;

      if (slot.st < 1 && age >= 1.15) {
        slot.st = 1;
        slot.box.className = 'tbox';
        slot.box.innerHTML = `<span class="tg ${data.tc}">${data.tag}</span>${data.signal}`;
        popEl(slot.box, true);
      }
      if (slot.st < 2 && age >= 2.35) {
        slot.st = 2;
        activeCompose = { d: data, t0: now, n: -1 };
        cLab.textContent = data.lab;
        cTxt.textContent = '';
        popEl(cbox, true);
      }
      if (slot.st < 3 && age >= 4.45) {
        slot.st = 3;
        if (activeCompose && activeCompose.d === data) {
          popEl(cbox, false);
          activeCompose = null;
        }
        bumpBeacon(1.16);
        hitPhrase('p1');
      }
      if (slot.st < 4 && age >= 5.65) {
        slot.st = 4;
        peep.state = 'read';
        peep.reached = true;
        peep.img.style.filter = `drop-shadow(0 0 14px ${colAlpha(0.55)})`;
        hopPeep(peep);
      }
      if (slot.st < 5 && age >= 6.5) {
        slot.st = 5;
        flipTip(slot);
        hitPhrase('p2');
      }
      if (slot.st < 6 && age >= 8.5) {
        slot.st = 6;
        bumpBeacon(1.1);
        peep.el.classList.add('done');
      }
      if (slot.st < 7 && age >= 9.4) {
        slot.st = 7;
        popEl(slot.box, false);
        peep.state = 'walk';
        peep.el.style.zIndex = peep.baseZ;
        peep.img.style.transform = `scaleX(${peep.dir})`;
        peep.img.style.filter = `drop-shadow(0 0 8px ${colEmAlpha(0.45)})`;
      }
      if (age >= 9.9) {
        slot.p = null;
        continue;
      }

      if (paint) {
        const [hx, hy] = getHead(peep);
        slot.hx = hx;
        slot.ty = hy - peep.h * 0.22 - 12;
        let offsetY = 0;
        for (const other of slots) {
          if (other !== slot && other.p && other.t0 < slot.t0 && Math.abs(other.hx - hx) < 350 && Math.abs(other.ty - slot.ty) < 46) {
            offsetY = -46;
          }
        }
        slot.ly += (offsetY - slot.ly) * Math.min(1, dt * 8);
        const halfW = Math.min(w * 0.46, (slot.box.offsetWidth || 240) / 2);
        const clampedX = Math.max(halfW + 10, Math.min(w - halfW - 10, hx));
        slot.tip.style.transform = `translate(${clampedX.toFixed(1)}px,${(slot.ty + slot.ly).toFixed(1)}px)`;
        drawReach(slot, age, now, hx, hy);
      }
    }

    if (activeCompose) {
      const fullLine = activeCompose.d.line;
      const n = Math.ceil(Math.min(1, (now - activeCompose.t0) / 1.75) * fullLine.length);
      if (n !== activeCompose.n) {
        activeCompose.n = n;
        cTxt.textContent = fullLine.slice(0, n);
      }
    }
  }

  if (reduced) {
    let sim = 0;
    for (let f = 0; f < 1500; f++) {
      tick(f / 60, 1 / 60, false);
      if (f > 420 && slots.filter((s) => s.p).length > 1 && slots.some((s) => s.p && f / 60 - s.t0 > 3.32 && f / 60 - s.t0 < 3.4)) {
        sim = f;
        break;
      }
    }
    tick(sim / 60, 0, true);
    $('.p1')?.classList.add('lit');
    return;
  }

  let prevMs = performance.now();
  let accSec = 0;
  function frame(nowMs) {
    const dt = Math.min(0.25, Math.max(0, (nowMs - prevMs) / 1000));
    prevMs = nowMs;
    accSec += dt;
    tick(accSec, dt, true);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function playSplashAndHeroIntro() {
  const splash = document.getElementById('splashOverlay');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finishIntro = () => {
    if (splash) splash.classList.add('exit');
    document.body.classList.remove('intro-pending');
    document.body.classList.add('intro-ready');
    setTimeout(() => {
      if (splash && splash.parentNode) splash.remove();
    }, 520);
  };

  if (reduced) {
    finishIntro();
    return;
  }
  setTimeout(finishIntro, 580);
}

document.addEventListener('DOMContentLoaded', async () => {
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  initCrowdHero();
  playSplashAndHeroIntro();
  userRegion = detectUserRegion();
  renderLangSelectors('');
  await ensureLangLoaded(activeLang);
  jumpToScene(1, false);
  syncControlsUI();
  updateSeats(1);
});

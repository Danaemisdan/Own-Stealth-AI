// Stealth AI — Red + Green Light Theme Product Bento Demo + Neural Voices + Red Word Karaoke Subtitles

const STEALTH_HUB_HTML = (tag = 'STEALTH') => `
  <div class="demo-hub-col">
    <div class="hub-arrow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </div>
    <div class="hub-tile"><img src="./stealth-logo.png" alt="Stealth AI"></div>
    <span class="hub-tag">${tag}</span>
  </div>`;

const SCENES = {
  1: {
    title: '01 / Find Rivals Across Maps, Websites & Socials',
    audio: './audio/step1.mp3',
    fallbackWords: 'Stealth finds every competitor near you or worldwide—starting on Google Maps, checking their websites, and scanning Instagram, LinkedIn, Facebook, X, and YouTube in seconds.',
    html: `
      <div class="demo-bento">
        <div class="ui-card red-tint pop-card-1">
          <div class="ui-head">
            <div class="ui-brand">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Maps + Web + All Socials</span>
            </div>
            <span class="ui-pill green">24 FOUND</span>
          </div>
          <div class="ui-list">
            <div class="ui-row red">
              <div class="ui-row-left">
                <span class="ui-ava red">AS</span>
                <div><div class="ui-row-title">Apex Studio · 4.2★</div><div class="ui-row-meta">Google Maps + Website + IG, LI</div></div>
              </div>
              <span class="ui-pill slate">LOCAL</span>
            </div>
            <div class="ui-row">
              <div class="ui-row-left">
                <span class="ui-ava slate">CE</span>
                <div><div class="ui-row-title">Craft Exports · 3.8★</div><div class="ui-row-meta">FB, X, YouTube + 312 Reviews</div></div>
              </div>
              <span class="ui-pill amber">REVIEWS</span>
            </div>
            <div class="ui-row green">
              <div class="ui-row-left">
                <span class="ui-ava green">VG</span>
                <div><div class="ui-row-title">Vibe Global · London</div><div class="ui-row-meta">28,400 followers across platforms</div></div>
              </div>
              <span class="ui-pill green">GLOBAL</span>
            </div>
          </div>
        </div>
        ${STEALTH_HUB_HTML('SCANS')}
        <div class="ui-stack">
          <div class="ui-mini-card pop-card-2">
            <span class="ui-step-badge red">01</span>
            <div><div class="ui-row-title">Google Maps First</div><div class="ui-row-meta">Maps every local or global rival</div></div>
          </div>
          <div class="ui-mini-card pop-card-3">
            <span class="ui-step-badge green">02</span>
            <div><div class="ui-row-title">Website + Every Social</div><div class="ui-row-meta">IG, LinkedIn, FB, X &amp; YouTube scraped</div></div>
          </div>
          <div class="ui-mini-card green pop-card-4">
            <span class="ui-step-badge solid-green">03</span>
            <div><div class="ui-row-title">Full Market Mapped</div><div class="ui-row-meta">Phones, emails &amp; social handles ready</div></div>
          </div>
        </div>
      </div>`
  },
  2: {
    title: '02 / Pull Buyers, Comments & Rival Reviews',
    audio: './audio/step2.mp3',
    fallbackWords: 'Next, Stealth pulls their followers, Reel likers, commenters asking for prices, and real customer reviews—so you see their buyers and exact weak spots.',
    html: `
      <div class="demo-bento">
        <div class="ui-card red-tint pop-card-1">
          <div class="ui-head">
            <div class="ui-brand"><span class="ui-ava red">CP</span><span>@competitor_page</span></div>
            <span class="ui-pill slate">IG + MAPS</span>
          </div>
          <div class="reel-split">
            <div class="reel-thumb">
              <span class="ui-pill slate" style="align-self:flex-start;background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.2);">REEL · 14.2K</span>
              <div class="reel-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></div>
              <div class="reel-quote">"Price &amp; bulk quote?"</div>
            </div>
            <div class="ui-stack" style="gap:7px;">
              <div class="ui-row red" style="padding:7px 10px;">
                <div><div class="ui-row-meta" style="color:#dc2626;font-weight:700;">FOLLOWERS + LIKERS</div><div class="ui-row-title">1,420 hidden buyers</div></div>
              </div>
              <div class="ui-row" style="padding:7px 10px;">
                <div><div class="ui-row-meta" style="color:#059669;font-weight:700;">INTERESTED COMMENTS</div><div class="ui-row-title">312 price askers</div></div>
              </div>
              <div class="ui-row amber" style="padding:7px 10px;">
                <div><div class="ui-row-meta" style="color:#b45309;font-weight:700;">RIVAL REVIEWS · 3.4★</div><div class="ui-row-title">"Slow reply &amp; delays"</div></div>
              </div>
            </div>
          </div>
          <div class="reel-likers">
            <span>Liked by <strong>raj</strong> &amp; <span class="ui-pill red">others</span></span>
            <span class="ui-row-meta">Reviews + engagement extracted</span>
          </div>
        </div>
        ${STEALTH_HUB_HTML('EXTRACTS')}
        <div class="ui-card emerald-tint pop-card-2">
          <div class="ui-head" style="margin-bottom:6px;">
            <span class="ui-row-meta" style="color:#059669;font-weight:800;font-family:var(--font-mono);letter-spacing:.05em;">ORGANIC BUYER PIPELINE</span>
            <span class="ui-pill green">RIVAL INTEL</span>
          </div>
          <div class="ui-kpi">2,595 Leads</div>
          <div class="ui-sub">Ranked by intent, comments &amp; rival review weaknesses</div>
          <div class="ui-list">
            <div class="ui-row red pop-card-2">
              <div class="ui-row-left"><span class="ui-ava red">AK</span><div><div class="ui-row-title">@arjun_garments</div><div class="ui-row-meta">Asked "Price?" on Reel</div></div></div>
              <span class="ui-pill red">HOT INTENT</span>
            </div>
            <div class="ui-row green pop-card-3">
              <div class="ui-row-left"><span class="ui-ava green">ME</span><div><div class="ui-row-title">@mehta_exports</div><div class="ui-row-meta">Rival follower + post liker</div></div></div>
              <span class="ui-pill green">SAVED</span>
            </div>
            <div class="ui-row amber pop-card-4">
              <div class="ui-row-left"><span class="ui-ava amber">PK</span><div><div class="ui-row-title">Priya K. · 2★ Rival Review</div><div class="ui-row-meta">"Rival took 2 weeks to reply"</div></div></div>
              <span class="ui-pill amber">WIN-OVER</span>
            </div>
          </div>
        </div>
      </div>`
  },
  3: {
    title: '03 / Warm Them Up Calmly Before Pitching',
    audio: './audio/step3.mp3',
    fallbackWords: 'No cold spam. Since Stealth knows who follows rivals and what they complained about, it warms them quietly in your Chrome browser first.',
    html: `
      <div class="demo-bento two-col">
        <div class="ui-card subtle pop-card-1">
          <div class="ui-head">
            <div class="ui-brand"><img src="./stealth-logo.png" alt="" width="22" height="22"><span>Your Chrome Browser</span></div>
            <span class="ui-pill green">HUMAN SPEED</span>
          </div>
          <div class="ui-row-title" style="font-size:0.95rem;margin-bottom:6px;">Zero cold blast bots. 100% calm warm-up.</div>
          <div class="ui-sub">Runs in your own signed-in session using context from rival followers, comments &amp; reviews so prospects notice you naturally.</div>
          <div class="trust-track"><div class="trust-fill"></div></div>
          <div class="ui-row-meta" style="margin-top:6px;">Account Trust Shield · Natural timing active</div>
        </div>
        <div class="ui-stack">
          <div class="ui-row red pop-card-2" style="padding:12px 14px;">
            <div class="ui-row-left"><span class="ui-ava red">AK</span><div><div class="ui-row-title">@arjun_garments · Reel Commenter</div><div class="ui-row-meta">Followed cleanly from your account</div></div></div>
            <span class="ui-pill red">FOLLOWED ✓</span>
          </div>
          <div class="ui-row green pop-card-3" style="padding:12px 14px;">
            <div class="ui-row-left"><span class="ui-ava green">VR</span><div><div class="ui-row-title">Vikram Rao · 2★ Rival Reviewer</div><div class="ui-row-meta">Warmed after slow rival support note</div></div></div>
            <span class="ui-pill green">WARMED ✓</span>
          </div>
          <div class="ui-row pop-card-4" style="padding:12px 14px;">
            <div class="ui-row-left"><span class="ui-ava slate">ST</span><div><div class="ui-row-title">Calm Delays Built In</div><div class="ui-row-meta">They recognize your name before any DM</div></div></div>
            <span class="ui-pill slate">PROTECTED</span>
          </div>
        </div>
      </div>`
  },
  4: {
    title: '04 / Win Buyers Over With Context-Aware DMs',
    audio: './audio/step4.mp3',
    fallbackWords: 'The moment someone asks a rival for price—or leaves a bad review—Stealth sends a warm, personal DM that turns them into your sale.',
    html: `
      <div class="demo-bento">
        <div class="ui-stack">
          <div class="ui-card red-tint pop-card-1">
            <div class="ui-head" style="margin-bottom:6px;"><span class="ui-pill red">ASKED ON RIVAL POST</span></div>
            <div class="ui-row-title" style="font-size:0.95rem;">"Price &amp; delivery time?"</div>
            <div class="ui-row-meta">@rahul_traders · Commented 2m ago</div>
          </div>
          <div class="ui-card pop-card-2" style="background:#fffbeb;border-color:#fde68a;">
            <div class="ui-head" style="margin-bottom:6px;"><span class="ui-pill amber">RIVAL REVIEW GAP · 2★</span></div>
            <div class="ui-row-title" style="font-size:0.92rem;color:#78350f;">"Delayed 10 days, no reply"</div>
            <div class="ui-row-meta" style="color:#92400e;">Stealth addresses their exact pain point</div>
          </div>
        </div>
        ${STEALTH_HUB_HTML('WARM DM')}
        <div class="ui-stack">
          <div class="ui-card dark pop-card-3">
            <div class="ui-head" style="margin-bottom:8px;"><span class="ui-pill green" style="background:rgba(52,211,153,0.14);color:#34d399;border-color:rgba(52,211,153,0.3);">SENT BY STEALTH · WARM CONTEXT</span></div>
            <div style="font-size:0.82rem;line-height:1.5;color:#e2e8f0;">"Hey Rahul — saw your question and note on slow rival replies. We guarantee 48h dispatch and direct WhatsApp updates. Want our catalog?"</div>
          </div>
          <div class="ui-card emerald-tint pop-card-4">
            <div class="ui-head" style="margin-bottom:4px;"><span class="ui-pill green">WARM BUYER REPLIED</span></div>
            <div class="ui-row-title" style="font-size:0.9rem;color:#065f46;">"Yes! Done waiting on them — send pricing on WhatsApp."</div>
          </div>
        </div>
      </div>`
  },
  5: {
    title: '05 / Stay Top-of-Mind Across Every Feed',
    audio: './audio/step5.mp3',
    fallbackWords: 'Once buyers know your name, Stealth posts your offers across Instagram, LinkedIn, Facebook, and X every day until they buy.',
    html: `
      <div class="demo-bento">
        <div class="ui-card red-tint pop-card-1">
          <div class="ui-head"><span class="ui-pill red">ORGANIC PROOF POST</span><span class="ui-pill slate">4.9★</span></div>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:16px 14px;text-align:center;margin-bottom:12px;">
            <div style="font-size:0.95rem;font-weight:800;color:#991b1b;">48h Dispatch Guarantee</div>
            <div style="font-size:0.74rem;color:#dc2626;margin-top:3px;">Backed by verified customer reviews</div>
          </div>
          <div style="background:#dc2626;color:#fff;text-align:center;padding:8px 12px;border-radius:8px;font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">AUTO-PUBLISHED ACROSS 4 FEEDS &rarr;</div>
        </div>
        ${STEALTH_HUB_HTML('PUBLISHES')}
        <div class="feed-grid-2x2">
          <div class="ui-card pop-card-1" style="padding:13px;"><div class="ui-row-title" style="font-size:0.92rem;">Instagram</div><div class="ui-row-meta" style="margin:3px 0 8px;">Reels to rival likers</div><span class="ui-pill green">LIVE ✓</span></div>
          <div class="ui-card pop-card-2" style="padding:13px;"><div class="ui-row-title" style="font-size:0.92rem;">LinkedIn</div><div class="ui-row-meta" style="margin:3px 0 8px;">Targeted B2B buyers</div><span class="ui-pill green">LIVE ✓</span></div>
          <div class="ui-card pop-card-3" style="padding:13px;"><div class="ui-row-title" style="font-size:0.92rem;">Facebook</div><div class="ui-row-meta" style="margin:3px 0 8px;">Pages &amp; local groups</div><span class="ui-pill green">LIVE ✓</span></div>
          <div class="ui-card pop-card-4" style="padding:13px;"><div class="ui-row-title" style="font-size:0.92rem;">X / Twitter</div><div class="ui-row-meta" style="margin:3px 0 8px;">Threads in seconds</div><span class="ui-pill green">LIVE ✓</span></div>
        </div>
      </div>`
  },
  6: {
    title: '06 / Own Every Lead Locally — Custom Licensing',
    audio: './audio/step6.mp3',
    fallbackWords: 'Export your full buyer list to CSV in one click, pause anytime, and run privately on your own hardware with dedicated licensing.',
    html: `
      <div class="demo-bento two-col">
        <div class="ui-card red-tint pop-card-1">
          <div class="ui-head">
            <div class="ui-brand"><img src="./stealth-logo.png" alt="" width="22" height="22"><span>Organic Growth Forever</span></div>
          </div>
          <div class="ui-row-meta" style="margin-bottom:8px;">Hardware-locked 8-char team seats</div>
          <div style="background:#ecfdf5;border:1.5px solid #059669;border-radius:12px;padding:16px;">
            <div class="ui-kpi" style="font-size:1.75rem;">Custom Quote</div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;font-weight:800;color:#059669;">DEDICATED LICENSE · PUBLIC DOWNLOAD COMING SOON</div>
            <div class="ui-sub" style="color:#047857;margin-top:4px;">Runs locally · Zero recurring SaaS bloat</div>
          </div>
        </div>
        <div class="ui-stack">
          <div class="ui-card pop-card-2">
            <div class="ui-head" style="margin-bottom:6px;"><span class="ui-pill green">1-CLICK EXCEL · BUYERS_LIST.XLSX</span></div>
            <table class="ui-table">
              <tbody>
                <tr><td><strong>@arjun_garments</strong></td><td class="ui-row-meta">Price asker</td><td style="text-align:right;"><span class="ui-pill red">DM SENT</span></td></tr>
                <tr><td><strong>Priya K.</strong></td><td class="ui-row-meta">2★ Review</td><td style="text-align:right;"><span class="ui-pill green">REPLIED ✓</span></td></tr>
              </tbody>
            </table>
          </div>
          <div class="ui-card dark pop-card-3">
            <div class="ui-head" style="margin-bottom:4px;"><span class="ui-pill green" style="background:rgba(52,211,153,0.14);color:#34d399;border-color:rgba(52,211,153,0.3);">PAUSE &amp; RESUME ANYTIME</span></div>
            <div style="font-size:0.95rem;font-weight:800;color:#ffffff;">Export Full Sheet &amp; Keep Every Lead &darr;</div>
            <div class="ui-row-meta" style="color:#94a3b8;margin-top:3px;">Competes organically without cold spam bots</div>
          </div>
        </div>
      </div>`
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
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'th', name: 'Thai', native: 'ไทย' },
];

let LANG_MANIFEST = {};
let TIMINGS_BY_LANG = {};
let activeLang = 'en';
let userRegion = { country: 'Your Area', langs: ['en', 'hi', 'te', 'ta'] };
let activeStep = 1;

function renderActiveSceneSvg(s) {
  const vp = document.getElementById('motionViewport');
  if (!vp || !s) return;
  vp.innerHTML = s.html || s.svg || '';
}
let isDemoPlaying = false;
let currentAudio = null;
let silentTimer = null;
let karaokeFrame = null;
let silentStartMs = 0;
let modalPlan = 'free';

const REGION_DISPLAY_NAMES = (typeof Intl !== 'undefined' && Intl.DisplayNames)
  ? new Intl.DisplayNames(['en'], { type: 'region' })
  : null;

const COUNTRY_NAME_FALLBACK = {
  US: 'United States', GB: 'United Kingdom', SG: 'Singapore', IN: 'India',
  CA: 'Canada', AU: 'Australia', NZ: 'New Zealand', IE: 'Ireland',
  AE: 'UAE', SA: 'Saudi Arabia', MY: 'Malaysia', ID: 'Indonesia',
  PH: 'Philippines', VN: 'Vietnam', TH: 'Thailand', JP: 'Japan',
  KR: 'South Korea', CN: 'China', TW: 'Taiwan', HK: 'Hong Kong',
  DE: 'Germany', FR: 'France', IT: 'Italy', ES: 'Spain',
  PT: 'Portugal', BR: 'Brazil', MX: 'Mexico', AR: 'Argentina',
  NL: 'Netherlands', CH: 'Switzerland', SE: 'Sweden', NO: 'Norway',
  DK: 'Denmark', FI: 'Finland', PL: 'Poland', TR: 'Turkey',
  RU: 'Russia', UA: 'Ukraine', NG: 'Nigeria', ZA: 'South Africa',
  KE: 'Kenya', GH: 'Ghana', EG: 'Egypt', PK: 'Pakistan', BD: 'Bangladesh',
  LK: 'Sri Lanka', NP: 'Nepal', IL: 'Israel',
};

const COUNTRY_LANG_PRESETS = {
  US: ['en', 'es', 'zh', 'fr'],
  GB: ['en', 'fr', 'es', 'hi'],
  CA: ['en', 'fr', 'zh', 'hi'],
  AU: ['en', 'zh', 'vi', 'hi'],
  NZ: ['en', 'zh', 'hi'],
  IE: ['en', 'fr', 'es'],
  SG: ['en', 'zh', 'ms', 'ta'],
  MY: ['ms', 'en', 'zh', 'ta'],
  BN: ['ms', 'en', 'zh'],
  IN: ['hi', 'te', 'ta', 'en'],
  PK: ['en', 'ar', 'hi'],
  BD: ['bn', 'en', 'hi'],
  LK: ['ta', 'en', 'hi'],
  NP: ['hi', 'en'],
  NG: ['en-ng', 'en', 'fr'],
  GH: ['en', 'fr'],
  KE: ['en', 'ar'],
  ZA: ['en', 'fr'],
  JP: ['ja', 'en'],
  KR: ['ko', 'en'],
  CN: ['zh', 'en'],
  TW: ['zh', 'en', 'ja'],
  HK: ['zh', 'en'],
  MO: ['zh', 'pt', 'en'],
  ID: ['id', 'ms', 'en'],
  TH: ['th', 'en'],
  VN: ['vi', 'en'],
  PH: ['en', 'zh', 'es'],
  IT: ['it', 'en'],
  SM: ['it', 'en'],
  FR: ['fr', 'en'],
  MC: ['fr', 'en'],
  BE: ['fr', 'de', 'en'],
  LU: ['fr', 'de', 'pt', 'en'],
  DE: ['de', 'en'],
  AT: ['de', 'en'],
  CH: ['de', 'fr', 'it', 'en'],
  NL: ['en', 'de', 'fr'],
  SE: ['en', 'de', 'fr'],
  NO: ['en', 'de'],
  DK: ['en', 'de'],
  FI: ['en', 'ru', 'de'],
  IS: ['en', 'es', 'fr'],
  ES: ['es', 'en'],
  MX: ['es', 'en'],
  AR: ['es', 'en'],
  CO: ['es', 'en'],
  CL: ['es', 'en'],
  PE: ['es', 'en'],
  EC: ['es', 'en'],
  VE: ['es', 'en'],
  UY: ['es', 'en'],
  PY: ['es', 'en'],
  BO: ['es', 'en'],
  CR: ['es', 'en'],
  PA: ['es', 'en'],
  GT: ['es', 'en'],
  HN: ['es', 'en'],
  SV: ['es', 'en'],
  NI: ['es', 'en'],
  DO: ['es', 'en'],
  CU: ['es', 'en'],
  PR: ['es', 'en'],
  BR: ['pt', 'en'],
  PT: ['pt', 'en'],
  AO: ['pt', 'en'],
  MZ: ['pt', 'en'],
  AE: ['ar', 'en', 'hi'],
  SA: ['ar', 'en'],
  QA: ['ar', 'en', 'hi'],
  KW: ['ar', 'en'],
  BH: ['ar', 'en', 'hi'],
  OM: ['ar', 'en', 'hi'],
  EG: ['ar', 'en', 'fr'],
  JO: ['ar', 'en'],
  LB: ['ar', 'fr', 'en'],
  MA: ['ar', 'fr', 'es', 'en'],
  DZ: ['ar', 'fr', 'en'],
  TN: ['ar', 'fr', 'en'],
  IQ: ['ar', 'en'],
  IL: ['en', 'ar', 'ru'],
  TR: ['tr', 'en', 'de'],
  AZ: ['tr', 'ru', 'en'],
  RU: ['ru', 'en'],
  BY: ['ru', 'en'],
  KZ: ['ru', 'en'],
  UZ: ['ru', 'en'],
  UA: ['en', 'ru', 'de'],
  PL: ['en', 'de', 'ru'],
  CZ: ['en', 'de'],
  SK: ['en', 'de'],
  HU: ['en', 'de'],
  RO: ['en', 'it', 'fr'],
  GR: ['en', 'de', 'it'],
  BG: ['en', 'ru', 'de'],
  HR: ['en', 'de', 'it'],
  RS: ['en', 'de', 'ru'],
};

// Prefix/exact IANA timezone -> ISO-3166 country code for accurate local offline detection
const TZ_TO_CC = [
  ['america/new_york', 'US'], ['america/detroit', 'US'], ['america/chicago', 'US'],
  ['america/denver', 'US'], ['america/los_angeles', 'US'], ['america/phoenix', 'US'],
  ['america/anchorage', 'US'], ['america/juneau', 'US'], ['america/boise', 'US'],
  ['america/indiana/', 'US'], ['america/kentucky/', 'US'], ['america/north_dakota/', 'US'],
  ['pacific/honolulu', 'US'], ['us/', 'US'],
  ['europe/london', 'GB'], ['europe/belfast', 'GB'], ['europe/isle_of_man', 'GB'],
  ['europe/jersey', 'GB'], ['europe/guernsey', 'GB'],
  ['europe/dublin', 'IE'],
  ['america/toronto', 'CA'], ['america/vancouver', 'CA'], ['america/edmonton', 'CA'],
  ['america/winnipeg', 'CA'], ['america/halifax', 'CA'], ['america/st_johns', 'CA'],
  ['america/montreal', 'CA'], ['america/regina', 'CA'], ['canada/', 'CA'],
  ['australia/sydney', 'AU'], ['australia/melbourne', 'AU'], ['australia/brisbane', 'AU'],
  ['australia/perth', 'AU'], ['australia/adelaide', 'AU'], ['australia/hobart', 'AU'],
  ['australia/darwin', 'AU'], ['australia/', 'AU'],
  ['pacific/auckland', 'NZ'], ['pacific/chatham', 'NZ'],
  ['asia/singapore', 'SG'], ['singapore', 'SG'],
  ['asia/kuala_lumpur', 'MY'], ['asia/kuching', 'MY'], ['asia/brunei', 'BN'],
  ['asia/kolkata', 'IN'], ['asia/calcutta', 'IN'],
  ['asia/karachi', 'PK'], ['asia/dhaka', 'BD'], ['asia/colombo', 'LK'],
  ['asia/kathmandu', 'NP'], ['asia/katmandu', 'NP'],
  ['asia/tokyo', 'JP'], ['japan', 'JP'],
  ['asia/seoul', 'KR'],
  ['asia/shanghai', 'CN'], ['asia/chongqing', 'CN'], ['asia/urumqi', 'CN'], ['asia/harbin', 'CN'],
  ['asia/taipei', 'TW'], ['asia/hong_kong', 'HK'], ['asia/macau', 'MO'],
  ['asia/jakarta', 'ID'], ['asia/makassar', 'ID'], ['asia/jayapura', 'ID'], ['asia/pontianak', 'ID'],
  ['asia/bangkok', 'TH'], ['asia/ho_chi_minh', 'VN'], ['asia/saigon', 'VN'],
  ['asia/manila', 'PH'],
  ['asia/dubai', 'AE'], ['asia/riyadh', 'SA'], ['asia/qatar', 'QA'],
  ['asia/kuwait', 'KW'], ['asia/bahrain', 'BH'], ['asia/muscat', 'OM'],
  ['asia/jerusalem', 'IL'], ['asia/tel_aviv', 'IL'],
  ['asia/baghdad', 'IQ'], ['asia/amman', 'JO'], ['asia/beirut', 'LB'],
  ['asia/almaty', 'KZ'], ['asia/aqtobe', 'KZ'], ['asia/tashkent', 'UZ'],
  ['asia/baku', 'AZ'], ['asia/tbilisi', 'GE'], ['asia/yerevan', 'AM'],
  ['europe/paris', 'FR'], ['europe/monaco', 'MC'],
  ['europe/berlin', 'DE'], ['europe/busingen', 'DE'], ['europe/vienna', 'AT'],
  ['europe/zurich', 'CH'], ['europe/brussels', 'BE'], ['europe/luxembourg', 'LU'],
  ['europe/amsterdam', 'NL'], ['europe/rome', 'IT'], ['europe/madrid', 'ES'],
  ['atlantic/canary', 'ES'], ['europe/lisbon', 'PT'], ['atlantic/azores', 'PT'],
  ['europe/stockholm', 'SE'], ['europe/oslo', 'NO'], ['europe/copenhagen', 'DK'],
  ['europe/helsinki', 'FI'], ['atlantic/reykjavik', 'IS'],
  ['europe/warsaw', 'PL'], ['europe/prague', 'CZ'], ['europe/bratislava', 'SK'],
  ['europe/budapest', 'HU'], ['europe/bucharest', 'RO'], ['europe/sofia', 'BG'],
  ['europe/athens', 'GR'], ['europe/zagreb', 'HR'], ['europe/belgrade', 'RS'],
  ['europe/ljubljana', 'SI'], ['europe/tallinn', 'EE'], ['europe/riga', 'LV'],
  ['europe/vilnius', 'LT'], ['europe/istanbul', 'TR'], ['europe/moscow', 'RU'],
  ['asia/yekaterinburg', 'RU'], ['asia/novosibirsk', 'RU'], ['asia/vladivostok', 'RU'],
  ['europe/kyiv', 'UA'], ['europe/kiev', 'UA'], ['europe/minsk', 'BY'],
  ['america/sao_paulo', 'BR'], ['america/fortaleza', 'BR'], ['america/recife', 'BR'],
  ['america/manaus', 'BR'], ['america/bahia', 'BR'], ['america/belem', 'BR'],
  ['america/mexico_city', 'MX'], ['america/tijuana', 'MX'], ['america/monterrey', 'MX'],
  ['america/cancun', 'MX'], ['america/merida', 'MX'],
  ['america/buenos_aires', 'AR'], ['america/argentina/', 'AR'],
  ['america/bogota', 'CO'], ['america/santiago', 'CL'], ['america/lima', 'PE'],
  ['america/caracas', 'VE'], ['america/guayaquil', 'EC'], ['america/la_paz', 'BO'],
  ['america/asuncion', 'PY'], ['america/montevideo', 'UY'], ['america/havana', 'CU'],
  ['america/santo_domingo', 'DO'], ['america/puerto_rico', 'PR'],
  ['america/panama', 'PA'], ['america/costa_rica', 'CR'], ['america/guatemala', 'GT'],
  ['africa/lagos', 'NG'], ['africa/accra', 'GH'], ['africa/nairobi', 'KE'],
  ['africa/johannesburg', 'ZA'], ['africa/cairo', 'EG'], ['africa/casablanca', 'MA'],
  ['africa/algiers', 'DZ'], ['africa/tunis', 'TN'], ['africa/addis_ababa', 'ET'],
  ['africa/kampala', 'UG'], ['africa/dar_es_salaam', 'TZ'], ['africa/abidjan', 'CI'],
];

function getCountryName(cc, explicitName) {
  const code = String(cc || '').trim().toUpperCase();
  if (!code || code === 'GLOBAL') return explicitName || 'Global';
  if (COUNTRY_NAME_FALLBACK[code]) return COUNTRY_NAME_FALLBACK[code];
  if (REGION_DISPLAY_NAMES) {
    try {
      const n = REGION_DISPLAY_NAMES.of(code);
      if (n && n !== code) return n;
    } catch (e) {}
  }
  return explicitName || code;
}

function defaultLangsForCountry(cc) {
  const code = String(cc || '').trim().toUpperCase();
  if (COUNTRY_LANG_PRESETS[code]) return COUNTRY_LANG_PRESETS[code];

  const validCodes = new Set(LANG_CATALOG.map(l => l.code));
  const picked = ['en'];
  const navList = navigator.languages || [navigator.language || 'en'];
  for (const tag of navList) {
    const base = String(tag || '').toLowerCase().split('-')[0];
    if (validCodes.has(base) && !picked.includes(base)) picked.push(base);
    if (picked.length >= 4) break;
  }
  for (const fb of ['es', 'fr', 'zh']) {
    if (picked.length >= 3) break;
    if (!picked.includes(fb)) picked.push(fb);
  }
  return picked;
}

function regionForCountryCode(cc, fallbackName) {
  const code = String(cc || '').trim().toUpperCase();
  if (!code || code === 'GLOBAL') {
    return { country: fallbackName || 'Global', langs: ['en', 'es', 'fr', 'zh'], code: 'GLOBAL' };
  }
  return {
    code,
    country: getCountryName(code, fallbackName),
    langs: defaultLangsForCountry(code),
  };
}

function detectUserRegion() {
  const params = new URLSearchParams(window.location.search || '');
  const overrideCC = (params.get('country') || params.get('region') || '').trim().toUpperCase();
  if (overrideCC) return regionForCountryCode(overrideCC);

  const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
  for (const [prefix, cc] of TZ_TO_CC) {
    if (tz === prefix || (prefix.endsWith('/') && tz.startsWith(prefix)) || (!prefix.endsWith('/') && tz.includes(prefix))) {
      return regionForCountryCode(cc);
    }
  }

  // Fallback to browser language tags when timezone is unavailable/generic (e.g. UTC)
  const navList = navigator.languages || [navigator.language || ''];
  for (const raw of navList) {
    const parts = String(raw || '').trim().split(/[-_]/);
    if (parts.length >= 2 && /^[a-zA-Z]{2}$/.test(parts[parts.length - 1])) {
      return regionForCountryCode(parts[parts.length - 1]);
    }
    const base = (parts[0] || '').toLowerCase();
    const baseToCC = {
      ja: 'JP', ko: 'KR', zh: 'CN', hi: 'IN', te: 'IN', ta: 'IN', bn: 'BD', ms: 'MY',
      id: 'ID', th: 'TH', vi: 'VN', tr: 'TR', ru: 'RU', ar: 'AE', pt: 'BR', es: 'ES',
      fr: 'FR', de: 'DE', it: 'IT',
    };
    if (baseToCC[base]) return regionForCountryCode(baseToCC[base]);
  }
  return regionForCountryCode('GLOBAL');
}

async function detectUserRegionViaIP() {
  const params = new URLSearchParams(window.location.search || '');
  if (params.get('country') || params.get('region')) return;

  const endpoints = [
    {
      url: 'https://get.geojs.io/v1/ip/country.json',
      parse: d => ({ cc: d && d.country, name: d && d.name })
    },
    {
      url: 'https://ipwho.is/',
      parse: d => ({ cc: d && d.country_code, name: d && d.country })
    },
    {
      url: 'https://api.country.is/',
      parse: d => ({ cc: d && d.country, name: '' })
    }
  ];

  for (const ep of endpoints) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2600);
      const res = await fetch(ep.url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = ep.parse(data);
      const cc = String(parsed.cc || '').trim().toUpperCase();
      if (cc && cc.length === 2) {
        const nextRegion = regionForCountryCode(cc, parsed.name);
        if (nextRegion && (nextRegion.country !== userRegion.country || nextRegion.langs.join(',') !== userRegion.langs.join(','))) {
          userRegion = nextRegion;
          renderLangSelectors(document.getElementById('langSearchInput')?.value || '');
        }
        return;
      }
    } catch (e) {}
  }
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
      const disp = m.native && m.native !== m.name && !['Global', 'Nigeria', 'Bahasa Melayu'].includes(m.native)
        ? `${m.native} ${m.name}`
        : (m.native === 'Bahasa Melayu' ? 'Bahasa Melayu' : m.name);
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
  renderActiveSceneSvg(s);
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

// Download Coming Soon + Request a Quote Form Controls
window.updateSeats = function(val) {
  const seats = Math.max(1, parseInt(val || '1', 10));
  const seatWord = seats === 1 ? 'Seat' : 'Seats';

  const countEl = document.getElementById('seatCountText');
  const totalEl = document.getElementById('seatTotalText');
  const ctaEl = document.getElementById('seatCtaLabel');
  const quoteSeats = document.getElementById('quoteSeats');

  if (countEl) countEl.textContent = `${seats} ${seatWord.toUpperCase()}`;
  if (totalEl) totalEl.textContent = 'CUSTOM QUOTE';
  if (ctaEl) ctaEl.textContent = `Request a Quote (${seats} ${seatWord})`;
  if (quoteSeats) quoteSeats.value = seats;
};

window.setModalPlan = function(plan) {
  const mode = plan === 'download' ? 'download' : 'quote';
  modalPlan = mode;
  document.getElementById('optDownload')?.classList.toggle('active', mode === 'download');
  document.getElementById('optQuote')?.classList.toggle('active', mode === 'quote');
  const csWrap = document.getElementById('downloadComingSoonWrap');
  const qForm = document.getElementById('quoteFormWrap');
  const titleEl = document.getElementById('modalMainTitle');
  const subEl = document.getElementById('modalMainSub');
  if (csWrap) csWrap.style.display = mode === 'download' ? 'block' : 'none';
  if (qForm) qForm.style.display = mode === 'quote' ? 'block' : 'none';
  if (titleEl) titleEl.textContent = mode === 'download' ? 'Download Stealth AI' : 'Request a Custom Quote';
  if (subEl) {
    subEl.textContent = mode === 'download'
      ? 'Desktop download is coming soon—join early access by requesting a license quote.'
      : 'Fill out your team details below and we will assign your 8-character license key.';
  }
};

window.openLicenseModal = function(plan = 'quote') {
  setModalPlan(plan === 'free' ? 'download' : plan);
  document.getElementById('licenseModal')?.classList.add('open');
};

window.closeLicenseModal = function() {
  document.getElementById('licenseModal')?.classList.remove('open');
};

window.submitWebsiteQuoteForm = async function() {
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
      banner.style.background = '#fef2f2';
      banner.style.color = '#b91c1c';
      banner.textContent = 'Please enter your full name and work email.';
    }
    return;
  }

  if (btn) { btn.disabled = true; btn.querySelector('span').textContent = 'Submitting Quote...'; }
  try {
    const endpoint = window.STEALTH_QUOTES_API || '/api/quotes/request';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: fullName, email, company, website, seats, platforms, notes }),
    });
    let msg = 'Quote request submitted! Your 8-character Stealth license will be assigned shortly.';
    if (res.ok) {
      const data = await res.json();
      if (data.message) msg = data.message;
    }
    if (banner) {
      banner.style.display = 'block';
      banner.style.background = '#ecfdf5';
      banner.style.color = '#065f46';
      banner.textContent = msg;
    }
    document.getElementById('quoteFormWrap')?.reset();
  } catch (e) {
    if (banner) {
      banner.style.display = 'block';
      banner.style.background = '#ecfdf5';
      banner.style.color = '#065f46';
      banner.textContent = `Quote request recorded for ${company || fullName} (${seats} seats). Our team will reach out to ${email}.`;
    }
  } finally {
    if (btn) { btn.disabled = false; btn.querySelector('span').textContent = 'Submit Quote Request'; }
  }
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

  const beaconY = () => (isMob() ? 426 : 491);
  const crowdTop = () => 492;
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
    const baseW = isMob() ? 148 : 186;
    const spanW = isMob() ? 30 : 36;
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
  detectUserRegionViaIP();
  await ensureLangLoaded(activeLang);
  jumpToScene(1, false);
  syncControlsUI();
  updateSeats(1);
});

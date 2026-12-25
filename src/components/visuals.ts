export function heroSignal(): string {
  return `
  <figure class="hero-visual" aria-label="رسم توضيحي لالتقاء الإشارة الإنسانية بإشارة الذكاء الاصطناعي عند نقطة التحقق">
    <svg viewBox="0 0 600 600" role="img" aria-labelledby="hero-signal-title hero-signal-desc" class="hero-signal-svg">
      <title id="hero-signal-title">التحقق عند التقاء العقل الواعي بالذكاء الاصطناعي</title>
      <desc id="hero-signal-desc">رسم هندسي يوضح إشارة بشرية متصلة وإشارة حاسوبية منظّمة تلتقيان عند مركز واحد للتحقق والقرار.</desc>
      <defs>
        <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1769FF" stop-opacity=".22"/>
          <stop offset="60%" stop-color="#1769FF" stop-opacity=".05"/>
          <stop offset="100%" stop-color="#05080F" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="humanLine" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stop-color="#36D9F5" stop-opacity=".15"/>
          <stop offset="45%" stop-color="#36D9F5" stop-opacity=".95"/>
          <stop offset="100%" stop-color="#36D9F5" stop-opacity=".95"/>
        </linearGradient>
        <linearGradient id="machineLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1769FF" stop-opacity=".95"/>
          <stop offset="55%" stop-color="#1769FF" stop-opacity=".7"/>
          <stop offset="100%" stop-color="#1769FF" stop-opacity=".12"/>
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="250" fill="url(#heroGlow)"/>
      <circle cx="300" cy="300" r="228" fill="none" stroke="#9AA9BA" stroke-opacity=".1" stroke-width="1"/>
      <circle cx="300" cy="300" r="168" fill="none" stroke="#9AA9BA" stroke-opacity=".12" stroke-width="1" stroke-dasharray="2 7"/>
      <circle cx="300" cy="300" r="104" fill="none" stroke="#36D9F5" stroke-opacity=".22" stroke-width="1"/>

      <!-- calibration ticks -->
      <g stroke="#9AA9BA" stroke-opacity=".28" stroke-width="1">
        <path d="M300 42v16M300 542v16M42 300h16M542 300h16"/>
        <path d="M94 94l11 11M495 495l11 11M506 94l-11 11M105 495l-11 11" stroke-opacity=".14"/>
      </g>

      <!-- corner brackets -->
      <g fill="none" stroke="#36D9F5" stroke-opacity=".45" stroke-width="1.5">
        <path d="M42 92V42h50"/>
        <path d="M508 42h50v50"/>
        <path d="M558 508v50h-50"/>
        <path d="M92 558H42v-50"/>
      </g>

      <!-- horizontal axis -->
      <line x1="56" y1="300" x2="544" y2="300" stroke="#9AA9BA" stroke-opacity=".16" stroke-width="1" stroke-dasharray="4 6"/>

      <!-- machine signal: stepped, geometric (left / LTR side) -->
      <path d="M62 300 H112 V268 H150 V330 H190 V246 H228 V338 H264 V300" fill="none" stroke="url(#machineLine)" stroke-width="2.2" stroke-linejoin="miter"/>
      <g fill="#1769FF">
        <rect x="108" y="264" width="8" height="8"/>
        <rect x="186" y="242" width="8" height="8"/>
        <rect x="260" y="296" width="8" height="8"/>
      </g>
      <g class="grid-dots" fill="#1769FF" fill-opacity=".35">
        <circle cx="96" cy="330" r="1.5"/><circle cx="132" cy="352" r="1.5"/>
        <circle cx="168" cy="218" r="1.5"/><circle cx="212" cy="366" r="1.5"/>
        <circle cx="246" cy="236" r="1.5"/>
      </g>

      <!-- human signal: continuous, organic (right / RTL side) -->
      <path d="M538 300 C500 300 492 246 462 246 C432 246 430 352 400 352 C370 352 366 258 336 300" fill="none" stroke="url(#humanLine)" stroke-width="2.2" stroke-linecap="round"/>
      <g fill="#36D9F5">
        <circle cx="462" cy="246" r="4"/>
        <circle cx="400" cy="352" r="4"/>
        <circle cx="336" cy="300" r="4"/>
      </g>

      <!-- center verification node -->
      <circle cx="300" cy="300" r="36" fill="#091321" stroke="#36D9F5" stroke-opacity=".6" stroke-width="1.5"/>
      <circle cx="300" cy="300" r="46" fill="none" stroke="#36D9F5" stroke-opacity=".2" stroke-width="1" class="pulse-ring"/>
      <path d="M287 300l9 9 18-20" fill="none" stroke="#F1F5FA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- technical labels -->
      <text x="300" y="384" text-anchor="middle" fill="#9AA9BA" font-family="'IBM Plex Mono', monospace" font-size="11" letter-spacing="2.2">VERIFY · DECIDE</text>
      <text x="126" y="176" text-anchor="middle" fill="#6F8DAF" font-family="'IBM Plex Mono', monospace" font-size="11" letter-spacing="2">MACHINE SIGNAL</text>
      <text x="474" y="176" text-anchor="middle" fill="#36D9F5" fill-opacity=".85" font-family="'Ko Khalaya', sans-serif" font-size="14">الإشارة الإنسانية</text>
      <text x="300" y="74" text-anchor="middle" fill="#66778C" font-family="'IBM Plex Mono', monospace" font-size="10" letter-spacing="2.5">TABASSUR / SIGNAL 01</text>
      <text x="300" y="534" text-anchor="middle" fill="#66778C" font-family="'IBM Plex Mono', monospace" font-size="10" letter-spacing="2">HUMAN OVERSIGHT</text>
    </svg>
    <figcaption class="hero-visual-caption">
      <span class="mono" dir="ltr">FIG. 01 — VERIFICATION AXIS</span>
      <span>القرار يبقى عند نقطة الوعي الإنساني</span>
    </figcaption>
  </figure>`;
}

export function transformationSchematic(): string {
  return `
  <div class="schematic" aria-hidden="true">
    <svg viewBox="0 0 960 160" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="mesh" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" stroke="#1769FF" stroke-opacity=".25" stroke-width="1"/>
        </pattern>
      </defs>
      <g fill="none" stroke="#9AA9BA" stroke-opacity=".18" stroke-width="1">
        <rect x="12" y="24" width="260" height="112" rx="2"/>
        <rect x="350" y="24" width="260" height="112" rx="2"/>
        <rect x="688" y="24" width="260" height="112" rx="2"/>
      </g>
      <rect x="350" y="24" width="260" height="112" fill="url(#mesh)"/>

      <!-- clean signal -->
      <path d="M36 80 C60 80 68 48 90 48 C112 48 116 112 140 112 C164 112 170 62 192 62 C216 62 222 96 248 80" fill="none" stroke="#36D9F5" stroke-width="2" stroke-linecap="round"/>
      <!-- synthetic layers -->
      <path d="M374 80 C398 80 406 52 428 52 C450 52 454 106 478 106 C502 106 508 60 530 60 C554 60 560 94 586 80" fill="none" stroke="#1769FF" stroke-opacity=".45" stroke-width="1.5" transform="translate(0,-14)"/>
      <path d="M374 80 C398 80 406 52 428 52 C450 52 454 106 478 106 C502 106 508 60 530 60 C554 60 560 94 586 80" fill="none" stroke="#1769FF" stroke-width="2"/>
      <path d="M374 80 C398 80 406 52 428 52 C450 52 454 106 478 106 C502 106 508 60 530 60 C554 60 560 94 586 80" fill="none" stroke="#36D9F5" stroke-opacity=".45" stroke-width="1.5" transform="translate(0,14)"/>
      <!-- output signal -->
      <path d="M712 80 C736 80 744 48 766 48 C788 48 792 112 816 112 C840 112 846 62 868 62 C892 62 898 96 924 80" fill="none" stroke="#F1F5FA" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/>
      <circle cx="816" cy="112" r="4" fill="#36D9F5"/>

      <g font-family="'IBM Plex Mono', monospace" font-size="10" letter-spacing="1.6" fill="#66778C">
        <text x="28" y="44">01 · SOURCE</text>
        <text x="366" y="44">02 · MODEL</text>
        <text x="704" y="44">03 · SYNTHETIC OUTPUT</text>
      </g>
      <g stroke="#36D9F5" stroke-opacity=".5" stroke-width="1.4" fill="none">
        <path d="M272 80h78m-8-6 8 6-8 6"/>
        <path d="M610 80h78m-8-6 8 6-8 6"/>
      </g>
    </svg>
  </div>`;
}

export function mediumSchematic(id: 'audio' | 'image' | 'video'): string {
  if (id === 'audio') {
    return `<svg viewBox="0 0 120 72" aria-hidden="true" class="medium-svg">
      <line x1="6" y1="36" x2="114" y2="36" stroke="#9AA9BA" stroke-opacity=".2"/>
      <path d="M10 36v-6m8 12v-18m8 22v-26m8 20v-14m8 18v-22m8 12v-12m8 22v-30m8 26v-18m8 16v-14m8 20v-24m8 14v-10m8 18v-20m8 10v-8" stroke="#36D9F5" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="66" cy="36" r="14" fill="none" stroke="#36D9F5" stroke-opacity=".45" stroke-dasharray="3 4"/>
    </svg>`;
  }
  if (id === 'image') {
    return `<svg viewBox="0 0 120 72" aria-hidden="true" class="medium-svg">
      <rect x="10" y="8" width="100" height="56" fill="none" stroke="#9AA9BA" stroke-opacity=".35"/>
      <path d="M10 8h16M10 8v14M110 64H94M110 64V50" stroke="#36D9F5" stroke-width="1.5" fill="none"/>
      <circle cx="42" cy="28" r="7" fill="none" stroke="#9AA9BA" stroke-opacity=".5"/>
      <path d="M18 58l24-20 16 13 14-11 30 18" fill="none" stroke="#1769FF" stroke-width="1.5"/>
      <rect x="70" y="16" width="30" height="9" fill="#36D9F5" fill-opacity=".18" stroke="#36D9F5" stroke-opacity=".6"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 72" aria-hidden="true" class="medium-svg">
    <rect x="14" y="12" width="72" height="46" fill="none" stroke="#9AA9BA" stroke-opacity=".3"/>
    <rect x="26" y="18" width="72" height="46" fill="none" stroke="#1769FF" stroke-opacity=".65"/>
    <rect x="38" y="24" width="72" height="46" fill="#091321" stroke="#36D9F5" stroke-opacity=".85"/>
    <path d="M46 62l18-16 12 10 10-9 16 15" fill="none" stroke="#36D9F5" stroke-opacity=".75" stroke-width="1.4"/>
    <circle cx="68" cy="38" r="5" fill="none" stroke="#36D9F5" stroke-opacity=".75"/>
  </svg>`;
}

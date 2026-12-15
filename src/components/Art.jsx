// Atmospheric artwork: the Popeye-style sailor shadow, Thalassery headgear halo,
// Bengaluru runway / flight motifs and the Dubai skyline. All decorative (aria-hidden).

// Sailor silhouette (cap, pipe, forearm) that sits behind the cut-out portrait.
// The figure is defined once and layered: soft glow, rim light, then the fill.
export function PopeyeShadow({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 600 700" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id="pFill" cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor="#541523" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#3a0e18" stopOpacity="0.92" />
          <stop offset="1" stopColor="#160709" stopOpacity="0.6" />
        </radialGradient>
        <linearGradient id="pRim" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0EBE9" stopOpacity="0.9" />
          <stop offset="0.25" stopColor="#963C4D" stopOpacity="1" />
          <stop offset="0.7" stopColor="#762536" stopOpacity="0.5" />
          <stop offset="1" stopColor="#541523" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="pMask"><rect width="600" height="700" fill="url(#pFade)" /></mask>
        <filter id="pGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="pSoft"><feGaussianBlur stdDeviation="1.2" /></filter>
        <g id="pFig">
          {/* head, shoulders and jutting chin */}
          <path d={`M110 700 C104 640 100 590 108 550 C118 506 150 484 200 472 C226 466 248 458 262 446
      C246 428 230 404 222 378 C212 344 210 306 216 276 C222 248 236 228 254 214
      L364 214 C372 228 376 244 376 258 C390 256 404 260 412 270 C420 282 416 296 404 300
      C396 302 388 300 382 296 C382 304 380 312 378 318 C396 320 420 326 436 338
      C454 352 460 374 454 394 C446 418 420 430 390 430 C370 430 354 426 342 420
      C340 432 340 444 344 456 C364 462 384 466 404 472 C450 484 484 512 494 552
      C502 590 500 640 496 700 Z`} />
          {/* sailor cap: crown + rolled brim */}
          <path d="M246 218 C244 192 262 172 296 168 C326 165 350 176 358 198 C360 206 360 212 358 218 Z" />
          <path d="M226 226 C220 214 226 204 240 202 C250 210 270 214 300 214 C330 214 352 208 366 200 C380 202 386 212 380 222 C374 230 360 232 346 230 C318 228 282 228 254 232 C240 234 230 232 226 226 Z" />
          {/* pipe */}
          <path d="M380 322 L456 292 C460 291 463 294 462 298 L460 306 L386 336 Z" />
          <path d="M444 300 C440 272 442 248 448 230 L492 230 C498 248 500 272 496 298 C490 314 450 316 444 300 Z" />
          <rect x="440" y="220" width="62" height="14" rx="6" />
          {/* forearm */}
          <path d={`M512 474 C540 492 566 520 574 560 C582 600 566 636 532 650 C504 660 476 650 466 626
      C456 600 470 570 486 548 C498 530 504 506 500 486 Z`} />
          <path d="M492 488 C478 476 476 452 488 436 C500 420 524 418 538 430 C552 442 552 464 540 478 C528 490 506 496 492 488 Z" />
        </g>
      </defs>
      <g className="shadow-body" mask="url(#pMask)">
        <use href="#pFig" fill="#963C4D" opacity="0.35" filter="url(#pGlow)" />
        <use href="#pFig" fill="none" stroke="url(#pRim)" strokeWidth="5" strokeLinejoin="round" filter="url(#pSoft)" />
        <use href="#pFig" fill="url(#pFill)" />
        <path d="M338 262 C348 258 360 258 368 262" fill="none" stroke="#090809" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
      <g className="smoke" fill="none" stroke="#963C4D" strokeLinecap="round" strokeWidth="3" opacity="0.6">
        <path className="smoke-1" d="M466 214 C446 182 490 162 470 126 C454 98 484 78 474 48" />
        <path className="smoke-2" d="M478 212 C504 180 468 156 494 118 C514 90 488 70 500 36" />
      </g>
    </svg>
  )
}

// Theyyam-inspired circular headgear (thiruvudi) rendered as abstract geometry only.
export function TheyyamHalo({ className = '' }) {
  const petals = Array.from({ length: 36 })
  const dots = Array.from({ length: 72 })
  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden="true">
      <g fill="none" stroke="#762536">
        <circle r="190" strokeWidth="0.8" opacity="0.55" />
        <circle r="176" strokeWidth="0.6" strokeDasharray="2 6" opacity="0.7" />
        {petals.map((_, i) => (
          <path key={i} transform={`rotate(${i * 10})`} d="M0 -168 C10 -150 10 -134 0 -118 C-10 -134 -10 -150 0 -168 Z"
            strokeWidth="0.9" opacity="0.6" />
        ))}
        <circle r="112" strokeWidth="0.8" opacity="0.6" />
        {dots.map((_, i) => (
          <circle key={i} transform={`rotate(${i * 5})`} cx="0" cy="-102" r="1.6" fill="#963C4D" stroke="none" opacity="0.55" />
        ))}
        {petals.map((_, i) => (
          <path key={'s' + i} transform={`rotate(${i * 10 + 5})`} d="M-6 -92 L0 -78 L6 -92" strokeWidth="0.8" opacity="0.5" />
        ))}
        <circle r="70" strokeWidth="0.6" strokeDasharray="1 4" opacity="0.5" />
      </g>
    </svg>
  )
}

export function Aircraft({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
      <path fill="currentColor" d="M31 4c1.6 0 2.6 2 2.6 5v14l22 13v5l-22-6.5V48l7 5v4l-9.6-2.6L21.4 57v-4l7-5V34.5L6.4 41v-5l22-13V9c0-3 1-5 2.6-5z" transform="rotate(90 32 32)" />
    </svg>
  )
}

export function Runway({ className = '' }) {
  const lights = Array.from({ length: 28 })
  return (
    <svg className={className} viewBox="0 0 1400 60" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="30" x2="1400" y2="30" stroke="#F0EBE9" strokeOpacity="0.06" strokeDasharray="28 22" strokeWidth="2" />
      {lights.map((_, i) => (
        <circle key={i} className="runway-light" style={{ animationDelay: `${i * 0.09}s` }}
          cx={25 + i * 50} cy="30" r="2.2" fill={i % 7 === 0 ? '#963C4D' : '#F0EBE9'} />
      ))}
    </svg>
  )
}

// Dubai night silhouette: a Burj Khalifa-like stepped spire and a Museum of the Future-like torus.
export function Skyline({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 900 360" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="skyFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1015" />
          <stop offset="1" stopColor="#111011" />
        </linearGradient>
      </defs>
      <g fill="url(#skyFill)">
        <rect x="20" y="250" width="54" height="110" />
        <rect x="84" y="214" width="40" height="146" />
        <rect x="134" y="270" width="70" height="90" />
        <path d="M214 360 V190 L232 170 L250 190 V360 Z" />
        {/* Burj-like spire */}
        <path d="M440 360 L440 300 L452 300 L452 240 L462 240 L462 170 L470 170 L470 110 L476 110 L476 40 L479 4 L482 40 L482 110 L488 110 L488 170 L496 170 L496 240 L506 240 L506 300 L518 300 L518 360 Z" />
        <rect x="540" y="232" width="46" height="128" />
        <rect x="596" y="276" width="60" height="84" />
        {/* Torus-like museum */}
        <path fillRule="evenodd" d="M690 360 C674 300 690 236 744 214 C800 192 860 222 872 282 C878 312 872 340 864 360 Z
          M736 330 C730 290 746 262 772 256 C800 250 822 272 822 304 C822 318 818 328 814 336 Z" />
      </g>
      <g fill="none" stroke="#963C4D" strokeOpacity="0.55" strokeWidth="1.2">
        <path d="M712 300 C730 262 760 244 790 242" strokeDasharray="6 5" />
        <path d="M708 330 C716 296 736 274 760 266" strokeDasharray="2 6" />
        <path d="M842 248 C858 266 862 292 856 318" strokeDasharray="4 7" />
      </g>
      <g fill="#963C4D">
        <circle className="blink" cx="479" cy="6" r="2.4" />
        <circle className="blink b2" cx="232" cy="172" r="1.6" />
      </g>
      <g fill="#F0EBE9" opacity="0.18">
        {[[96,240],[110,262],[96,300],[150,290],[176,310],[552,250],[566,284],[612,300],[630,320],[472,200],[486,260]].map(([x,y],i)=>(
          <rect key={i} x={x} y={y} width="3" height="3" />
        ))}
      </g>
    </svg>
  )
}

// Small glyphs used to mark the route inside the About composition.
export function GlyphCrown() {
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle r="15" /><circle r="9" strokeDasharray="1.5 2.5" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -15 L0 -19" />)}
    </g></svg>
  )
}
export function GlyphTower() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M16 38 V30 H18 V22 H19 V14 H20 V2 L21 14 V22 H22 V30 H24 V38 Z" /></svg>
  )
}

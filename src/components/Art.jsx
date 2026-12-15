// Atmospheric artwork: the pipe-and-cap shadow, Thalassery headgear halo,
// Bengaluru runway / flight motifs and the Dubai skyline. All decorative (aria-hidden).

export function PipeShadow({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 600 700" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="shadowFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#541523" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#3a0e18" stopOpacity="0.9" />
          <stop offset="1" stopColor="#140709" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="shadowFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="shadowMask"><rect width="600" height="700" fill="url(#shadowFade)" /></mask>
      </defs>
      <g fill="url(#shadowFill)" mask="url(#shadowMask)">
        <path d="M150 700 C140 620 118 560 112 500 C100 410 112 330 150 270 C180 222 230 200 290 200 C340 200 372 216 388 246
          C398 266 400 284 402 300 C420 298 446 304 452 322 C458 342 440 356 414 356
          C410 364 404 370 398 374 C410 378 420 384 426 392
          C452 404 476 426 480 456 C486 500 456 532 408 540 C376 546 346 540 326 530
          C318 560 316 620 322 700 Z" />
        {/* sailor cap: shallow crown + rolled brim, tilted */}
        <path d="M214 204 C222 180 252 168 292 166 C330 164 356 174 366 192 C330 186 256 190 214 204 Z" />
        <path d="M196 220 C192 210 198 204 212 202 C262 192 322 186 368 190 C384 192 390 200 386 208 C382 214 374 216 366 214 C318 208 262 212 216 222 C206 224 198 225 196 220 Z" />
        <path d="M284 166 C286 156 298 154 302 164 Z" />
        {/* pipe */}
        <path d="M404 372 L500 330 L506 342 L410 386 Z" />
        <path d="M488 336 C486 300 488 268 494 248 L540 248 C546 268 548 300 546 330 C540 346 494 350 488 336 Z" />
        <rect x="486" y="238" width="62" height="14" rx="5" />
      </g>
      <g className="smoke" fill="none" stroke="#762536" strokeLinecap="round" strokeWidth="4">
        <path className="smoke-1" d="M516 228 C496 196 540 176 520 140 C504 112 534 92 524 62" />
        <path className="smoke-2" d="M530 226 C556 194 520 170 546 132 C566 104 540 84 552 50" />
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

import { useId } from 'react'

// Illustrated placeholder "photos" for the polaroids, drawn as SVG so the
// prototype has no image dependencies. Replace with real photos via `photo`.

// Brand palette (see BRAND.md); `orange` is a darker Golden Rod for depth.
const C = {
  pink: '#bf175b', // Medium Violet Red
  teal: '#337c71', // Sea Green
  yellow: '#f2b422', // Golden Rod
  purple: '#45198b', // Dark Slate Blue
  orange: '#d98f12',
  ink: '#0b0b0b',
  cream: '#f7efda', // Antique White
  red: '#bf175b',
  blue: '#2376d5', // Royal Blue
}

function Sky({ id, from, to }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
    </>
  )
}

const scenes = {
  shake: (k) => (
    <>
      <Sky id={`m${k}`} from={C.yellow} to={C.orange} />
      <rect y="84" width="100" height="16" fill={C.ink} />
      <path d="M31 36 L69 36 L64 84 Q50 89 36 84 Z" fill={C.cream} stroke={C.ink} strokeWidth="1.6" />
      <path d="M33 46 L67 46 L64 84 Q50 89 36 84 Z" fill={C.pink} />
      <path d="M28 36 Q32 20 50 24 Q68 20 72 36 Z" fill={C.cream} stroke={C.ink} strokeWidth="1.6" />
      <circle cx="53" cy="21" r="4.6" fill={C.red} stroke={C.ink} strokeWidth="1.2" />
      <path d="M60 6 L52 44" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M60 6 L52 44" stroke={C.cream} strokeWidth="1.2" strokeDasharray="4 4" strokeLinecap="round" />
    </>
  ),
  coffee: (k) => (
    <>
      <Sky id={`o${k}`} from={C.teal} to={C.blue} />
      <path d="M42 18 q-5 7 0 13 t0 12 M54 14 q-5 7 0 13 t0 12" stroke={C.cream} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d="M26 48 H68 L64 82 Q47 88 30 82 Z" fill={C.cream} stroke={C.ink} strokeWidth="1.6" />
      <ellipse cx="47" cy="48" rx="21" ry="4.5" fill="#4a2c1a" stroke={C.ink} strokeWidth="1.4" />
      <path d="M68 54 Q84 54 82 66 Q80 76 65 74" fill="none" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="47" cy="88" rx="32" ry="4.5" fill={C.ink} />
      <rect x="30" y="58" width="34" height="9" fill={C.yellow} />
    </>
  ),
  pie: (k) => (
    <>
      <Sky id={`i${k}`} from={C.blue} to={C.purple} />
      <ellipse cx="50" cy="80" rx="38" ry="8" fill={C.cream} stroke={C.ink} strokeWidth="1.5" />
      <path d="M18 70 L82 56 L82 70 Q50 82 18 76 Z" fill={C.orange} stroke={C.ink} strokeWidth="1.6" />
      <path d="M18 60 L82 46 L82 56 L18 70 Z" fill={C.pink} stroke={C.ink} strokeWidth="1.4" />
      <path d="M18 50 Q50 28 82 44 L82 46 L18 60 Z" fill={C.yellow} stroke={C.ink} strokeWidth="1.6" />
      <path d="M30 50 L36 56 M46 44 L52 50 M62 42 L68 48" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  cookie: (k) => (
    <>
      <Sky id={`e${k}`} from={C.purple} to={C.pink} />
      <ellipse cx="50" cy="82" rx="36" ry="7" fill={C.cream} stroke={C.ink} strokeWidth="1.5" />
      <path d="M50 26 a28 28 0 1 0 22 46 a9 9 0 0 1 0 -14 a9 9 0 0 1 -6 -16 a28 28 0 0 0 -16 -16 z" fill="#d9962a" stroke={C.ink} strokeWidth="1.8" />
      {[[40, 42], [58, 36], [34, 60], [52, 56], [64, 66], [44, 72], [70, 48]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#3a2214" />
      ))}
    </>
  ),
  sunset: (k) => (
    <>
      <Sky id={`s${k}`} from={C.purple} to={C.pink} />
      <circle cx="50" cy="62" r="24" fill={C.yellow} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="20" y={58 + i * 6} width="60" height={1.5 + i * 0.6} fill={C.pink} />
      ))}
      <rect y="74" width="100" height="26" fill={C.ink} />
      {[...Array(9)].map((_, i) => (
        <line key={i} x1={50} y1={74} x2={-40 + i * 22.5} y2={100} stroke={C.teal} strokeWidth="0.8" />
      ))}
      {[78, 83, 90].map((y) => (
        <line key={y} x1="0" y1={y} x2="100" y2={y} stroke={C.teal} strokeWidth="0.8" />
      ))}
    </>
  ),
  diner: (k) => (
    <>
      <Sky id={`d${k}`} from={C.teal} to="#7fe0d6" />
      <rect x="10" y="38" width="80" height="44" rx="10" fill="#d9dde3" stroke={C.ink} strokeWidth="1.5" />
      <rect x="10" y="62" width="80" height="6" fill={C.red} />
      {[18, 38, 58].map((x) => (
        <rect key={x} x={x} y="44" width="16" height="13" rx="2" fill={C.yellow} stroke={C.ink} />
      ))}
      <rect x="76" y="44" width="9" height="24" fill={C.ink} />
      <rect x="22" y="20" width="56" height="14" rx="3" fill={C.ink} />
      <text x="50" y="30.5" textAnchor="middle" fontFamily="Inter Tight, Arial, sans-serif" fontWeight="600" fontSize="8" fill={C.pink}>
        DINER
      </text>
      <rect y="82" width="100" height="18" fill={C.ink} />
    </>
  ),
  cassette: (k) => (
    <>
      <Sky id={`c${k}`} from={C.yellow} to={C.orange} />
      <rect x="12" y="26" width="76" height="50" rx="4" fill={C.ink} />
      <rect x="18" y="31" width="64" height="24" rx="2" fill={C.cream} />
      <rect x="18" y="31" width="64" height="7" fill={C.pink} />
      <rect x="30" y="42" width="40" height="10" rx="5" fill={C.ink} />
      <circle cx="37" cy="47" r="3.5" fill={C.cream} />
      <circle cx="63" cy="47" r="3.5" fill={C.cream} />
      <path d="M26 76 L32 62 L68 62 L74 76 Z" fill="#3a2a66" />
      <text x="50" y="36.5" textAnchor="middle" fontFamily="Inter Tight, Arial, sans-serif" fontWeight="500" fontSize="5" fill={C.ink}>
        mix ’96
      </text>
    </>
  ),
  skyline: (k) => (
    <>
      <Sky id={`k${k}`} from={C.blue} to={C.pink} />
      <circle cx="78" cy="22" r="8" fill={C.yellow} />
      {/* Fernsehturm */}
      <rect x="47.5" y="18" width="2" height="62" fill={C.ink} />
      <circle cx="48.5" cy="40" r="6" fill={C.ink} />
      <rect x="44" y="45" width="9" height="2" fill={C.ink} />
      {[
        [4, 58, 12], [16, 50, 10], [26, 62, 14], [55, 54, 12], [67, 46, 10], [77, 60, 9], [86, 52, 12],
      ].map(([x, y, w]) => (
        <rect key={x} x={x} y={y} width={w} height={100 - y} fill={C.ink} />
      ))}
      {[...Array(14)].map((_, i) => (
        <rect key={i} x={6 + (i * 7) % 88} y={64 + ((i * 13) % 26)} width="2" height="2" fill={C.yellow} />
      ))}
    </>
  ),
  palms: (k) => (
    <>
      <Sky id={`p${k}`} from="#ffb3d1" to={C.yellow} />
      <circle cx="50" cy="56" r="20" fill={C.orange} />
      <rect y="78" width="100" height="22" fill={C.teal} />
      <path d="M0 80 Q25 76 50 80 T100 80" stroke={C.cream} strokeWidth="1.2" fill="none" />
      {[
        [22, 1],
        [80, -1],
      ].map(([x, d]) => (
        <g key={x}>
          <path d={`M${x} 80 Q${x + 4 * d} 55 ${x + 2 * d} 34`} stroke={C.ink} strokeWidth="2.5" fill="none" />
          {[-60, -20, 20, 60, 160].map((r) => (
            <ellipse key={r} cx={x + 2 * d} cy="34" rx="13" ry="3" fill={C.ink} transform={`rotate(${r} ${x + 2 * d} 34) translate(9 0)`} />
          ))}
        </g>
      ))}
    </>
  ),
  neon: (k) => (
    <>
      <rect width="100" height="100" fill={C.ink} />
      <defs>
        <filter id={`g${k}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#g${k})`} fill="none" strokeLinecap="round">
        <text x="50" y="44" textAnchor="middle" fontFamily="Inter Tight, Arial, sans-serif" fontWeight="500" fontSize="15" fill="none" stroke={C.pink} strokeWidth="0.9">
          open
        </text>
        <text x="50" y="66" textAnchor="middle" fontFamily="Inter Tight, Arial, sans-serif" fontWeight="600" fontSize="9" fill="none" stroke={C.teal} strokeWidth="0.7">
          LATE
        </text>
        <path d="M30 76 L38 72 L46 76 L54 72 L62 76 L70 72" stroke={C.yellow} strokeWidth="1.2" />
        <circle cx="20" cy="22" r="4" stroke={C.yellow} strokeWidth="1" />
      </g>
    </>
  ),
  boombox: (k) => (
    <>
      <Sky id={`b${k}`} from={C.pink} to={C.purple} />
      <path d="M30 32 Q50 14 70 32" stroke={C.ink} strokeWidth="3" fill="none" />
      <rect x="10" y="32" width="80" height="42" rx="5" fill="#c9ccd3" stroke={C.ink} strokeWidth="1.5" />
      {[30, 70].map((x) => (
        <g key={x}>
          <circle cx={x} cy="56" r="12" fill={C.ink} />
          <circle cx={x} cy="56" r="5" fill="#555" />
        </g>
      ))}
      <rect x="42" y="48" width="16" height="14" fill={C.ink} />
      <rect x="20" y="36" width="60" height="5" fill={C.teal} />
      {[...Array(5)].map((_, i) => (
        <path key={i} d={`M${8 + i * 20} ${88 - (i % 2) * 6} l3 -6 l3 6`} stroke={C.yellow} strokeWidth="1.5" fill="none" />
      ))}
    </>
  ),
  roadtrip: (k) => (
    <>
      <Sky id={`r${k}`} from="#ffcf7a" to={C.orange} />
      <path d="M0 64 L18 44 L32 56 L50 36 L70 58 L84 46 L100 60 L100 70 L0 70 Z" fill="#b5483a" />
      <rect y="68" width="100" height="32" fill="#d9a35c" />
      <path d="M44 68 L56 68 L80 100 L20 100 Z" fill={C.ink} />
      {[72, 80, 90].map((y, i) => (
        <rect key={y} x={49 - i * 0.5} y={y} width={2 + i} height={3 + i * 2} fill={C.yellow} />
      ))}
      <rect x="10" y="40" width="22" height="13" rx="2" fill={C.cream} stroke={C.ink} />
      <text x="21" y="49" textAnchor="middle" fontFamily="Inter Tight, Arial, sans-serif" fontWeight="600" fontSize="6" fill={C.ink}>
        66
      </text>
      <rect x="20" y="53" width="2" height="15" fill={C.ink} />
    </>
  ),
  tv: (k) => (
    <>
      <Sky id={`t${k}`} from={C.teal} to={C.purple} />
      <rect x="14" y="24" width="72" height="54" rx="8" fill="#6b4a2b" stroke={C.ink} strokeWidth="1.5" />
      <rect x="20" y="30" width="48" height="42" rx="6" fill={C.ink} />
      {[C.cream, C.yellow, C.teal, C.pink, C.blue, C.red].map((c, i) => (
        <rect key={c} x={22 + i * 7.3} y="32" width="7.3" height="38" fill={c} />
      ))}
      <circle cx="77" cy="40" r="3.5" fill={C.ink} />
      <circle cx="77" cy="52" r="3.5" fill={C.ink} />
      <path d="M40 24 L30 10 M60 24 L70 10" stroke={C.ink} strokeWidth="1.5" />
      <rect x="22" y="78" width="6" height="6" fill={C.ink} />
      <rect x="72" y="78" width="6" height="6" fill={C.ink} />
    </>
  ),
}

export default function Scene({ name = 'sunset', label }) {
  const draw = scenes[name] ?? scenes.sunset
  const key = useId().replace(/:/g, '')
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label ?? `${name} illustration`}>
      {draw(key)}
    </svg>
  )
}

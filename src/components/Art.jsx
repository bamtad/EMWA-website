/**
 * Generative brand artwork — the imagery system.
 * Instead of stock photography, every image slot renders a bespoke,
 * deterministic composition drawn from the EMWA emblem's vocabulary:
 * broadcast waves, the microphone, the quill, the standing woman, and
 * an Ethiopian-geometric field. Same seed → same artwork. Always
 * on-brand, never off-topic. (Swap in real photography later via the
 * `photo` prop on <Figure/>.)
 */

const TONES = {
  burgundy: ['#5c1e28', '#2a0d13'],
  plum: ['#41111a', '#2a0d13'],
  gold: ['#8c2d3c', '#41111a'],
  duo: ['#8c2d3c', '#2a0d13'],
}
const GOLD = '#c4922b'
const BLUSH = '#dfb4bb'

function seededInt(seed = 'emwa') {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

// ---- Motifs (drawn in a 0..400 x 0..300 field, slice-cropped) ----
function Broadcast({ a }) {
  return (
    <g stroke={a} strokeWidth="1.6" fill="none" opacity="0.9">
      {[26, 52, 80, 110, 142, 176].map((r, i) => (
        <circle key={i} cx="118" cy="150" r={r} opacity={1 - i * 0.13} />
      ))}
      <circle cx="118" cy="150" r="7" fill={a} stroke="none" />
    </g>
  )
}
function Waves({ a }) {
  const rows = [70, 110, 150, 190, 230]
  return (
    <g stroke={a} strokeWidth="1.8" fill="none" strokeLinecap="round">
      {rows.map((y, i) => (
        <path
          key={i}
          d={`M-10 ${y} Q 40 ${y - 26}, 90 ${y} T 190 ${y} T 290 ${y} T 390 ${y} T 490 ${y}`}
          opacity={0.35 + (i % 3) * 0.22}
        />
      ))}
    </g>
  )
}
function Mic({ a, b }) {
  return (
    <g fill="none" strokeLinecap="round">
      <g stroke={b} strokeWidth="1.4" opacity="0.7">
        {[120, 150, 180].map((r, i) => (
          <path key={i} d={`M ${250 - r * 0.5} 150 A ${r} ${r} 0 0 1 ${250 + r * 0.5} 150`} opacity={0.8 - i * 0.2} />
        ))}
      </g>
      <rect x="232" y="70" width="36" height="74" rx="18" fill={a} />
      <path d="M250 150v40M228 194h44" stroke={a} strokeWidth="6" />
    </g>
  )
}
function Quill({ a, b }) {
  return (
    <g fill="none">
      <path d="M120 250 C 150 170, 200 110, 300 70 C 250 150, 210 200, 160 250 Z" fill={a} opacity="0.9" />
      <path d="M150 220 C 200 170, 250 130, 300 70" stroke={b} strokeWidth="1.4" opacity="0.7" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${168 + i * 14} ${232 - i * 20} C ${190 + i * 14} ${210 - i * 20}, ${220 + i * 12} ${190 - i * 20}, ${260 + i * 10} ${160 - i * 20}`} stroke={b} strokeWidth="1" opacity="0.5" />
      ))}
    </g>
  )
}
function Figure({ a, b }) {
  return (
    <g>
      <g stroke={b} strokeWidth="1.4" fill="none" opacity="0.55">
        {[40, 70, 100].map((r, i) => <circle key={i} cx="200" cy="150" r={r + 60} opacity={0.6 - i * 0.18} />)}
      </g>
      <circle cx="200" cy="86" r="20" fill={a} />
      <path d="M200 112c-18 0-27 13-29 31l-5 44h18l-3 47h46l-3-47h18l-5-44c-2-18-11-31-29-31Z" fill={a} />
    </g>
  )
}
function Bars({ a }) {
  const hs = [60, 130, 90, 170, 110, 200, 80, 150, 100, 60, 120]
  return (
    <g fill={a}>
      {hs.map((h, i) => (
        <rect key={i} x={30 + i * 34} y={280 - h} width="16" height={h} rx="8" opacity={0.45 + (i % 3) * 0.2} />
      ))}
    </g>
  )
}
function Diamonds({ a }) {
  const items = []
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
    items.push(<rect key={`${r}-${c}`} x={20 + c * 52} y={20 + r * 60} width="26" height="26" transform={`rotate(45 ${33 + c * 52} ${33 + r * 60})`} opacity={((r + c) % 2 ? 0.5 : 0.22)} />)
  }
  return <g fill={a} stroke="none">{items}</g>
}

const MOTIFS = [Broadcast, Waves, Mic, Quill, Figure, Bars, Diamonds, Broadcast, Waves, Figure]

export default function Art({ seed = 'emwa', tone = 'burgundy', className = '' }) {
  const n = seededInt(seed)
  const [c1, c2] = TONES[tone] || TONES.burgundy
  const Motif = MOTIFS[n % MOTIFS.length]
  const accent = n % 3 === 0 ? BLUSH : GOLD
  const angle = 90 + (n % 6) * 25
  const id = `g${n.toString(36)}`
  return (
    <svg
      className={`art ${className}`}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} gradientTransform={`rotate(${angle} 0.5 0.5)`}>
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <g opacity="0.14"><Diamonds a={accent === GOLD ? BLUSH : GOLD} /></g>
      <Motif a={accent} b={accent === GOLD ? BLUSH : GOLD} />
    </svg>
  )
}

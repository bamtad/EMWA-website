/**
 * Broadcast-wave motif — the brand's signature graphic.
 * A gentle animated waveform: her voice, on air.
 */
export default function Wave({ width = 260, className = '', animate = true }) {
  return (
    <svg
      width={width}
      height="28"
      viewBox="0 0 260 28"
      fill="none"
      aria-hidden="true"
      className={`wave-rule ${animate ? 'wave-rule--live' : ''} ${className}`}
    >
      <path
        className="wave-line wave-line--a"
        d="M0 14 Q 16 2, 32 14 T 64 14 T 96 14 T 128 14 T 160 14 T 192 14 T 224 14 T 256 14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        className="wave-line wave-line--b"
        d="M0 14 Q 16 26, 32 14 T 64 14 T 96 14 T 128 14 T 160 14 T 192 14 T 224 14 T 256 14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  )
}

/**
 * EMWA emblem, simplified for UI chrome — a woman standing confidently,
 * microphone and quill at her side. Heritage blue + burgundy live here
 * and ONLY here (brand rule: heritage blue never becomes a UI colour).
 */
export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* quill (left) */}
      <path
        d="M14 38c1-9 3-16 9-23-7 3-11 10-12 18l3 5Z"
        fill="#8C2D3C"
        opacity="0.85"
      />
      {/* woman figure (center, heritage blue) */}
      <circle cx="25" cy="10" r="4.4" fill="#1D5BA6" />
      <path
        d="M25 15.5c-4 0-6 3-6.5 7l-1 9h4L20 42h10l-1.5-10.5h4l-1-9c-.5-4-2.5-7-6.5-7Z"
        fill="#1D5BA6"
      />
      {/* microphone (right) */}
      <rect x="31.5" y="8" width="6.5" height="13" rx="3.25" fill="#5C1E28" />
      <path d="M34.75 21v6" stroke="#5C1E28" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M29.5 16.5a5.3 5.3 0 0 0 10.5 0"
        stroke="#5C1E28"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

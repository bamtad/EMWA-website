/**
 * EMWA icon system — "One line language."
 * 24px grid · 1.75px rounded strokes, matching the emblem's construction.
 * Burgundy for system icons; gold reserved for awards.
 */
const paths = {
  media: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  journalism: (
    <>
      <path d="M4 21h16M5 21V10l7-6 7 6v11" />
      <path d="M10 21v-5h4v5" />
    </>
  ),
  leadership: (
    <>
      <path d="M6 21V4" />
      <path d="M6 5h11l-2.5 3.5L17 12H6" />
    </>
  ),
  training: (
    <>
      <path d="M12 4 3 8.5 12 13l9-4.5L12 4Z" />
      <path d="M7 11v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5M21 9v5" />
    </>
  ),
  research: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M15.8 15.8 21 21M11 8.5v5M8.5 11h5" />
    </>
  ),
  advocacy: (
    <>
      <path d="M7 21V4" />
      <path d="M7 5c2-1.2 4-1.2 6 0s4 1.2 6 0v8c-2 1.2-4 1.2-6 0s-4-1.2-6 0" />
    </>
  ),
  events: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4M9.5 14.5l1.8 1.8 3.4-3.4" />
    </>
  ),
  membership: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16c.7-1.4 1.7-2 3-2s2.3.6 3 2M15 9.5h4M15 13h3" />
    </>
  ),
  publications: (
    <>
      <path d="M6 3h9l4 4v14H6V3Z" />
      <path d="M15 3v4h4M9.5 11h5M9.5 14.5h5M9.5 18h3" />
    </>
  ),
  community: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16.5" cy="10.5" r="2.25" />
      <path d="M4 20c.9-3 2.7-4.5 5-4.5s4.1 1.5 5 4.5M15.5 15.8c1.9.2 3.4 1.4 4.5 3.7" />
    </>
  ),
  communication: (
    <>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 20h14" />
    </>
  ),
  women: (
    <>
      <circle cx="12" cy="7" r="3.5" />
      <path d="M12 10.5V19M8.5 15.5h7" />
    </>
  ),
  awards: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9.5 13.5 8 21l4-2.2L16 21l-1.5-7.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M15.8 15.8 21 21" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrow: <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />,
  chevron: <path d="M8 10l4 4 4-4" />,
  external: <path d="M9 5h10v10M19 5 5 19" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 0 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M6 3h4l1.5 5-2.5 1.7a12 12 0 0 0 5.3 5.3L16 12.5l5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z" />
  ),
}

export default function Icon({ name, size = 24, className = '', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {paths[name] || paths.media}
    </svg>
  )
}

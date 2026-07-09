import { Link, useLocation } from 'react-router-dom'
import { sections } from '../data/site.js'

/** Breadcrumbs: Home / Section / Page — shown on all pages 2+ levels deep. */
export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return null

  const section = sections.find((s) => s.slug === parts[0])
  const child = section?.children.find((c) => c.slug === parts[1])

  const crumbs = [
    { label: 'Home', to: '/' },
    section && { label: section.label, to: `/${section.slug}` },
    child && { label: child.label, to: `/${section.slug}/${child.slug}` },
  ].filter(Boolean)

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.to}>
            {i < crumbs.length - 1 ? (
              <Link to={c.to}>{c.label}</Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

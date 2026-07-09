import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { sections, org, utilityNav } from '../data/site.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import './header.css'

// Primary bar shows these; the rest live in "More" + footer + CTAs.
const PRIMARY = ['about', 'programs', 'news', 'publications', 'events', 'resources', 'membership']

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)
  const navRef = useRef(null)
  const location = useLocation()

  const open = (slug) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(slug)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160)
  }

  useEffect(() => {
    setOpenMenu(null); setDrawer(false); setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpenMenu(null); setSearchOpen(false); setDrawer(false) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = drawer || searchOpen ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [drawer, searchOpen])

  const primaryItems = PRIMARY.map((s) => sections.find((x) => x.slug === s)).filter(Boolean)

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>

      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <span className="utility-bar__tag amharic">{org.amharicTagline}</span>
          <div className="utility-bar__links">
            {utilityNav.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${openMenu ? 'is-menu-open' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="EMWA — home" onMouseEnter={scheduleClose}>
            <Logo />
            <span className="site-header__brandtext">
              <strong>EMWA</strong>
              <small>Ethiopian Media Women Association</small>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Primary" ref={navRef} onMouseLeave={scheduleClose}>
            <ul>
              {primaryItems.map((s) => (
                <li key={s.slug} className={openMenu === s.slug ? 'is-open' : ''}>
                  <NavLink
                    to={`/${s.slug}`}
                    className={({ isActive }) => (isActive ? 'is-active' : '')}
                    aria-expanded={openMenu === s.slug}
                    onMouseEnter={() => open(s.slug)}
                    onFocus={() => open(s.slug)}
                  >
                    {s.label}
                    <Icon name="chevron" size={13} />
                  </NavLink>

                  <div className="mega" onMouseEnter={() => open(s.slug)}>
                    <div className="mega__inner">
                      <div className="mega__feature">
                        <span className="kicker kicker--plain">{s.title}</span>
                        <p>{s.intro}</p>
                        <Link to={`/${s.slug}`} className="arrow-link">
                          Overview <Icon name="arrow" size={16} />
                        </Link>
                      </div>
                      <ul className="mega__links">
                        {s.children.map((c) => (
                          <li key={c.slug}>
                            <Link to={`/${s.slug}/${c.slug}`}>
                              <strong>{c.label}</strong>
                              <span>{c.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)} onMouseEnter={scheduleClose}>
              <Icon name="search" size={20} />
            </button>
            <Link to="/get-involved/donate" className="btn btn--ghost header-donate">Donate</Link>
            <Link to="/membership/apply" className="btn btn--primary header-join">Join EMWA</Link>
            <button className="icon-btn nav-burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {drawer && <MobileDrawer onClose={() => setDrawer(false)} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  )
}

function MobileDrawer({ onClose }) {
  const [expanded, setExpanded] = useState(null)
  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="drawer__scrim" onClick={onClose} />
      <div className="drawer__panel">
        <div className="drawer__head">
          <span className="kicker kicker--plain">Menu</span>
          <button className="icon-btn" aria-label="Close menu" onClick={onClose}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="drawer__list">
            {sections.map((s) => (
              <li key={s.slug}>
                <div className="drawer__row">
                  <Link to={`/${s.slug}`} onClick={onClose}>{s.label}</Link>
                  <button
                    aria-label={`Show ${s.label} pages`}
                    aria-expanded={expanded === s.slug}
                    className={`drawer__toggle ${expanded === s.slug ? 'is-open' : ''}`}
                    onClick={() => setExpanded(expanded === s.slug ? null : s.slug)}
                  >
                    <Icon name="chevron" size={18} />
                  </button>
                </div>
                {expanded === s.slug && (
                  <ul className="drawer__sub">
                    {s.children.map((c) => (
                      <li key={c.slug}>
                        <Link to={`/${s.slug}/${c.slug}`} onClick={onClose}>{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer__cta">
          <Link to="/membership/apply" className="btn btn--primary" onClick={onClose}>Join EMWA</Link>
          <Link to="/get-involved/donate" className="btn btn--ghost" onClick={onClose}>Donate</Link>
        </div>
      </div>
    </div>
  )
}

function SearchOverlay({ onClose }) {
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  useEffect(() => inputRef.current?.focus(), [])

  const results = q.length > 1
    ? sections.flatMap((s) => [
        { label: s.label, to: `/${s.slug}`, group: 'Sections' },
        ...s.children.map((c) => ({ label: c.label, to: `/${s.slug}/${c.slug}`, group: s.label })),
      ]).filter((r) => r.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8)
    : []

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-overlay__scrim" onClick={onClose} />
      <div className="search-overlay__panel">
        <form role="search" onSubmit={(e) => { e.preventDefault(); if (results[0]) { navigate(results[0].to); onClose() } }}>
          <Icon name="search" size={22} />
          <input
            ref={inputRef}
            type="search"
            placeholder="Search pages, programs, publications…"
            aria-label="Search the site"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </form>
        {results.length > 0 && (
          <ul className="search-overlay__results">
            {results.map((r) => (
              <li key={r.to + r.label}>
                <Link to={r.to} onClick={onClose}><span>{r.label}</span><small>{r.group}</small></Link>
              </li>
            ))}
          </ul>
        )}
        {q.length > 1 && results.length === 0 && (
          <p className="search-overlay__empty">Nothing matches “{q}” yet. Try “training”, “reports” or “membership”.</p>
        )}
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useState } from 'react'
import { sections, org, footerLegal } from '../data/site.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import Wave from './Wave.jsx'
import './footer.css'

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)
  const quickCols = [
    sections.find((s) => s.slug === 'about'),
    sections.find((s) => s.slug === 'programs'),
    sections.find((s) => s.slug === 'membership'),
    sections.find((s) => s.slug === 'get-involved'),
  ]

  return (
    <footer className="site-footer">
      {/* Newsletter band */}
      <div className="footer-news">
        <div className="container footer-news__inner">
          <div>
            <span className="eyebrow">The EMWA Quarterly</span>
            <h2>News from the women telling Ethiopia’s stories.</h2>
            <p>One email every quarter — programs, publications and open calls. No noise.</p>
          </div>
          <form
            className="footer-news__form"
            onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}
          >
            {subscribed ? (
              <p className="footer-news__done" role="status">
                Subscribed. The next issue lands in your inbox.
              </p>
            ) : (
              <>
                <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
                <button type="submit" className="btn btn--on-plum">Subscribe</button>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <div className="footer-brand__mark">
            <Logo size={44} />
            <div>
              <strong>EMWA</strong>
              <span>{org.fullName}</span>
              <span className="amharic">{org.amharicName}</span>
            </div>
          </div>
          <p className="footer-brand__mission">
            Empowering women in journalism, media, communication, leadership
            and advocacy across Ethiopia since {org.founded}.
          </p>
          <ul className="footer-contact">
            <li><Icon name="pin" size={18} />{org.address}</li>
            <li><Icon name="mail" size={18} /><a href={`mailto:${org.email}`}>{org.email}</a></li>
            <li><Icon name="phone" size={18} /><a href={`tel:${org.phone.replace(/\s/g, '')}`}>{org.phone}</a></li>
          </ul>
          <div className="footer-social" aria-label="EMWA on social media">
            {['Facebook', 'X', 'LinkedIn', 'YouTube', 'Telegram'].map((s) => (
              <a key={s} href="#" aria-label={`EMWA on ${s}`}>{s}</a>
            ))}
          </div>
        </div>

        <nav className="footer-cols" aria-label="Footer">
          {quickCols.map((s) => (
            <div key={s.slug} className="footer-col">
              <h3><Link to={`/${s.slug}`}>{s.label}</Link></h3>
              <ul>
                {s.children.slice(0, 5).map((c) => (
                  <li key={c.slug}>
                    <Link to={`/${s.slug}/${c.slug}`}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-legal">
        <div className="container footer-legal__inner">
          <Wave width={140} animate={false} className="footer-wave" />
          <p>© {new Date().getFullYear()} {org.fullName}. All rights reserved.</p>
          <ul>
            {footerLegal.map((l) => (
              <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

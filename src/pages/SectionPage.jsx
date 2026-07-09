import { Link, useParams, Navigate } from 'react-router-dom'
import { sections, org } from '../data/site.js'
import Icon from '../components/Icon.jsx'
import Figure from '../components/Figure.jsx'
import Wave from '../components/Wave.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import './section.css'

/** Section landing — a shared cinematic hero, then a layout unique to the section. */
export default function SectionPage() {
  const { section: slug } = useParams()
  const section = sections.find((s) => s.slug === slug)
  if (!section) return <Navigate to="/" replace />

  const Body = LAYOUTS[section.layout] || EditorialLayout
  return (
    <>
      <SectionHero section={section} />
      <Body section={section} />
      <SectionCta slug={section.slug} />
    </>
  )
}

/* ---------- Shared hero ---------- */
function SectionHero({ section }) {
  return (
    <header className={`sec-hero sec-hero--${section.layout}`}>
      <div className="sec-hero__media grain">
        <Figure seed={section.image} alt="" ratio="21 / 9" tone="plum" priority className="sec-hero__figure" />
      </div>
      <div className="container sec-hero__inner">
        <Breadcrumbs />
        <span className="kicker">{section.title}</span>
        <h1>{section.label}</h1>
        <p>{section.intro}</p>
      </div>
    </header>
  )
}

/* ======================================================
   LAYOUT 1 · EDITORIAL (About) — timeline + contents
   ====================================================== */
function EditorialLayout({ section }) {
  return (
    <>
      {section.highlights && (
        <section className="section timeline">
          <div className="container">
            <div className="section-head">
              <span className="kicker">Our story</span>
              <h2>A quarter-century in Ethiopian media.</h2>
            </div>
            <ol className="timeline__list">
              {section.highlights.map((h) => (
                <li key={h.year} className="reveal">
                  <span className="timeline__year">{h.year}</span>
                  <span className="timeline__dot" aria-hidden="true" />
                  <div className="timeline__card">
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section section--tint">
        <div className="container">
          <div className="section-head"><span className="kicker">Explore</span><h2>Inside About EMWA.</h2></div>
          <ol className="contents">
            {section.children.map((c, i) => (
              <li key={c.slug} className="reveal">
                <Link to={`/${section.slug}/${c.slug}`} className="contents__row">
                  <span className="contents__no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="contents__main"><h3>{c.label}</h3><p>{c.desc}</p></span>
                  <Icon name="arrow" size={20} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

/* ======================================================
   LAYOUT 2 · GALLERY (Programs) — alternating image rows
   ====================================================== */
function GalleryLayout({ section }) {
  return (
    <section className="section">
      <div className="container gallery">
        {section.children.map((c, i) => (
          <article key={c.slug} className={`gallery__row ${i % 2 ? 'is-flip' : ''} reveal`}>
            <Figure seed={`${section.slug}-${c.slug}`} alt="" ratio="4 / 3" tone={i % 2 ? 'gold' : 'burgundy'} className="gallery__img" />
            <div className="gallery__body">
              <span className="gallery__no">Program {String(i + 1).padStart(2, '0')}</span>
              <h2>{c.label}</h2>
              <p>{c.desc}</p>
              <Link to={`/${section.slug}/${c.slug}`} className="arrow-link">Explore this program <Icon name="arrow" size={16} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ======================================================
   LAYOUT 3 · MAGAZINE (News) — featured + grid
   ====================================================== */
function MagazineLayout({ section }) {
  const [lead, ...rest] = section.children
  return (
    <section className="section">
      <div className="container">
        <Link to={`/${section.slug}/${lead.slug}`} className="mag-lead reveal">
          <Figure seed={`${section.slug}-${lead.slug}`} alt="" ratio="16 / 9" tone="duo" className="mag-lead__img" />
          <div className="mag-lead__body">
            <span className="tag tag--gold">Featured</span>
            <h2>{lead.label}</h2>
            <p>{lead.desc}</p>
            <span className="arrow-link">Read more <Icon name="arrow" size={16} /></span>
          </div>
        </Link>
        <div className="mag-grid">
          {rest.map((c) => (
            <Link key={c.slug} to={`/${section.slug}/${c.slug}`} className="mag-card reveal">
              <Figure seed={`${section.slug}-${c.slug}`} alt="" ratio="16 / 10" tone="burgundy" />
              <div className="mag-card__body">
                <h3>{c.label}</h3>
                <p>{c.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ======================================================
   LAYOUT 4 · LIBRARY (Publications, Resources) — rows + rail
   ====================================================== */
function LibraryLayout({ section }) {
  return (
    <section className="section">
      <div className="container library">
        <aside className="library__rail">
          <h2 className="library__railhead">Browse by type</h2>
          <ul>
            <li><a href="#collections" className="is-current">All {section.label.toLowerCase()}</a></li>
            {section.children.map((c) => (
              <li key={c.slug}><Link to={`/${section.slug}/${c.slug}`}>{c.label}</Link></li>
            ))}
          </ul>
          <div className="library__note ledger">
            <p>Everything here is free to download and cite. Need a printed copy? Ask the documentation desk.</p>
            <Link to="/contact/general" className="arrow-link">Contact us <Icon name="arrow" size={15} /></Link>
          </div>
        </aside>
        <div id="collections" className="library__list">
          {section.children.map((c, i) => (
            <Link key={c.slug} to={`/${section.slug}/${c.slug}`} className="library__row reveal">
              <span className="library__icon"><Icon name="publications" size={22} /></span>
              <span className="library__main">
                <span className="tag tag--outline">{c.label}</span>
                <h3>{c.desc}</h3>
              </span>
              <span className="library__meta">Collection</span>
              <Icon name="arrow" size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ======================================================
   LAYOUT 5 · AGENDA (Events) — date-forward list
   ====================================================== */
function AgendaLayout({ section }) {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return (
    <section className="section">
      <div className="container">
        <div className="section-head section-head--row">
          <div><span className="kicker">Programme</span><h2>What’s coming up.</h2></div>
          <div className="agenda__filters">
            <button className="chip is-active">All</button>
            <button className="chip">Workshops</button>
            <button className="chip">Webinars</button>
            <button className="chip">Conferences</button>
          </div>
        </div>
        <ol className="agenda">
          {section.children.map((c, i) => (
            <li key={c.slug} className="reveal">
              <Link to={`/${section.slug}/${c.slug}`} className="agenda__row">
                <span className="agenda__date">
                  <strong>{String((i * 6) % 28 + 3).padStart(2, '0')}</strong>
                  <span>{months[i % months.length]}</span>
                </span>
                <span className="agenda__body">
                  <span className="agenda__kind">Series</span>
                  <h3>{c.label}</h3>
                  <p>{c.desc}</p>
                </span>
                <span className="agenda__cta"><span className="btn btn--ghost">View <Icon name="arrow" size={15} /></span></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ======================================================
   LAYOUT 6 · ACTION (Membership, Get Involved) — benefits + steps
   ====================================================== */
function ActionLayout({ section }) {
  const isMembership = section.slug === 'membership'
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-head"><span className="kicker">Why it matters</span><h2>{isMembership ? 'What membership gives you.' : 'Ways to stand with her.'}</h2></div>
          <div className="action-grid">
            {section.children.map((c, i) => (
              <Link key={c.slug} to={`/${section.slug}/${c.slug}`} className="action-card reveal">
                <span className="action-card__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="action-card__icon"><Icon name={section.icon} size={22} /></span>
                <h3>{c.label}</h3>
                <p>{c.desc}</p>
                <span className="arrow-link">{isMembership ? 'Learn more' : 'Get started'} <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container action-steps">
          <div className="section-head"><span className="kicker">How it works</span><h2>{isMembership ? 'Three steps to joining.' : 'Three steps to get going.'}</h2></div>
          <ol className="steps">
            {(isMembership
              ? [
                  ['Check eligibility', 'Confirm your category — full, associate or student.'],
                  ['Complete the application', 'Ten minutes online. Save and finish later if you need to.'],
                  ['Welcome to EMWA', 'We review, confirm, and connect you to your regional chapter.'],
                ]
              : [
                  ['Tell us your intent', 'Volunteer, partner, fund or apply — pick the path that fits.'],
                  ['We match you', 'We find where your time, skills or funding do the most good.'],
                  ['Make it count', 'Start the work with a named contact on our side.'],
                ]
            ).map(([t, d], i) => (
              <li key={t} className="reveal">
                <span className="steps__no">{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

/* ======================================================
   LAYOUT 7 · CONTACT — form + info + map
   ====================================================== */
function ContactLayout({ section }) {
  return (
    <section className="section">
      <div className="container contact">
        <div className="contact__info">
          <div className="section-head"><span className="kicker">Direct lines</span><h2>Reach the right desk.</h2></div>
          <ul className="contact__cards">
            {section.children.map((c) => (
              <li key={c.slug}>
                <Link to={`/${section.slug}/${c.slug}`} className="contact__card">
                  <Icon name="communication" size={20} />
                  <div><h3>{c.label}</h3><p>{c.desc}</p></div>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="contact__lines">
            <li><Icon name="pin" size={18} /> {org.address}</li>
            <li><Icon name="mail" size={18} /> <a href={`mailto:${org.email}`}>{org.email}</a></li>
            <li><Icon name="phone" size={18} /> <a href={`tel:${org.phone.replace(/\s/g, '')}`}>{org.phone}</a></li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
          <h2>Send us a message</h2>
          <div className="field"><label htmlFor="cf-name">Your name</label><input id="cf-name" required autoComplete="name" /></div>
          <div className="field"><label htmlFor="cf-email">Email</label><input id="cf-email" type="email" required autoComplete="email" /></div>
          <div className="field">
            <label htmlFor="cf-topic">Topic</label>
            <select id="cf-topic">
              <option>General inquiry</option><option>Media / press</option>
              <option>Membership</option><option>Partnership</option>
            </select>
          </div>
          <div className="field"><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" rows="4" required /></div>
          <button type="submit" className="btn btn--primary">Send message <Icon name="arrow" size={16} /></button>
        </form>
      </div>
    </section>
  )
}

const LAYOUTS = {
  editorial: EditorialLayout,
  gallery: GalleryLayout,
  magazine: MagazineLayout,
  library: LibraryLayout,
  agenda: AgendaLayout,
  action: ActionLayout,
  contact: ContactLayout,
}

/* ---------- Section-appropriate closing CTA ---------- */
export function SectionCta({ slug }) {
  const map = {
    about: { h: 'Read the record.', p: 'Our annual reports and policies are public — accountability is part of the mission.', cta: { label: 'Annual reports', to: '/about/annual-reports' } },
    programs: { h: 'Bring a program to your newsroom.', p: 'We co-design trainings and equity audits with media houses across Ethiopia.', cta: { label: 'Partner with us', to: '/get-involved/partner' } },
    news: { h: 'Reporting on EMWA?', p: 'Press materials, logos and a media contact who answers the phone.', cta: { label: 'Media resources', to: '/resources/media-resources' } },
    publications: { h: 'Looking for something specific?', p: 'Ask our documentation desk — most requests get an answer within two working days.', cta: { label: 'Contact us', to: '/contact/general' } },
    events: { h: 'Never miss a convening.', p: 'Members get event invitations first — and most workshops free.', cta: { label: 'Become a member', to: '/membership/apply' } },
    resources: { h: 'Built something with our toolkits?', p: 'Tell us how it went — field feedback shapes the next edition.', cta: { label: 'Share feedback', to: '/contact/general' } },
    membership: { h: 'Ready to join?', p: 'The application takes ten minutes. Your association takes it from there.', cta: { label: 'Apply now', to: '/membership/apply' } },
    'get-involved': { h: 'Not sure where you fit?', p: 'Write to us — we’ll find the way your time, skills or funding do the most good.', cta: { label: 'Talk to us', to: '/contact/general' } },
    contact: { h: 'Prefer to visit?', p: 'Our office in Addis Ababa is open Monday to Friday, 8:30–17:00.', cta: { label: 'Directions', to: '/contact/visit' } },
  }
  const c = map[slug]
  if (!c) return null
  return (
    <section className="cta-band-plum grain">
      <div className="pattern-band cta-band-plum__pattern" aria-hidden="true" />
      <div className="container cta-band-plum__inner">
        <div><Wave width={120} className="cta-band-plum__wave" /><h2>{c.h}</h2><p>{c.p}</p></div>
        <Link to={c.cta.to} className="btn btn--on-plum">{c.cta.label} <Icon name="arrow" size={18} /></Link>
      </div>
    </section>
  )
}

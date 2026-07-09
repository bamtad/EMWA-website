import { Link } from 'react-router-dom'
import {
  org, stats, newsItems, featuredPrograms, upcomingEvents,
  featuredPublications, featuredStory, quote, partners,
} from '../data/site.js'
import Icon from '../components/Icon.jsx'
import Wave from '../components/Wave.jsx'
import Figure from '../components/Figure.jsx'
import './home.css'

const fmtDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function Home() {
  const [lead, ...rest] = newsItems
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="kicker reveal">Est. {org.founded} · Addis Ababa</span>
            <h1 className="reveal">
              The voice of women
              <span> shaping Ethiopian</span>
              <em> media.</em>
            </h1>
            <p className="hero__amharic amharic reveal">{org.amharicName}</p>
            <p className="hero__lede reveal">
              EMWA is the professional association for the women who report,
              produce and lead Ethiopia’s media — training the next generation,
              defending press freedom, and putting evidence behind equality.
            </p>
            <div className="hero__cta reveal">
              <Link to="/membership/apply" className="btn btn--primary">
                Become a member <Icon name="arrow" size={18} />
              </Link>
              <Link to="/programs" className="btn btn--ghost">Explore our work</Link>
            </div>
          </div>

          <div className="hero__media reveal grain">
            <Figure
              seed="emwa-hero-journalist"
              alt="A woman journalist at work"
              ratio="4 / 5"
              tone="duo"
              priority
            >
              <span className="hero__onair"><i /> On air</span>
              <Wave width={200} className="hero__wave" />
              <p className="hero__mediaquote editorial">
                “The women telling Ethiopia’s stories.”
              </p>
            </Figure>
          </div>
        </div>

        <div className="hero__ticker" aria-hidden="true">
          <div className="hero__ticker-track">
            {[...stats, ...stats].map((s, i) => (
              <span key={i}><strong>{s.value}</strong> {s.label}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MISSION STATEMENT ============ */}
      <section className="section mission">
        <div className="container container--narrow mission__inner">
          <span className="kicker reveal">The mission</span>
          <p className="mission__statement reveal">
            We believe a newsroom that reflects the country reports it better.
            EMWA exists so that the women of Ethiopian media are
            <mark> trained, protected, and heard</mark> — from a district radio
            desk to the national front page.
          </p>
          <Link to="/about/mission-vision" className="arrow-link reveal">
            Read our mission, vision & values <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      {/* ============ PROGRAMS (image cards) ============ */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="kicker">What we do</span>
              <h2>From byline to masthead.</h2>
            </div>
            <p className="section-head__aside">
              Eight program areas across training, research, advocacy and
              leadership — built with newsrooms, delivered nationwide.
            </p>
          </div>
          <div className="prog-grid">
            {featuredPrograms.map((p) => (
              <Link key={p.title} to={p.to} className="prog-card reveal">
                <Figure seed={p.image} alt="" ratio="16 / 10" tone="burgundy" className="prog-card__img" />
                <div className="prog-card__body">
                  <span className="prog-card__icon"><Icon name={p.icon} size={20} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <span className="arrow-link">Learn more <Icon name="arrow" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-foot">
            <Link to="/programs" className="btn btn--ghost">All programs & projects <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ============ FEATURED STORY (magazine split) ============ */}
      <section className="section feature">
        <div className="container feature__grid">
          <Figure
            seed={featuredStory.image}
            alt=""
            ratio="4 / 3"
            tone="duo"
            frame
            className="feature__img reveal"
            caption="Newsroom Leadership Fellowship · Cohort III"
          />
          <div className="feature__copy reveal">
            <span className="tag tag--gold">{featuredStory.tag}</span>
            <h2>{featuredStory.title}</h2>
            <p className="feature__dek">{featuredStory.dek}</p>
            <Link to={featuredStory.to} className="arrow-link">
              Read her story <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ NEWS + EVENTS ============ */}
      <section className="section section--tint">
        <div className="container news-events">
          <div className="news-col">
            <div className="section-head section-head--row">
              <div>
                <span className="kicker">Newsroom</span>
                <h2>Latest from EMWA.</h2>
              </div>
              <Link to="/news" className="arrow-link">All news <Icon name="arrow" size={16} /></Link>
            </div>

            <Link to="/news/latest" className="news-lead reveal">
              <Figure seed={lead.image} alt="" ratio="16 / 9" tone="burgundy" className="news-lead__img" />
              <div className="news-lead__body">
                <div className="news-lead__meta">
                  <span className="tag">{lead.tag}</span>
                  <time dateTime={lead.date}>{fmtDate(lead.date)}</time>
                </div>
                <h3>{lead.title}</h3>
                <p>{lead.excerpt}</p>
              </div>
            </Link>

            <ul className="news-list">
              {rest.map((n) => (
                <li key={n.title} className="reveal">
                  <Link to="/news/latest" className="news-item">
                    <div className="news-item__meta">
                      <span className="news-item__tag">{n.tag}</span>
                      <time dateTime={n.date}>{fmtDate(n.date)}</time>
                    </div>
                    <h3>{n.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="events-rail">
            <div className="section-head">
              <span className="kicker">Convening</span>
              <h2>Upcoming.</h2>
            </div>
            <ul className="events-list">
              {upcomingEvents.map((e) => {
                const d = new Date(e.date + 'T00:00:00')
                return (
                  <li key={e.title} className="reveal">
                    <Link to="/events/upcoming" className="event-item">
                      <span className="event-item__date" aria-hidden="true">
                        <strong>{d.getDate()}</strong>
                        <span>{d.toLocaleDateString('en-GB', { month: 'short' })}</span>
                      </span>
                      <span className="event-item__body">
                        <span className="event-item__kind">{e.kind}</span>
                        <h3>{e.title}</h3>
                        <p><Icon name="pin" size={14} /> {e.where}</p>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link to="/events" className="btn btn--ghost events-rail__cta">Full calendar <Icon name="arrow" size={16} /></Link>
          </aside>
        </div>
      </section>

      {/* ============ TESTIMONIAL (plum + portrait) ============ */}
      <section className="quote-band">
        <div className="container quote-band__grid">
          <Figure seed={quote.image} alt={quote.name} ratio="1 / 1" tone="plum" className="quote-band__portrait reveal" />
          <blockquote className="reveal">
            <Wave width={160} className="quote-band__wave" />
            <p className="editorial">“{quote.text}”</p>
            <footer><strong>{quote.name}</strong><span>{quote.role}</span></footer>
          </blockquote>
        </div>
      </section>

      {/* ============ PUBLICATIONS (library) ============ */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="kicker">The library</span>
              <h2>Evidence, in the public record.</h2>
            </div>
            <Link to="/publications" className="arrow-link">Browse the library <Icon name="arrow" size={16} /></Link>
          </div>
          <ul className="pub-list">
            {featuredPublications.map((pub, i) => (
              <li key={pub.title} className="reveal">
                <Link to="/publications" className="pub-row">
                  <span className="pub-row__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pub-row__kind"><span className="tag tag--outline">{pub.kind}</span></span>
                  <span className="pub-row__main">
                    <h3>{pub.title}</h3>
                    <p>{pub.desc}</p>
                  </span>
                  <span className="pub-row__year">{pub.year}</span>
                  <span className="pub-row__dl"><Icon name="download" size={18} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ PARTNERS ============ */}
      <section className="section section--tint partners">
        <div className="container">
          <span className="kicker reveal">In good company</span>
          <div className="partners__row reveal">
            {partners.map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta-final grain">
        <div className="pattern-band cta-final__pattern" aria-hidden="true" />
        <div className="container cta-final__inner reveal">
          <h2>Her story is the nation’s story.<br />Help her tell it.</h2>
          <p>Join as a member, volunteer your skills, or fund the training and legal support that keep women journalists working.</p>
          <div className="cta-final__actions">
            <Link to="/membership/apply" className="btn btn--on-plum">Become a member</Link>
            <Link to="/get-involved/donate" className="btn btn--ghost-on-plum">Donate</Link>
          </div>
        </div>
      </section>
    </>
  )
}

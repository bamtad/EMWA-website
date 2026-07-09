import { Link, useParams, Navigate } from 'react-router-dom'
import { sections } from '../data/site.js'
import Icon from '../components/Icon.jsx'
import Figure from '../components/Figure.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { SectionCta } from './SectionPage.jsx'
import './section.css'

/**
 * Leaf-page template: an editorial article scaffold — hero, lead,
 * structured body with imagery + pull-stats, and an in-section sidebar.
 * Copy is representative placeholder; the structure ships final.
 */
export default function SubPage() {
  const { section: slug, page } = useParams()
  const section = sections.find((s) => s.slug === slug)
  const child = section?.children.find((c) => c.slug === page)
  if (!section || !child) return <Navigate to={section ? `/${section.slug}` : '/'} replace />

  const idx = section.children.indexOf(child)
  const next = section.children[(idx + 1) % section.children.length]

  return (
    <>
      <header className="sub-hero">
        <div className="container">
          <Breadcrumbs />
          <span className="kicker"><Icon name={section.icon} size={15} /> {section.label}</span>
          <h1>{child.label}</h1>
          <p className="sub-hero__dek">{child.desc}</p>
        </div>
      </header>

      <div className="container sub-layout">
        <article className="sub-article">
          <Figure seed={`${section.slug}-${child.slug}-hero`} alt="" ratio="16 / 9" tone="burgundy" className="sub-article__hero reveal" caption={`${section.label} · ${child.label}`} />

          <p className="sub-article__lede editorial reveal">
            This page is part of the new EMWA platform. The layout, imagery
            and navigation are final; the full editorial copy for
            “{child.label}” is being migrated from the association’s archives.
          </p>

          <div className="sub-article__body reveal">
            <h2>Overview</h2>
            <p>
              {child.desc} EMWA’s work here connects newsrooms, members and
              partners across all eleven regions — grounded in evidence and
              delivered in both Amharic and English.
            </p>

            <div className="pull-stat">
              <strong>800+</strong>
              <span>members drawing on this work across Ethiopia</span>
            </div>

            <h2>What you’ll find here</h2>
            <ul className="ticklist">
              <li><Icon name="events" size={18} /> Clear, practical detail written for working professionals.</li>
              <li><Icon name="download" size={18} /> Downloadable materials, where relevant, free to use and cite.</li>
              <li><Icon name="community" size={18} /> Ways to take part — as a member, partner or contributor.</li>
            </ul>

            <blockquote className="pull-quote editorial">
              “When the newsroom reflects the country, the reporting gets truer.
              That is the whole idea.”
              <cite>— EMWA founding principle</cite>
            </blockquote>
          </div>

          <div className="sub-article__foot ledger reveal">
            <p><strong>Have material for this page?</strong> Program leads can submit copy, documents and photos to the communications desk.</p>
            <Link to="/contact/general" className="arrow-link">Contact communications <Icon name="arrow" size={16} /></Link>
          </div>

          <Link to={`/${section.slug}/${next.slug}`} className="sub-next reveal">
            <span>Next in {section.label}</span>
            <strong>{next.label} <Icon name="arrow" size={18} /></strong>
          </Link>
        </article>

        <aside className="sub-aside" aria-label={`More in ${section.label}`}>
          <h2>In this section</h2>
          <ul>
            {section.children.map((c) => (
              <li key={c.slug}>
                <Link to={`/${section.slug}/${c.slug}`} aria-current={c.slug === child.slug ? 'page' : undefined} className={c.slug === child.slug ? 'is-current' : ''}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="sub-aside__cta">
            <Figure seed={`${section.slug}-aside`} alt="" ratio="4 / 3" tone="plum" />
            <Link to="/membership/apply" className="btn btn--primary">Become a member</Link>
          </div>
        </aside>
      </div>

      <SectionCta slug={section.slug} />
    </>
  )
}

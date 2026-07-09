import { Link } from 'react-router-dom'
import Wave from '../components/Wave.jsx'
import Icon from '../components/Icon.jsx'

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <div className="container container--narrow">
        <Wave width={180} style={{ color: 'var(--burgundy-300)', marginInline: 'auto' }} />
        <h1 style={{ marginTop: '1.5rem' }}>Off air.</h1>
        <p style={{ marginTop: '1rem', color: 'var(--slate)' }}>
          This page doesn’t exist — the address may have changed in the new
          site structure. Try the search, or start from the homepage.
        </p>
        <div style={{ display: 'flex', gap: '0.875rem', justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/" className="btn btn--primary">Back to home <Icon name="arrow" size={18} /></Link>
        </div>
      </div>
    </section>
  )
}

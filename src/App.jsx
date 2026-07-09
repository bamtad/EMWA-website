import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SectionPage from './pages/SectionPage.jsx'
import SubPage from './pages/SubPage.jsx'
import NotFound from './pages/NotFound.jsx'
import { useReveal } from './components/useReveal.js'
import { sections, org } from './data/site.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function usePageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const parts = pathname.split('/').filter(Boolean)
    const section = sections.find((s) => s.slug === parts[0])
    const child = section?.children.find((c) => c.slug === parts[1])
    const crumb = child?.label || section?.label
    document.title = crumb ? `${crumb} · EMWA` : `EMWA — ${org.fullName}`
  }, [pathname])
}

export default function App() {
  useReveal()
  usePageTitle()
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:section" element={<SectionPage />} />
          <Route path="/:section/:page" element={<SubPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

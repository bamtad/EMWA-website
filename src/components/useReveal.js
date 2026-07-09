import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scroll-reveal: adds .is-visible to .reveal elements as they enter
 * the viewport. Staggers siblings 40ms apart, capped at 5 — per the
 * brand motion rules ("stagger lists at 40ms, capped at 5 items").
 */
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const siblings = Array.from(el.parentElement?.children || []).filter((c) =>
            c.classList.contains('reveal')
          )
          const idx = Math.min(siblings.indexOf(el), 5)
          el.style.transitionDelay = `${Math.max(idx, 0) * 40}ms`
          el.classList.add('is-visible')
          io.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

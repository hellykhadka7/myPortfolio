import { useEffect, useState } from 'react'

export function scrollToSection(id) {
  if (typeof window === 'undefined') return
  const target = document.getElementById(id)
  if (!target) return

  const rectTop = target.getBoundingClientRect().top + window.scrollY
  const destination = Math.max(0, rectTop)

  if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
    window.__lenis.scrollTo(destination, { duration: 1.1 })
  } else {
    window.scrollTo({ top: destination, behavior: 'smooth' })
  }
}

export function useStickyPanelTop(ref, { baseTop = 0, mobileTop = 0, bottomGap = 0 } = {}) {
  const [stickyTop, setStickyTop] = useState(baseTop)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const updateTop = () => {
      const vh = window.innerHeight
      const activeBase = window.innerWidth <= 768 ? mobileTop : baseTop
      const panelHeight = el.offsetHeight

      if (panelHeight + activeBase + bottomGap > vh) {
        setStickyTop(Math.round(vh - panelHeight - bottomGap))
      } else {
        setStickyTop(activeBase)
      }
    }

    updateTop()

    let ro
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateTop)
      ro.observe(el)
    }
    window.addEventListener('resize', updateTop)

    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', updateTop)
    }
  }, [ref, baseTop, mobileTop, bottomGap])

  return stickyTop
}

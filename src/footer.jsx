import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SITE_CONFIG } from './data/siteConfig'
import { scrollToSection, useStickyPanelTop } from './useStickyPanelTop'
import './App.css'

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const panelRef = useRef(null)
  const stickyTop = useStickyPanelTop(panelRef)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 250)
    }
    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    scrollToSection('Top')
  }

  return (
    <footer
      ref={panelRef}
      className="nb-panel nb-panel--footer"
      style={{ top: `${stickyTop}px`, zIndex: 50 }}
      aria-label="Contact and Footer"
    >
      <div className="nb-panel-body">
        <div className="nb-panel-inner nb-footer-inner">
          <div className="nb-footer-top">
            <div className="nb-footer-brand">
              <span className="nb-logo nb-logo--light">
                {SITE_CONFIG.brand.first}
                <span>{SITE_CONFIG.brand.accent}</span>
              </span>
              <h2 className="nb-footer-cta">
                {SITE_CONFIG.footer.ctaPrefix}
                <span>{SITE_CONFIG.footer.ctaAccent}</span>
              </h2>
              <p className="nb-footer-quote">{SITE_CONFIG.footer.introLine}</p>
            </div>

            <div className="nb-footer-links">
              <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`}>Email</a>
              {SITE_CONFIG.resumeUrl ? (
                <a href={SITE_CONFIG.resumeUrl} target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              ) : (
                <span
                  className="nb-footer-pill-disabled is-disabled"
                  aria-disabled="true"
                  title="Add Resume PDF and configure resumeUrl in src/data/siteConfig.js"
                >
                  Resume
                </span>
              )}
              {isVisible && (
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="nb-top-btn"
                  aria-label="Back to top"
                >
                  <ArrowUp size={15} />
                  <span>Top</span>
                </button>
              )}
            </div>
          </div>

          <div className="nb-footer-bottom">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.fullName}
            </span>
            <span>{SITE_CONFIG.editionText}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

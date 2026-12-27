'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ExternalLink, Github, Menu, Moon, Sun, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { scrollToSection } from '../hooks/useStickyPanelTop'
import { useTheme } from '../hooks/useTheme'
import type { SectionId } from '../types/portfolio'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<SectionId>('Top')
  const menuBtnRef = useRef<HTMLButtonElement | null>(null)
  const { isDark, toggleTheme } = useTheme()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return undefined
    }

    const updateActive = () => {
      const probeY = window.scrollY + (window.innerWidth <= 768 ? 140 : 180)
      let current: SectionId = 'Top'
      for (const item of SITE_CONFIG.navItems) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= probeY) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="nb-header" id="Navbar">
      <div className="nb-header-bar">
        <a
          className="nb-logo"
          href="#Top"
          onClick={(e) => handleNavClick(e, 'Top')}
        >
          {SITE_CONFIG.brand.first}
          <span>{SITE_CONFIG.brand.accent}</span>
        </a>

        <nav className="nb-nav" aria-label="Main navigation">
          {SITE_CONFIG.navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          {SITE_CONFIG.resumeUrl ? (
            <a href={SITE_CONFIG.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          ) : (
            <span
              className="nb-nav-disabled is-disabled"
              aria-disabled="true"
              title="Add Resume PDF and configure resumeUrl in src/data/siteConfig.ts"
            >
              Resume
            </span>
          )}
        </nav>

        <div className="nb-header-actions">
          <button
            type="button"
            className="nb-icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light theme' : 'Dark theme'}
          >
            {isDark ? (
              <Moon size={15} strokeWidth={2.3} aria-hidden="true" />
            ) : (
              <Sun size={15} strokeWidth={2.3} aria-hidden="true" />
            )}
          </button>

          <a
            className="nb-nav-github"
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={16} strokeWidth={2.3} aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink size={13} strokeWidth={2.3} aria-hidden="true" />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="nb-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2.4} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="nb-mobile-drawer" aria-label="Mobile navigation">
          {SITE_CONFIG.navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          {SITE_CONFIG.resumeUrl ? (
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Resume
            </a>
          ) : (
            <span
              className="nb-nav-disabled is-disabled"
              aria-disabled="true"
              title="Add Resume PDF and configure resumeUrl in src/data/siteConfig.ts"
            >
              Resume
            </span>
          )}
          <a
            className="nb-mobile-github"
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  )
}

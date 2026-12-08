'use client'

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
} from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  Laptop,
  Layers,
  Terminal,
} from 'lucide-react'
import { resolveBrandBadgeIcon } from './BrandIcons'
import { ABOUT_DATA } from '../data/aboutData'
import { useStickyPanelTop } from '../hooks/useStickyPanelTop'
import type {
  CertificationItem,
  EducationIconKey,
  FocusIconKey,
} from '../types/portfolio'

interface CertPaperPreviewProps {
  cert: CertificationItem
}

function getFocusIcon(iconKey: FocusIconKey): ReactElement {
  switch (iconKey) {
    case 'code':
      return <Code2 size={15} />
    case 'terminal':
      return <Terminal size={15} />
    case 'layers':
      return <Layers size={15} />
    default:
      return <Laptop size={15} />
  }
}

function getEduIcon(iconKey: EducationIconKey): ReactElement {
  switch (iconKey) {
    case 'grad':
      return <GraduationCap size={18} strokeWidth={2.2} />
    default:
      return <Code2 size={18} strokeWidth={2.2} />
  }
}

function CertPaperPreview({ cert }: CertPaperPreviewProps): ReactElement {
  if (cert.image) {
    return (
      <div className="nb-cert-paper nb-cert-paper--photo">
        <img
          src={cert.image}
          alt={cert.title}
          className="nb-cert-photo"
          loading="eager"
        />
      </div>
    )
  }

  return (
    <div className={`nb-cert-paper nb-cert-paper--${cert.variant || 'indigo'}`}>
      {cert.ribbon && (
        <span className="nb-cert-ribbon" aria-hidden="true">
          <Award size={15} strokeWidth={2.2} />
        </span>
      )}

      <div className="nb-cert-paper-inner">
        <div className="nb-cert-issuer">
          {resolveBrandBadgeIcon(cert.iconKey, 15)}
          <span>{cert.issuer}</span>
        </div>

        <div className="nb-cert-heading">{cert.heading}</div>

        <div className="nb-cert-recipient">
          <strong>{cert.recipient}</strong>
        </div>

        <p className="nb-cert-desc">{cert.body}</p>

        {cert.sign && <div className="nb-cert-sign">{cert.sign}</div>}
      </div>
    </div>
  )
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = (index - active) % total
  if (diff < 0) diff += total
  if (diff > total / 2) diff -= total
  return diff
}

export default function TopMid(): ReactElement {
  const certs = ABOUT_DATA.certifications
  const total = certs.length
  const [activeIndex, setActiveIndex] = useState<number>(total > 1 ? 1 : 0)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const panelRef = useRef<HTMLElement | null>(null)
  const stickyTop = useStickyPanelTop(panelRef)

  const prevIndex = total > 0 ? (activeIndex - 1 + total) % total : 0
  const nextIndex = total > 0 ? (activeIndex + 1) % total : 0

  useEffect(() => {
    if (isPaused || total <= 1) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused, total])

  return (
    <section
      ref={panelRef}
      className="nb-panel nb-panel--about"
      style={{ top: `${stickyTop}px`, zIndex: 20 }}
      aria-label="About, Education and Certifications"
    >
      <div className="nb-panel-body">
        <div className="nb-panel-inner nb-about-stack">
          <div className="nb-about-grid">
            <div className="nb-card nb-about-card">
              <span className="nb-eyebrow">{ABOUT_DATA.eyebrow}</span>
              <h2 className="nb-section-title">
                {ABOUT_DATA.titleStart}
                <span>{ABOUT_DATA.titleAccent}</span>
              </h2>

              <div className="nb-about-bio">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="nb-hobby-row" aria-label="Technical focus areas">
                {ABOUT_DATA.focusTags.map((tag) => (
                  <span key={tag.label} className="nb-hobby-pill">
                    {getFocusIcon(tag.iconKey)}
                    <span>{tag.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="nb-card nb-exp-card">
              <span className="nb-eyebrow">{ABOUT_DATA.education.eyebrow}</span>
              <h2 className="nb-section-title nb-title-sm">
                {ABOUT_DATA.education.heading}
              </h2>

              <div className="nb-exp-list">
                {ABOUT_DATA.education.items.map((item) => (
                  <div className="nb-exp-item" key={item.title}>
                    <div className="nb-exp-icon">{getEduIcon(item.iconKey)}</div>
                    <div className="nb-exp-body">
                      <h3>{item.title}</h3>
                      <div className="nb-exp-meta">
                        <span className="nb-exp-company">{item.subtitle}</span>
                        <p className="nb-exp-date">
                          <Calendar size={12} /> {item.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="nb-card nb-certs-card"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="nb-certs-head">
              <div>
                <span className="nb-eyebrow">{ABOUT_DATA.certificationsSection.eyebrow}</span>
                <h2 className="nb-section-title nb-title-sm nb-certs-heading">
                  {ABOUT_DATA.certificationsSection.headingStart}
                  <span className="nb-certs-badge-wrap">
                    {ABOUT_DATA.certificationsSection.headingAccent}
                    <svg
                      viewBox="0 0 36 32"
                      width="24"
                      height="22"
                      fill="none"
                      className="nb-certs-sparks"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 12 L12 3"
                        stroke="#EB1D42"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M16 17 L26 9"
                        stroke="#EB1D42"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M21 25 L32 23"
                        stroke="#EB1D42"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>
              </div>
              <p className="nb-certs-sub">{ABOUT_DATA.certificationsSection.subtitle}</p>
            </div>

            <div className="nb-certs-carousel">
              <button
                type="button"
                className="nb-cert-nav nb-cert-nav--prev"
                onClick={() => setActiveIndex(prevIndex)}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} strokeWidth={2.5} />
              </button>

              <div className="nb-certs-viewport">
                <motion.div
                  className="nb-cert-backdrop"
                  initial={false}
                  animate={{
                    x: '-50%',
                    y: '-50%',
                    rotate: activeIndex % 2 === 0 ? -1.6 : 1.6,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  aria-hidden="true"
                />

                {certs.map((cert, idx) => {
                  const diff = getCircularOffset(idx, activeIndex, total)
                  const isActive = diff === 0
                  const isSide = Math.abs(diff) === 1
                  const isVisible = Math.abs(diff) <= 2
                  const certUrl = cert.url
                  const isExternal = Boolean(certUrl && certUrl.startsWith('http'))

                  let targetX = '-50%'
                  let targetScale = 0.8
                  let targetOpacity = 0
                  let zIdx = 1

                  if (diff === 0) {
                    targetX = '-50%'
                    targetScale = 1.04
                    targetOpacity = 1
                    zIdx = 4
                  } else if (diff === -1) {
                    targetX = '-157%'
                    targetScale = 0.95
                    targetOpacity = 1
                    zIdx = 2
                  } else if (diff === 1) {
                    targetX = '57%'
                    targetScale = 0.95
                    targetOpacity = 1
                    zIdx = 2
                  } else if (diff <= -2) {
                    targetX = '-258%'
                  } else if (diff >= 2) {
                    targetX = '158%'
                  }

                  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
                    if (!isSide) return
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveIndex(idx)
                    }
                  }

                  const handleDetailsClick = (e: MouseEvent<HTMLAnchorElement>) => {
                    if (!isActive) {
                      e.preventDefault()
                      e.stopPropagation()
                      setActiveIndex(idx)
                    } else {
                      e.stopPropagation()
                    }
                  }

                  return (
                    <motion.div
                      key={cert.title}
                      className={`nb-cert-slide ${isActive ? 'is-active' : ''} ${isSide ? 'is-side' : ''}`}
                      initial={false}
                      animate={{
                        x: targetX,
                        y: '-50%',
                        scale: targetScale,
                        opacity: targetOpacity,
                      }}
                      transition={
                        isVisible
                          ? { type: 'spring', stiffness: 240, damping: 27, mass: 0.9 }
                          : { duration: 0 }
                      }
                      style={{
                        zIndex: zIdx,
                        pointerEvents: isActive || isSide ? 'auto' : 'none',
                        visibility: isVisible ? 'visible' : 'hidden',
                      }}
                    >
                      <div
                        className={`nb-cert-card ${isActive ? 'is-active' : ''}`}
                        role={isSide ? 'button' : undefined}
                        tabIndex={isSide ? 0 : undefined}
                        aria-label={isSide ? `Focus ${cert.title} certificate` : undefined}
                        onClick={() => {
                          if (!isActive) setActiveIndex(idx)
                        }}
                        onKeyDown={handleCardKeyDown}
                      >
                        <CertPaperPreview cert={cert} />

                        <div className="nb-cert-footer">
                          <span className="nb-cert-icon">
                            {resolveBrandBadgeIcon(cert.iconKey, 18)}
                          </span>
                          <div className="nb-cert-footer-text">
                            <strong>{cert.title}</strong>
                            {certUrl ? (
                              <a
                                href={certUrl}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                className="nb-cert-details"
                                onClick={handleDetailsClick}
                              >
                                <span>Certificate Details</span>
                                <ArrowUpRight size={13} strokeWidth={2.5} />
                              </a>
                            ) : (
                              <span className="nb-cert-details">{cert.issuer}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              <button
                type="button"
                className="nb-cert-nav nb-cert-nav--next"
                onClick={() => setActiveIndex(nextIndex)}
                aria-label="Next certificate"
              >
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>

            <div className="nb-cert-dots" role="tablist" aria-label="Choose certificate">
              {certs.map((cert, idx) => (
                <button
                  key={cert.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View ${cert.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`nb-cert-dot ${idx === activeIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

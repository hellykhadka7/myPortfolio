'use client'

import { useRef, useState, type MouseEvent, type ReactElement } from 'react'
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Cpu,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import BlurText from './Heading'
import { FaCodeIcon, resolveTechIcon } from './BrandIcons'
import { HERO_DATA } from '../data/heroData'
import { scrollToSection, useStickyPanelTop } from '../hooks/useStickyPanelTop'
import { useTheme } from '../hooks/useTheme'
import type {
  HeroStatIconKey,
  ShowcaseMetricBoxVariant,
  ShowcaseMetricIconKey,
} from '../types/portfolio'

interface SparkBurstProps {
  className?: string
}

function SparkBurst({ className = '' }: SparkBurstProps): ReactElement {
  return (
    <svg
      viewBox="0 0 36 32"
      width="30"
      height="26"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 12 L12 3" stroke="#EB1D42" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M16 17 L26 9" stroke="#EB1D42" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M21 25 L32 23" stroke="#EB1D42" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

const METRIC_BOX_CLASSES: Record<ShowcaseMetricBoxVariant, string> = {
  default: 'nb-metric-box',
  tint: 'nb-metric-box nb-metric-box--tint',
  red: 'nb-metric-box nb-metric-box--red',
}

function getMetricIcon(iconKey: ShowcaseMetricIconKey): ReactElement {
  switch (iconKey) {
    case 'layers':
      return <Layers size={17} strokeWidth={2.2} className="nb-metric-ico" />
    case 'shield':
      return <ShieldCheck size={17} strokeWidth={2.2} className="nb-metric-ico" />
    case 'cpu':
      return <Cpu size={17} strokeWidth={2.2} className="nb-metric-ico" />
    case 'zap':
      return <Zap size={17} strokeWidth={2.3} className="nb-metric-ico" />
    case 'image':
      return <ImageIcon size={17} strokeWidth={2.2} className="nb-metric-ico" />
    default:
      return <Code2 size={17} strokeWidth={2.2} className="nb-metric-ico" />
  }
}

function getStatIcon(iconKey: HeroStatIconKey): ReactElement {
  switch (iconKey) {
    case 'layers':
      return <Layers size={18} strokeWidth={2.3} />
    case 'award':
      return <Award size={18} strokeWidth={2.3} />
    case 'zap':
      return <Zap size={18} strokeWidth={2.3} />
    default:
      return <FaCodeIcon size={18} />
  }
}

export default function Top(): ReactElement {
  const panelRef = useRef<HTMLElement | null>(null)
  const stickyTop = useStickyPanelTop(panelRef)
  const { isDark } = useTheme()
  const [showcaseIdx, setShowcaseIdx] = useState<number>(0)

  const showcase = HERO_DATA.showcaseItems[showcaseIdx] || HERO_DATA.showcaseItems[0]

  const handleJump = (e: MouseEvent<HTMLAnchorElement>, id: string): void => {
    e.preventDefault()
    scrollToSection(id)
  }

  return (
    <section
      ref={panelRef}
      className="nb-panel nb-panel--hero"
      style={{ top: `${stickyTop}px`, zIndex: 10 }}
      aria-label="Hero"
    >
      <div className="nb-blob nb-blob--tl" aria-hidden="true" />
      <div className="nb-blob nb-blob--br" aria-hidden="true" />

      <div className="nb-panel-body nb-hero-body">
        <div className="nb-panel-inner nb-hero-inner">
          <div className="nb-hero-grid">
            <div className="nb-hero-copy">
              <div className="nb-status">
                <FaCodeIcon size={14} className="nb-status-icon" />
                <span>{HERO_DATA.statusRole}</span>
              </div>

              <div className="nb-hero-title" role="heading" aria-level={1}>
                <BlurText
                  text={HERO_DATA.greetingText}
                  delay={60}
                  animateBy="words"
                  direction="top"
                  className="nb-title-dark nb-title-hey"
                />
                <div className="nb-title-accent-wrap">
                  <SparkBurst className="nb-title-sparks" />
                  <BlurText
                    text={HERO_DATA.nameBadgeText}
                    delay={90}
                    animateBy="words"
                    direction="top"
                    className="nb-title-accent nb-title-tilted"
                  />
                </div>
              </div>

              <p className="nb-hero-lead">{HERO_DATA.leadText}</p>
              <p className="nb-hero-desc">{HERO_DATA.descText}</p>

              <div className="nb-hero-actions">
                <a
                  className="nb-btn nb-btn-primary"
                  href="#projects"
                  onClick={(e) => handleJump(e, 'projects')}
                >
                  <span>View Projects</span>
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </a>
                <a
                  className="nb-btn nb-btn-secondary"
                  href="#about"
                  onClick={(e) => handleJump(e, 'about')}
                >
                  <span>About Me</span>
                </a>
              </div>
            </div>

            <div className="nb-hero-visual">
              <svg
                className="nb-loop-arrow"
                viewBox="0 0 88 54"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 34 C16 42, 34 38, 34 25 C34 15, 22 15, 23 24 C24 35, 48 33, 76 14"
                  stroke="#EB1D42"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M66 11 L78 13 L73 24"
                  stroke="#EB1D42"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="nb-showcase-stage">
                <SparkBurst className="nb-card-sparks" />
                <div className="nb-showcase-backdrop" aria-hidden="true" />

                <div className="nb-showcase-card nb-showcase-card--tilted">
                  <div className="nb-showcase-body">
                    <div className="nb-showcase-head">
                      <a
                        href="#projects"
                        onClick={(e) => handleJump(e, showcase.targetAnchor)}
                        className="nb-showcase-brand"
                      >
                        <span className="nb-showcase-appicon">
                          <Layers size={22} strokeWidth={2.3} />
                        </span>
                        <div>
                          <div className="nb-showcase-title">
                            <strong>{showcase.title}</strong>
                            <ArrowUpRight size={19} strokeWidth={2.5} />
                          </div>
                          <p className="nb-showcase-sub">{showcase.subtitle}</p>
                        </div>
                      </a>

                      <a
                        href="#projects"
                        onClick={(e) => handleJump(e, showcase.targetAnchor)}
                        className="nb-live-pill"
                        title={showcase.stackLabel}
                      >
                        <i className="nb-live-dot" aria-hidden="true" />
                        <span>{showcase.badgeLabel}</span>
                      </a>
                    </div>

                    <div className="nb-showcase-metrics">
                      {showcase.metrics.map((m) => (
                        <div key={m.label} className={METRIC_BOX_CLASSES[m.boxVariant]}>
                          {getMetricIcon(m.iconKey)}
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="nb-traffic-box">
                      <div className="nb-traffic-head">
                        <span className="nb-traffic-label">{showcase.modulesHeading}</span>
                        <div
                          className="nb-showcase-switch"
                          role="tablist"
                          aria-label="Switch showcased project"
                        >
                          {HERO_DATA.showcaseItems.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              role="tab"
                              aria-selected={idx === showcaseIdx}
                              aria-label={`${String(idx + 1).padStart(2, '0')} ${item.title}`}
                              className={idx === showcaseIdx ? 'is-active' : ''}
                              onClick={() => setShowcaseIdx(idx)}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </button>
                          ))}
                        </div>
                      </div>

                      <ul className="nb-showcase-modules">
                        {showcase.modules.map((line) => (
                          <li key={line}>
                            <Check size={14} strokeWidth={2.8} />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="nb-hero-marquee" aria-label={HERO_DATA.marqueeTitle}>
            <div className="nb-hero-marquee-head">
              <span className="nb-hero-marquee-dot" aria-hidden="true" />
              <span className="nb-hero-marquee-label">{HERO_DATA.marqueeTitle}</span>
            </div>

            <div className="nb-marquee-viewport">
              {HERO_DATA.marqueeRows.map((row, rowIdx) => {
                const isReverse = rowIdx % 2 === 1
                return (
                  <div
                    key={rowIdx}
                    className={`nb-marquee-row ${
                      isReverse ? 'nb-marquee-row--right' : 'nb-marquee-row--left'
                    } nb-marquee-row--${rowIdx + 1}`}
                  >
                    <div className="nb-marquee-track">
                      {[0, 1, 2, 3].map((copyIdx) => (
                        <div
                          key={copyIdx}
                          className="nb-marquee-group"
                          aria-hidden={copyIdx > 0 ? true : undefined}
                        >
                          {row.map((item) => (
                            <span key={`${copyIdx}-${item.name}`} className="nb-marquee-pill">
                              <span
                                className="nb-marquee-ico"
                                style={{ color: isDark ? item.darkColor : item.color }}
                              >
                                {resolveTechIcon(item.iconKey, 15)}
                              </span>
                              <span>{item.name}</span>
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="nb-stats-bar">
            {HERO_DATA.bottomStats.map((stat) => (
              <a
                key={stat.label}
                href={stat.href}
                onClick={(e) => handleJump(e, stat.href.slice(1))}
                className={`nb-stat-item ${stat.highlight ? 'is-highlight' : ''}`}
              >
                <span className="nb-stat-icon">{getStatIcon(stat.iconKey)}</span>
                <div className="nb-stat-copy">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.3}
                  className="nb-stat-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

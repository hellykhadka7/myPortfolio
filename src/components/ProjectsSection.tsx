'use client'

import { useEffect, useMemo, useRef, useState, type ReactElement } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  ExternalLink,
  LayoutGrid,
  Monitor,
  Search,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react'
import { resolveTechIcon } from './BrandIcons'
import { ALL_PROJECTS, PROJECT_CATEGORIES } from '../data/projectsData'
import { useStickyPanelTop } from '../hooks/useStickyPanelTop'
import { useTheme } from '../hooks/useTheme'
import type {
  ProjectCategoryIconKey,
  ProjectFilterId,
  ProjectItem,
} from '../types/portfolio'

interface TechMeta {
  label: string
  color: string
  darkColor: string
}

interface TitleParts {
  first: string
  accent: string
}

const TECH_COLORS: Record<string, TechMeta> = {
  React: { label: 'React', color: '#149ECA', darkColor: '#38BDF8' },
  TypeScript: { label: 'TypeScript', color: '#3178C6', darkColor: '#60A5FA' },
  'Node.js': { label: 'Node.js', color: '#16A34A', darkColor: '#4ADE80' },
  'Express.js': { label: 'Express.js', color: '#111111', darkColor: '#FFFFFF' },
  MongoDB: { label: 'MongoDB', color: '#47A248', darkColor: '#4ADE80' },
  'TanStack Query': { label: 'TanStack Query', color: '#FF4154', darkColor: '#FF6B7B' },
  Recharts: { label: 'Recharts', color: '#22B5BF', darkColor: '#2DD4BF' },
  JWT: { label: 'JWT', color: '#EB1D42', darkColor: '#FF4D6A' },
  Zod: { label: 'Zod', color: '#3E67B1', darkColor: '#60A5FA' },
  FastAPI: { label: 'FastAPI', color: '#05998B', darkColor: '#2DD4BF' },
  Python: { label: 'Python', color: '#3776AB', darkColor: '#60A5FA' },
  MediaPipe: { label: 'MediaPipe', color: '#0097A7', darkColor: '#22D3EE' },
  'Scikit-learn': { label: 'Scikit-learn', color: '#F7931E', darkColor: '#FB923C' },
}

function getTechMeta(name: string): TechMeta {
  if (Object.prototype.hasOwnProperty.call(TECH_COLORS, name)) {
    return TECH_COLORS[name]
  }
  return {
    label: name,
    color: '#555555',
    darkColor: '#E5E5E5',
  }
}

function getCategoryIcon(iconKey: ProjectCategoryIconKey): ReactElement {
  switch (iconKey) {
    case 'monitor':
      return <Monitor size={14} />
    case 'sparkles':
      return <Sparkles size={14} />
    default:
      return <LayoutGrid size={14} />
  }
}

function splitTitleAccent(title: string): TitleParts {
  const parts = title.trim().split(/(\s+|-)/)
  if (parts.length <= 1) {
    const dotIdx = title.lastIndexOf('.')
    if (dotIdx > 0) {
      return { first: title.slice(0, dotIdx), accent: title.slice(dotIdx) }
    }
    return { first: '', accent: title }
  }
  const last = parts.pop() ?? ''
  return { first: parts.join(''), accent: last }
}

export default function ProjectsSection(): ReactElement {
  const [featuredIndex, setFeaturedIndex] = useState<number>(0)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const [activeCategory, setActiveCategory] = useState<ProjectFilterId>('all')
  const [query, setQuery] = useState<string>('')
  const panelRef = useRef<HTMLElement | null>(null)
  const stickyTop = useStickyPanelTop(panelRef)
  const { isDark } = useTheme()

  useEffect(() => {
    if (isPaused || ALL_PROJECTS.length <= 1) return undefined
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % ALL_PROJECTS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused])

  const categoryCounts = useMemo<Record<ProjectFilterId, number>>(() => {
    const counts: Record<ProjectFilterId, number> = {
      all: ALL_PROJECTS.length,
      fullstack: 0,
      ai: 0,
    }
    ALL_PROJECTS.forEach((p) => {
      p.categories.forEach((cat) => {
        counts[cat] += 1
      })
    })
    return counts
  }, [])

  const filteredProjects = useMemo<ProjectItem[]>(() => {
    const q = query.trim().toLowerCase()
    return ALL_PROJECTS.filter((project) => {
      const catMatch =
        activeCategory === 'all' || project.categories.includes(activeCategory)
      const qMatch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      return catMatch && qMatch
    })
  }, [activeCategory, query])

  const featured = ALL_PROJECTS[featuredIndex] || ALL_PROJECTS[0]
  const featuredTitle = splitTitleAccent(featured.title)
  const featuredPrimaryHref = featured.liveUrl || featured.githubUrl
  const featuredHighlights = featured.highlights ?? []

  return (
    <section
      ref={panelRef}
      className="nb-panel nb-panel--projects"
      style={{ top: `${stickyTop}px`, zIndex: 40 }}
      aria-label="Selected Projects"
    >
      <div className="nb-panel-body">
        <div className="nb-panel-inner">
          <div className="nb-sec-header">
            <div>
              <span className="nb-eyebrow">05 / Projects</span>
              <h2 className="nb-section-title">
                Selected <span>Work.</span>
              </h2>
            </div>
            <p className="nb-sec-sub">
              Full-stack platforms and real-time computer vision applications from my engineering work.
            </p>
          </div>

          <div
            className="nb-featured"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="nb-featured-topbar">
              <span className="nb-featured-eyebrow">
                {String(featuredIndex + 1).padStart(2, '0')} / FEATURED PROJECT
              </span>
              <span className="nb-featured-tag">
                <Star size={12} strokeWidth={2.5} />
                FEATURED
              </span>
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={featured.title}
                className="nb-featured-grid"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="nb-featured-copy">
                  {featuredPrimaryHref ? (
                    <a
                      href={featuredPrimaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-featured-title"
                    >
                      <span className="nb-featured-logo" aria-hidden="true">
                        <Zap size={20} fill="#FFFFFF" color="#FFFFFF" />
                      </span>
                      <h3>
                        {featuredTitle.first}
                        <span className="nb-featured-title-pill">{featuredTitle.accent}</span>
                      </h3>
                      <ArrowUpRight size={22} className="nb-featured-arrow" />
                    </a>
                  ) : (
                    <div className="nb-featured-title">
                      <span className="nb-featured-logo" aria-hidden="true">
                        <Zap size={20} fill="#FFFFFF" color="#FFFFFF" />
                      </span>
                      <h3>
                        {featuredTitle.first}
                        <span className="nb-featured-title-pill">{featuredTitle.accent}</span>
                      </h3>
                    </div>
                  )}

                  <p className="nb-featured-desc">{featured.description}</p>

                  <div className="nb-featured-tech">
                    {featured.technologies.slice(0, 5).map((tech) => {
                      const meta = getTechMeta(tech)
                      return (
                        <span key={tech} className="nb-featured-chip">
                          <i style={{ color: meta.darkColor }}>{resolveTechIcon(tech, 13)}</i>
                          {meta.label}
                        </span>
                      )
                    })}
                  </div>

                  {featuredHighlights.length > 0 && (
                    <div className="nb-featured-awards">
                      {featuredHighlights.map((item) => (
                        <span key={item} className="nb-award-link nb-award-pill">
                          <Check size={12} strokeWidth={2.8} color="#EB1D42" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="nb-featured-actions">
                    {featured.liveUrl ? (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-fbtn nb-fbtn--primary"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="nb-fbtn nb-fbtn--primary is-disabled"
                        title="Configure liveUrl in src/data/projectsData.ts"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </button>
                    )}

                    {featured.githubUrl ? (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-fbtn nb-fbtn--white"
                      >
                        <Code2 size={15} />
                        <span>View Code</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="nb-fbtn nb-fbtn--white is-disabled"
                        title="Configure githubUrl in src/data/projectsData.ts"
                      >
                        <Code2 size={15} />
                        <span>View Code</span>
                      </button>
                    )}

                    {featured.certificateUrl && (
                      <a
                        href={featured.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-fbtn nb-fbtn--ghost"
                      >
                        <Award size={15} color="#EB1D42" />
                        <span>Certificate</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="nb-featured-preview-wrap">
                  <svg
                    viewBox="0 0 32 30"
                    width="26"
                    height="24"
                    fill="none"
                    className="nb-featured-sparks"
                    aria-hidden="true"
                  >
                    <path d="M26 14 L23 3" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
                    <path d="M20 18 L11 9" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
                    <path d="M16 24 L4 21" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>

                  <div className="nb-featured-backdrop" aria-hidden="true" />

                  {featuredPrimaryHref ? (
                    <a
                      href={featuredPrimaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-featured-preview"
                    >
                      <img
                        src={featured.image}
                        alt={`${featured.title} project preview`}
                        loading="eager"
                      />
                    </a>
                  ) : (
                    <div className="nb-featured-preview">
                      <img
                        src={featured.image}
                        alt={`${featured.title} project preview`}
                        loading="eager"
                      />
                    </div>
                  )}
                </div>
              </m.div>
            </AnimatePresence>

            <div
              className="nb-featured-dots"
              role="group"
              aria-label="Featured projects rotation"
            >
              {ALL_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => setFeaturedIndex(idx)}
                  className={`nb-dot-btn ${idx === featuredIndex ? 'is-active' : ''}`}
                  aria-label={`Show ${proj.title}`}
                  aria-pressed={idx === featuredIndex}
                />
              ))}
            </div>

            <div className="nb-featured-matrix" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>

          <div className="nb-toolbar">
            <div className="nb-tabs" role="tablist" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`nb-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {getCategoryIcon(cat.iconKey)}
                    <span>{cat.label}</span>
                    <small>{categoryCounts[cat.id]}</small>
                  </button>
                )
              })}
            </div>

            <label htmlFor="projects-search" className="nb-search">
              <span className="nb-sr-only">Search projects</span>
              <Search size={15} aria-hidden="true" />
              <input
                id="projects-search"
                name="projectsSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects..."
              />
            </label>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="nb-projects-grid">
              {filteredProjects.map((project) => {
                const globalIdx = ALL_PROJECTS.findIndex((p) => p.title === project.title)
                const primaryHref = project.liveUrl || project.githubUrl
                const isSelected = globalIdx === featuredIndex
                return (
                  <article key={project.title} className="nb-card nb-project-card">
                    <button
                      type="button"
                      className="nb-project-card-trigger"
                      aria-label={`Show ${project.title} in featured spotlight`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        if (globalIdx !== -1) setFeaturedIndex(globalIdx)
                      }}
                    />

                    <div className="nb-project-thumb">
                      <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                      />
                    </div>

                    <div className="nb-project-body">
                      <div className="nb-project-meta">
                        <span className="nb-project-tag">{project.tag}</span>
                        {primaryHref ? (
                          <a
                            href={primaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nb-project-open"
                            aria-label={`Open ${project.title}`}
                          >
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            className="nb-project-open is-disabled"
                            aria-disabled="true"
                            title="Configure project URL in src/data/projectsData.ts"
                          >
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      {primaryHref ? (
                        <a
                          href={primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nb-project-title"
                        >
                          <h3>{project.title}</h3>
                        </a>
                      ) : (
                        <div className="nb-project-title">
                          <h3>{project.title}</h3>
                        </div>
                      )}

                      <p className="nb-project-desc">{project.shortDesc || project.description}</p>

                      <div className="nb-project-tech">
                        {project.technologies.slice(0, 4).map((tech) => {
                          const meta = getTechMeta(tech)
                          return (
                            <span
                              key={tech}
                              title={meta.label}
                              style={{ color: isDark ? meta.darkColor : meta.color }}
                            >
                              {resolveTechIcon(tech, 15)}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="nb-empty">No matching projects found.</div>
          )}
        </div>
      </div>
    </section>
  )
}

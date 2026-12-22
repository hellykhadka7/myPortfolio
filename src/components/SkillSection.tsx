'use client'

import { useMemo, useRef, useState, type ReactElement } from 'react'
import { m } from 'framer-motion'
import { Layers, LayoutGrid, Monitor, Search, Server } from 'lucide-react'
import { resolveTechIcon } from './BrandIcons'
import { SKILLS_GROUPS } from '../data/skillsData'
import { useStickyPanelTop } from '../hooks/useStickyPanelTop'
import { useTheme } from '../hooks/useTheme'
import type { SkillGroup, SkillGroupIconKey, SkillGroupId } from '../types/portfolio'

export type SkillFilterId = 'all' | SkillGroupId

function getGroupIcon(iconKey: SkillGroupIconKey): ReactElement {
  switch (iconKey) {
    case 'server':
      return <Server size={15} />
    case 'layers':
      return <Layers size={15} />
    default:
      return <Monitor size={15} />
  }
}

export default function SkillsSection(): ReactElement {
  const [activeTab, setActiveTab] = useState<SkillFilterId>('all')
  const [query, setQuery] = useState<string>('')
  const panelRef = useRef<HTMLElement | null>(null)
  const stickyTop = useStickyPanelTop(panelRef)
  const { isDark } = useTheme()

  const totalSkills = useMemo<number>(
    () => SKILLS_GROUPS.reduce((sum, group) => sum + group.items.length, 0),
    []
  )

  const filteredGroups = useMemo<SkillGroup[]>(() => {
    const q = query.trim().toLowerCase()
    return SKILLS_GROUPS.filter((group) => activeTab === 'all' || group.id === activeTab)
      .map((group) => ({
        ...group,
        items: q
          ? group.items.filter((item) => item.name.toLowerCase().includes(q))
          : group.items,
      }))
      .filter((group) => group.items.length > 0)
  }, [activeTab, query])

  return (
    <section
      ref={panelRef}
      className="nb-panel nb-panel--skills"
      style={{ top: `${stickyTop}px`, zIndex: 30 }}
      aria-label="Skills and Tech Stack"
    >
      <div className="nb-panel-body">
        <div className="nb-panel-inner">
          <div className="nb-sec-header">
            <div>
              <span className="nb-eyebrow">04 / Skills</span>
              <h2 className="nb-section-title">
                Tech <span>Stack.</span>
              </h2>
            </div>
            <p className="nb-sec-sub">
              Technologies, languages, databases, and tools I use to build full-stack web applications.
            </p>
          </div>

          <div className="nb-toolbar">
            <div className="nb-tabs" role="tablist" aria-label="Filter skills by category">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`nb-tab ${activeTab === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                <LayoutGrid size={14} />
                <span>All ({totalSkills})</span>
              </button>
              {SKILLS_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === group.id}
                  className={`nb-tab ${activeTab === group.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(group.id)}
                >
                  {getGroupIcon(group.iconKey)}
                  <span>
                    {group.shortLabel} ({group.items.length})
                  </span>
                </button>
              ))}
            </div>

            <label htmlFor="skills-search" className="nb-search">
              <span className="nb-sr-only">Search skills</span>
              <Search size={15} aria-hidden="true" />
              <input
                id="skills-search"
                name="skillsSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills..."
              />
            </label>
          </div>

          <div className="nb-skill-groups">
            {filteredGroups.length > 0 ? (
              filteredGroups.map((group) => (
                <div className="nb-card nb-skill-group" key={group.id}>
                  <div className="nb-skill-group-head">
                    {getGroupIcon(group.iconKey)}
                    <h3>{group.category}</h3>
                  </div>

                  <div className="nb-skills-grid">
                    {group.items.map((skill) => (
                      <div className="nb-skill-item" key={skill.name}>
                        <div className="nb-skill-top">
                          <span
                            className="nb-skill-icon"
                            style={{ color: isDark ? skill.darkColor : skill.color }}
                          >
                            {resolveTechIcon(skill.iconKey, 18)}
                          </span>
                          <span className="nb-skill-name">{skill.name}</span>
                          <span className="nb-skill-pct">{skill.level}%</span>
                        </div>
                        <m.div
                          className="nb-skill-track"
                          role="img"
                          aria-label={`${skill.name}: ${skill.level}%`}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true, amount: 0.2 }}
                        >
                          <m.div
                            className="nb-skill-fill"
                            variants={{
                              hidden: { width: 0 },
                              visible: { width: `${skill.level}%` },
                            }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                          />
                        </m.div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="nb-empty">No matching skills found.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

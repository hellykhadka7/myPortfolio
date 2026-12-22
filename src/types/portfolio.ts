export type SectionId = 'Top' | 'about' | 'skills' | 'projects' | 'contact'

export interface BrandConfig {
  first: string
  accent: string
}

export interface FooterConfig {
  ctaPrefix: string
  ctaAccent: string
  introLine: string
}

export interface NavItem {
  id: SectionId
  label: string
}

export interface SiteConfig {
  brand: BrandConfig
  fullName: string
  email: string
  phone: string
  githubUrl: string
  linkedinUrl: string
  resumeUrl: string | null
  editionText: string
  footer: FooterConfig
  navItems: NavItem[]
}

export type ShowcaseMetricBoxVariant = 'default' | 'tint' | 'red'
export type ShowcaseMetricIconKey = 'layers' | 'code' | 'shield' | 'cpu' | 'zap' | 'image'
export type HeroStatIconKey = 'code' | 'layers' | 'award' | 'zap'

export interface ShowcaseMetric {
  boxVariant: ShowcaseMetricBoxVariant
  iconKey: ShowcaseMetricIconKey
  value: string
  label: string
}

export interface ShowcaseItem {
  id: string
  title: string
  subtitle: string
  badgeLabel: string
  stackLabel: string
  metrics: ShowcaseMetric[]
  modulesHeading: string
  modules: string[]
  targetAnchor: SectionId
}

export interface HeroStatItem {
  value: string
  label: string
  href: string
  highlight?: boolean
  iconKey: HeroStatIconKey
}

export interface HeroMarqueeItem {
  name: string
  iconKey: string
  color: string
  darkColor: string
}

export interface HeroData {
  statusRole: string
  greetingText: string
  nameBadgeText: string
  leadText: string
  descText: string
  marqueeTitle: string
  marqueeRows: HeroMarqueeItem[][]
  showcaseItems: ShowcaseItem[]
  bottomStats: HeroStatItem[]
}

export type FocusIconKey = 'laptop' | 'code' | 'terminal' | 'layers'
export type EducationIconKey = 'grad' | 'code'
export type BrandBadgeIconKey = 'microsoft' | 'layers' | 'chart' | 'terminal' | 'code'
export type CertificationVariant = 'indigo' | 'emerald' | 'plum' | 'gold'

export interface FocusTag {
  label: string
  iconKey: FocusIconKey
}

export interface EducationItem {
  title: string
  subtitle: string
  date: string
  iconKey: EducationIconKey
}

export interface CertificationItem {
  title: string
  url: string | null
  iconKey: BrandBadgeIconKey
  image: string | null
  issuer: string
  heading: string
  body: string
  recipient: string
  variant: CertificationVariant
  sign: string
  ribbon?: boolean
}

export interface AboutData {
  eyebrow: string
  titleStart: string
  titleAccent: string
  paragraphs: string[]
  focusTags: FocusTag[]
  education: {
    eyebrow: string
    heading: string
    items: EducationItem[]
  }
  certificationsSection: {
    eyebrow: string
    headingStart: string
    headingAccent: string
    subtitle: string
  }
  certifications: CertificationItem[]
}

export type ProjectFilterId = 'all' | 'fullstack' | 'ai'
export type ProjectCategoryId = Exclude<ProjectFilterId, 'all'>
export type ProjectCategoryIconKey = 'grid' | 'monitor' | 'sparkles'

export interface ProjectCategory {
  id: ProjectFilterId
  label: string
  iconKey: ProjectCategoryIconKey
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  tag: string
  categories: ProjectCategoryId[]
  description: string
  shortDesc?: string
  technologies: string[]
  liveUrl: string | null
  githubUrl: string | null
  certificateUrl?: string | null
  image: string
  highlights?: string[]
}

export type SkillGroupId = 'frontend' | 'backend' | 'tools'
export type SkillGroupIconKey = 'monitor' | 'server' | 'layers'
export type SkillIconKey =
  | 'react'
  | 'javascript'
  | 'typescript'
  | 'html'
  | 'css'
  | 'tailwind'
  | 'nodejs'
  | 'express'
  | 'mongodb'
  | 'sql'
  | 'git'
  | 'python'
  | 'java'
  | 'numpy'

export interface SkillItem {
  name: string
  iconKey: SkillIconKey
  color: string
  darkColor: string
  level: number
}

export interface SkillGroup {
  id: SkillGroupId
  category: string
  shortLabel: string
  iconKey: SkillGroupIconKey
  items: SkillItem[]
}

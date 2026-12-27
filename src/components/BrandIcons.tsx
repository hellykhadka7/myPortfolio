import type { ReactElement } from 'react'
import {
  BarChart3,
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Plug,
  ShieldCheck,
  Terminal,
  Webhook,
} from 'lucide-react'
import { RiOpenaiFill } from 'react-icons/ri'
import {
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiInfosys,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from 'react-icons/si'
import type { BrandBadgeIconKey } from '../types/portfolio'

export interface SvgIconProps {
  size?: number
  className?: string
}

export interface BrandSvgIconProps extends SvgIconProps {
  color?: string
}

export type TechIconKey =
  | 'react'
  | 'React'
  | 'typescript'
  | 'TypeScript'
  | 'javascript'
  | 'JavaScript'
  | 'tailwind'
  | 'Tailwind CSS'
  | 'html'
  | 'HTML5'
  | 'css'
  | 'CSS3'
  | 'python'
  | 'Python'
  | 'java'
  | 'sql'
  | 'r'
  | 'tanstack'
  | 'TanStack Query'
  | 'recharts'
  | 'Recharts'
  | 'nodejs'
  | 'Node.js'
  | 'express'
  | 'Express.js'
  | 'fastapi'
  | 'FastAPI'
  | 'mongodb'
  | 'MongoDB'
  | 'sqlite'
  | 'mediapipe'
  | 'MediaPipe'
  | 'scikitlearn'
  | 'Scikit-learn'
  | 'numpy'
  | 'git'
  | 'github'
  | 'GitHub'
  | 'vscode'
  | 'vercel'
  | 'render'
  | 'mysql'
  | 'zod'
  | 'jwt'
  | 'openai'
  | 'opencv'
  | 'restapi'
  | 'apiintegration'
  | 'authorization'
  | 'JWT'
  | 'Zod'

type IconRenderer = (size: number) => ReactElement

export function FaCodeIcon({ size = 18, className = '' }: SvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 640"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M392.8 65.2C375.8 60.3 358.1 70.2 353.2 87.2L225.2 535.2C220.3 552.2 230.2 569.9 247.2 574.8C264.2 579.7 281.9 569.8 286.8 552.8L414.8 104.8C419.7 87.8 409.8 70.1 392.8 65.2zM457.4 201.3C444.9 213.8 444.9 234.1 457.4 246.6L530.8 320L457.4 393.4C444.9 405.9 444.9 426.2 457.4 438.7C469.9 451.2 490.2 451.2 502.7 438.7L598.7 342.7C611.2 330.2 611.2 309.9 598.7 297.4L502.7 201.4C490.2 188.9 469.9 188.9 457.4 201.4zM182.7 201.3C170.2 188.8 149.9 188.8 137.4 201.3L41.4 297.3C28.9 309.8 28.9 330.1 41.4 342.6L137.4 438.6C149.9 451.1 170.2 451.1 182.7 438.6C195.2 426.1 195.2 405.8 182.7 393.3L109.3 320L182.6 246.6C195.1 234.1 195.1 213.8 182.6 201.3z" />
    </svg>
  )
}

export function MicrosoftIcon({
  size = 18,
  color = 'currentColor',
  className = '',
}: BrandSvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="9" height="9" />
      <rect x="13" y="2" width="9" height="9" />
      <rect x="2" y="13" width="9" height="9" />
      <rect x="13" y="13" width="9" height="9" />
    </svg>
  )
}

export function RenderIcon({
  size = 17,
  color = 'currentColor',
  className = '',
}: BrandSvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 19V5h8.5a4.5 4.5 0 0 1 0 9H5" />
      <path d="M13 14l5 5" />
    </svg>
  )
}

export function VsCodeIcon({
  size = 17,
  color = 'currentColor',
  className = '',
}: BrandSvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m17 3 4 2v14l-4 2L3 10.5l2.5-2L17 17V3z" />
      <path d="m17 3-11.5 10.5L3 11.5 17 3z" />
    </svg>
  )
}

export function JavaIcon({
  size = 17,
  color = 'currentColor',
  className = '',
}: BrandSvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" x2="6" y1="2" y2="4" />
      <line x1="10" x2="10" y1="2" y2="4" />
      <line x1="14" x2="14" y1="2" y2="4" />
    </svg>
  )
}

export function RLangIcon({
  size = 17,
  color = 'currentColor',
  className = '',
}: BrandSvgIconProps): ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" fill="none" stroke={color} strokeWidth="2" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fontFamily="monospace"
        fill={color}
      >
        R
      </text>
    </svg>
  )
}

const TECH_ICON_RENDERERS: Record<TechIconKey, IconRenderer> = {
  react: (size) => <SiReact size={size} aria-hidden="true" />,
  React: (size) => <SiReact size={size} aria-hidden="true" />,
  typescript: (size) => <SiTypescript size={size} aria-hidden="true" />,
  TypeScript: (size) => <SiTypescript size={size} aria-hidden="true" />,
  javascript: (size) => <SiJavascript size={size} aria-hidden="true" />,
  JavaScript: (size) => <SiJavascript size={size} aria-hidden="true" />,
  tailwind: (size) => <SiTailwindcss size={size} aria-hidden="true" />,
  'Tailwind CSS': (size) => <SiTailwindcss size={size} aria-hidden="true" />,
  html: (size) => <SiHtml5 size={size} aria-hidden="true" />,
  HTML5: (size) => <SiHtml5 size={size} aria-hidden="true" />,
  css: (size) => <SiCss size={size} aria-hidden="true" />,
  CSS3: (size) => <SiCss size={size} aria-hidden="true" />,
  python: (size) => <SiPython size={size} aria-hidden="true" />,
  Python: (size) => <SiPython size={size} aria-hidden="true" />,
  java: (size) => <JavaIcon size={size} />,
  sql: (size) => <Database size={size} aria-hidden="true" />,
  r: (size) => <RLangIcon size={size} />,
  tanstack: (size) => <Layers size={size} aria-hidden="true" />,
  'TanStack Query': (size) => <Layers size={size} aria-hidden="true" />,
  recharts: (size) => <BarChart3 size={size} aria-hidden="true" />,
  Recharts: (size) => <BarChart3 size={size} aria-hidden="true" />,
  nodejs: (size) => <SiNodedotjs size={size} aria-hidden="true" />,
  'Node.js': (size) => <SiNodedotjs size={size} aria-hidden="true" />,
  express: (size) => <SiExpress size={size} aria-hidden="true" />,
  'Express.js': (size) => <SiExpress size={size} aria-hidden="true" />,
  fastapi: (size) => <SiFastapi size={size} aria-hidden="true" />,
  FastAPI: (size) => <SiFastapi size={size} aria-hidden="true" />,
  mongodb: (size) => <SiMongodb size={size} aria-hidden="true" />,
  MongoDB: (size) => <SiMongodb size={size} aria-hidden="true" />,
  sqlite: (size) => <SiSqlite size={size} aria-hidden="true" />,
  mediapipe: (size) => <Cpu size={size} aria-hidden="true" />,
  MediaPipe: (size) => <Cpu size={size} aria-hidden="true" />,
  scikitlearn: (size) => <SiScikitlearn size={size} aria-hidden="true" />,
  'Scikit-learn': (size) => <SiScikitlearn size={size} aria-hidden="true" />,
  numpy: (size) => <SiNumpy size={size} aria-hidden="true" />,
  git: (size) => <SiGit size={size} aria-hidden="true" />,
  github: (size) => <SiGithub size={size} aria-hidden="true" />,
  GitHub: (size) => <SiGithub size={size} aria-hidden="true" />,
  vscode: (size) => <VsCodeIcon size={size} />,
  vercel: (size) => <SiVercel size={size} aria-hidden="true" />,
  render: (size) => <RenderIcon size={size} />,
  mysql: (size) => <SiMysql size={size} aria-hidden="true" />,
  zod: (size) => <SiZod size={size} aria-hidden="true" />,
  jwt: (size) => <SiJsonwebtokens size={size} aria-hidden="true" />,
  openai: (size) => <RiOpenaiFill size={size} aria-hidden="true" />,
  opencv: (size) => <SiOpencv size={size} aria-hidden="true" />,
  restapi: (size) => <Webhook size={size} aria-hidden="true" />,
  apiintegration: (size) => <Plug size={size} aria-hidden="true" />,
  authorization: (size) => <ShieldCheck size={size} aria-hidden="true" />,
  JWT: (size) => <Braces size={size} aria-hidden="true" />,
  Zod: (size) => <Braces size={size} aria-hidden="true" />,
}

const BRAND_BADGE_RENDERERS: Record<BrandBadgeIconKey, IconRenderer> = {
  microsoft: (size) => <MicrosoftIcon size={size} />,
  lnt: () => (
    <span className="nb-brand-monogram nb-brand-monogram--lnt" aria-hidden="true">
      L&amp;T
    </span>
  ),
  infosys: (size) => {
    const width = size < 18 ? Math.round(size * 2.6) : 26
    const height = Math.round(width / 2.6)
    return (
      <SiInfosys
        size={width}
        viewBox="0 7.4 24 9.2"
        style={{ width: `${width}px`, height: `${height}px`, flexShrink: 0 }}
        aria-hidden="true"
      />
    )
  },
  ibm: () => (
    <span className="nb-brand-monogram nb-brand-monogram--ibm" aria-hidden="true">
      IBM
    </span>
  ),
  chart: (size) => <BarChart3 size={size} aria-hidden="true" />,
  layers: (size) => <Layers size={size} aria-hidden="true" />,
  terminal: (size) => <Terminal size={size} aria-hidden="true" />,
  code: (size) => <Code2 size={size} aria-hidden="true" />,
}

function isKnownTechIconKey(key: string): key is TechIconKey {
  return Object.prototype.hasOwnProperty.call(TECH_ICON_RENDERERS, key)
}

function isKnownBadgeIconKey(key: string): key is BrandBadgeIconKey {
  return Object.prototype.hasOwnProperty.call(BRAND_BADGE_RENDERERS, key)
}

export function resolveTechIcon(key: TechIconKey | (string & {}), size = 16): ReactElement {
  if (isKnownTechIconKey(key)) {
    return TECH_ICON_RENDERERS[key](size)
  }
  return <Code2 size={size} aria-hidden="true" />
}

export function resolveBrandBadgeIcon(
  key: BrandBadgeIconKey | (string & {}),
  size = 18
): ReactElement {
  if (isKnownBadgeIconKey(key)) {
    return BRAND_BADGE_RENDERERS[key](size)
  }
  return <Code2 size={size} aria-hidden="true" />
}

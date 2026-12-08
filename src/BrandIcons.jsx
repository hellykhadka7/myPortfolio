import React from 'react'
import {
  BarChart3,
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Terminal,
} from 'lucide-react'
import {
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'

export function FaCodeIcon({ size = 18, className = '' }) {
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

export function MicrosoftIcon({ size = 18, color = 'currentColor', className = '' }) {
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

export function RenderIcon({ size = 17, color = 'currentColor', className = '' }) {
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

export function VsCodeIcon({ size = 17, color = 'currentColor', className = '' }) {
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

export function JavaIcon({ size = 17, color = 'currentColor', className = '' }) {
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

export function RLangIcon({ size = 17, color = 'currentColor', className = '' }) {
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

export function resolveTechIcon(key, size = 16) {
  switch (key) {
    case 'react':
    case 'React':
      return <SiReact size={size} />
    case 'typescript':
    case 'TypeScript':
      return <SiTypescript size={size} />
    case 'javascript':
    case 'JavaScript':
      return <SiJavascript size={size} />
    case 'tailwind':
    case 'Tailwind CSS':
      return <SiTailwindcss size={size} />
    case 'html':
    case 'HTML5':
      return <SiHtml5 size={size} />
    case 'css':
    case 'CSS3':
      return <SiCss size={size} />
    case 'python':
    case 'Python':
      return <SiPython size={size} />
    case 'java':
      return <JavaIcon size={size} />
    case 'sql':
      return <Database size={size} />
    case 'r':
      return <RLangIcon size={size} />
    case 'tanstack':
    case 'TanStack Query':
      return <Layers size={size} />
    case 'recharts':
    case 'Recharts':
      return <BarChart3 size={size} />
    case 'nodejs':
    case 'Node.js':
      return <SiNodedotjs size={size} />
    case 'express':
    case 'Express.js':
      return <SiExpress size={size} />
    case 'fastapi':
    case 'FastAPI':
      return <SiFastapi size={size} />
    case 'mongodb':
    case 'MongoDB':
      return <SiMongodb size={size} />
    case 'sqlite':
      return <SiSqlite size={size} />
    case 'mediapipe':
    case 'MediaPipe':
      return <Cpu size={size} />
    case 'scikitlearn':
    case 'Scikit-learn':
      return <SiScikitlearn size={size} />
    case 'numpy':
      return <SiNumpy size={size} />
    case 'git':
      return <SiGit size={size} />
    case 'github':
    case 'GitHub':
      return <SiGithub size={size} />
    case 'vscode':
      return <VsCodeIcon size={size} />
    case 'vercel':
      return <SiVercel size={size} />
    case 'render':
      return <RenderIcon size={size} />
    case 'JWT':
    case 'Zod':
      return <Braces size={size} />
    default:
      return <Code2 size={size} />
  }
}

export function resolveBrandBadgeIcon(key, size = 18) {
  switch (key) {
    case 'microsoft':
      return <MicrosoftIcon size={size} />
    case 'chart':
      return <BarChart3 size={size} />
    case 'layers':
      return <Layers size={size} />
    case 'terminal':
      return <Terminal size={size} />
    default:
      return <Code2 size={size} />
  }
}

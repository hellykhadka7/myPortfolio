import type { HeroData } from '../types/portfolio'

// Hero section content & Mode B showcase card items strictly sourced from Gaurab's resume and prompt.

export const HERO_DATA: HeroData = {
  statusRole: 'Full-Stack Developer',
  greetingText: 'Hey,',
  nameBadgeText: 'I’m Gaurab.',
  leadText:
    "I'm a Computer Science graduate interested in building full-stack applications and exploring AI/ML technologies.",
  descText:
    'B.Tech CSE engineer from SVCE Chittoor building full-stack applications across React, TypeScript, Node.js, Express, and MongoDB alongside FastAPI and Python.',
  coreStackNames: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  // Mode B: Featured project preview / highlight entries using verified resume facts only.
  showcaseItems: [
    {
      id: 'prepforge',
      title: 'PrepForge',
      subtitle: 'Full-Stack DSA Tracking & Learning Platform',
      badgeLabel: 'Featured Project',
      stackLabel: 'React + TypeScript + MERN',
      metrics: [
        { boxVariant: 'tint', iconKey: 'layers', value: 'MERN + TS', label: 'Full-Stack Core' },
        { boxVariant: 'default', iconKey: 'code', value: '17 + 8', label: 'Backend & Reg. Tests' },
        { boxVariant: 'red', iconKey: 'shield', value: 'JWT + Zod', label: 'Scoped REST API' },
      ],
      modulesHeading: 'Verified Architecture & Features',
      modules: [
        'DSA tracking, roadmaps & Recharts analytics',
        'YouTube IFrame Courses workspace + progress state',
        'Layered MVC routes, services & models',
      ],
      targetAnchor: 'projects',
    },
    {
      id: 'asl',
      title: 'ASL Hand Sign System',
      subtitle: 'Real-Time Gesture Recognition Web App',
      badgeLabel: 'Featured Project',
      stackLabel: 'React + FastAPI + MediaPipe',
      metrics: [
        { boxVariant: 'tint', iconKey: 'code', value: 'MediaPipe', label: 'Webcam Landmarks' },
        { boxVariant: 'default', iconKey: 'cpu', value: 'Scikit-learn', label: 'Random Forest Model' },
        { boxVariant: 'red', iconKey: 'zap', value: 'Vercel', label: 'Deployed Frontend' },
      ],
      modulesHeading: 'Verified Architecture & Features',
      modules: [
        '1000s of custom gesture training samples',
        'FastAPI REST API for webcam inference',
        'React prediction interface on Vercel',
      ],
      targetAnchor: 'projects',
    },
    {
      id: 'wanderstay',
      title: 'WanderStay',
      subtitle: 'Full-Stack Accommodation Booking Platform',
      badgeLabel: 'Featured Project',
      stackLabel: 'MongoDB + Express + React + Node',
      metrics: [
        { boxVariant: 'tint', iconKey: 'layers', value: 'MERN MVC', label: 'Modular Backend' },
        { boxVariant: 'default', iconKey: 'shield', value: 'bcrypt', label: 'Session Store Auth' },
        { boxVariant: 'red', iconKey: 'image', value: 'Multer', label: 'Listing Media Upload' },
      ],
      modulesHeading: 'Verified Architecture & Features',
      modules: [
        'Host and guest role-based property management',
        'RESTful CRUD APIs for listings and favorites',
        'MongoDB Session Store with protected routes',
      ],
      targetAnchor: 'projects',
    },
  ],
  bottomStats: [
    {
      value: '3',
      label: 'Core Projects',
      href: '#projects',
      iconKey: 'code',
    },
    {
      value: 'B.Tech CSE',
      label: 'SVCE Chittoor',
      href: '#about',
      iconKey: 'layers',
    },
    {
      value: '7.68 / 10',
      label: 'CGPA (2022–2026)',
      href: '#about',
      highlight: true,
      iconKey: 'award',
    },
    {
      value: '3',
      label: 'Certifications',
      href: '#about',
      iconKey: 'zap',
    },
  ],
}

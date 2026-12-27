import type { HeroData } from '../types/portfolio'
import { ABOUT_DATA } from './aboutData'

// Hero section content & Mode B showcase card items strictly sourced from Gaurab's resume and prompt.

export const HERO_DATA: HeroData = {
  statusRole: 'Full-Stack Developer',
  greetingText: 'Hey,',
  nameBadgeText: 'I’m Gaurab.',
  leadText:
    "I'm a Computer Science graduate interested in building full-stack applications and exploring AI/ML technologies.",
  descText:
    'B.Tech CSE engineer graduated from SVCET, building full-stack applications across React, TypeScript, Node.js, Express, and MongoDB. I am passionate about creating scalable web applications and learning new technologies. Open to new opportunities and collaborations.',
  marqueeTitle: 'Tech Stack',
  marqueeRows: [
    [
      { name: 'React', iconKey: 'react', color: '#149ECA', darkColor: '#38BDF8' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#EAB308', darkColor: '#FACC15' },
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6', darkColor: '#60A5FA' },
      { name: 'Node.js', iconKey: 'nodejs', color: '#3C873A', darkColor: '#4ADE80' },
      { name: 'Express.js', iconKey: 'express', color: '#111111', darkColor: '#F8F6ED' },
      { name: 'Java', iconKey: 'java', color: '#E76F00', darkColor: '#FB923C' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4', darkColor: '#38BDF8' },
      { name: 'Python', iconKey: 'python', color: '#3776AB', darkColor: '#60A5FA' },
      { name: 'HTML5', iconKey: 'html', color: '#E34F26', darkColor: '#FB923C' },
      { name: 'SQL', iconKey: 'sql', color: '#00758F', darkColor: '#38BDF8' },
      { name: 'CSS3', iconKey: 'css', color: '#1572B6', darkColor: '#60A5FA' },
    ],
    [
      { name: 'Git', iconKey: 'git', color: '#F05032', darkColor: '#F97316' },
      { name: 'GitHub', iconKey: 'github', color: '#111111', darkColor: '#F8F6ED' },
      { name: 'RESTful APIs', iconKey: 'restapi', color: '#0284C7', darkColor: '#38BDF8' },
      { name: 'API Integration', iconKey: 'apiintegration', color: '#7C3AED', darkColor: '#A78BFA' },
      { name: 'Authorization', iconKey: 'authorization', color: '#16A34A', darkColor: '#4ADE80' },
      { name: 'Vercel', iconKey: 'vercel', color: '#111111', darkColor: '#F8F6ED' },
      { name: 'VS Code', iconKey: 'vscode', color: '#007ACC', darkColor: '#38BDF8' },
    ],
    [
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248', darkColor: '#4ADE80' },
      { name: 'MySQL', iconKey: 'mysql', color: '#4479A1', darkColor: '#38BDF8' },
      { name: 'Zod', iconKey: 'zod', color: '#3068B7', darkColor: '#60A5FA' },
      { name: 'JWT Auth', iconKey: 'jwt', color: '#D63AFF', darkColor: '#F472B6' },
      { name: 'OpenAI API', iconKey: 'openai', color: '#10A37F', darkColor: '#34D399' },
      { name: 'OpenCV', iconKey: 'opencv', color: '#5C3EE8', darkColor: '#818CF8' },
      { name: 'NumPy', iconKey: 'numpy', color: '#013243', darkColor: '#60A5FA' },
    ],
  ],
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
      label: 'SVCET',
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
      value: String(ABOUT_DATA.certifications.length),
      label: 'Certifications',
      href: '#about',
      iconKey: 'zap',
    },
  ],
}

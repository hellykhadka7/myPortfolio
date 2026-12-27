import type { ProjectCategory, ProjectItem } from '../types/portfolio'

// Centralized, configurable projects dataset sourced strictly from Gaurab's resume.
// Unavailable live/repository links remain null (disabled cleanly in UI) until real URLs are provided.
// Configuration format example:
//   liveUrl: 'https://example.com/live-app'
//   githubUrl: 'https://example.com/repo'

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  { id: 'all', label: 'All Projects', iconKey: 'grid' },
  { id: 'fullstack', label: 'Full-Stack', iconKey: 'monitor' },
  { id: 'ai', label: 'AI / ML', iconKey: 'sparkles' },
]

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: 'prepforge',
    title: 'PrepForge',
    subtitle: 'Full-Stack DSA Tracking & Learning Platform',
    tag: 'Full-Stack',
    categories: ['fullstack'],
    description:
      'Full-stack interview-prep platform unifying DSA problem tracking, goals, roadmaps, achievements, and Recharts analytics on React + TypeScript with a layered Node.js, Express, and MongoDB REST API. Features JWT auth, Zod ownership validation, and a YouTube IFrame Courses workspace with CourseVideoProgress resume state verified by 17 integration and 8 regression tests.',
    shortDesc:
      'Full-stack interview-prep platform unifying DSA tracking, roadmaps, Recharts analytics, and a Courses workspace.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'TanStack Query',
      'Recharts',
      'JWT',
      'Zod',
    ],
    liveUrl: null,
    githubUrl: null,
    image: '/assets/projects/prepforge-preview.svg',
    highlights: [
      'JWT Auth & Zod Validation',
      'YouTube IFrame Courses Module',
      'Recharts Progress Analytics',
      '17 Integration + 8 Reg. Tests',
    ],
  },
  {
    id: 'asl-detection',
    title: 'ASL Hand Sign Detection System',
    subtitle: 'Real-Time Gesture Recognition App',
    tag: 'AI / ML',
    categories: ['ai'],
    description:
      'Developed a real-time American Sign Language (ASL) recognition web application using React and FastAPI. Trained a Random Forest classifier on a custom dataset containing 1000s of captured hand gesture samples, integrated MediaPipe to extract hand landmarks from live webcam input, built REST APIs for real-time inference, and deployed the frontend on Vercel.',
    shortDesc:
      'Real-time American Sign Language recognition web app built with React, FastAPI, MediaPipe, and Scikit-learn.',
    technologies: ['React', 'FastAPI', 'Python', 'MediaPipe', 'Scikit-learn'],
    liveUrl: null,
    githubUrl: null,
    image: '/assets/projects/asl-preview.svg',
    highlights: [
      'MediaPipe Webcam Landmarks',
      'Random Forest Classifier',
      'FastAPI REST Inference',
      'Frontend Deployed on Vercel',
    ],
  },
  {
    id: 'wanderstay',
    title: 'WanderStay',
    subtitle: 'Full-Stack Accommodation Booking Platform',
    tag: 'Full-Stack',
    categories: ['fullstack'],
    description:
      'Developed a full-stack accommodation booking platform using the MERN stack with responsive property browsing, listing management, and role-based access for hosts and guests. Designed Express.js and MongoDB RESTful APIs for authentication, properties, favorites, and CRUD flows alongside bcrypt, Express Sessions, MongoDB Session Store, Multer uploads, and MVC architecture.',
    shortDesc:
      'MERN accommodation booking platform featuring host/guest RBAC, Express Sessions auth, and Multer uploads.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    liveUrl: null,
    githubUrl: null,
    image: '/assets/projects/wanderstay-preview.svg',
    highlights: [
      'Host & Guest Role Access',
      'bcrypt + Mongo Session Store',
      'Multer Image Uploads',
      'Modular MVC Architecture',
    ],
  },
]

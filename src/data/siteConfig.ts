import type { SiteConfig } from '../types/portfolio'

// Centralized site-wide configuration for Gaurab Khadka's portfolio.
// Update resumeUrl once Gaurab_Khadka_Resume.pdf is placed inside public/ or hosted externally.

export const SITE_CONFIG: SiteConfig = {
  brand: {
    first: 'Gaurab',
    accent: '.',
  },
  fullName: 'Gaurab Khadka',
  email: 'hellykhadka@gmail.com',
  phone: '+91 6301407843',
  githubUrl: 'https://github.com/hellykhadka7',
  linkedinUrl: 'https://www.linkedin.com/in/gaurab-khadka-08a8b3267',
  // Example once file is added to public/: '/Gaurab_Khadka_Resume.pdf'
  resumeUrl: null,
  editionText: 'Built with React • Neo-Brutalist Edition',
  footer: {
    ctaPrefix: 'Let’s build something ',
    ctaAccent: 'real.',
    introLine:
      "I'm a Computer Science graduate interested in building full-stack applications and exploring AI/ML technologies.",
  },
  navItems: [
    { id: 'Top', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
  ],
}

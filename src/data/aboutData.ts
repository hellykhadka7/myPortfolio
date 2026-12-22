import type { AboutData } from '../types/portfolio'

// About Me, Focus Tags, Verified Education (02 / Education), and Certifications (03 / Certifications).

export const ABOUT_DATA: AboutData = {
  eyebrow: '01 / About Me',
  titleStart: 'A Little ',
  titleAccent: 'About Me.',
  paragraphs: [
    'Computer Science and Engineering graduate (B.Tech, 2022–2026, CGPA: 7.68/10) from Sri Venkateswara College of Engineering & Technology, Chittoor, focused on full-stack web development through personal projects. I build responsive applications, RESTful backends, and authenticated workflows using React, TypeScript, Node.js, Express.js, MongoDB, SQLite, and Tailwind CSS across full-stack products like PrepForge and WanderStay, as well as real-time FastAPI web apps.',
    "When I'm not building applications or sharpening my DSA and problem-solving skills, you'll find me reading random stuff or gaming.",
  ],
  focusTags: [
    { label: 'Coding', iconKey: 'laptop' },
    { label: 'Full-Stack Development', iconKey: 'code' },
    { label: 'Problem Solving', iconKey: 'terminal' },
    { label: 'DSA', iconKey: 'layers' },
  ],
  education: {
    eyebrow: '02 / Education',
    heading: 'Education',
    items: [
      {
        title: 'B.Tech in Computer Science & Engineering',
        subtitle: 'Sri Venkateswara College of Engineering & Technology',
        date: '2022 – 2026 • Chittoor, AP',
        iconKey: 'grad',
      },
      {
        title: 'Cumulative Academic Record',
        subtitle: 'CGPA: 7.68 / 10',
        date: 'Full-Stack Dev & DSA Focus',
        iconKey: 'code',
      },
    ],
  },
  certificationsSection: {
    eyebrow: '03 / Certifications',
    headingStart: 'My ',
    headingAccent: 'Certifications.',
    subtitle:
      'Course certificates in Python data analytics, R statistical computing and visualization, and artificial intelligence.',
  },
  certifications: [
    {
      title: 'Programming for Data Analytics (Python)',
      url: '/certificates/lt-python-data-analytics.pdf',
      actionLabel: 'View Certificate',
      iconKey: 'lnt',
      image: '/assets/certification-covers/lt-python-data-analytics.svg',
      issuer: 'L&T EduTech',
    },
    {
      title: 'Artificial Intelligence',
      url: '/certificates/infosys-artificial-intelligence.pdf',
      actionLabel: 'View Certificate',
      iconKey: 'infosys',
      image: '/assets/certification-covers/infosys-artificial-intelligence.svg',
      issuer: 'Infosys Foundation & ICT Academy',
    },
    {
      title: 'Analyzing Data with R',
      url: 'https://courses.edx.org/certificates/bf27456487fe4e578a791c73d25ae908',
      actionLabel: 'Verify Credential',
      iconKey: 'ibm',
      image: '/assets/certification-covers/ibm-analyzing-data-r.svg',
      issuer: 'IBM · edX',
    },
    {
      title: 'Fundamentals of Data Analytics',
      url: '/certificates/lt-fundamentals-data-analytics.pdf',
      actionLabel: 'View Certificate',
      iconKey: 'lnt',
      image: '/assets/certification-covers/lt-fundamentals-data-analytics.svg',
      issuer: 'L&T EduTech',
    },
    {
      title: 'Visualizing Data with R',
      url: 'https://courses.edx.org/certificates/f53ba1d6e4d14c0e84a0585f3991729f',
      actionLabel: 'Verify Credential',
      iconKey: 'ibm',
      image: '/assets/certification-covers/ibm-visualizing-data-r.svg',
      issuer: 'IBM · edX',
    },
  ],
}

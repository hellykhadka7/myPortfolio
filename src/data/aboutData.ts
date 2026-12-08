import type { AboutData } from '../types/portfolio'

// About Me, Focus Tags, Verified Education (02 / Education), and Certifications (03 / Certifications).

export const ABOUT_DATA: AboutData = {
  eyebrow: '01 / About Me',
  titleStart: 'A Little ',
  titleAccent: 'About Me.',
  paragraphs: [
    'Computer Science and Engineering graduate (B.Tech, 2022–2026, CGPA: 7.68/10) from Sri Venkateswara College of Engineering & Technology, Chittoor, focused on full-stack web development through personal projects. I build responsive applications, RESTful backends, and authenticated workflows using React, TypeScript, Node.js, Express.js, MongoDB, SQLite, and Tailwind CSS — across full-stack products like PrepForge and WanderStay, as well as real-time FastAPI web apps.',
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
      'Verified coursework and labs in cloud AI engineering, data engineering foundations, and statistical computing.',
  },
  certifications: [
    {
      title: 'Microsoft AI Foundry',
      url: null, // Example: 'https://learn.microsoft.com/...'
      iconKey: 'microsoft',
      image: null, // Optional certificate raster image path under public/
      issuer: 'Microsoft',
      heading: 'Microsoft AI Foundry',
      body: 'Completed AI Application Development Labs using Azure AI Foundry and Generative AI Services.',
      recipient: 'Gaurab Khadka',
      variant: 'indigo',
      sign: 'Microsoft',
      ribbon: true,
    },
    {
      title: 'L&T EduTech Data Engineering',
      url: null,
      iconKey: 'layers',
      image: null,
      issuer: 'L&T EduTech',
      heading: 'Data Analytics & Data Engineering Learning Path',
      body: 'Completed coursework in Fundamentals of Data Analytics, Programming for Data Analytics, Data Engineering Fundamentals, and related data engineering modules.',
      recipient: 'Gaurab Khadka',
      variant: 'emerald',
      sign: 'L&T EduTech',
      ribbon: true,
    },
    {
      title: 'Data Analysis and Visualization with R',
      url: null,
      iconKey: 'chart',
      image: null,
      issuer: 'IBM & edX',
      heading: 'Data Analysis and Visualization with R',
      body: 'Completed coursework on data analysis, visualization techniques, and statistical computing using R.',
      recipient: 'Gaurab Khadka',
      variant: 'plum',
      sign: 'IBM & edX',
      ribbon: true,
    },
  ],
}

import type { SkillGroup } from '../types/portfolio'

// Technical Skills ordered after the reference layout using Gaurab's self-assessed proficiency ratings.

export const SKILLS_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    shortLabel: 'Frontend',
    iconKey: 'monitor',
    items: [
      { name: 'React', iconKey: 'react', color: '#149ECA', darkColor: '#38BDF8', level: 80 },
      { name: 'JavaScript', iconKey: 'javascript', color: '#EAB308', darkColor: '#FACC15', level: 85 },
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6', darkColor: '#60A5FA', level: 80 },
      { name: 'HTML5', iconKey: 'html', color: '#E34F26', darkColor: '#FB923C', level: 95 },
      { name: 'CSS3', iconKey: 'css', color: '#1572B6', darkColor: '#60A5FA', level: 85 },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4', darkColor: '#38BDF8', level: 85 },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    shortLabel: 'Backend',
    iconKey: 'server',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', color: '#3C873A', darkColor: '#4ADE80', level: 80 },
      { name: 'Express.js', iconKey: 'express', color: '#111111', darkColor: '#F8F6ED', level: 75 },
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248', darkColor: '#4ADE80', level: 70 },
      { name: 'SQL', iconKey: 'sql', color: '#00758F', darkColor: '#38BDF8', level: 85 },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Others',
    shortLabel: 'Tools',
    iconKey: 'layers',
    items: [
      { name: 'Git & GitHub', iconKey: 'git', color: '#F05032', darkColor: '#F97316', level: 90 },
      { name: 'Python', iconKey: 'python', color: '#3776AB', darkColor: '#60A5FA', level: 75 },
      { name: 'Java', iconKey: 'java', color: '#E76F00', darkColor: '#FB923C', level: 80 },
      { name: 'NumPy', iconKey: 'numpy', color: '#013243', darkColor: '#60A5FA', level: 75 },
    ],
  },
]

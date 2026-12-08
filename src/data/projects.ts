import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    slug: 'hrconnect',
    title: 'HRConnect',
    summary: 'A 12-month, industry-aligned full stack development programme, working in agile teams on real client-style projects.',
    role: 'Full stack developer, learnership',
    stack: ['React', 'SQL', '.Net', 'C#'],
    highlights: ['Developed two features for the HRConnect HR system which were Salary Benchmarking and SARS tax deductions.'],
    featured: true,
    confidential: true,
  },
  {
    slug: 'dotserve',
    title: 'DotServe',
    summary: 'A mobile and CRM application for providers and cusomers to manage their service requests and bookings.',
    role: 'Junior Developer, Devscience,',
    stack: ['React Native', 'SQL', 'Php', 'Laravel'],
    highlights: ['Developed a feature for the DotServe mobile application which allowed users to view their service requests and bookings.'],
    featured: true,
    confidential: true,
  },
]
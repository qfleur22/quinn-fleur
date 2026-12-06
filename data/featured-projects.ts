import { FeaturedProject } from '@/models/featured-project'

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'neuroqueer-apothecary',
    name: 'Neuroqueer Apothecary',
    description:
      'A cozy, accessible resource hub for people at the intersections of transness, neurodivergence, disability, and chronic illness — with guides, workshops, and peer-support tools.',
    image: '/projects/nqa.png',
    url: 'https://neuroqueerapothecary.com',
    stats: {
      label1: 'Focus',
      value1: 'Peer resources',
      label2: 'Format',
      value2: 'Guides & workshops',
    },
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Static export', 'Cloudflare'],
    skills: [
      'Content architecture',
      'Accessible UX',
      'Community-centered design',
      'Educational tooling',
      'Brand & visual design',
    ],
  },
  {
    slug: 't4tclt',
    name: 'T4TCLT',
    description:
      'Community platform creating trans-centered spaces and resources in Charlotte. Facilitating multiple recurring events and connecting transgender individuals with vital support services.',
    image: '/projects/t4t.png',
    url: 'https://t4tclt.com',
    stats: {
      label1: 'Unique Visitors (Monthly)',
      value1: '3.47k',
      label2: 'Total Requests (Monthly)',
      value2: '46.02k',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    skills: [
      'Full-Stack Development',
      'Community Platform Design',
      'WCAG Accessibility',
      'Content Management',
      'User-Centered Design',
    ],
  },
  {
    slug: 'dbt-coping-skills',
    name: 'DBT Coping Skills',
    description:
      'Interactive web application helping users learn and practice Dialectical Behavior Therapy coping techniques for emotional regulation. Currently in development - not yet released.',
    image: '/projects/dbt-skills.png',
    url: 'https://dbt.quinnfleur.com/',
    stats: {
      label1: 'Visitors',
      value1: 'N/A',
      label2: 'Engagement',
      value2: 'N/A',
    },
    technologies: ['React', 'TypeScript', 'CSS3', 'Local Storage API', 'Responsive Design'],
    skills: [
      'Interactive UI Development',
      'Mental Health Tech',
      'Progressive Web App',
      'User Experience Design',
      'Accessibility Standards',
    ],
  },
  {
    slug: 'daily-journal',
    name: 'Daily Journal',
    description:
      'Comprehensive wellness tracking application for daily mental health and physical wellness monitoring. Features interactive check-ins, schedule management, and historical data tracking with local storage.',
    image: '/projects/daily-journal.png',
    url: 'https://quinnfleur.com/daily-journal',
    stats: {
      label1: 'Status',
      value1: 'In Development',
      label2: 'Data Tracking',
      value2: '15+ Metrics',
    },
    technologies: ['React', 'TypeScript', 'Local Storage API', 'Tailwind CSS', 'Date Management'],
    skills: [
      'Health Tech Development',
      'Data Visualization',
      'State Management',
      'Wellness Tracking Systems',
      'Intuitive Form Design',
    ],
  },
]

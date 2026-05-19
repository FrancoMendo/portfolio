export const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'React Native', 'Tailwind CSS'],
  },
  {
    category: 'Desktop',
    items: ['Tauri'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express'],
  },
  {
    category: 'Database & ORM',
    items: ['PostgreSQL', 'MySQL', 'Drizzle ORM'],
  },
  {
    category: 'Cloud & Infra',
    items: ['Cloudflare Workers', 'Wrangler', 'WebSockets'],
  },
  {
    category: 'Mobile',
    items: ['iOS', 'Android'],
  },
];

export const projects = [
  {
    name: 'University Enrollment Platform',
    description:
      'Real-time course enrollment system for a university career. Handles high network concurrency with WebSocket communication and edge computing via Cloudflare Workers.',
    tech: ['TypeScript', 'Node.js', 'WebSockets', 'Cloudflare Workers', 'PostgreSQL'],
    status: 'In Progress',
    confidential: true,
  },
  {
    name: 'Personal App #1',
    description:
      'Full-stack application built with React and Node.js. Details confidential.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'Shipped',
    confidential: true,
  },
  {
    name: 'Personal App #2',
    description:
      'Cross-platform mobile app for iOS and Android with offline-first architecture.',
    tech: ['React Native', 'TypeScript', 'MySQL'],
    status: 'Shipped',
    confidential: true,
  },
  {
    name: 'Personal App #3',
    description:
      'Desktop application built with Tauri for Windows/macOS with native performance.',
    tech: ['Tauri', 'TypeScript', 'React', 'Tailwind CSS'],
    status: 'Shipped',
    confidential: true,
  },
  {
    name: 'Personal App #4',
    description:
      'Backend service with RESTful API, database migrations managed via Drizzle ORM.',
    tech: ['Node.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL'],
    status: 'Shipped',
    confidential: true,
  },
];

export const timeline = [
  {
    year: '2024 — Present',
    role: 'Full Stack Developer',
    company: 'Current Position',
    description:
      'Building a university course enrollment platform. Real-time WebSocket communication, high concurrency architecture, Cloudflare Workers edge deployment.',
    tech: ['TypeScript', 'WebSockets', 'Cloudflare Workers', 'Node.js'],
    current: true,
  },
  {
    year: '2023',
    role: 'Mobile Developer',
    company: 'Personal Projects',
    description:
      'Developed cross-platform iOS and Android applications using React Native. Implemented offline-first patterns and local database sync.',
    tech: ['React Native', 'TypeScript', 'iOS', 'Android'],
    current: false,
  },
  {
    year: '2022',
    role: 'Frontend Developer',
    company: 'Personal Projects',
    description:
      'Built web apps and desktop apps using React, Tauri and Tailwind CSS. Focused on performance and UX.',
    tech: ['React', 'Tauri', 'Tailwind CSS', 'TypeScript'],
    current: false,
  },
  {
    year: '2021',
    role: 'Backend Developer',
    company: 'Personal Projects',
    description:
      'Started backend development with Node.js, designed relational schemas with PostgreSQL and MySQL, REST API architecture.',
    tech: ['Node.js', 'PostgreSQL', 'MySQL', 'JavaScript'],
    current: false,
  },
];

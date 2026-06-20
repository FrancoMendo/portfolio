export const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Tailwind CSS'],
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
    items: ['React Native', 'Expo Dev', 'iOS', 'Android'],
  },
  {
    category: 'AI Tools',
    items: ['Claude', 'Gemini', 'Antigravity', 'Cursor', 'Agents', 'Skills'],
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
    year: '2021 — Present',
    role: 'Frontend Developer',
    company: 'Recursiva',
    description:
      'React Native mobile development at a software factory based in CABA, Buenos Aires. Working remotely on commercial client projects.',
    tech: ['React Native', 'TypeScript', 'iOS', 'Android'],
    current: true,
  },
  {
    year: '2020 — 2021',
    role: 'University Intern',
    company: 'Municipio de Capitán Sarmiento',
    description:
      'Built civic tech suite with a 3-person university team: municipal website, citizen complaints & suggestions platform, Android app for municipal payments and appointments, and an emergency citizen security app with real-time GPS dispatch.',
    tech: ['Android', 'JavaScript', 'HTML', 'CSS'],
    current: false,
  },
  {
    year: '2019',
    role: 'Teaching Assistant',
    company: 'UNSAdA',
    description:
      'Assisted students in the Algorithms & Programming course. Ran supplemental classes and resolved doubts on difficult topics.',
    tech: ['Algorithms', 'Programming'],
    current: false,
  },
  {
    year: '2018 — 2019',
    role: 'IT Scholarship (Becario TICs)',
    company: 'UNSAdA',
    description:
      'Assistant to the head of the university systems department. Supported IT operations across San Antonio de Areco and Baradero campuses.',
    tech: ['IT Support', 'Systems'],
    current: false,
  },
];

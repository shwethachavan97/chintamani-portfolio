export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'Core CS & Data' | 'Web';
  focusLabel: string;
  description: string;
  indicatorRatio: number; // Visual bar fill ratio (0.0 - 1.0) representing curriculum & project focus
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Agriculture & Flora' | 'Forest & Conservation';
  summary: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  imageSrc: string;
  imageAlt: string;
  repoPlaceholder: string;
  demoPlaceholder: string;
}

export const PROFILE = {
  name: 'Chintamani Chavan',
  role: 'AI & Machine Learning Engineering Student',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  university: 'REVA University',
  semester: '3rd Semester',
  intro:
    'Undergraduate engineering student focused on machine learning, structured problem-solving, and web technologies—building applied software concepts for sustainable agriculture, smart plant care, and wildlife conservation.',
  placeholders: {
    email: '[Placeholder: your.email@example.com]',
    emailHref: 'mailto:your.email@example.com?subject=Portfolio%20Inquiry%20-%20Chintamani%20Chavan',
    githubLabel: 'GitHub [Placeholder URL]',
    githubUrlPlaceholder: 'https://github.com/[your-github-username]',
    linkedinLabel: 'LinkedIn [Placeholder URL]',
    linkedinUrlPlaceholder: 'https://linkedin.com/in/[your-linkedin-handle]',
    location: '[Placeholder: City, State]',
    graduationYear: '[Placeholder: Expected Graduation Year]',
    cgpa: '[Placeholder: Current CGPA]',
  },
} as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Languages',
    focusLabel: 'Systems & Foundations',
    description: 'Procedural programming, pointers, memory fundamentals, and structured problem solving.',
    indicatorRatio: 0.85,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    focusLabel: 'AI, ML & Scripting',
    description: 'Primary language for machine learning workflows, data handling, and rapid prototyping.',
    indicatorRatio: 0.88,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    focusLabel: 'Object-Oriented Design',
    description: 'Class design, inheritance, collections, and modular application architecture.',
    indicatorRatio: 0.8,
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    category: 'Core CS & Data',
    focusLabel: 'Algorithms & Complexity',
    description: 'Arrays, linked lists, stacks, queues, trees, and foundational algorithmic reasoning.',
    indicatorRatio: 0.82,
  },
  {
    id: 'dbms-mysql',
    name: 'DBMS and MySQL',
    category: 'Core CS & Data',
    focusLabel: 'Relational Modeling',
    description: 'Schema normalization, SQL querying, joins, and structured data persistence.',
    indicatorRatio: 0.8,
  },
  {
    id: 'html-css-js',
    name: 'HTML, CSS and JavaScript',
    category: 'Web',
    focusLabel: 'Frontend Core',
    description: 'Semantic markup, responsive layouts, modern styling, and client-side interactivity.',
    indicatorRatio: 0.86,
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Web',
    focusLabel: 'Applied Interfaces',
    description: 'Component-driven web interfaces connecting user workflows with AI and data views.',
    indicatorRatio: 0.84,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agritrust-ai',
    index: '01',
    title: 'AgritrustAI',
    category: 'Agriculture & Flora',
    summary:
      'An AI-based agricultural crop disease detection platform designed to help farmers with crop health information and expert-verified recommendations.',
    overview:
      'AgritrustAI bridges early crop disease screening with accessible agronomic guidance. Designed around farmer-first usability, the platform combines AI-assisted leaf and crop health analysis with structured, expert-verified treatment recommendations.',
    highlights: [
      'AI-based crop disease detection workflow tailored for clear, actionable field feedback',
      'Crop health information module organizing symptoms, risk context, and care guidance',
      'Expert-verified recommendation layer to support trustworthy agricultural decision-making',
      '[Placeholder: Add model accuracy, dataset size, or validation results once finalized]',
    ],
    technologies: ['Python', 'AI / ML Concepts', 'Web Development', 'HTML, CSS & JS', 'DBMS / MySQL'],
    imageSrc: '/src/assets/images/project_agritrust_ai_1796306047100.jpg',
    imageAlt: 'Close-up editorial photograph of healthy green agricultural crop leaves with morning dew',
    repoPlaceholder: '[Placeholder: Add AgritrustAI GitHub Repository URL]',
    demoPlaceholder: '[Placeholder: Add AgritrustAI Live Demo URL]',
  },
  {
    id: 'growmate',
    index: '02',
    title: 'GrowMate',
    category: 'Agriculture & Flora',
    summary:
      'A smart plant care platform with AI-based plant assistance and smart irrigation concepts.',
    overview:
      'GrowMate focuses on everyday botanical care by pairing AI-based plant assistance with smart irrigation concepts. It helps growers track plant needs, understand hydration schedules, and respond to visible care cues.',
    highlights: [
      'AI-based plant care assistant concept for species guidance and routine diagnostics',
      'Smart irrigation scheduling logic designed to prevent over- and under-watering',
      'Clean, responsive web interface tailored for daily plant monitoring',
      '[Placeholder: Add hardware sensor specs or prototype test notes if applicable]',
    ],
    technologies: ['Python', 'Web Development', 'HTML, CSS & JS', 'Smart Irrigation Concepts', 'MySQL'],
    imageSrc: '/src/assets/images/project_growmate_1796306047222.jpg',
    imageAlt: 'Minimalist dark studio view of lush indoor plants beside a brushed aluminum soil sensor probe',
    repoPlaceholder: '[Placeholder: Add GrowMate GitHub Repository URL]',
    demoPlaceholder: '[Placeholder: Add GrowMate Live Demo URL]',
  },
  {
    id: 'vanarakshak',
    index: '03',
    title: 'Vanarakshak',
    category: 'Forest & Conservation',
    summary:
      'A wildlife monitoring and forest protection dashboard using sensor data and AI-based detection.',
    overview:
      'Vanarakshak is a conservation-focused monitoring dashboard uniting environmental sensor streams with AI-based detection concepts to assist forest protection teams in tracking wildlife activity and habitat anomalies.',
    highlights: [
      'Unified forest protection dashboard organizing sensor data and alert summaries',
      'AI-based detection pipeline concept for identifying wildlife presence and perimeter events',
      'Structured relational storage design for logging environmental readings and incidents',
      '[Placeholder: Add sensor architecture or detection model details when available]',
    ],
    technologies: ['Python', 'AI-Based Detection', 'Sensor Data Concepts', 'DBMS / MySQL', 'Web Dashboard'],
    imageSrc: '/src/assets/images/project_vanarakshak_1796306047931.jpg',
    imageAlt: 'Atmospheric twilight view of a misty evergreen forest sanctuary canopy',
    repoPlaceholder: '[Placeholder: Add Vanarakshak GitHub Repository URL]',
    demoPlaceholder: '[Placeholder: Add Vanarakshak Live Demo URL]',
  },
];

export const RESUME_PLACEHOLDERS = {
  objective:
    '[Placeholder: Add a 2-3 sentence career objective tailored to your target AI/ML internships or engineering roles.]',
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems (DBMS) & MySQL',
    'Object-Oriented Programming with Java',
    'Structured Programming in C & Python',
    '[Placeholder: Add specific 3rd-semester AI/ML core electives]',
  ],
  achievements: [
    '[Placeholder: Add hackathon participations, coding contest ranks, or academic honors]',
    '[Placeholder: Add technical certifications (e.g., Python, SQL, Machine Learning courses)]',
    '[Placeholder: Add university club memberships, workshops, or volunteer work]',
  ],
};

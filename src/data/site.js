// ============================================================
//  SITE DATA — edit everything about your portfolio from here.
//  Replace every [PLACEHOLDER] with your real information.
//  Project images: put your screenshot in /public and set
//  `image: '/screenshot.png'`. Leave `image: null` to use the
//  built-in code preview visual.
// ============================================================

export const site = {
  name: 'Christian George F. Limbaga',
  initials: 'CG',
  role: 'BSIT Student & Aspiring Software Developer',
  tagline:
    'BSIT student focused on building practical web applications, database-driven systems, and software solutions. I enjoy turning real-world problems into reliable and user-friendly applications.',
  email: 'christiangeorgelimbaga@gmail.com',
  location: '[CITY, COUNTRY]',
  github: 'https://github.com/kyanlimbaga-eng',
  githubUsername: 'kyanlimbaga-eng',
  linkedin: 'https://www.linkedin.com/in/christian-george-limbaga-88164042b/',
  resumeUrl: '[LINK TO YOUR RESUME PDF]',
  resumeFileName: 'Resume-Christian-George-Limbaga.pdf',
  siteUrl: '[YOUR SITE URL]',
  availability: 'Open to internships, OJT, and entry-level opportunities',
}

// ------------------------------------------------------------
//  ABOUT
// ------------------------------------------------------------
export const about = [
  `I am a BSIT student at CTU Ginatilan Extension Campuswho enjoys building software that solves real problems. My coursework and personal projects have given me hands-on experience across the full stack — designing databases, building APIs, and creating user interfaces.`,
  `What I care about most is writing clean, maintainable code and understanding the problem before reaching for a solution. I learn best by building, which is why my portfolio is full of complete, working projects rather than tutorials.`,
  `I am currently looking for an internship, OJT placement, or an entry-level role where I can contribute to a real team, work on production software, and keep growing as a developer.`,
]

// ------------------------------------------------------------
//  SKILLS — add or remove items freely.
// ------------------------------------------------------------
export const skills = [
  {
    id: 'languages',
    title: 'Programming',
    items: ['C', 'Python', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks / Libraries',
    items: ['React', 'Tailwind CSS', 'Bootstrap', 'Node.js', 'Django', 'FastAPI', 'Flutter', 'React Native'],
  },
  {
    id: 'database',
    title: 'Database',
    items: ['MySQL', 'HeidiSQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['GitHub', 'VS Code', 'npm', 'REST APIs', 'Vercel', 'Android Studio', 'pandas', 'Firebase', 'Godot Game Engine'],
  },
]

// ------------------------------------------------------------
//  PROJECTS — each project can open a details modal.
// ------------------------------------------------------------
export const projects = [
  {
    id: 'water-billing-system',
    title: 'Water Billing System',
    subtitle: 'Full-stack billing & collection system for Ginatilan Waterworks',
    tagline:
      'A full-stack web-based water billing and collection system for a municipal water district — consumer registration, monthly meter reading, automated billing with penalty/discount computation, payment collection, and government-style reporting.',
    problem: 'Manual water billing was slow and error-prone — records got lost, payments were hard to track, and generating consumer statements and government reports took too long.',
    solution:
      'A full-stack web system that digitizes the entire billing workflow: consumer registration, meter reading, automated billing, payment collection, ledger tracking, and report generation. Roughly 5,000 lines across the main views module and 60+ templates cover the full billing workflow end-to-end.',
    role: 'Maintenance & support developer — the system was built by previous students and handed over to our team. I maintain the website, fix bugs, solve problems, and implement adjustments and feature updates requested by the LGU/municipal.',
    technologies: ['Python', 'Django', 'Django REST Framework', 'MySQL', 'JavaScript', 'Bootstrap', 'jQuery', 'HTML', 'CSS'],
    techStack: {
      backend: ['Python 3.12', 'Django 4.2 (MVT)', 'Django REST Framework', 'django-background-tasks'],
      database: ['MySQL 8 (mysqlclient)', 'pandas (data import/export)', 'mysqldump backups'],
      frontend: ['HTML5/CSS3', 'Bootstrap 4/5', 'jQuery', 'DataTables', 'Chart.js', 'jsPDF + AutoTable', 'html2pdf', 'Font Awesome'],
      utilities: ['Django SMTP + Gmail (password reset, verification tokens)', 'Google Drive API (automated SQL backup upload)', 'openpyxl/pandas (Excel reports)', 'Pillow (profile image processing)'],
    },
    features: [
      'Role-based access control — custom User model with Admin, Manager, Supervisor, Teller, and Reader roles',
      'Consumer management — registration, consumer types, rates, barangays, and metering',
      'Billing engine — auto-computed usage bills, penalties, discounts, partial payments, and excess credit extraction',
      'Meter reading — individual and bulk reading input with usage charts',
      'Payments & ledger — OR numbers, payment history with remarks, balance tracking',
      'Reports — monthly billing, revenue collection, consumption summaries, delinquents, per-barangay summaries (Excel export)',
      'Issue ticketing — internal issue/complaint system with threaded messages',
      'Utilities — password reset flow, CSV data porting, automated database backup',
    ],
    challenges: [
      'Working on a codebase written by previous students — understanding the existing structure before making changes.',
      'Fixing mojibake/encoding issues in legacy consumer data imported from old systems.',
      'Implementing excess and partial payment logic — correctly splitting payments into overpayment credit and unpaid balance.',
      'Handling LGU/municipal requests: diagnosing reported issues, reproducing bugs, and rolling out fixes without breaking existing data.',
    ],
    learned: [
      'How to maintain and extend software written by someone else — reading, debugging, and improving existing code.',
      'How to turn non-technical requests from government staff into concrete, testable changes.',
      'How to build government-style reporting and handle real production data safely.',
      'The importance of testing flows end-to-end before calling a feature "done".',
    ],
    github: 'https://github.com/WATERMONKE3/waterbilling3.0',
    demo: null,
    image: '/water-billing.png',
  },
  {
    id: 'local-library-chatbot',
    title: 'Local Library Chatbot',
    subtitle: 'Conversational assistant for library information',
    tagline:
      'A chatbot application that helps users search and find information about a local library.',
    problem: 'Library visitors often ask the same questions — opening hours, how to borrow, where books are located. Staff time is spent repeating the same answers instead of helping with more complex requests.',
    solution:
      'A conversational chatbot with a friendly interface that answers common library questions, retrieves information from a knowledge base, and provides search-style results for books and services.',
    role: 'Solo developer — designed the conversational flow, built the chat UI, integrated the backend logic, and connected the knowledge base that powers the answers.',
    technologies: ['JavaScript', 'React', 'HTML', 'CSS', 'REST APIs', 'SQLite'],
    features: [
      'Conversational interface with message history',
      'Information retrieval from a library knowledge base',
      'Search functionality for books and library services',
      'Backend/API integration for answers and suggestions',
      'Responsive, keyboard-friendly chat UI',
    ],
    challenges: [
      'Designing a matching approach that handled the many ways users phrase the same question.',
      'Keeping the chat UI fast and accessible while handling multi-turn conversations.',
    ],
    learned: [
      'How to structure a stateful conversational flow in React.',
      'How to build and consume a small API cleanly.',
      'How to design a UI that feels natural for first-time users.',
    ],
    github: 'https://github.com/kyanlimbaga-eng',
    demo: null,
    image: null,
  },
  {
    id: 'future-project',
    title: '[Future Project Title]',
    subtitle: 'Replace this with your next project',
    tagline: 'A placeholder project card — copy this structure to add a new project above.',
    problem: 'Describe the problem this project solves.',
    solution: 'Describe how you solved it.',
    role: 'Describe what you built and your responsibilities.',
    technologies: ['Python', 'React', 'MySQL'],
    features: [
      'Key feature 1',
      'Key feature 2',
      'Key feature 3',
      'Key feature 4',
    ],
    challenges: [
      'A technical challenge you faced and how you approached it.',
      'Another challenge, if any.',
    ],
    learned: [
      'What you learned while building this project.',
      'How the project improved you as a developer.',
    ],
    github: 'https://github.com/kyanlimbaga-eng',
    demo: null,
    image: null,
  },
]

// ------------------------------------------------------------
//  EDUCATION
// ------------------------------------------------------------
export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'CTU Ginatilan Extension Campus',
  location: 'Cebu, Philippines',
  startYear: '2023-2024',
  endYear: '2026-2027',
  status: 'Currently enrolled',
  coursework: [
    'Database Management Systems',
    'Web Systems and Technologies',
  ],
  academics: [
    'Water Billing Management System',
    'Local Library Chatbot',
  ],
  focusAreas: ['Web Development', 'Testing', 'Problem Solving'],
}

// ------------------------------------------------------------
//  EXPERIENCE
//  No formal job? That is fine — list internships, academic,
//  freelance, volunteer, or organizational work here. Each
//  entry takes a `type` tag. Delete entries you do not have.
// ------------------------------------------------------------
export const experience = [
  {
    title: 'Water Billing System (Ginatilan Waterworks) — Maintenance & Support',
    organization: 'Ginatilan Waterworks (LGU)',
    type: 'Client',
    period: '2024 — 2026',
    description:
      'Maintaining a full-stack Django/MySQL water billing and collection system built by previous students and handed over to our team. I keep the website running, fix bugs, solve problems, and implement adjustments and feature updates requested by the LGU/municipal.',
    highlights: [
      'Diagnose and fix bugs reported by municipal staff',
      'Implement adjustment and feature requests from the LGU',
      'Handle real production data — payments, balances, and billing edge cases',
      'Support non-technical users of the system',
    ],
  },
  {
    title: 'Local Library Chatbot',
    organization: 'Personal / Academic Project',
    type: 'Personal',
    period: '2025 — 2026',
    description:
      'Built a conversational chatbot that answers library-related questions and retrieves information from a knowledge base, with a responsive React interface and backend API integration.',
    highlights: [
      'Designed the conversational flow and matching logic',
      'Built the chat interface and integrated the backend API',
      'Focused on usability and accessibility',
    ],
  },
  {
    title: '[Internship / OJT / Freelance / Volunteer Role]',
    organization: '[ORGANIZATION]',
    type: 'Internship',
    period: '[MONTH YEAR — MONTH YEAR]',
    description: '[Describe what you did, the tools you used, and what you delivered.]',
    highlights: ['[Highlight 1]', '[Highlight 2]', '[Highlight 3]'],
  },
]

// ------------------------------------------------------------
//  NAVIGATION — section ids and labels.
// ------------------------------------------------------------
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

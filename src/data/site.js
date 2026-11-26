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
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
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
//  Set each item's icon to a filename in /public/skills, or omit it for a generic icon.
// ------------------------------------------------------------
export const skills = [
  {
    id: 'languages',
    title: 'Programming',
    items: [
      { name: 'C', icon: 'c.svg' },
      { name: 'Python', icon: 'python.svg' },
      { name: 'Java', icon: 'java.svg' },
      { name: 'JavaScript', icon: 'javascript.svg' },
      { name: 'HTML', icon: 'html.svg' },
      { name: 'CSS', icon: 'css.svg' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks / Libraries',
    items: [
      { name: 'React', icon: 'react.svg' },
      { name: 'Tailwind CSS', icon: 'tailwind-css.svg' },
      { name: 'Bootstrap', icon: 'bootstrap.svg' },
      { name: 'Node.js', icon: 'nodejs.svg' },
      { name: 'Django', icon: 'django.svg' },
      { name: 'FastAPI', icon: 'fastapi.svg' },
      { name: 'Flutter', icon: 'flutter.svg' },
      { name: 'React Native', icon: 'react.svg' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    items: [
      { name: 'MySQL', icon: 'mysql.svg' },
      { name: 'HeidiSQL', icon: 'heidisql.png' },
      { name: 'SQLite', icon: 'sqlite.svg' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'GitHub', icon: 'github.svg' },
      { name: 'VS Code', icon: 'vscode.svg' },
      { name: 'npm', icon: 'npm.svg' },
      { name: 'REST APIs' },
      { name: 'Vercel', icon: 'vercel.svg' },
      { name: 'Android Studio', icon: 'android-studio.svg' },
      { name: 'pandas', icon: 'pandas.svg' },
      { name: 'Firebase', icon: 'firebase.svg' },
      { name: 'Godot Game Engine', icon: 'godot.svg' },
    ],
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
    image: `${import.meta.env.BASE_URL}water-billing.png`,
    preview: {
      accent: 'teal',
      label: 'Municipal software',
      crop: { position: 'left top', zoom: 1.18 },
    },
  },
  {
    id: 'local-library-chatbot',
    title: 'AI-Powered Chatbot for Library Services',
    subtitle: 'Capstone — embedding-based retrieval + conversational AI',
    tagline:
      'Capstone project: "Design and Implementation of an AI-Powered Chatbot for Library Services — Combining Embedding-Based Retrieval with Conversational AI." A conversational assistant that helps students and teachers find books and get recommendations, grounded in the real library catalog so it never invents a book.',
    problem:
      'Library users ask the same questions — what book covers a topic, where is it shelved, who wrote it — and staff repeat the answers. Naive chatbots make it worse by confidently citing books that do not exist.',
    solution:
      'A three-stage pipeline: regex intent detection routes each message, semantic retrieval (FastEmbed bge-small embeddings + cosine similarity over the catalog, with synonym expansion and score thresholds) selects candidate books, and a locally-hosted Ollama LLM generates the reply under a strict whitelist prompt — it may only cite books the search returned, and must decline when nothing matches. ~4,100 lines across ~30 source files.',
    role: 'Backend & matching-logic developer on a capstone team — built the admin interface for book management, ran model comparison experiments (Qwen vs llama3.2), and owned testing/evaluation (unit tests with a mocked LLM plus an 8-question PASS/FAIL eval harness). Also tuned retrieval quality: similarity thresholds, subject-match filtering, query expansion, and the closest-book fallback.',
    technologies: ['Python', 'Flask', 'FastAPI', 'Ollama', 'FastEmbed', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    techStack: {
      backend: ['Python', 'Flask (SSE streaming)', 'FastAPI (alternative backend)'],
      ai: ['Ollama local LLM (llama3.2 / qwen)', 'FastEmbed BAAI/bge-small-en-v1.5 embeddings'],
      database: ['JSON catalog + cached embeddings (pickle)', 'PostgreSQL + pgvector (FastAPI path)'],
      frontend: ['Vanilla JavaScript', 'Plain CSS', 'Web Speech API (voice input)'],
    },
    features: [
      '3-stage pipeline — intent detection → semantic retrieval → whitelist-constrained LLM generation',
      'Semantic search over the real catalog with synonym expansion and multi-topic query splitting',
      'Multi-turn follow-ups — "what shelf?", "who wrote it?" resolved against the last recommended books',
      'Local LLM via Ollama — no cloud calls, strict no-hallucination prompt',
      'Streaming responses, sidebar chat history, suggestion chips, voice input (Web Speech API)',
      'Semantic response cache (95% similarity, 1h TTL) and graceful fallbacks for no-match / server-down',
      'Admin interface for book management, plus an alternative FastAPI backend with PostgreSQL + pgvector hybrid search',
    ],
    challenges: [
      'Preventing hallucinated books — solved with a strict whitelist prompt and explicit "nothing matched" instructions.',
      'Messy user phrasing — added query expansion, similarity thresholds, subject-match filtering, and multi-topic splitting.',
      'Building a fair model comparison — same questions, same retrieval, different LLMs, scored PASS/FAIL.',
      'Streaming re-renders the entire accumulated response on every token — a constant performance tightrope.',
    ],
    learned: [
      'You cannot improve matching without an eval harness — my 8-question PASS/FAIL script turned retrieval tuning from guesswork into numbers.',
      'Grounding the LLM with a strict whitelist is what made it trustworthy — retrieval quality matters more than the model.',
      'Comparing models side-by-side (Qwen vs llama3.2) taught me to benchmark before believing a model is "better".',
      'Streaming completely changes perceived response time versus waiting for a full reply.',
    ],
    github: 'https://github.com/AI-Chatbot-Library/Local-Library-Chatbot',
    demo: null,
    image: `${import.meta.env.BASE_URL}chatbot.png`,
    preview: {
      accent: 'violet',
      label: 'Capstone project',
      crop: { position: '55% 88%', zoom: 2.1 },
    },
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
    'AI-Powered Chatbot for Library Services (Capstone)',
    'Water Billing Management System',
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
    title: 'AI-Powered Chatbot for Library Services (Capstone)',
    organization: 'Capstone Team Project',
    type: 'Capstone',
    period: '2025 — 2026',
    description:
      'Backend & matching-logic developer for a capstone combining embedding-based retrieval with conversational AI — a chatbot that answers library questions from the real catalog without hallucinating books.',
    highlights: [
      'Built the admin interface for book management',
      'Owned testing & evaluation — unit tests with a mocked LLM plus an 8-question PASS/FAIL eval harness',
      'Compared models side-by-side (Qwen vs llama3.2) and tuned retrieval quality (thresholds, query expansion)',
    ],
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

# Developer Portfolio — BSIT Student

A modern, professional, fully responsive portfolio website built for a BSIT student preparing to apply for internships, OJT positions, junior developer roles, and entry-level IT jobs.

Built with **React + Vite + Tailwind CSS**, with clean UI, strong typography, subtle animations, and full accessibility and reduced-motion support.

## Features

- Sticky navbar with active-section highlighting and mobile hamburger menu
- Hero section with availability badge, resume download, and social links
- About, Skills, Projects, Education, Experience, Certifications, GitHub, and Contact sections
- Project cards that open a detailed, accessible modal (overview, objective, role, features, challenges, lessons learned)
- Dark / light theme toggle (remembers your preference)
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Semantic HTML, keyboard navigation, visible focus states, accessible labels
- SEO metadata, Open Graph tags, and favicon
- Contact form that opens the visitor's email client with a pre-filled message (no backend needed)

## Technologies

- React 19
- Vite
- Tailwind CSS v4
- Lucide React (icons)
- JavaScript / JSX

## Getting Started

### Requirements

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens the dev server at `http://localhost:5173` with hot reload.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` outputs a static site to the `dist/` folder.

## Customizing Your Portfolio

**Everything you need to edit lives in one file:** `src/data/site.js`.

Open it and replace every `[PLACEHOLDER]`:

### Personal information

| Field | Description |
| --- | --- |
| `name` | Your full name |
| `role` | Your tagline, e.g. "BSIT Student & Aspiring Software Developer" |
| `tagline` | The main paragraph in the hero |
| `email` | Your email address |
| `github` / `githubUsername` | Your GitHub URL and username |
| `linkedin` | Your LinkedIn profile URL |
| `resumeUrl` / `resumeFileName` | Link to your resume PDF and the download filename |
| `siteUrl` | Your deployed site URL (used in SEO metadata in `index.html`) |

### Adding a project

Copy one of the existing objects in the `projects` array and edit it:

- `image`: put a screenshot in `public/` and set `image: '/my-screenshot.png'`. Leave `image: null` to use the built-in code-preview visual.
- `github`: repository URL. `demo`: live demo URL (set `null` if there is none).

### Updating skills, education, experience, certifications, GitHub repos

Each is a simple data structure in the same `src/data/site.js` file. Add or remove items freely — no component changes required.

### Adding a section label

Edit the `navLinks` array. The `href` must match a section `id` in the components.

### Page title and SEO

Edit the `<title>`, meta description, and Open Graph tags directly in `index.html`.

## Deployment

The site is a fully static build — it works on any static host.

### Vercel

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Vite. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

### Netlify

1. Push the repository to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project".
3. Build command: `npm run build`. Publish directory: `dist`.
4. Click **Deploy site**.

### GitHub Pages

1. Add to `package.json`:

```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

2. Install the deploy tool: `npm install -D gh-pages`
3. In `vite.config.js`, set `base: './'` (already configured).
4. Push to GitHub, then run `npm run deploy`.

The site will be live at `https://<username>.github.io/<repo-name>/`.

## Project Structure

```
├── index.html               # SEO metadata, fonts, favicon
├── vite.config.js
└── src/
    ├── main.jsx             # Entry point
    ├── App.jsx              # Layout & global state
    ├── index.css            # Tailwind theme, fonts, keyframes
    ├── data/
    │   └── site.js          # ← ALL your personal data lives here
    ├── hooks/
    │   ├── useInView.js     # Scroll-reveal hook
    │   └── useScrollSpy.js  # Navbar active-section hook
    └── components/
        ├── Navbar.jsx       # Sticky nav + mobile menu + theme toggle
        ├── Hero.jsx         # Intro, buttons, socials, code window
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx     # Project cards
        ├── ProjectModal.jsx # Accessible project detail modal
        ├── ProjectVisual.jsx# Screenshot or built-in code preview
        ├── Education.jsx
        ├── Experience.jsx
        ├── Certifications.jsx
        ├── GitHubSection.jsx
        ├── Contact.jsx      # Contact cards + mailto form
        ├── Footer.jsx
        └── ui.jsx           # SectionHeading + Reveal helpers
```

## Content Notes

- No fake metrics, testimonials, companies, or achievements are included.
- Unearned certifications, experience, or awards are left as obvious `[PLACEHOLDER]` entries — delete what does not apply to you.
- Only list technologies in `skills` that you can actually demonstrate in code.

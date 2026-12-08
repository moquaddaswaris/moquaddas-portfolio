# Personal Portfolio — Moquaddas Tanweer Waris

A responsive personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** to showcase projects, technical skills, education, and contact channels.

---

## Features

- **Responsive Design & Dark Mode**: Persistent light/dark theme toggle stored in `localStorage`.
- **Animated Hero Section**: Typing role animation (`react-type-animation`), floating profile showcase, quick navigation to projects, and downloadable resume.
- **About & Terminal-Style Cards**: Personal bio paired with terminal-inspired Education and Interests cards.
- **Categorized Tech Stack**: Skills organized into Languages, Development, Tools, and Libraries.
- **Projects Showcase**: Project cards with optimized WebP imagery, tech stack pills, live demo links, and GitHub repository links.
- **Working Contact Form**: Integrated with **EmailJS** (`@emailjs/browser`) with loading state and confirmation panel.

---

## Tech Stack

- **Frontend**: React 19, Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion, `react-type-animation`
- **Icons**: `react-icons`, `lucide-react`
- **Contact Form**: `@emailjs/browser`
- **Linting**: ESLint

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── projects/                 # Project card images
│   ├── favicon.ico               # Multi-size fallback favicon
│   ├── favicon.png               # Primary PNG favicon (192x192)
│   ├── Moquaddas_Waris_Resume_DS.pdf
│   ├── robots.txt                # Search engine crawler rules
│   ├── site.webmanifest          # Web app manifest
│   └── sitemap.xml               # XML sitemap for SEO
├── src/
│   ├── assets/                   # Bundled static assets (profile.webp)
│   ├── components/               # Reusable UI building blocks
│   │   ├── CodeCard.jsx
│   │   ├── DarkModeToggle.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillCard.jsx
│   │   └── ThankyouPanel.jsx
│   ├── data/                     # Centralized content & configuration
│   │   ├── experience.js         # Experience timeline & achievements
│   │   ├── navigation.js         # Site info, navbar links, social links
│   │   ├── profile.js            # Hero & About section content
│   │   ├── projects.js           # Project showcase entries
│   │   └── skills.js             # Categorized skills & icons
│   ├── layout/                   # Persistent page chrome
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── sections/                 # Main page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Works.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── utils/                    # Shared UI helpers
│   │   └── scrollToSection.js    # Eased Framer Motion anchor scrolling
│   ├── App.jsx                   # Main page composition
│   ├── index.css                 # Tailwind import & theme variables
│   └── main.jsx                  # React entry point
├── .env.example                  # Environment variable template
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your [EmailJS](https://www.emailjs.com/) credentials so the contact form can send emails:

```bash
cp .env.example .env
```

Required variables in `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run Locally

```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Customizing Content

Because content is separated from UI components, you can update most of the site simply by editing files in `src/data/`:

- **Profile, bio, education, interests**: `src/data/profile.js`
- **Navbar links, contact info, social links, resume path**: `src/data/navigation.js`
- **Projects**: `src/data/projects.js` (place images inside `public/projects/`)
- **Skills & tech stack**: `src/data/skills.js`
- **Theme colors & fonts**: `src/index.css`

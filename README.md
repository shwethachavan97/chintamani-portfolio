# Chintamani Chavan — AI & ML Engineering Portfolio

A modern, dark-themed, responsive personal portfolio built with React, Tailwind CSS, Motion, and TypeScript for **Chintamani Chavan**, a 3rd Semester **B.Tech in Artificial Intelligence and Machine Learning** student at **REVA University**.

## Features

- **Split-Screen Hero Section**: Introduces Chintamani Chavan with quick navigation to projects, a downloadable resume template, and GitHub/LinkedIn action links.
- **About & Education**: Highlights academic background at REVA University alongside clear placeholders for optional personal milestones.
- **Interactive Skills Matrix**: Filterable technical skills (`C Programming`, `Python`, `Java`, `Data Structures`, `DBMS and MySQL`, `HTML, CSS and JavaScript`, `Web Development`) with smooth scroll-triggered animated indicator bars.
- **Project Showcase & Case Study Modal**: Domain-filterable cards for **AgritrustAI**, **GrowMate**, and **Vanarakshak** with detailed overview modals.
- **Resume Section**: Structured resume preview with one-click HTML/print-to-PDF template download and clipboard summary copy.
- **Contact Section**: Email placeholder link, social links, and an interactive message draft composer.
- **Fully Responsive Navigation**: Desktop navigation bar with active scroll tracking and an accessible mobile hamburger drawer.

## Customizing Placeholders

All missing personal details are intentionally marked as placeholders rather than fabricated. Update `/src/data/portfolioData.ts` to fill in your own links and details:

- `PROFILE.placeholders.email` & `emailHref` — Add your email address
- `PROFILE.placeholders.githubUrlPlaceholder` — Add your GitHub profile URL
- `PROFILE.placeholders.linkedinUrlPlaceholder` — Add your LinkedIn profile URL
- `PROFILE.placeholders.graduationYear` & `cgpa` — Add expected graduation year and academic score
- `PROJECTS[].repoPlaceholder` & `demoPlaceholder` — Add GitHub repository and live deployment URLs
- `RESUME_PLACEHOLDERS` — Add your career objective, certifications, and academic achievements

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── README.md
└── src
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/images/
    ├── components/
    │   ├── AboutEducationSection.tsx
    │   ├── ContactSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── Navbar.tsx
    │   ├── ProjectModal.tsx
    │   ├── ProjectsSection.tsx
    │   ├── ResumeSection.tsx
    │   └── SkillsSection.tsx
    └── data/
        └── portfolioData.ts
```

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

3. **Type-check and build for production**

   ```bash
   npm run lint
   npm run build
   ```

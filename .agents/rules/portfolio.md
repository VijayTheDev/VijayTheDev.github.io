# Portfolio Website Engineering & Design Rules

## Stack & Architecture
- Use Astro (latest stable) + Tailwind CSS + TypeScript, configured for static output (`dist/`).
- Store ALL personal info, experience, projects, skills, education, and certifications in a single typed file: `src/data/portfolio.ts`. Components must read from this data file so future edits never require touching layout code.
- Zero paid APIs, zero backend dependencies, zero unnecessary heavy JS libraries.

## Visual & Design Standards
- Aesthetic: Modern, elegant, high-craft editorial minimalism. Generous whitespace, sharp typographic hierarchy, hairline borders, and restrained micro-interactions.
- Support both Light Mode and Dark Mode with a persistent theme toggle (respecting system preference on first load without a flash of wrong theme).
- Typography: Plus Jakarta Sans (headings), Inter (body), JetBrains Mono (dates/tech badges) loaded cleanly with swap display.
- Responsive across 375px (mobile), 768px (tablet), and 1440px (desktop). Respect `prefers-reduced-motion`.

## Privacy & Content Guardrails
- NEVER include a phone number, physical street address, date of birth, gender, marital status, nationality, father's name, or personal disability notes anywhere in the code, metadata, or UI.
- NEVER include the expired Oracle Cloud Infrastructure 2024 Generative AI certification.
- NEVER include a Live Demo link for SentiMate.
- NEVER fabricate features or metrics for GitHub repositories—always read the actual repository README before writing descriptions.

## Quality & Accessibility
- Semantic HTML5 (`header`, `main`, `section`, `article`, `footer`), single `<h1>`, keyboard-accessible focus rings, WCAG AA contrast in both themes, and complete SEO + Open Graph meta tags.
- Provide a clean Resume Download button pointing to `/resume/VijayKumar_S_Resume.pdf` with `download` attribute.

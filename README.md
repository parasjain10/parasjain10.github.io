# Paras Jain — Portfolio

A modern, single-page portfolio for **Paras Jain**, Software Engineer III @ EY GDS — built with the same stack he ships every day.

- **Vite + React 19 + TypeScript** for a fast, type-safe SPA
- **Tailwind CSS v3** for the design system
- **Framer Motion** for fluid section/entrance animations
- **Lucide React** + custom brand icon components for crisp iconography
- **Google Fonts** — Inter, Space Grotesk, JetBrains Mono

## Sections

1. **Hero** — name, role, tagline, photo, primary CTAs and a key-stats strip
2. **About** — what I focus on (frontend, scale, mobile, quality) + education card
3. **Experience** — timeline of EY GDS & Daffodil Software with highlights and tech chips
4. **Projects** — One Desk, Agriculture Marketplace, Float Management System, Pharmacy Management System
5. **Skills** — grouped toolbox + animated marquee
6. **Awards** — EY Extraordinary You (×2), Cummins Scholarship, Attendance + certifications + volunteering
7. **Contact** — email, phone, LinkedIn, GitHub
8. **Footer**

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally
```

## Project structure

```
src/
  App.tsx                  # composes the page
  main.tsx                 # React root
  index.css                # Tailwind layers + base styles + utilities
  data/
    portfolio.ts           # ALL content (profile, projects, experience…)
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    Experience.tsx
    Projects.tsx
    Skills.tsx
    Awards.tsx
    Contact.tsx
    Footer.tsx
    Section.tsx            # reusable section header
    BrandIcons.tsx         # GitHub / LinkedIn SVGs

public/
  profile.png              # hero photo
  Paras_Jain_Resume_2026.pdf  # downloadable resume
```

## Customizing

All copy, links and content live in [`src/data/portfolio.ts`](./src/data/portfolio.ts). Update:

- `profile.email`, `profile.phone`, `profile.github`, `profile.linkedin`
- `experiences`, `projects`, `skillGroups`, `awards`, `certifications`
- Hero photo → replace `public/profile.png`
- Resume PDF → replace `public/Paras_Jain_Resume_2026.pdf`

The visual theme (colors, shadows, animations) is centralized in `tailwind.config.js` and the `@layer components` block of `src/index.css`.

## Deploying

The build output is a static `dist/` folder — drop it onto any static host:

- **Vercel**: `vercel` (auto-detects Vite)
- **Netlify**: build command `npm run build`, publish directory `dist`
- **GitHub Pages**: `npm run build` and push `dist/` to the `gh-pages` branch
- **Cloudflare Pages**: build command `npm run build`, output `dist`

## License

Personal portfolio — content © Paras Jain. Code structure free to reuse.

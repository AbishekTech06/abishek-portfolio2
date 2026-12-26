# Abishek K. — Developer Portfolio

React 19 · Vite 6 · TypeScript · Tailwind CSS v4 · Framer Motion 12 · Lucide React

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript check across all root .ts/.tsx files
npm run build      # production build into dist/
npm run preview
```

Requires Node 18.18+ (Node 20 or 22 recommended).

## Project Structure

This project uses a flat root layout configured in `index.html`, `vite.config.ts`, and `tsconfig.json`:

- `portfolio.ts` — Single source of truth for profile info, skills, projects, internships, education, and certifications.
- `App.tsx`, `main.tsx`, `index.css` — Application shell, lazy-loaded sections, Pink + Black theme tokens, and error boundary.
- `Navbar.tsx`, `Hero.tsx`, `ProfilePhoto.tsx`, `About.tsx`, `Skills.tsx`, `Projects.tsx`, `Internships.tsx`, `Education.tsx`, `Certifications.tsx`, `Contact.tsx`, `Footer.tsx` — Portfolio UI sections.
- `Background.tsx`, `GlassCard.tsx`, `LoadingScreen.tsx`, `NotFound.tsx`, `ResumeButton.tsx` — Visual effects, 404 route, and resume availability check.
- `useTheme.ts`, `useActiveSection.ts`, `useTypewriter.ts`, `useMediaQuery.ts` — Custom hooks.

## Add your resume (enables "Download Resume")

Place your PDF at `Abishek_K_Resume.pdf` in the project root (or serve it at `/Abishek_K_Resume.pdf`). Until the file exists, `ResumeButton.tsx` gracefully falls back to a pre-filled "Request Resume" email link. To use a different name, edit `resumePath` and `resumeFileName` in `portfolio.ts`.

## Edit content

Everything (bio, skills, projects, internships, education, certifications, links) lives in `portfolio.ts`. Replace the portrait by overwriting `profile-900.webp` (900×900) and `profile-450.webp` (450×450).

## Deploy to Vercel

1. Push the repository to GitHub or deploy via Vercel CLI (`vercel --prod`).
2. Keep `vercel.json` settings: Build Command `npm run build`, Output Directory `dist`.
3. In `index.html`, replace `https://YOUR-DOMAIN/` in `<link rel="canonical">` and `og:url` with your confirmed production domain, and set `og:image` / `twitter:image` to absolute URLs.

## Notes

- The contact form validates Name, Email, Subject, and Message, then opens the visitor's email app via `mailto:` (no backend required).
- Theme (`dark` / `light`) is persisted in `localStorage`. Animations respect `prefers-reduced-motion`.

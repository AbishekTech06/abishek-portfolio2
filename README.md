# Abishek K — Portfolio

React · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # optional TypeScript check
npm run build      # production build into dist/
npm run preview
```

Requires Node 18.18+ (Node 20 or 22 recommended).

## Add your resume (enables "Download Resume")

Copy your PDF to `public/Abishek_K_Resume.pdf` (exact name). Until the file exists, the button opens a pre-filled
"Resume request" email instead, so it never leads to a broken link. To use a different name, edit `resumePath`
and `resumeFileName` in `src/data/portfolio.ts`.

## Edit content

Everything (bio, skills, projects, internships, education, certifications, links) lives in
`src/data/portfolio.ts`. Sections read from it, so no component edits are needed for text changes.

Replace the photo by overwriting `public/profile-900.webp` (900×900) and `public/profile-450.webp` (450×450).

## Deploy to Vercel

**Option A: Git (recommended)**
1. Create a GitHub repo and push this folder (`git init && git add . && git commit -m "Portfolio" && git remote add origin <url> && git push -u origin main`).
2. Go to vercel.com → **Add New… → Project** → import the repo.
3. Vercel detects Vite. Keep: Build Command `npm run build`, Output Directory `dist`. Click **Deploy**.
4. Every push to `main` redeploys automatically.

**Option B: CLI**
```bash
npm i -g vercel
vercel          # preview deploy (first run asks you to log in and link the project)
vercel --prod   # production deploy
```

After deploying, optional polish:
- In `index.html`, change `og:image` to the absolute URL, e.g. `https://YOUR-DOMAIN/profile-900.webp`, and add
  `<link rel="canonical" href="https://YOUR-DOMAIN/" />` so link previews on LinkedIn/WhatsApp work.
- Add a custom domain under Project → Settings → Domains.

## Notes

- The contact form validates input and then opens the visitor's email app with the message pre-filled (no backend
  or third-party service needed). To receive messages without the email app, connect a form service such as
  Formspree or EmailJS in `src/sections/Contact.tsx` (`onSubmit`).
- Theme (dark/light) is remembered in `localStorage`. Animations respect `prefers-reduced-motion`.

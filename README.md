# resume-website

Personal resume site for Sonal Sabu Thattil. Built with React, Vite, Tailwind CSS v4 and Framer Motion.

Live: https://pk240601.github.io/resume-website/

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/resume-website/
npm run build      # production build in dist/
npm run preview    # serve the build
```

## Edit content

All text (summary, experience, projects, skills, certifications, contact) lives in `src/data.js`.
Sections are in `src/components/`, theme colours in `src/index.css`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

# Progress — Portfolio build

Updated: 2026-12-15.

## Status: site complete, pending user inputs

Everything from the build checklist is done:

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 app at repo root.
- Design system: tokens in `src/lib/tokens.ts`, theme CSS variables, light/dark mode.
- Data files: `src/data/profile.ts`, `projects.ts`, `research.ts`, `social.ts`, `quotes.ts`.
- Sections: Hero (+ WebGL signature field with static fallback), Selected Work,
  Research, About, Contact. Header/nav, footer, theme toggle, reduce-motion toggle
  (now visible in the header on all breakpoints).
- Case studies at `/work/[slug]` for all 3 projects.
- Metadata, OG image, favicon, sitemap, robots.
- Boot intro (`src/components/intro/BootSequence.tsx`): random quote → Welcome →
  dissolve reveal on a solid black backdrop on every full page load. Verified in
  a browser: centered typography with no extra UI chrome, quote 0–3.0s,
  welcome 3.2–4.7s, dissolved & unmounted by ~5.5s.
  - Shuffle bag in localStorage (`shuvronil:quote-bag:v1`): no quote repeats
    until all 50 have been shown. Verified across consecutive reloads.
  - Skippable (click or Esc), locks scroll, `inert` on page content,
    9s failsafe, hidden for reduced-motion users and no-JS.
- No horizontal overflow on any route at 320 / 390 / 768 / 1024 / 1280 / 1440.
- `npm run lint` and `npm run build` both pass.

## Waiting on the user

- `public/resume.pdf` does not exist yet; the résumé link points to it.
- Portrait: currently the old-site photo (`public/portrait.jpg`).
  Keep, replace, or remove?
- Production domain for `NEXT_PUBLIC_SITE_URL` (canonical/OG/sitemap).
  Default is `https://shuvronil.vercel.app`.

## Environment notes

- npm is not on PATH: run via
  `"/mnt/c/Program Files/nodejs/node.exe" "C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js"`
- Lint OOMs with default heap; prefix with `--max-old-space-size=4096`.
- From WSL, reach Windows services via the host IP (e.g. `http://172.20.56.100:3000`),
  not localhost.
- Headless Chrome screenshots: fresh `--user-data-dir`, explicit
  `--remote-debugging-port`, drive via Windows node.exe + CDP.

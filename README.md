# Rajvardhan Pilankar — Portfolio

Single-page portfolio built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, and Motion. Content lives in typed source files (`src/data/site.ts`); the site is statically rendered and needs no environment variables.

## Local development

Requires Node.js 22.x and npm. Next.js 16 requires at least Node.js 20.9.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run check      # lint + typecheck + build
```

CI runs these checks on every push to `main` and every pull request via `.github/workflows/ci.yml`, then starts the production build locally and runs `check:deploy` against it.

### Post-deploy check

`scripts/check-deploy.mjs` verifies a running deployment:

- `/` returns `200` with the expected sections and content
- security headers from `next.config.ts` are present and `X-Powered-By` is hidden
- `/rajvardhan.jpg`, `/Rajvardhan_Pilankar_Resume.pdf`, and `/icon.svg` return `200` with the right content types
- an unknown route returns `404` with the custom 404 page
- the Vercel Web Analytics script endpoint is reachable

Run it against any deployment URL:

```bash
npm run check:deploy -- https://your-deployment.example.com

# or set DEPLOY_URL (PowerShell)
$env:DEPLOY_URL = "https://your-deployment.example.com"; npm run check:deploy
```

After enabling Web Analytics on Vercel, require the analytics endpoint to pass as well:

```bash
npm run check:deploy -- https://your-deployment.example.com --require-analytics
```

The analytics check is a warning by default because `/_vercel/insights/script.js` only exists on Vercel once Web Analytics is enabled for the project.

## Deploy to Vercel

The repository is ready for Vercel:

- `vercel.json` sets the framework to Next.js, installs with `npm ci`, and builds with `npm run build`
- `package.json` pins `engines.node` to `22.x`
- `.vercelignore` keeps the `legacy/` archive and repository docs out of uploads
- security headers and `poweredByHeader: false` are applied from `next.config.ts`
- `@vercel/analytics` is wired into `src/app/layout.tsx` using `<Analytics />` from `@vercel/analytics/next`

### Dashboard import

1. Push this repository to GitHub (`main` is the production branch).
2. In the Vercel dashboard, choose **Add New → Project** and import the repository.
3. Keep the detected settings: framework **Next.js**, root directory `.`, install command `npm ci`, build command `npm run build`, Node.js **22.x**. No environment variables are required.
4. Deploy. Pushes to `main` create production deployments; pull requests and other branches get preview deployments.
5. In the Vercel project, open the **Analytics** settings and enable **Web Analytics**. Redeploy if Vercel asks you to.
6. Optionally add a custom domain under **Settings → Domains**. No code changes are needed.
7. Run the post-deploy check against the production URL, adding `--require-analytics` once Web Analytics is enabled.

### CLI deploy (optional)

```bash
npm install --global vercel
vercel login
vercel link
vercel --prod
```

Web Analytics is cookieless and first-party; no analytics environment variables are needed. Data starts appearing in the Vercel dashboard after the project is deployed with Web Analytics enabled.

## Project layout

- `src/app/` — layout, page, global styles, custom 404, metadata
- `src/components/` — sections, command palette, boot sequence, inspect mode, 404 terminal
- `src/data/site.ts` — profile, experience, projects, education, certifications, leadership
- `public/` — portrait and résumé PDF
- `scripts/check-deploy.mjs` — post-deploy smoke test
- `next.config.ts` — security headers and `@tailwindcss/turbopack` loader
- `legacy/` — archived pre-redesign static site (not deployed)

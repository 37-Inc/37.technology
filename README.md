# Thirty Seven, Inc. portfolio

The marketing site for [Thirty Seven, Inc.](https://37.technology) — a problem-first landing page per app, plus the company homepage — built with the Next.js App Router, TypeScript, and Tailwind CSS. Public pages are statically generated; the inquiry form uses one server route for protected email delivery.

## Stack
- Next.js 16 (App Router, SSG plus one server route)
- Node.js 24 LTS (the exact CI version is recorded in `.nvmrc`)
- TypeScript with strict mode
- Tailwind CSS 4 with CSS variables for the warm neutral theme
- `next/font` for Inter (UI) and Fraunces (display)
- Open Graph images using bundled fonts (`/api/og`)
- Google Analytics 4 and PostHog through one typed event dispatcher
- Resend delivery and Cloudflare Turnstile protection for project inquiries

## Local development
```bash
nvm use
npm ci
npm run dev
```
Visit `http://localhost:3000` to preview the site.

### Quality checks
```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
npm run build:cloudflare
npm audit
```
The Vitest suite exercises the inquiry validation and delivery boundary. Lint fails on warnings as well as errors. `npm run build` checks the Next.js routes; `npm run build:cloudflare` also checks the deployed static export. CI runs an audit of the complete dependency tree.

ESLint stays on its newest 9.x release while Next's React/import/accessibility
plugins exclude ESLint 10. This currently produces an upstream npm deprecation
notice for ESLint 9; lint itself must still pass without warnings. TypeScript
stays on its newest supported 6.0.x release while
`typescript-eslint` requires TypeScript below 6.1. Do not bypass those peer
constraints with `--force` or `--legacy-peer-deps`.

Dependency install scripts are explicitly reviewed in `package.json`:
native build helpers are approved at exact versions, and the optional `core-js`
donation message is denied. Review new or changed scripts before updating those
approvals; do not blanket-approve future versions.

## Editing the portfolio
Each project lives in its own file under [`data/projects/`](data/projects/) (e.g. `data/projects/reshoot.ts`), aggregated by `data/projects/index.ts`. The schema is defined in [`data/projects/types.ts`](data/projects/types.ts) and drives both the homepage grid and the landing page template at `app/[slug]/page.tsx` — no layout edits required to add or change a project.

Each project defines:
- identity: `slug`, `name`, `category`, `oneLiner`, `description`, `tags`, `featured`
- SEO content: `problem`, `solution`, `features`, `useCases`, `comparison`, `faqs`, `keywords`, `seo`, `applicationCategory`, `cta`
- structured-data inputs: `offer` (machine-readable price), `operatingSystem`
- visuals: `hero` icon, `screenshots` (WebP with intrinsic `width`/`height`), and a per-project `theme` (accent colors sampled from the app icon)

Copy rules: every claim must be verifiable from the App Store listing, the official product site, or first-hand knowledge. No invented stats, ratings, or user counts.

Assets live in [`public/assets/projects`](public/assets/projects) — icons at ≤192px, screenshots resized to ≤960px tall and encoded as WebP before committing.

## SEO & sharing
- See [Fax It Android launch checks](docs/faxit-android-launch/README.md) for the public Play listing, companion site, invitation fallback and policy review.
- Site-wide metadata lives in [`app/layout.tsx`](app/layout.tsx); `data/site.ts` holds the site config
- Per-project `generateMetadata` sets absolute titles (bypassing the layout template), descriptions, keywords, and canonicals
- Landing pages emit SoftwareApplication/WebApplication, BreadcrumbList, and FAQPage JSON-LD (`components/landing/structured-data.ts`); the homepage emits Organization/WebSite
- `/api/og?slug=<project>` creates branded OG/Twitter cards
- `app/sitemap.ts` and `app/robots.ts` keep search engines informed automatically
- `public/.well-known/assetlinks.json` pairs Fax It production with `/faxit/invite` and `/faxit/dropbox`, and staging with `/faxit/stage-invite` and `/faxit/stage-dropbox`. Use each package’s Digital Asset Links SHA-256 from Play App Signing. Keep the corresponding Android manifest paths exact for devices that ignore dynamic rules. Production invitations on `thefaxitapp.com` use the same production certificate.
- Register the exact Dropbox returns `https://37.technology/faxit/dropbox` and `https://37.technology/faxit/stage-dropbox` in the Fax It Dropbox app. Android exchanges the code. The Worker provides a plain-text fallback without redirects or site scripts. Keep callback query strings out of support reports and analytics.
- `37.technology` is the primary domain; `www` 308-redirects to it in Cloudflare, matching all canonical URLs

## Legal pages
One consolidated privacy policy (`/legal/privacy`) and terms of service (`/legal/terms`) cover the website and every app — these are the canonical URLs for store listings and new links. Keep permanent redirects from the old app-specific URLs (`/legal/privacy/faxit`, `/legal/terms/faxit`) for installed apps, bookmarks, and external links, even after store metadata is migrated. `next.config.ts` handles local Next.js routing; `worker/cloudflare.ts` handles the production aliases, including trailing slashes and query strings.

## Analytics
Google Analytics 4 is enabled in production via `siteConfig.gaMeasurementId` in [`data/site.ts`](data/site.ts) (currently the `37.technology` web stream in the Thirty Seven, Inc. GA account). PostHog is enabled only when `NEXT_PUBLIC_POSTHOG_KEY` is configured. [`lib/analytics.ts`](lib/analytics.ts) is the shared event contract; never send inquiry contents or other personal data through it. Search Console is verified via the GA tag; `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` remains available for meta-tag verification.

## Contact delivery
The embedded form posts to `app/api/contact/route.ts`, which validates, abuse-checks, and delivers the inquiry through Resend. Provider keys are server-only. See [`docs/contact-form.md`](docs/contact-form.md) and [`.env.example`](.env.example) for configuration and local mock-mode review.

## Deployment
Cloudflare Workers serves production. Pull requests run the full checks without
deploying; merges to `main` deploy production through GitHub Actions. The separate
stable preview, scheduled-news deployments, contact secrets, and rollback process
are documented in [`docs/cloudflare-hosting.md`](docs/cloudflare-hosting.md).
Vercel is retired for this site. Images are served as committed static assets;
using `next/image` with `unoptimized` does not add a paid image service.

## Task tracking
Follow-up work is tracked in the owner's roadmap, not in this repo. The `.beads/` workspace is local-only and gitignored — do not commit it.

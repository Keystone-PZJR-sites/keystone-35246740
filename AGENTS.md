# keystone-marketing-site

- This repo follows [the Keystone way](https://github.com/Keystone-PZJR/keystone-planning/blob/main/THE_KEYSTONE_WAY.md). Fetch latest and ensure compliance before any push.

Keystone's marketing site, www.keystone.app: the homepage and the legal pages. Its composers send a visitor's prompt to Ask Keystone in the console. Next.js on Cloudflare Workers through OpenNext; the repo is Keystone's own customer site (`Keystone-PZJR-sites/keystone-35246740`), so Ask Keystone's website tools can edit it.

## Where things are

- `site/home/`: the homepage, a section to a `.tsx` and its `.css`. `home.css` imports the sheets in cascade order: a later sheet outranks an earlier one at the same weight. `content.ts` holds the words, the prompts and the plans.
- `site/work/`: Our work (`/our-work`) and the case studies (`/case-studies/<slug>`), linked from nowhere on the site, not even the sitemap: a page is reached by its address alone (or `/gallery`, which opens the gallery). Each page's metadata says noindex; `robots.txt` must not disallow them, or crawlers never read it. `content.ts` holds the gallery, the studies and their words; `shell.tsx` is the nav and the foot both pages share; `work.css` places the parts.
- `site/legal/`: Terms and Privacy are sor's markdown for Keystone's own business (`getCompanyInformation`), filled by `fill.ts`, which throws on a token it has no value for. Accessibility is in `documents.ts`.
- `site/console.ts`: the only reader of `NEXT_PUBLIC_CONSOLE_URL`. `launch` opens the console's `/guest` with the prompt and the visitor (`analytics.carry`); the console's `/handoff.js`, once loaded, draws the move across.
- `site/analytics.ts` and `site/consent/`: Keystone's product analytics (`@keystonepzjr/web-product-analytics`, the console's PostHog project), held to the consent bar's choice and sent through `/ingest` (`next.config.ts`).
- `proxy.ts` is Next's middleware: the consent regime cookie and the Search Console verification file. `app/layout.tsx` places `KeystoneServices` (its customer-site PostHog off) and `CookieConsentModal`.

## Rules

- Looks come from `@keystonepzjr/marketing-design-system`. A part or a `@keystone-sites/*` widget that should look different changes in its package, with its catalog demo, and the site takes the new version; never restyle one from here. `site/styles.css` takes the system's stylesheet, and Tailwind only for the consent bar's own classes.
- `.github/workflows/`, `wrangler.jsonc` and `open-next.config.ts` are Keystone's platform files (website-generator's `mod-job/assets/website-rules.json`): a website session's change to them is refused.
- `.env.local` holds this machine's keys: never read it. `.env.example` lists every variable.

## Working

- Locally: the console (`keystone-console`) with sor and its services, a `.env` from `.env.example` with `NEXT_PUBLIC_CONSOLE_URL` at the console's dev server, then `pnpm dev` on <http://localhost:3340>. The build fails without its variables, except the analytics ones.
- There are no tests. CI on a pull request runs `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm format:check` and `pnpm build`.
- `main` deploys to Workers (`deploy.yml`); a `website-mod-*` branch uploads a preview version (`preview.yml`). `pnpm preview` runs the OpenNext build under `wrangler dev`.
- Commits are Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

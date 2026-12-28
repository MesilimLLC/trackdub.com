<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Linear (agents)

Track work in Linear workspace [mesalimllc](https://linear.app/mesalimllc) under project **Marketing Site** (label `repo:web`). Agents must search/create/update Linear issues autonomously as progress is made. Link Figma Design System and Notion Specs on visual work. See public-core `docs/operations/linear-workflow.md` when available.

## Cursor Cloud specific instructions

TanStack Start / Vite / Bun / Cloudflare. Local: `bun install`, then `bun run dev` or `bun run build`.

- Install with Bun (lockfile is `bun.lock`), not npm.
- Secrets often needed for full local/cloud runs: `WEB_BOT_AUTH_PRIVATE_JWK` (`.dev.vars`), plus `TURNSTILE_SECRET`, `SITE_KEY`, `RESEND_API_KEY` (`.env`). Put these in Cursor Secrets for cloud agents; do not commit values.
- Deploy path: `company/` (`deploy:company`, `deploy:company:preview`), `sites-proxy/` (`deploy:sites-proxy`), and `docs-proxy/` (`deploy:docs-proxy`) use `cf` (`cloudflare.config.ts` + `@cloudflare/vite-plugin`); the root Nitro site (`trackdub-website`) deploys via `bun run deploy` (`bun run build && wrangler deploy --config .output/server/wrangler.json`) with `wrangler secret put` for secrets (`cf workers secrets update` only takes the value as a CLI flag) and `cf` for account/DNS commands. Prefer verifying with `bun run build` in agents unless deploy is explicitly requested.
- `docs-proxy/` handles `trackdub.com/docs` and `/docs/*` (curated markdown for qualifying GET requests, otherwise a 301 to `docs.trackdub.com`) and reverse-proxies `docs.trackdub.com/*` to the Docs7 origin (`https://mesilimllc-trackdub.docs7.io`) with the Docs7 Host header; all other paths stay on the root site. Proxied HTML is served `no-store`, request/response headers are allowlisted (no cookies or security headers cross the proxy), absolute Docs7 redirects are rewritten back to `docs.trackdub.com`, and `Accept: text/markdown` on `/docs` keeps the curated markdown response. Tests: `bun run test:docs-proxy`; build: `bun run build:docs-proxy`.

## Website reliability

- Use Design System Studio from `src/design-system/design-system-studio-95f532` for new UI and tokens; import its source theme after Tailwind in `src/styles.css`, with only token-referencing compatibility aliases, so library updates stay authoritative. Preserve the separately approved editorial website wordmark and transparent favicon unless the user requests a branding change.

- Keep boot monitoring as an inline, dependency-free head script with bounded offline delivery directly to an insert-only Cloud table; it must run when the application bundle fails, collect no visitor identifiers or free-text errors, and never block rendering.
- Reliability event rows and daily aggregates have no public read policy; review trends through the project's Backend, not a public dashboard.
- Keep server-rendered content readable without JavaScript, delay the splash on fast loads, and load waitlist verification near its viewport; optional work must not block the first screen.
- Serve the desktop screenshot as lossless WebP with lazy loading and fixed dimensions; preserve inspectable UI detail while reducing transfer size.
- Keep homepage demos in independent lazy chunks with complete SSR HTML; defer browser hydration until near the viewport or explicit interaction so optional simulations do not block initial loading. Reveal observers must register dynamically mounted sections so client-side navigation cannot leave lazy demos invisible.
- Apply offscreen rendering containment only to dimensioned visuals, not chapter roots, so the scroll rail retains accurate geometry.

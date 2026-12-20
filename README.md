# JamesHenderson.systems-V2

Personal portfolio and technical dossier for James Henderson

## Architecture

Single unified Next.js 16 (App Router) application deployed to Cloudflare Workers via OpenNext, with backend logic isolated inside `src/server/` and exposed through same-origin `/api/*` Route Handlers.

- **Locales:** English (`/`) and German (`/de`) via `next-intl`
- **Data:** Neon Serverless PostgreSQL with Drizzle ORM; Upstash Redis for sliding-window rate limits
- **Security:** Self-hosted ALTCHA proof-of-work, `/24` IPv4 & `/48` IPv6 peppered SHA-256 hashing, single-layer nonce CSP in `src/proxy.ts`, `__Host-` HMAC-SHA256 admin session cookies
- **Quality:** Biome 2, Oxlint, Knip, Secretlint, Vitest, Playwright, and GitHub Actions CI

See `docs/ARCHITECTURE.md` for routes, core decisions, environment matrix, and asset inventory.

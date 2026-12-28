# Architecture & Project Notes

## 1. Overview

Single unified Next.js 16 App Router application (`src/app/`) backed by framework-agnostic server modules (`src/server/`) and deployed as one Cloudflare Worker via OpenNext (`wrangler.jsonc`). Moving to Docker/Node (`output: "standalone"`) or Vercel requires swapping only the deployment adapter.

## 2. Routes & API Endpoints

- **Public pages (EN `/` and DE `/de`):** `/`, `/work`, `/work/[slug]` (`axiom-auth`, `sonderix-core`, `ai-commit`, `james-systems`), `/process`, `/notes`, `/notes/[slug]`, `/about`, `/contact`, `/privacy`, `/imprint`
- **Legacy redirect:** `/work/james-systems-v2` → `/work/james-systems` (308 permanent)
- **Admin pages (`noindex, nofollow`):** `/admin`, `/admin/leads`, `/admin/notes`
- **Same-origin API (`src/app/api/`):** `GET /api/health`, `GET /api/altcha`, `POST /api/contact`, `GET|POST|DELETE /api/admin/auth`, `GET|PATCH|DELETE /api/admin/leads`, `GET|POST|PUT|DELETE /api/admin/notes`, `POST /api/vitals`

## 3. Core Technical Decisions

1. **Single App & Runtime Coupling:** One Next.js 16 app runs both UI and `/api/*` Route Handlers in one Worker. Server modules under `src/server/` rely on `node:crypto` (HMAC-SHA256, `timingSafeEqual`, `randomInt`), which depends on `"compatibility_flags": ["nodejs_compat"]` in `wrangler.jsonc`.
2. **Admin Auth & Secret Separation:** Login verifies `ADMIN_PASSKEY` against an isolated `ADMIN_SESSION_SECRET` using `HMAC-SHA256(ADMIN_SESSION_SECRET, passkey)` and fixed-length `crypto.timingSafeEqual` comparisons. Sessions use `__Host-operator_session` (`HttpOnly`, `SameSite=Strict`, `Path=/`, `Secure`, 24h TTL) with fail-closed Upstash Redis rate limiting.
3. **Single CSP Layer:** `src/proxy.ts` emits per-request nonce `Content-Security-Policy`, `X-Frame-Options: DENY`, `next-intl` routing, and preview/staging `X-Robots-Tag: noindex, nofollow`. `next.config.ts` emits static headers only (`HSTS`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
4. **Contact Spam, Replay & 90-Day Retention Flow:** Client Zod validation + hidden honeypot + lazy self-hosted ALTCHA PoW (`crypto.randomInt`, `ALTCHA_HMAC_KEY`) + single-use atomic Redis burn (`SET altcha:used:<challenge> 1 EX 900 NX`), followed by `/24` IPv4 & `/48` IPv6 truncation + `IP_HASH_PEPPER` SHA-256, fail-closed Upstash Redis sliding-window limiting, Neon Postgres insert, `ctx.waitUntil()` Telegram notification, and automatic cleanup of rows past `expires_at` on inquiry writes, readiness checks, and admin reads.
5. **Visual System & Diagrams:** Tailwind v4 `@theme` light drafting paper (`#F5F7FA`) and dark cyanotype blueprint (`#0B1220`) tokens, CSS 28px dot matrix (`.bg-drafting-dots`), self-hosted WOFF2 variable fonts (Inter, JetBrains Mono, lazy Newsreader on `/notes/[slug]`), and inline `<svg>` schematics.
6. **Testing & Error Contract:** Vitest runs 12 unit suites plus real-PostgreSQL integration tests for `src/server/db`; Playwright + `@axe-core/playwright` verifies 360/390/768/1024/1440px layouts and WCAG 2.2 AA compliance. Unhandled server errors return RFC 9457 Problem Details (`HTTP 500`) with redacted production details.

## 4. Environment Matrix

| Environment | Purpose | Database & Redis | Deploy Trigger | Access | Secrets Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Local | Development & unit tests | Local/dev branch + dev Redis | Manual | Developer | `.env.local` (gitignored) |
| Preview / PR | Per-PR review (`noindex`) | Isolated seeded branch | Every PR | Developer | Cloudflare preview secrets |
| Staging | UAT & QA (`noindex`) | Sanitized staging branch + test Telegram chat | Push to `main` | Developer | Cloudflare staging secrets |
| Production | Live public site | Production Neon + Upstash | Manual / tag `v*` | Public (admin gated) | Cloudflare prod secrets (2FA) |

## 5. Featured Projects & Assets

- **Featured repos:** `axiom-auth` (54 suites / 149 specs), `Sonderix-backend` (32 suites / 187 specs), `ai-commit-generator` (9 suites / 29 specs), `JamesHenderson.systems` V1 (7 suites / 28 specs + 5 E2E) & V2 (12 unit suites / 52 specs + 1 DB integration + 24 E2E)
- **Core stack:** Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.3`, Drizzle ORM `0.45.4`, Zod `4.6.7`, `@opennextjs/cloudflare` `1.21.2`
- **Portrait:** `public/images/james.webp` (Hero 4:5 mat frame and `/about`)
- **Plates (`public/images/plates/`, WebP):** `axiom-auth-model`, `sonderix-core-model`, `ai-commit-cli-model`, `james-systems-monorepo-model`, `james-systems-v2-model`, `process-drafting-compass`, `notes-archival-binder`, `contact-correspondence-seal`, `security-shield-prism`, `empty-state-blueprint`

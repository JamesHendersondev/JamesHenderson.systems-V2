# Architecture & Project Notes

## 1. Overview

Single unified Next.js 16 App Router application (`src/app/`) backed by framework-agnostic server modules (`src/server/`) and deployed as one Cloudflare Worker via OpenNext (`wrangler.jsonc`). Moving to Docker/Node (`output: "standalone"`) or Vercel requires swapping only the deployment adapter.

## 2. Routes & API Endpoints

- **Public pages (EN `/` and DE `/de`):** `/`, `/work`, `/work/[slug]` (`axiom-auth`, `sonderix-core`, `ai-commit`, `james-systems`), `/process`, `/notes`, `/notes/[slug]`, `/about`, `/contact`, `/privacy`, `/imprint`
- **Admin pages (`noindex, nofollow`):** `/admin`, `/admin/leads`
- **Same-origin API (`src/app/api/`):** `GET /api/health`, `GET /api/altcha`, `POST /api/contact`, `GET|POST|DELETE /api/admin/auth`, `GET /api/admin/leads`, `POST /api/vitals`

## 3. Core Technical Decisions

1. **Single App & Runtime Coupling:** One Next.js 16 app runs both UI and `/api/*` Route Handlers in one Worker. Server modules under `src/server/` rely on `node:crypto` (HMAC-SHA256, `timingSafeEqual`), which depends on `"compatibility_flags": ["nodejs_compat"]` in `wrangler.jsonc` (added in Phase 4 Step 1).
2. **Admin Auth & Secret Separation:** Login verifies `ADMIN_PASSKEY` against an isolated `ADMIN_SESSION_SECRET` using `HMAC-SHA256(ADMIN_SESSION_SECRET, passkey)` and fixed-length `crypto.timingSafeEqual` comparisons. Sessions use `__Host-operator_session` (`HttpOnly`, `SameSite=Strict`, `Path=/`, `Secure` in prod, 24h TTL) with Upstash Redis rate limiting.
3. **Single CSP Layer:** `src/proxy.ts` emits per-request nonce `Content-Security-Policy`, `X-Frame-Options: DENY`, `next-intl` routing, and preview/staging `X-Robots-Tag: noindex, nofollow`. `next.config.ts` emits static headers only (`HSTS`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
4. **Contact Spam & Privacy Flow:** Client Zod validation + hidden honeypot + self-hosted ALTCHA PoW (`ALTCHA_HMAC_KEY`), followed by `/24` IPv4 & `/48` IPv6 truncation + `IP_HASH_PEPPER` SHA-256, Upstash Redis sliding-window limiting, Neon Postgres insert, and `ctx.waitUntil()` Telegram notification.
5. **Visual System & Diagrams:** Tailwind v4 `@theme` light drafting paper (`#F5F7FA`) and dark cyanotype blueprint (`#0B1220`) tokens, CSS 28px dot matrix (`.bg-drafting-dots`), self-hosted WOFF2 variable fonts (Inter, JetBrains Mono, lazy Newsreader on `/notes/[slug]`), and inline `<svg>` schematics (`FIG. 02`, `FIG. 03`).
6. **Testing & Error Contract:** Vitest runs unit tests plus real-PostgreSQL integration tests for `src/server/db`; Playwright + `@axe-core/playwright` verifies 360/390/768/1024/1440px layouts. Unhandled server errors return RFC 9457 Problem Details (`HTTP 500`) with redacted production details.

## 4. Environment Matrix

| Environment  | Purpose                   | Database & Redis                              | Deploy Trigger    | Access               | Secrets Source                |
| :----------- | :------------------------ | :-------------------------------------------- | :---------------- | :------------------- | :---------------------------- |
| Local        | Development & unit tests  | Local/dev branch + dev Redis                  | Manual            | Developer            | `.env.local` (gitignored)     |
| Preview / PR | Per-PR review (`noindex`) | Isolated seeded branch                        | Every PR          | Developer            | Cloudflare preview secrets    |
| Staging      | UAT & QA (`noindex`)      | Sanitized staging branch + test Telegram chat | Push to `main`    | Developer            | Cloudflare staging secrets    |
| Production   | Live public site          | Production Neon + Upstash                     | Manual / tag `v*` | Public (admin gated) | Cloudflare prod secrets (2FA) |

## 5. Featured Projects & Asset Verification

- **Featured repos (run Phase 1 Step 4 check before publishing counts):** `axiom-auth`, `Sonderix-backend`, `ai-commit-generator`, `JamesHenderson.systems` — `[VERIFY: record exact Vitest counts & HEAD SHAs from local check]`
- **Core package lock:** `[VERIFY: record pnpm view JSON snapshot from Phase 1 Step 3]`
- **Portrait:** `public/images/james.webp` (Hero 4:5 mat frame and `/about`)
- **Plates (`public/images/plates/`, RGBA WebP <= 120 KB target):** `axiom-auth-model`, `sonderix-core-model`, `ai-commit-cli-model`, `james-systems-monorepo-model`, `process-drafting-compass`, `notes-archival-binder`, `contact-correspondence-seal`, `security-shield-prism`, `empty-state-blueprint`
- **Archived out of Git (`.local/design-concepts/archive/`):** `drafting-grain-tile.png` and stray root UUID PNGs

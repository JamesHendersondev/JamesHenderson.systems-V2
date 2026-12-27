# JamesHenderson.systems-V2

Production-grade personal portfolio and technical dossier for James Henderson, engineered as a single unified Next.js 16 application deployed to Cloudflare Workers via OpenNext.

**Live URL:** [https://web-2.jameshenderson.workers.dev](https://web-2.jameshenderson.workers.dev)

---

## Architecture & Systems Design

- **Runtime:** Single unified Next.js 16 App Router on Cloudflare Workers V8 isolates (`nodejs_compat`, `global_fetch_strictly_public`).
- **Locales:** English (`/`) and German (`/de`) with route-scoped message loading via `next-intl`.
- **Database:** Neon Serverless PostgreSQL with Drizzle ORM and HTTPS migration runner.
- **Cache & Throttling:** Upstash Redis REST pipeline for distributed sliding-window rate limiting.
- **Security:** Self-hosted ALTCHA Proof-of-Work challenge engine, `/24` IPv4 and `/48` IPv6 subnet truncation with server pepper, single-layer dynamic nonce CSP in `src/proxy.ts`, constant-time HMAC-SHA256 session verification with `__Host-` cookies.
- **Quality Gates:** Biome 2, Oxlint, Knip, Secretlint, Vitest, Playwright, and GitHub Actions CI.

---

## Verification & Test Suites

- **Unit & Contract:** 12 Vitest suites covering 52 specs (`pnpm test`).
- **Real-DB Integration:** Drizzle migrations and PostgreSQL constraints on disposable DB (`pnpm test:integration`).
- **End-to-End:** Playwright multi-viewport responsive sweep (`360px`, `390px`, `768px`, `1024px`, `1440px`) asserting zero horizontal overflow (`pnpm test:e2e`).
- **Accessibility:** `@axe-core/playwright` automated WCAG 2.2 AA audit across all public routes.
- **Static Suite:** Biome, Oxlint, Knip, Secretlint, TypeScript strict, and i18n parity audit (`pnpm verify`).

---

## Local Development

```bash
# 1. Install dependencies
pnpm install

# 2. Run static quality gates and unit tests
pnpm verify

# 3. Run database migrations over HTTPS
pnpm db:migrate

# 4. Start local development server
pnpm dev
```

See `docs/ARCHITECTURE.md` for complete technical contracts and `docs/runbook.md` for disaster recovery and operational procedures.

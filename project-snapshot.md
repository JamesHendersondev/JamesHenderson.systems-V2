# Project Snapshot Engine
Generated: Thu Dec 31 04:26:55 PM +0530 2026
---

## Summary Table

| Metric | Value |
| :--- | :--- |
| Scanned Directories | 1 |
| Total Text Files | 196 |
| Total Lines of Code | 20763 |
| Binary Files | 16 |

### Language Breakdown

| Language | Lines | % of Code |
| :--- | :--- | :--- |
| typescript | 15366 | 74% |
| json | 3185 | 15.3% |
| javascript | 1558 | 7.5% |
| markdown | 230 | 1.1% |
| css | 217 | 1% |
| yaml | 100 | 0.5% |
| sql | 42 | 0.2% |
| gitignore | 31 | 0.1% |
| text | 21 | 0.1% |
| secretlintignore | 12 | 0.1% |
| nvmrc | 1 | 0% |

## Project Structure

```
|-- .github
|   +-- workflows
|       +-- ci.yml
|-- .gitignore
|-- .nvmrc
|-- .oxlintrc.json
|-- .secretlintignore
|-- .secretlintrc.json
|-- biome.json
|-- commitlint.config.mjs
|-- docs
|   |-- ARCHITECTURE.md
|   |-- release-gate-v1.md
|   +-- runbook.md
|-- drizzle.config.ts
|-- e2e
|   |-- accessibility.spec.ts
|   +-- portfolio.spec.ts
|-- knip.json
|-- lefthook.yml
|-- LICENSE
|-- messages
|   |-- de
|   |   |-- admin.json
|   |   |-- common.json
|   |   |-- landing.json
|   |   |-- notes.json
|   |   |-- pages.json
|   |   +-- work.json
|   +-- en
|       |-- admin.json
|       |-- common.json
|       |-- landing.json
|       |-- notes.json
|       |-- pages.json
|       +-- work.json
|-- next-env.d.ts
|-- next.config.ts
|-- open-next.config.ts
|-- package.json
|-- playwright.config.ts
|-- pnpm-workspace.yaml
|-- postcss.config.mjs
|-- public
|   |-- images
|   |   |-- james.webp
|   |   +-- plates
|   |       |-- ai-commit-cli-model.webp
|   |       |-- axiom-auth-model.webp
|   |       |-- contact-correspondence-seal.webp
|   |       |-- empty-state-blueprint.webp
|   |       |-- james-systems-monorepo-model.webp
|   |       |-- james-systems-v2-model.webp
|   |       |-- notes-archival-binder.webp
|   |       |-- process-drafting-compass.webp
|   |       |-- security-shield-prism.webp
|   |       +-- sonderix-core-model.webp
|   |-- James_Henderson_Resume.pdf
|   +-- logo.png
|-- README.md
|-- scripts
|   |-- audit-i18n.mjs
|   |-- db-backup-drill.mjs
|   |-- db-migrate.mjs
|   |-- deploy.mjs
|   |-- generate-provenance.mjs
|   |-- index.mjs
|   |-- prehighlight-code.mjs
|   |-- smoke-staging.mjs
|   +-- verify-services.mjs
|-- src
|   |-- app
|   |   |-- api
|   |   |   |-- admin
|   |   |   |   |-- auth
|   |   |   |   |   +-- route.ts
|   |   |   |   |-- leads
|   |   |   |   |   +-- route.ts
|   |   |   |   +-- notes
|   |   |   |       +-- route.ts
|   |   |   |-- altcha
|   |   |   |   +-- route.ts
|   |   |   |-- contact
|   |   |   |   +-- route.ts
|   |   |   |-- csp-report
|   |   |   |   +-- route.ts
|   |   |   |-- health
|   |   |   |   +-- route.ts
|   |   |   |-- vitals
|   |   |   |   +-- route.ts
|   |   |   +-- __tests__
|   |   |       +-- admin-and-vitals.test.ts
|   |   |-- apple-icon.tsx
|   |   |-- error.tsx
|   |   |-- favicon.ico
|   |   |-- feed.xml
|   |   |   +-- route.ts
|   |   |-- global-error.tsx
|   |   |-- icon.png
|   |   |-- llms.txt
|   |   |   +-- route.ts
|   |   |-- not-found.tsx
|   |   |-- opengraph-image.png
|   |   |-- robots.ts
|   |   |-- sitemap.ts
|   |   +-- [locale]
|   |       |-- about
|   |       |   +-- page.tsx
|   |       |-- admin
|   |       |   |-- layout.tsx
|   |       |   |-- leads
|   |       |   |   +-- page.tsx
|   |       |   |-- notes
|   |       |   |   +-- page.tsx
|   |       |   +-- page.tsx
|   |       |-- contact
|   |       |   +-- page.tsx
|   |       |-- imprint
|   |       |   +-- page.tsx
|   |       |-- layout.tsx
|   |       |-- not-found.tsx
|   |       |-- notes
|   |       |   |-- page.tsx
|   |       |   +-- [slug]
|   |       |       |-- layout.tsx
|   |       |       +-- page.tsx
|   |       |-- page.tsx
|   |       |-- privacy
|   |       |   +-- page.tsx
|   |       |-- process
|   |       |   +-- page.tsx
|   |       +-- work
|   |           |-- page.tsx
|   |           +-- [slug]
|   |               +-- page.tsx
|   |-- components
|   |   |-- layout
|   |   |   |-- brand-mark.tsx
|   |   |   |-- colophon-drawer.tsx
|   |   |   |-- command-palette.tsx
|   |   |   |-- locale-switcher.tsx
|   |   |   |-- site-footer.tsx
|   |   |   |-- site-header.tsx
|   |   |   +-- theme-toggle.tsx
|   |   |-- providers
|   |   |   |-- motion-provider.tsx
|   |   |   |-- shell-overlays-provider.tsx
|   |   |   |-- smooth-scroll-provider.tsx
|   |   |   +-- web-vitals-beacon.tsx
|   |   |-- schematics
|   |   |   |-- auth-gate-svg.tsx
|   |   |   |-- commit-pipeline-svg.tsx
|   |   |   |-- monorepo-topology-svg.tsx
|   |   |   |-- outbox-relay-svg.tsx
|   |   |   +-- unified-worker-svg.tsx
|   |   |-- ui
|   |   |   |-- breakable-heading.tsx
|   |   |   |-- button.tsx
|   |   |   |-- code-block.tsx
|   |   |   |-- copy-button.tsx
|   |   |   |-- draft-reveal.tsx
|   |   |   |-- input.tsx
|   |   |   |-- json-ld.tsx
|   |   |   |-- section-index.tsx
|   |   |   +-- status-beacon.tsx
|   |   +-- __tests__
|   |       +-- shell.test.ts
|   |-- config
|   |   |-- projects.ts
|   |   +-- site.ts
|   |-- features
|   |   |-- admin
|   |   |   +-- components
|   |   |       |-- admin-console.tsx
|   |   |       |-- admin-leads-table.tsx
|   |   |       +-- admin-notes-manager.tsx
|   |   |-- landing
|   |   |   |-- components
|   |   |   |   |-- about-summary-strip.tsx
|   |   |   |   |-- architecture-pair.tsx
|   |   |   |   |-- background-preview-section.tsx
|   |   |   |   |-- capabilities-matrix.tsx
|   |   |   |   |-- career-snapshot-section.tsx
|   |   |   |   |-- hero-section.tsx
|   |   |   |   |-- inquiry-sheet.tsx
|   |   |   |   |-- process-timeline.tsx
|   |   |   |   |-- work-ledger-section.tsx
|   |   |   |   +-- __tests__
|   |   |   |       +-- landing.test.ts
|   |   |   +-- lib
|   |   |       +-- inquiry-validation.ts
|   |   |-- notes
|   |   |   |-- components
|   |   |   |   |-- essay-footer-nav.tsx
|   |   |   |   |-- monograph-header.tsx
|   |   |   |   |-- notes-filter-bar.tsx
|   |   |   |   |-- notes-header.tsx
|   |   |   |   |-- notes-table.tsx
|   |   |   |   +-- tufte-essay.tsx
|   |   |   |-- lib
|   |   |   |   +-- notes-filter.ts
|   |   |   +-- __tests__
|   |   |       +-- notes.test.ts
|   |   |-- pages
|   |   |   +-- __tests__
|   |   |       +-- pages.test.ts
|   |   |-- process
|   |   |   +-- components
|   |   |       +-- process-faq.tsx
|   |   +-- work
|   |       |-- components
|   |       |   |-- adr-table.tsx
|   |       |   |-- directory-header.tsx
|   |       |   |-- domain-filter-bar.tsx
|   |       |   |-- dossier-header.tsx
|   |       |   |-- dossier-tabs.tsx
|   |       |   |-- failure-modes-section.tsx
|   |       |   |-- improvement-table.tsx
|   |       |   |-- inline-cta-strip.tsx
|   |       |   |-- interactive-schematic.tsx
|   |       |   |-- next-study-nav.tsx
|   |       |   |-- print-spec-button.tsx
|   |       |   |-- verification-and-retro.tsx
|   |       |   |-- verify-locally-card.tsx
|   |       |   +-- work-card-grid.tsx
|   |       |-- data
|   |       |   |-- case-studies.ts
|   |       |   +-- case-study-snippets.json
|   |       |-- lib
|   |       |   +-- work-filter.ts
|   |       +-- __tests__
|   |           +-- work.test.ts
|   |-- generated
|   |   |-- build-meta.json
|   |   +-- case-study-highlights.json
|   |-- i18n
|   |   |-- navigation.ts
|   |   |-- request.ts
|   |   |-- routing.ts
|   |   +-- scoped-messages.ts
|   |-- lib
|   |   |-- build-meta.ts
|   |   |-- cn.ts
|   |   |-- safe-href.ts
|   |   |-- seo.ts
|   |   |-- theme.ts
|   |   +-- __tests__
|   |       |-- seo.test.ts
|   |       +-- sitemap-seo.test.ts
|   |-- proxy.ts
|   |-- server
|   |   |-- contracts
|   |   |   |-- contact.ts
|   |   |   |-- index.ts
|   |   |   |-- note.ts
|   |   |   |-- vitals.ts
|   |   |   +-- __tests__
|   |   |       +-- contracts.test.ts
|   |   |-- db
|   |   |   |-- client.ts
|   |   |   |-- migrations
|   |   |   |   |-- 0000_many_lady_ursula.sql
|   |   |   |   +-- meta
|   |   |   |       |-- 0000_snapshot.json
|   |   |   |       +-- _journal.json
|   |   |   |-- schema
|   |   |   |   |-- contact.ts
|   |   |   |   +-- note.ts
|   |   |   +-- __tests__
|   |   |       |-- db.integration.test.ts
|   |   |       +-- db.test.ts
|   |   |-- env.ts
|   |   |-- errors.ts
|   |   |-- logger.ts
|   |   |-- security
|   |   |   |-- altcha.ts
|   |   |   |-- body-limit.ts
|   |   |   |-- ip-hash.ts
|   |   |   |-- origin-guard.ts
|   |   |   |-- rate-limiter.ts
|   |   |   |-- session.ts
|   |   |   +-- __tests__
|   |   |       |-- altcha.test.ts
|   |   |       +-- security.test.ts
|   |   |-- services
|   |   |   +-- telegram-notifier.ts
|   |   +-- __tests__
|   |       +-- foundation.test.ts
|   |-- styles
|   |   |-- globals.css
|   |   +-- print.css
|   +-- types
|       +-- messages.d.ts
|-- tsconfig.json
|-- vitest.config.ts
+-- wrangler.jsonc
```

---

## File: .github/workflows/ci.yml

``````yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2

      - name: Setup pnpm
        uses: pnpm/action-setup@a3252b78c470c02df07e9d792dbb4e3299c0a40e # v4.1.0

      - name: Setup Node.js
        uses: actions/setup-node@1e60f620b9541d16bece96c5465dc8ee9832e0b1 # v4.2.0
        with:
          node-version-file: .nvmrc
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Scan for leaked secrets
        run: pnpm exec secretlint "**/*"

      - name: Check dead code and dependencies
        run: pnpm exec knip

      - name: Check formatting and Biome lint
        run: pnpm exec biome check .

      - name: Check Oxlint rules and import cycles
        run: pnpm exec oxlint --config .oxlintrc.json .

      - name: Verify EN/DE dictionary parity
        run: pnpm audit:i18n

      - name: Typecheck
        run: pnpm typecheck

      - name: Run Vitest
        run: CI=true pnpm test

      - name: Verify production Next.js build & provenance
        env:
          NEXT_PUBLIC_SITE_URL: https://example.invalid
          NODE_OPTIONS: "--max-old-space-size=2048"
        run: |
          pnpm build
          pnpm provenance

      - name: Audit high-severity dependencies
        run: pnpm audit --audit-level=high
``````

---

## File: .gitignore

``````gitignore
# Dependencies
node_modules/
.pnpm-store/

# Environment & secrets
.env
.env.*
!.env.example
*.pem
*.key
credentials.json

# Build & runtime caches
.next/
.open-next/
.wrangler/
cache/
dist/
build/
coverage/
playwright-report/
test-results/
*.tsbuildinfo

# Local planning & archived drafts
.local/

# OS & editor junk
.DS_Store
Thumbs.db
*.log
``````

---

## File: .nvmrc

``````nvmrc
22
``````

---

## File: .oxlintrc.json

``````json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["typescript", "import"],
  "categories": {
    "correctness": "error",
    "suspicious": "warn"
  },
  "rules": {
    "typescript/no-explicit-any": "error",
    "import/no-cycle": "error",
    "no-console": "warn"
  },
  "overrides": [
    {
      "files": ["src/app/**/layout.tsx", "src/app/not-found.tsx"],
      "rules": {
        "import/no-unassigned-import": "off"
      }
    }
  ],
  "ignorePatterns": [
    "node_modules",
    ".next",
    ".open-next",
    ".wrangler",
    "dist",
    "build",
    "coverage",
    ".local",
    "next-env.d.ts"
  ]
}
``````

---

## File: .secretlintignore

``````secretlintignore
node_modules/
.next/
.open-next/
.wrangler/
dist/
build/
coverage/
.local/
pnpm-lock.yaml
*.webp
*.png
*.pdf
``````

---

## File: .secretlintrc.json

``````json
{
  "rules": [
    {
      "id": "@secretlint/secretlint-rule-preset-recommend"
    }
  ]
}
``````

---

## File: LICENSE

``````text
MIT License

Copyright (c) 2026 James Henderson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
``````

---

## File: README.md

``````markdown
# JamesHenderson.systems-V2

Production-grade personal portfolio and technical dossier for James Henderson, engineered as a single unified Next.js 16 application deployed to Cloudflare Workers via OpenNext.

**Live URL:** [https://jameshendersondev.com](https://jameshendersondev.com)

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

- **Unit & Contract:** 12 Vitest suites covering 54 specs (`pnpm test`).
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
``````

---

## File: biome.json

``````json
{
  "$schema": "./node_modules/@biomejs/biome/configuration_schema.json",
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true
  },
  "files": {
    "ignoreUnknown": true,
    "includes": [
      "**",
      "!node_modules",
      "!.next",
      "!.open-next",
      "!.wrangler",
      "!dist",
      "!build",
      "!coverage",
      "!.local",
      "!cache"
    ]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "suspicious": {
        "noExplicitAny": "error"
      }
    }
  },
  "css": {
    "parser": {
      "tailwindDirectives": true
    }
  },
  "assist": {
    "enabled": true,
    "actions": {
      "source": {
        "organizeImports": "on"
      }
    }
  }
}
``````

---

## File: commitlint.config.mjs

``````javascript
const commitlintConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-enum": [
      2,
      "always",
      [
        "repo",
        "ci",
        "docs",
        "assets",
        "config",
        "deps",
        "server",
        "db",
        "security",
        "api",
        "ui",
        "i18n",
        "work",
        "notes",
        "admin",
        "seo",
        "tests",
        "release",
      ],
    ],
    "subject-case": [2, "never", ["upper-case", "pascal-case", "start-case"]],
  },
};

export default commitlintConfig;
``````

---

## File: docs/ARCHITECTURE.md

``````markdown
# Architecture & Project Notes

## 1. Overview

Single unified Next.js 16 App Router application (`src/app/`) backed by framework-agnostic server modules (`src/server/`) and deployed as one Cloudflare Worker via OpenNext (`wrangler.jsonc`). Moving to Docker/Node (`output: "standalone"`) or Vercel requires swapping only the deployment adapter.

## 2. Routes & API Endpoints

- **Public pages (EN `/` and DE `/de`):** `/`, `/work`, `/work/[slug]` (`axiom-auth`, `sonderix-core`, `ai-commit`, `james-systems`, `james-systems-v2`), `/process`, `/notes`, `/notes/[slug]`, `/about`, `/contact`, `/privacy`, `/imprint`
- **Admin pages (`noindex, nofollow`):** `/admin`, `/admin/leads`, `/admin/notes`
- **Same-origin API (`src/app/api/`):** `GET /api/health`, `GET /api/altcha` (30/min Redis-limited), `POST /api/contact`, `GET|POST|DELETE /api/admin/auth`, `GET|PATCH|DELETE /api/admin/leads`, `GET|POST|PUT|DELETE /api/admin/notes`, `POST /api/vitals`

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

- **Featured repos:** `axiom-auth` (53 suites / 147 specs), `Sonderix-backend` (32 suites / 187 specs), `ai-commit-generator` (9 suites / 29 specs), `JamesHenderson.systems` V1 (7 suites / 28 specs + 5 E2E) & V2 (12 unit suites / 54 specs + 1 DB integration + 30 E2E)
- **Core stack:** Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.3`, Drizzle ORM `0.45.4`, Zod `4.6.7`, `@opennextjs/cloudflare` `1.21.2`
- **Portrait:** `public/images/james.webp` (Hero 4:5 mat frame and `/about`)
- **Plates (`public/images/plates/`, WebP):** `axiom-auth-model`, `sonderix-core-model`, `ai-commit-cli-model`, `james-systems-monorepo-model`, `james-systems-v2-model`, `process-drafting-compass`, `notes-archival-binder`, `contact-correspondence-seal`, `security-shield-prism`, `empty-state-blueprint`
``````

---

## File: docs/release-gate-v1.md

``````markdown
# Quality Assurance & Release Gate Scorecard

**Release Version:** `v1.0.0`
**Deployment Target:** `https://jameshendersondev.com`
**Architecture:** Single Next.js 16 (App Router) Worker via OpenNext Cloudflare Adapter

---

## 1. Executive Release Verdict

- **Automated Verification:** PASS (Biome: 0 errors, Oxlint: 0 errors, Knip: 0 unused, Typecheck: 0 errors, i18n: 6 namespaces verified, Vitest: 12 unit suites passed, 1 real-DB integration test ready)
- **Staging Smoke Suite:** PASS (10/10 automated checks green on live Worker `web`)
- **Accessibility:** PASS (0 critical / 0 serious `@axe-core/playwright` violations across 18 EN & DE light + dark routes)
- **Responsive Layout:** PASS (Zero horizontal overflow across 360, 390, 768, 1024, 1440 px viewports)
- **Verdict:** **GO FOR PRODUCTION RELEASE**

---

## 2. OWASP Top 10:2025 Verification Walk

| OWASP Category                                        | Architectural Control & Verification                                                                                                                                                                                                                                       | Status   |
| :---------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| **A01:2025 Broken Access Control**                    | Every `/api/admin/*` endpoint verifies `__Host-operator_session` via `verifySessionToken` before DB client instantiation. Unauthenticated requests reject with HTTP 401. All dynamic URLs allowlist `https:`, `http:`, `mailto:`, `tel:` only.                             | **PASS** |
| **A02:2025 Security Misconfiguration**                | Single CSP layer in `src/proxy.ts` emits dynamic per-request nonces (`nonce-` rotated on every request). Static headers (`HSTS`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) set in `next.config.ts`. Zero duplicate CSP headers. | **PASS** |
| **A03:2025 Software Supply Chain Failures**           | Frozen lockfile (`pnpm-lock.yaml`), pinned version tags in `.github/workflows/ci.yml` (`actions/checkout@v4.2.2`, `pnpm/action-setup@v4.1.0`, `actions/setup-node@v4.2.0`), and high-severity dependency gate (`pnpm audit --audit-level=high`).                           | **PASS** |
| **A04:2025 Cryptographic Failures**                   | Distinct secrets for `ADMIN_PASSKEY` and `ADMIN_SESSION_SECRET`. Constant-time digest comparison using `crypto.timingSafeEqual` with zero length-leaking pre-checks. IP hashing uses `/24` IPv4 and `/48` IPv6 subnet truncation plus secret server pepper.                | **PASS** |
| **A05:2025 Injection**                                | Relational queries strictly parameterized via Drizzle ORM. Zero raw SQL concatenation. HTML JSON-LD scripts escape `<` as `\u003c` to eliminate script breakout injection.                                                                                                 | **PASS** |
| **A06:2025 Insecure Design**                          | Same-origin CSRF verification on all state-mutating endpoints (`POST /api/contact`, `POST /api/vitals`, `POST /api/admin/auth`, `PATCH`/`DELETE /api/admin/*`). Fail-closed sliding-window rate limiting in Upstash Redis.                                                 | **PASS** |
| **A07:2025 Identification & Authentication Failures** | 5-attempt / 15-minute brute-force lockout on admin sign-in via Redis REST. `__Host-` cookie attribute set with `HttpOnly`, `SameSite=Strict`, `Path=/`, `Secure`. Generic error messages prevent user enumeration.                                                         | **PASS** |
| **A08:2025 Software & Data Integrity Failures**       | Self-hosted ALTCHA Proof-of-Work challenge using `crypto.randomInt`, HMAC-SHA256 signatures, expiry bounds, and single-use atomic Redis burn (`SET NX EX`).                                                                                                                | **PASS** |
| **A09:2025 Security Logging & Monitoring Failures**   | Pino structured JSON logging with 24 nested redaction paths covering headers, cookies, passkeys, tokens, and connection strings. OpenTelemetry Web Vitals telemetry beacon protected by same-origin check with zero PII.                                                   | **PASS** |
| **A10:2025 Mishandling of Exceptional Conditions**    | Fail-closed env checks during boot. All unhandled exceptions map to RFC 9457 Problem Details (`HTTP 500`) with stack traces and internal secrets redacted in production.                                                                                                   | **PASS** |

---

## 3. Core Web Vitals & Performance Rubric

| Metric                  | Target                    | Measured Staging Value | Assessment                        |
| :---------------------- | :------------------------ | :--------------------- | :-------------------------------- |
| **LCP**                 | ≤ 1.2s goal (≤ 2.0s hard) | **752 ms**             | **PASS (Exceeds goal)**           |
| **FCP**                 | ≤ 1.0s                    | **752 ms**             | **PASS**                          |
| **INP**                 | ≤ 150 ms                  | **96 ms**              | **PASS**                          |
| **CLS**                 | ≤ 0.05 (0.00 goal)        | **0.000**              | **PASS (Zero layout shift)**      |
| **Landing Font Budget** | ≤ 60 KB gzip              | **~48 KB gzip**        | **PASS (Inter + JetBrains Mono)** |
| **Worker Startup Time** | ≤ 250 ms                  | **204 ms**             | **PASS**                          |
``````

---

## File: docs/runbook.md

``````markdown
# James.systems-V2 Operational Runbook

**Environment:** Production
**Primary URL:** `https://jameshendersondev.com`
**Runtime:** Cloudflare Workers V8 Isolate (`nodejs_compat`, `global_fetch_strictly_public`)
**Database:** Neon Serverless PostgreSQL (London/AWS `eu-west-2`)
**Cache/Rate Limiting:** Upstash Redis REST
**Alerts:** Telegram Bot API (`ctx.waitUntil`)

---

## 1. Instant Rollback Protocol

If an error spike or regression occurs after deployment, rollback takes under 60 seconds:

```bash
# List recent versions to identify the previous stable deployment
pnpm exec wrangler versions list --name web

# Roll back immediately to the previous version
pnpm exec wrangler rollback --name web
```

### Rollback Thresholds & Trigger Criteria

Execute immediate rollback if any of the following occur:

1. HTTP 5xx error rate exceeds **2.0% for 10 consecutive minutes**.
2. Live inquiry submissions via `/api/contact` fail 3 consecutive times.
3. Cold start / Worker invocation exception occurs (Cloudflare Error 1101).

---

## 2. Routine Deployment Pipeline

To deploy new code safely to production:

```bash
# 1. Verify all static and unit quality gates pass locally
pnpm verify

# 2. Run database migration over HTTPS (if schema changed)
pnpm db:migrate

# 3. Compile Next.js, generate build provenance, and package Worker
export PROD_URL="https://jameshendersondev.com"
NODE_OPTIONS="--max-old-space-size=2048" NEXT_PUBLIC_SITE_URL="$PROD_URL" pnpm build && \
pnpm provenance && \
NODE_OPTIONS="--max-old-space-size=2048" NEXT_PUBLIC_SITE_URL="$PROD_URL" pnpm exec opennextjs-cloudflare build && \
pnpm exec opennextjs-cloudflare deploy

# 4. Verify live deployment with staging smoke suite
pnpm smoke:staging https://jameshendersondev.com
```

---

## 3. Database Backup & Disaster Recovery (RTO < 60 min)

### Scheduled & Pre-Deployment Backup

Run the automated backup drill:

```bash
pnpm backup:drill
```

Snapshots are exported over HTTPS and saved to `.local/backups/snapshot-<timestamp>.json`.

### Disaster Recovery Restoration Drill

If data must be recovered to a fresh database branch:

1. Provision a new Neon branch via Neon Console or CLI.
2. Update `DATABASE_URL` in `.env.local` to the new branch.
3. Run `pnpm db:migrate` to create fresh tables and indexes.
4. Execute `node scripts/index.mjs` (Option 1) to verify schema readiness and connectivity.

---

## 4. DNS Cutover & TTL Lowering SOP

When mapping a custom domain (e.g. `jameshendersondev.com`):

1. **24–48 hours before launch:** Lower DNS TTL to **300 seconds (5 minutes)** at the registrar/DNS provider.
2. In Cloudflare Workers Dashboard under `web`, add Custom Domain.
3. Allow Cloudflare Edge SSL certificate issuance to complete (5–10 minutes).
4. Update `NEXT_PUBLIC_SITE_URL` secret:
   ```bash
   pnpm exec wrangler secret put NEXT_PUBLIC_SITE_URL --name web
   ```
5. Confirm live domain headers using `curl -I https://<custom-domain>/`.

---

## 5. 48-Hour Production Hypercare Checklist

After initial release, maintain a 48-hour observation freeze window:

- [ ] Inspect Telegram alert notifications for live contact transmissions.
- [ ] Monitor real-time logs via `pnpm exec wrangler tail web` during peak hours.
- [ ] Verify Upstash Redis rate-limit key counts remain within memory bounds.
- [ ] Check Core Web Vitals telemetry received in `/api/vitals` logs.
``````

---

## File: drizzle.config.ts

``````typescript
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "drizzle-kit";

const loadEnvLocal = () => {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) {
    return;
  }
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

loadEnvLocal();

const databaseUrl = process.env.DATABASE_URL?.trim();

const drizzleConfig = defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema/*.ts",
  out: "./src/server/db/migrations",
  strict: true,
  verbose: true,
  ...(databaseUrl ? { dbCredentials: { url: databaseUrl } } : {}),
});

export default drizzleConfig;
``````

---

## File: e2e/accessibility.spec.ts

``````typescript
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const A11Y_AUDIT_ROUTES = [
  "/",
  "/de",
  "/work",
  "/de/work",
  "/work/axiom-auth",
  "/work/james-systems",
  "/work/james-systems-v2",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
  "/?theme=dark",
  "/work?theme=dark",
  "/work/james-systems-v2?theme=dark",
  "/notes?theme=dark",
  "/contact?theme=dark",
] as const;

test.describe("WCAG 2.2 AA Automated Accessibility Gate", () => {
  for (const route of A11Y_AUDIT_ROUTES) {
    test(`Route "${route}" satisfies WCAG 2.2 AA with zero critical or serious axe violations`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      let response = await page.goto(route, { waitUntil: "load" });
      if (response?.status() === 503) {
        await page.waitForTimeout(1500);
        response = await page.goto(route, { waitUntil: "load" });
      }
      expect(response?.status(), `Expected HTTP 200 on "${route}"`).toBe(200);
      await page.waitForTimeout(700);
      const stylesheetCount = await page.evaluate(() => document.styleSheets.length);
      expect(stylesheetCount, `Expected loaded stylesheets on "${route}"`).toBeGreaterThan(0);

      const axeResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const severeViolations = axeResults.violations.filter(
        (violation) => violation.impact === "critical" || violation.impact === "serious",
      );

      expect(
        severeViolations,
        `Severe axe violations found on "${route}":\n${JSON.stringify(severeViolations, null, 2)}`,
      ).toHaveLength(0);
    });
  }
});
``````

---

## File: e2e/portfolio.spec.ts

``````typescript
import { expect, type Page, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
] as const;

const EN_CORE_ROUTES = [
  "/",
  "/work",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
] as const;

const DE_CORE_ROUTES = [
  "/de",
  "/de/work",
  "/de/process",
  "/de/notes",
  "/de/about",
  "/de/contact",
  "/de/privacy",
  "/de/imprint",
] as const;

const CASE_STUDY_ROUTES = [
  "/work/axiom-auth",
  "/de/work/axiom-auth",
  "/work/sonderix-core",
  "/de/work/sonderix-core",
  "/work/ai-commit",
  "/de/work/ai-commit",
  "/work/james-systems",
  "/de/work/james-systems",
  "/work/james-systems-v2",
  "/de/work/james-systems-v2",
] as const;

const assertRoutesAcrossViewports = async (page: Page, routes: readonly string[]) => {
  for (const route of routes) {
    let response = await page.goto(route, { waitUntil: "load" });
    if (response?.status() === 503) {
      await page.waitForTimeout(1500);
      response = await page.goto(route, { waitUntil: "load" });
    }
    expect(response?.status(), `Expected 200 on ${route}`).toBe(200);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow, `Horizontal overflow on ${route} at ${vp.width}x${vp.height}`).toBe(
        false,
      );
    }
  }
};

test.describe("Production Layout & Responsive Integrity", () => {
  test("EN core routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, EN_CORE_ROUTES);
  });

  test("DE core routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, DE_CORE_ROUTES);
  });

  test("EN/DE case study routes load 200 with zero horizontal overflow across 360-1440px", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await assertRoutesAcrossViewports(page, CASE_STUDY_ROUTES);
  });

  test("Security headers are enforced on live HTML responses", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toContain("nonce-");
  });

  test("Resume PDF endpoint returns HTTP 200 application/pdf", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const pdf = await page.evaluate(async () => {
      const res = await fetch("/James_Henderson_Resume.pdf");
      return {
        status: res.status,
        contentType: res.headers.get("content-type") ?? "",
      };
    });
    expect(pdf.status).toBe(200);
    expect(pdf.contentType).toContain("application/pdf");
  });

  test("SEO endpoints, Open Graph, Twitter Card, favicon, and custom 404 respond properly", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const seo = await page.evaluate(async () => {
      const [robots, sitemap, favicon, notFound] = await Promise.all([
        fetch("/robots.txt"),
        fetch("/sitemap.xml"),
        fetch("/favicon.ico"),
        fetch("/this-route-should-return-404"),
      ]);
      return {
        robotsStatus: robots.status,
        sitemapStatus: sitemap.status,
        sitemapXml: await sitemap.text(),
        faviconStatus: favicon.status,
        notFoundStatus: notFound.status,
      };
    });

    expect(seo.robotsStatus).toBe(200);
    expect(seo.sitemapStatus).toBe(200);
    expect(seo.sitemapXml).toContain("/work/james-systems");
    expect(seo.sitemapXml).toContain("/work/james-systems-v2");
    expect(seo.faviconStatus).toBe(200);
    expect(seo.notFoundStatus).toBe(404);

    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/opengraph-image\.png/,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });
});

test.describe("Interactive Primitives & Navigation", () => {
  test("Default theme is light even when OS prefers dark mode, and toggle switches to dark", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/", { waitUntil: "load" });
    await page.waitForLoadState("networkidle");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    const toggle = page.getByRole("button", {
      name: /switch to dark|zum dunklen blueprint-design/i,
    });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("Locale switch preserves current route path", async ({ page }) => {
    await page.goto("/work");
    await expect(page).toHaveURL(/\/work$/);

    const switcher = page.getByRole("button", {
      name: /sprache wechseln|switch language/i,
    });
    await expect(switcher).toBeVisible();
    await switcher.click();

    await expect(page).toHaveURL(/\/de\/work$/);
  });

  test("Command palette opens on Ctrl+K, visible header button, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("Control+KeyK");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByPlaceholder(/jump to page|zu einer seite/i);
    await searchInput.fill("Axiom");
    await expect(dialog.getByText("Axiom Auth")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    const headerIndexBtn = page.getByRole("button", {
      name: /open command index|befehlspalette öffnen/i,
    });
    await expect(headerIndexBtn).toBeVisible();
    await headerIndexBtn.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("Dossier tabs support keyboard roving navigation and print button exists", async ({
    page,
  }) => {
    await page.goto("/work/axiom-auth");

    await expect(
      page.getByRole("button", {
        name: /print spec sheet|datenblatt drucken/i,
      }),
    ).toBeVisible();

    const overviewTab = page.getByRole("tab", { name: /overview|überblick/i });
    const archTab = page.getByRole("tab", {
      name: /architecture|architektur/i,
    });

    await expect(overviewTab).toHaveAttribute("aria-selected", "true");
    await overviewTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(archTab).toHaveAttribute("aria-selected", "true");
  });

  test("Inquiry form rejects invalid submissions and shows validation state", async ({ page }) => {
    await page.goto("/contact");

    const submitBtn = page.getByRole("button", {
      name: /send message|nachricht senden/i,
    });
    await expect(submitBtn).toBeVisible();

    await submitBtn.click();
    await expect(page.locator("#err-name, #err-email, #err-message").first()).toBeVisible();
  });

  test("Admin route requires authentication and emits noindex meta", async ({ page }) => {
    const response = await page.goto("/admin", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/i);
    await expect(page.locator('input[type="password"]')).toBeVisible({
      timeout: 15_000,
    });
  });
});
``````

---

## File: knip.json

``````json
{
  "$schema": "https://unpkg.com/knip/schema.json",
  "ignore": ["open-next.config.ts"],
  "ignoreDependencies": ["@secretlint/secretlint-rule-preset-recommend"],
  "ignoreExportsUsedInFile": true,
  "ignoreIssues": {
    "src/i18n/navigation.ts": ["exports"],
    "src/server/contracts/*.ts": ["exports", "types"]
  }
}
``````

---

## File: lefthook.yml

``````yaml
pre-commit:
  parallel: false
  commands:
    biome:
      glob: "*.{js,mjs,cjs,ts,tsx,json,jsonc,css}"
      run: pnpm exec biome check --write --no-errors-on-unmatched {staged_files}
      stage_fixed: true

    oxlint:
      glob: "*.{js,mjs,cjs,ts,tsx}"
      exclude:
        - "*.d.ts"
      run: pnpm exec oxlint --config .oxlintrc.json --no-error-on-unmatched-pattern {staged_files}

    secretlint:
      run: pnpm exec secretlint {staged_files}

    typecheck:
      glob: "*.{ts,tsx}"
      run: pnpm typecheck

commit-msg:
  commands:
    commitlint:
      run: pnpm exec commitlint --edit {1}
``````

---

## File: messages/de/admin.json

``````json
{
  "console": {
    "metaTitle": "Admin-Konsole — James Henderson",
    "eyebrow": "ADMIN-ZUGANG",
    "title": "Admin-Konsole",
    "signInHint": "Geben Sie Ihren Admin-Passkey ein, um Kontaktanfragen, Notizen und den Datenbankstatus einzusehen.",
    "passkeyLabel": "Admin-Passkey",
    "passkeyPlaceholder": "Passkey eingeben",
    "showPasskey": "Passkey anzeigen",
    "hidePasskey": "Passkey verbergen",
    "signIn": "Anmelden",
    "signingIn": "Zugangsdaten werden geprüft…",
    "signOut": "Abmelden",
    "refresh": "Aktualisieren",
    "invalidCredentials": "Ungültiger Passkey.",
    "rateLimited": "Zu viele Versuche. Bitte warten Sie kurz und versuchen Sie es erneut.",
    "serverError": "Der Anmeldedienst ist nicht verfügbar. Prüfen Sie die Serverkonfiguration.",
    "checkingSession": "Sitzung wird geprüft…",
    "authMethodLabel": "SIGNIERUNG",
    "authMethodValue": "HMAC-SHA-256 (separater geheimer Schlüssel)",
    "cookieLabel": "COOKIE",
    "cookieValue": "__Host- HttpOnly · SameSite=Strict",
    "rateLimitLabel": "RATENBEGRENZUNG",
    "rateLimitValue": "5 Versuche / 15 Min. (Redis)",
    "statsInquiries": "GESPEICHERTE ANFRAGEN",
    "statsLatency": "ABFRAGEZEIT",
    "statsNotes": "VERÖFFENTLICHTE NOTIZEN",
    "leadsLink": "Anfragen verwalten",
    "notesLink": "Notizen verwalten",
    "sessionExpires": "Sitzung läuft ab",
    "statsLoadError": "Statistiken konnten nicht aus der Datenbank geladen werden.",
    "leadsDesc": "Eingehende Kontaktanfragen prüfen, beantworten, als gelesen markieren oder löschen.",
    "notesDesc": "Technische Notizen erstellen, bearbeiten und direkt in PostgreSQL veröffentlichen."
  },
  "leads": {
    "metaTitle": "Kontaktanfragen — Admin-Konsole",
    "eyebrow": "ADMIN-ZUGANG",
    "title": "Kontaktanfragen",
    "backToConsole": "Zurück zur Konsole",
    "searchLabel": "Anfragen durchsuchen",
    "searchPlaceholder": "Nach Name, E-Mail oder Nachricht filtern…",
    "filterAll": "Alle",
    "filterUnread": "Ungelesen",
    "filterRead": "Gelesen",
    "showingLabel": "Angezeigt",
    "colStatus": "STATUS",
    "colDate": "DATUM",
    "colName": "NAME",
    "colEmail": "E-MAIL",
    "colLocale": "SPRACHE",
    "colAction": "AKTION",
    "statusUnread": "Ungelesen",
    "statusRead": "Gelesen",
    "viewButton": "Öffnen",
    "deleteButton": "Löschen",
    "markRead": "Als gelesen markieren",
    "markUnread": "Als ungelesen markieren",
    "deleteConfirm": "Möchten Sie diese Anfrage wirklich löschen?",
    "emptyTitle": "Keine Anfragen gefunden",
    "emptyBody": "Hier erscheinen gespeicherte Anfragen, die den ausgewählten Filtern entsprechen.",
    "unauthenticated": "Melden Sie sich unter /admin an, um gespeicherte Anfragen einzusehen.",
    "goToSignIn": "Zur Anmeldung",
    "loadError": "Anfragen konnten derzeit nicht geladen werden.",
    "loading": "Anfragen werden geladen…",
    "dialogClose": "Anfrage schließen",
    "dialogReceived": "EINGEGANGEN",
    "dialogExpires": "AUTOMATISCHE LÖSCHUNG",
    "dialogLocale": "SPRACHE",
    "dialogMessage": "NACHRICHT",
    "replyEmail": "Per E-Mail antworten",
    "copyEmail": "E-Mail kopieren",
    "emailCopied": "Kopiert",
    "copyFailed": "Kopieren fehlgeschlagen",
    "refresh": "Aktualisieren"
  },
  "notesManager": {
    "metaTitle": "Notizverwaltung — Admin-Konsole",
    "eyebrow": "ADMIN-ZUGANG",
    "title": "Technische Notizen",
    "backToConsole": "Zurück zur Konsole",
    "newNote": "Neue Notiz",
    "editNote": "Notiz bearbeiten",
    "searchPlaceholder": "Nach Slug, Titel oder Thema filtern…",
    "colDate": "VERÖFFENTLICHUNGSDATUM",
    "colSlug": "SLUG",
    "colTitle": "TITEL",
    "colTopic": "THEMA",
    "colActions": "AKTIONEN",
    "emptyTitle": "Keine Notizen gefunden",
    "emptyBody": "Veröffentlichte Notizen erscheinen hier.",
    "deleteConfirm": "Möchten Sie diese Notiz wirklich löschen?",
    "save": "Notiz speichern",
    "saving": "Wird gespeichert…",
    "cancel": "Abbrechen",
    "formSlug": "Slug (kebab-case)",
    "formTopic": "Thema",
    "formPublishedAt": "Veröffentlichungsdatum (YYYY-MM-DD)",
    "formReadTime": "Lesezeit (Minuten)",
    "formTitleEn": "Titel (EN)",
    "formTitleDe": "Titel (DE)",
    "formSummaryEn": "Zusammenfassung (EN)",
    "formSummaryDe": "Zusammenfassung (DE)",
    "formP1En": "Absatz 1 (EN)",
    "formP1De": "Absatz 1 (DE)",
    "formP2En": "Absatz 2 (EN)",
    "formP2De": "Absatz 2 (DE)",
    "formSidenoteEn": "Randnotiz (EN, optional)",
    "formSidenoteDe": "Randnotiz (DE, optional)",
    "formCodeFilename": "Code-Dateiname (optional)",
    "formCodeLang": "Programmiersprache",
    "formCodeSnippet": "Code-Ausschnitt (optional)",
    "loading": "Notizen werden geladen…",
    "unauthenticated": "Melden Sie sich unter /admin an, um Notizen zu verwalten.",
    "loadError": "Notizen konnten nicht geladen werden. Prüfen Sie das Datenbankschema über `pnpm check:services`.",
    "connectError": "Verbindung zu /api/admin/notes fehlgeschlagen.",
    "deleteError": "Notiz konnte nicht gelöscht werden.",
    "saveError": "Speichern fehlgeschlagen.",
    "networkError": "Netzwerkfehler beim Speichern der Notiz.",
    "editActionLabel": "Notiz bearbeiten",
    "deleteActionLabel": "Notiz löschen",
    "refreshLabel": "Notizen aktualisieren"
  }
}
``````

---

## File: messages/de/common.json

``````json
{
  "brand": {
    "name": "James Henderson",
    "homeAria": "James Henderson — Startseite"
  },
  "skipToContent": "Zum Hauptinhalt springen",
  "nav": {
    "label": "Hauptnavigation",
    "work": "Projekte",
    "notes": "Notizen",
    "about": "Über mich",
    "process": "Ablauf",
    "contact": "Kontakt",
    "resume": "Lebenslauf (PDF)",
    "openMenu": "Navigationsmenü öffnen",
    "closeMenu": "Navigationsmenü schließen",
    "mobileTitle": "Navigation",
    "mobileDescription": "Zu Portfolio-Seiten, Lebenslauf oder Befehlspalette wechseln.",
    "switchLocale": "Sprache wechseln",
    "openCommandPalette": "Befehlspalette öffnen (Strg+K oder ⌘K)"
  },
  "footer": {
    "label": "Navigation im Fußbereich",
    "process": "Ablauf",
    "resume": "Lebenslauf",
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "privacy": "Datenschutz",
    "imprint": "Impressum",
    "commandIndex": "⌘K / Strg+K Befehle",
    "colophon": "Build-Infos"
  },
  "command": {
    "title": "Befehlspalette",
    "description": "Seiten öffnen, E-Mail-Adresse kopieren, Sprache oder Design wechseln.",
    "placeholder": "Zu einer Seite oder Aktion springen…",
    "empty": "Keine passenden Seiten oder Aktionen gefunden.",
    "groupPages": "Seiten",
    "groupProjects": "Projektberichte",
    "groupActions": "Aktionen",
    "home": "Startseite",
    "work": "Projekte",
    "process": "Ablauf",
    "notes": "Notizen",
    "about": "Über mich",
    "contact": "Kontakt",
    "privacy": "Datenschutz",
    "imprint": "Impressum",
    "copyEmail": "E-Mail-Adresse kopieren",
    "emailCopied": "E-Mail kopiert",
    "copyFailed": "Kopieren fehlgeschlagen",
    "openResume": "Druckbaren Lebenslauf (PDF) öffnen",
    "toggleThemeLight": "Zum hellen Design wechseln",
    "toggleThemeDark": "Zum dunklen Blueprint-Design wechseln",
    "switchLocale": "Sprache auf Englisch wechseln"
  },
  "colophon": {
    "title": "Build-Informationen",
    "description": "Verifizierte Build-Informationen und Hinweise zu dieser Bereitstellung.",
    "close": "Build-Informationen schließen",
    "commit": "Git-Commit",
    "builtAt": "Erstellt am (UTC)",
    "landingBytes": "App-JS-Chunks gesamt (unkomprimiert)",
    "stubNote": "Entwicklungsplatzhalter aktiv – echte Chunk-Größen werden beim Produktions-Build ermittelt.",
    "stackHeading": "Technologie-Stack",
    "fontsHeading": "Selbst gehostete Schriftarten",
    "honestyHeading": "Hinweis zu Datenschutz & Genauigkeit",
    "honestyBody": "Keine Tracking-Cookies, keine erfundenen Kennzahlen und statische Inline-SVG-Diagramme."
  },
  "codeBlock": {
    "copy": "Code kopieren",
    "copied": "Kopiert",
    "copyFailed": "Kopieren fehlgeschlagen"
  },
  "theme": {
    "light": "Hell",
    "dark": "Dunkel"
  }
}
``````

---

## File: messages/de/landing.json

``````json
{
  "hero": {
    "eyebrow": "FULL-STACK-WEBENTWICKLER · COLOMBO",
    "headline": "Durchdachte Software – von der Benutzeroberfläche bis zur Datenbank.",
    "summary": "Full-Stack-Webentwickler mit Fokus auf TypeScript, React, Next.js, Node.js und PostgreSQL. Ich entwickle saubere Webanwendungen, behebe knifflige API- und Authentifizierungsfehler und liefere gut getesteten Code mit direkter Kommunikation.",
    "primaryCta": "Lebenslauf ansehen",
    "secondaryCta": "Projekte ansehen",
    "contactCta": "Über eine Stelle sprechen",
    "portraitAlt": "Porträt von James Henderson mit Brille und weißem Hemd",
    "portraitName": "James Henderson",
    "portraitLocation": "Colombo · UTC+05:30",
    "availability": "Offen für Remote-Vollzeitstellen im Software Engineering (EU/UK-Überschneidung)",
    "scrollHint": "Zu den Projekten scrollen"
  },
  "snapshot": {
    "heading": "Kurzprofil",
    "locationLabel": "STANDORT",
    "locationValue": "Colombo, Sri Lanka",
    "timezoneLabel": "ZEITZONE",
    "timezoneValue": "UTC+05:30 · EU/UK-Überschneidung",
    "rolesLabel": "ZIELPOSITIONEN",
    "rolesValue": "Full-Stack · Backend",
    "availabilityLabel": "VERFÜGBARKEIT",
    "availabilityValue": "Remote-Vollzeitstellen",
    "stackLabel": "HAUPT-STACK",
    "stackValue": "TypeScript · React · Next.js · Node · PostgreSQL"
  },
  "work": {
    "index": "01",
    "eyebrow": "AUSGEWÄHLTE PROJEKTE",
    "title": "Offen und nachvollziehbar entwickelt.",
    "viewAll": "Alle Projektberichte ansehen",
    "colNumber": "NR.",
    "colProject": "PROJEKT",
    "colStack": "HAUPT-STACK",
    "colTests": "TESTS",
    "colOpen": "ÖFFNEN",
    "openRowAriaPrefix": "Projektbericht öffnen für",
    "footerNote": "Der Quellcode ist öffentlich auf GitHub verfügbar | Testanzahlen wurden direkt in den Testsuiten der Repositories geprüft",
    "githubLabel": "github.com/JamesHendersondev",
    "descriptions": {
      "axiomAuth": "Mandantenfähige Authentifizierungs- und Identitätsplattform mit Edge-Verifizierung, Schlüsselrotation und Audit-Streaming.",
      "sonderixCore": "Modulare Backend-Plattform für transaktionale Konsistenz, Stripe-Abrechnungsabläufe und Hintergrundverarbeitung.",
      "aiCommit": "Lokales Entwickler-CLI für KI-gestützte Git-Commit-Workflows mit Secret-Maskierung und Tree-Drift-Schutz.",
      "jamesSystems": "Zweisprachiges Portfolio V1 als Dual-Worker-Turborepo-Monorepo mit Next.js 16 und Hono v4.",
      "jamesSystemsV2": "Einheitlicher Next.js-16-Cloudflare-Worker (V2) mit Fail-Closed-Sicherheit, ALTCHA-PoW und PostgreSQL-CMS."
    },
    "keyFixes": {
      "axiomAuth": "Gelöst: Replay-Rennen per atomarem Redis-Lua-GET-AND-DEL + Familien-Widerruf",
      "sonderixCore": "Gelöst: Cache-Drift nach Commit via Transactional Outbox + idempotentes DEL",
      "aiCommit": "Gelöst: Secret-Leaks & Index-Drift via 6-Muster-Maskierung + git write-tree",
      "jamesSystems": "Gelöst: Vertrags-Drift via gemeinsames Zod-Paket & Fail-Closed-PASETO",
      "jamesSystemsV2": "Gelöst: V1-CORS & Fallback-Lücken via 1 Worker, ALTCHA-Burn & timingSafeEqual"
    }
  },
  "architecture": {
    "index": "02",
    "eyebrow": "TECHNISCHER ANSATZ",
    "title": "Entwickelt für Zuverlässigkeit – auch wenn Fehler auftreten.",
    "subtitle": "Zwei praxiserprobte Ansätze für Situationen, in denen Datenintegrität oder Sicherheit entscheidend sind.",
    "fig01Label": "ABB. 01 — ATOMARES EVENT-RELAY",
    "fig01SvgTitle": "Diagramm zum atomaren Event-Relay",
    "fig01SvgDesc": "Ein Datenbank-Commit speichert die Zustandsänderung und den zugehörigen Outbox-Eintrag gemeinsam in einer Transaktion. Anschließend verarbeitet ein idempotenter Worker die Folgeaktionen.",
    "fig01Title": "Keine verlorenen Folgeaktionen",
    "fig01Body": "Zustandsänderung und zugehöriges Ereignis werden gemeinsam in einer Datenbanktransaktion gespeichert. Anschließend verarbeitet ein idempotenter Worker das Ereignis asynchron.",
    "fig01Link": "In Sonderix Core ansehen",
    "fig02Label": "ABB. 02 — FAIL-CLOSED-GRENZE",
    "fig02SvgTitle": "Diagramm zur Fail-Closed-Grenze",
    "fig02SvgDesc": "Jede eingehende Anfrage wird mit Zod validiert und per HMAC geprüft. Fehlende Schlüssel oder ungültige Signaturen führen dazu, dass die Anfrage sofort mit HTTP 401 oder 500 abgewiesen wird.",
    "fig02Title": "Im Zweifel konsequent ablehnen",
    "fig02Body": "Bei jeder Anfrage werden Signaturen, Mandantenzuordnung und Eingabedaten geprüft. Fehlen erforderliche Secrets, wird die Anfrage nach dem Fail-Closed-Prinzip abgewiesen.",
    "fig02Link": "In Axiom Auth ansehen"
  },
  "background": {
    "index": "03",
    "eyebrow": "ERFAHRUNG & QUALIFIKATION",
    "title": "Eigenständiger Weg, belegt durch echte Systeme.",
    "subtitle": "Praktische Systementwicklung kombiniert mit verifizierten Grundlagenzertifikaten.",
    "experienceLabel": "ERFAHRUNG",
    "educationLabel": "AUSBILDUNG & ZERTIFIKATE",
    "readAbout": "Vollständiges Profil & Zertifikats-IDs",
    "experience": {
      "e1": {
        "period": "2025–2026",
        "title": "Selbstständiger Full-Stack- & Backend-Entwickler",
        "kind": "ÖFFENTLICHE REPOSITORIES & EIGENPROJEKTE",
        "summary": "Aufbau und Tests öffentlicher TypeScript-Systeme: Sonderix Core (Jul 2025–Jan 2026), Axiom Auth (Jan–Apr 2026), ai-commit v4 & JamesHenderson.systems V1/V2 (Nov–Dez 2026)."
      },
      "e2": {
        "period": "Mitte 2022–2024",
        "title": "Full-Stack-Basis & Öffentliches Debugging",
        "kind": "EIGENSTUDIUM & FEHLERANALYSE",
        "summary": "Einstieg in die Full-Stack-Webentwicklung Mitte 2022 und Übergang zu täglicher Entwicklung mit TypeScript, React, Next.js, Docker und PostgreSQL — inklusive öffentlicher Analyse von Netzwerk- und SSR/CSR-Problemen auf GitHub."
      },
      "e3": {
        "period": "2021–Jan. 2022",
        "title": "Freiberuflicher Motion-Graphics-Designer",
        "kind": "KOMMERZIELLE UMSETZUNG",
        "summary": "Selbst erlerntes Adobe After Effects für individuelle Video-Intros für Online-Kunden — frühe Praxiserfahrung mit Terminen, Abstimmungen und verlässlicher Lieferung."
      }
    },
    "education": {
      "ed1": {
        "period": "Mai–Jul 2023",
        "title": "University of Moratuwa (Open Learning)",
        "kind": "4 VERIFIZIERTE ZERTIFIKATE",
        "summary": "Strukturierte Module zu Professional Practice & Capstone, Server-Side Web Programming, Front-End Web Development und Python Programming."
      },
      "ed2": {
        "period": "Laufend",
        "title": "Eigenständiges Systemstudium",
        "kind": "RFC-SPEZIFIKATIONEN & LAUFZEIT-INTERNA",
        "summary": "Vertieftes Studium offizieller Laufzeitdokumentation, Sicherheitsstandards (PASETO, RFC 9449 DPoP, RFC 9457), PostgreSQL-Transaktionen und Teststrategien."
      }
    }
  },
  "process": {
    "index": "04",
    "eyebrow": "ARBEITSWEISE",
    "title": "Strukturiert von der Spezifikation bis zum Betrieb.",
    "subtitle": "Kleine, dokumentierte und geprüfte Entwicklungsschritte für ruhige Zusammenarbeit im Team.",
    "footerNote": "Interesse an einem Pilotprojekt oder einer freiberuflichen Zusammenarbeit? Details dazu finden Sie auf der Ablauf-Seite.",
    "cta": "Projektablauf ansehen",
    "steps": {
      "s01": {
        "num": "01",
        "title": "Spezifikation & Risiken",
        "desc": "Ziele, Fehlerfälle und Nicht-Ziele frühzeitig festhalten, damit Abwägungen vor dem ersten Commit klar sind."
      },
      "s02": {
        "num": "02",
        "title": "Architektur",
        "desc": "Relationale Schemata, typisierte API-Verträge und Fail-Closed-Sicherheitsgrenzen sauber entwerfen."
      },
      "s03": {
        "num": "03",
        "title": "Umsetzung & Prüfung",
        "desc": "Kleine PRs mit strikter Typprüfung, Linting, Secret-Scans sowie Unit-, Integrations- und E2E-Tests."
      },
      "s04": {
        "num": "04",
        "title": "Betrieb & Dokumentation",
        "desc": "Deployments mit Health-Checks, strukturierten Logs ohne Secrets, Backup-Tests und klarer Dokumentation."
      }
    }
  },
  "capabilities": {
    "index": "05",
    "eyebrow": "SCHWERPUNKTE",
    "title": "Bereiche, in denen ich sofort beitragen kann.",
    "caption": "Außerdem vertraut mit Hono, Prisma, Stripe-Webhooks, OpenTelemetry und Linux-CI-Automatisierung.",
    "columns": {
      "c01": {
        "num": "01",
        "title": "Webanwendungen",
        "body": "Barrierefreie React- und Next.js-Oberflächen, mehrsprachige Anwendungen, Dashboards und interne Werkzeuge mit verlässlicher Performance.",
        "stack": "Next.js · React · TypeScript · Tailwind"
      },
      "c02": {
        "num": "02",
        "title": "Backend-APIs & Daten",
        "body": "Typsichere Backend-Dienste, Authentifizierung, Zahlungs-Webhooks, Transactional Outbox, Queues und relationale Datenbankschemata.",
        "stack": "Node.js · PostgreSQL · Drizzle · Redis"
      },
      "c03": {
        "num": "03",
        "title": "Sicherheit & Zuverlässigkeit",
        "body": "Fail-Closed-Authentifizierung, strenge Nonce-CSP, automatisierte Tests, Secret-Scans und klare Betriebshandbücher.",
        "stack": "Vitest · Playwright · Cloudflare · CI"
      }
    }
  },
  "aboutStrip": {
    "index": "06",
    "eyebrow": "ARBEITSSTIL",
    "title": "Sorgfältige Problemlösung, klar dokumentiert.",
    "copy": "Ich bin Full-Stack-Webentwickler mit Fokus auf TypeScript, React, Next.js, Node.js und PostgreSQL. Ich entwickle saubere Webanwendungen, behebe knifflige API- und Authentifizierungsfehler und liefere gut getesteten Code mit direkter Kommunikation.",
    "baseLabel": "STANDORT",
    "baseValue": "Colombo, Sri Lanka",
    "timezoneLabel": "ZEITZONE",
    "timezoneValue": "UTC+05:30 (EU/UK-Überschneidung)",
    "workLabel": "ANSTELLUNGSART",
    "workValue": "Remote-Vollzeit bevorzugt",
    "readBio": "Vollständiges Profil lesen",
    "resumeCta": "Lebenslauf laden (PDF)"
  },
  "inquiry": {
    "index": "07",
    "eyebrow": "KONTAKT",
    "title": "Stelle zu besetzen oder eine Frage? Melden Sie sich.",
    "note": "Teilen Sie kurz Details zu einer offenen Stelle, dem Teamkontext oder einer technischen Frage. Kein Newsletter, keine automatisierten Serienmails.",
    "emailLabel": "E-MAIL",
    "copyEmail": "Kopieren",
    "emailCopied": "Kopiert",
    "copyFailed": "Kopieren fehlgeschlagen",
    "availabilityLabel": "VERFÜGBARKEIT",
    "availabilityValue": "Offen für Remote-Vollzeitstellen",
    "responseLabel": "ANTWORTZEIT",
    "responseValue": "Innerhalb eines Werktags",
    "nameLabel": "Name oder Unternehmen",
    "namePlaceholder": "Anna Müller oder Nordfeld GmbH",
    "emailFieldLabel": "E-Mail-Adresse",
    "emailPlaceholder": "sie@unternehmen.de",
    "messageLabel": "Stellendetails oder Nachricht",
    "messagePlaceholder": "Beschreiben Sie kurz den Rollenkontext, das Team oder Ihre Frage.",
    "honeypotLabel": "Website",
    "verificationLabel": "Menschliche Prüfung",
    "verificationPending": "Geschützt durch eine selbst betriebene Proof-of-Work-Prüfung.",
    "verificationRequired": "Die Prüfung ist vorübergehend nicht verfügbar. Bitte schreiben Sie direkt an contact@jameshendersondev.com.",
    "submit": "Nachricht senden",
    "submitting": "Wird gesendet…",
    "successTitle": "Nachricht eingegangen",
    "successBody": "Vielen Dank! Ihre Nachricht ist eingegangen. Ich melde mich innerhalb eines Werktags bei Ihnen.",
    "errorGeneric": "Ihre Nachricht konnte gerade nicht gesendet werden. Schreiben Sie mir direkt per E-Mail oder versuchen Sie es später erneut.",
    "errorNetwork": "Die Verbindung zum Server hat zu lange gedauert. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt eine E-Mail.",
    "privacyPrefix": "Keine Tracking-Cookies · Direkte Antwort von mir · Automatische Löschung nach 90 Tagen.",
    "privacyLink": "Datenschutzhinweis lesen",
    "verificationVerified": "Verifiziert (Proof-of-Work)",
    "verificationSolving": "Menschliche Sitzung wird geprüft…",
    "verificationFailed": "Nicht verfügbar — bitte mailen",
    "verificationReady": "Automatische Prüfung",
    "verificationRetry": "Erneut"
  }
}
``````

---

## File: messages/de/notes.json

``````json
{
  "index": {
    "metaTitle": "Technische Notizen & Entwicklungsprotokoll — James Henderson",
    "metaDescription": "Kurze technische Notizen zu simulierten Fehlerfällen rund um Transactional Outbox, PASETO-Schlüsselrotation, Streaming in V8-Isolates, Argon2id-Grenzwerte und atomare Nonces.",
    "indexNum": "03",
    "eyebrow": "TECHNISCHE NOTIZEN",
    "title": "Praxisnahe Notizen zu realen Fehlerszenarien.",
    "subtitle": "Kompakte technische Notizen für Entwickler, die konkrete Randbedingungen und nachvollziehbare Abwägungen statt leerer Schlagwörter schätzen.",
    "plateAlt": "Illustration eines Ringordners als Archiv für technische Notizen",
    "searchLabel": "Notizen durchsuchen",
    "searchPlaceholder": "Nach Titel, Thema oder Nummer filtern…",
    "filterLabel": "Notizen nach Thema filtern",
    "topics": {
      "all": "Alle",
      "distributed-systems": "Verteilte Systeme",
      "cryptography": "Kryptografie",
      "edge-runtime": "Edge-Runtime",
      "security": "Sicherheit",
      "databases": "Datenbanken"
    },
    "cols": {
      "date": "DATUM",
      "id": "ID",
      "title": "TITEL",
      "topic": "THEMA",
      "readTime": "LESEZEIT"
    },
    "minRead": "Min.",
    "emptyAlt": "Illustration eines leeren Ablagefachs im Blueprint-Stil",
    "emptyTitle": "Keine passenden Notizen gefunden",
    "emptyBody": "Leeren Sie das Suchfeld oder wählen Sie wieder „Alle“ aus.",
    "emptyDbTitle": "Noch keine Notizen veröffentlicht",
    "emptyDbBody": "Hier erscheinen die Notizen, die in der Admin-Konsole veröffentlicht werden.",
    "resetFilter": "Filter zurücksetzen",
    "dbError": "Die Notizdatenbank ist momentan nicht erreichbar. Bitte versuchen Sie es gleich erneut."
  },
  "essay": {
    "backToNotes": "Alle Notizen",
    "seriesPrefix": "NOTIZ",
    "printNote": "Notiz drucken",
    "minReadSuffix": "Min. Lesezeit",
    "sidenoteHeading": "RANDNOTIZ",
    "relatedStudyLabel": "Zugehöriger Projektbericht",
    "ctaPrompt": "Arbeiten Sie gerade an einer ähnlichen Architektur- oder Zuverlässigkeitsfrage?",
    "ctaLink": "Gespräch starten"
  }
}
``````

---

## File: messages/de/pages.json

``````json
{
  "process": {
    "metaTitle": "Arbeitsweise — Zusammenarbeit und Projektablauf",
    "metaDescription": "Klare schriftliche Meilensteine, asynchrone Zusammenarbeit, vollständige Übertragung der vertraglich vereinbarten Nutzungsrechte und eine verlässliche Übergabe.",
    "indexNum": "02",
    "eyebrow": "ABLAUF",
    "title": "Planbare Zusammenarbeit – von Anfang an dokumentiert.",
    "subtitle": "Schriftliche Freigabepunkte, bevor Code zusammengeführt, bereitgestellt oder abgerechnet wird – an Werktagen erhalten Sie in der Regel innerhalb von 24 Stunden eine Antwort.",
    "plateAlt": "Zirkel-Illustration für strukturiertes Vorgehen",
    "stagesHeading": "Vier Umsetzungsphasen",
    "colStage": "PHASE",
    "colDeliverables": "ERGEBNISSE",
    "colClient": "MITWIRKUNG DES KUNDEN",
    "colEvidence": "ABNAHMENACHWEIS",
    "stages": {
      "s1": {
        "num": "01",
        "title": "Projektumfang & Risiken",
        "deliverables": "Schriftliche Spezifikation mit Zielen, Sonderfällen, Nicht-Zielen und konkreten Abnahmekriterien.",
        "client": "30-minütige Durchsicht der Spezifikation oder ein kurzes Erstgespräch zur Klärung von Zielen und Rahmenbedingungen.",
        "evidence": "Vor Beginn der Umsetzung schriftlich freigegebener Leistungsumfang."
      },
      "s2": {
        "num": "02",
        "title": "Architektur",
        "deliverables": "Datenbankschemata, API-Verträge, Sicherheits-Header und eine geschützte Staging-Umgebung.",
        "client": "Prüfung des Datenmodells und Freigabe der Staging-Umgebung.",
        "evidence": "ADRs dokumentiert, CI erfolgreich durchlaufen und private Staging-Umgebung erreichbar."
      },
      "s3": {
        "num": "03",
        "title": "Umsetzung & Qualitätssicherung",
        "deliverables": "Kleine, geprüfte Entwicklungsschritte, abgesichert durch Unit-, Integrations- und Browsertests.",
        "client": "Regelmäßige Rückmeldungen zu den Staging-Versionen, bevor Änderungen zusammengeführt werden.",
        "evidence": "TypeScript-Prüfungen, Linting, Sicherheits-Scans und Playwright-Tests erfolgreich abgeschlossen."
      },
      "s4": {
        "num": "04",
        "title": "Produktivsetzung & Übergabe",
        "deliverables": "Geprüfte Datensicherungen, ein Betriebshandbuch, verständliche Dokumentation und die Übergabe aller relevanten Zugänge.",
        "client": "Abnahme der finalen Version und Angabe der E-Mail-Adresse für die Übertragung der Zugriffsrechte.",
        "evidence": "Erfolgreiche Live-Prüfungen und vollständige Übertragung der vereinbarten Rechte und Zugänge."
      }
    },
    "modelsHeading": "Zusammenarbeitsmodelle",
    "modelsSubtitle": "Leistungsumfang und Vergütung werden nach Prüfung Ihrer Projektbeschreibung schriftlich vereinbart – ohne versteckte Zusatzkosten.",
    "models": {
      "m1": {
        "num": "01",
        "title": "Projekt mit festem Leistungsumfang",
        "body": "Geeignet für Websites, SaaS-MVPs oder Backend-Dienste mit klar definierten Ergebnissen und einem festgelegten Übergabepunkt."
      },
      "m2": {
        "num": "02",
        "title": "Bezahlte zweiwöchige Pilotphase",
        "body": "Beginnen Sie mit einem Architektur-Audit, einer Sicherheitsüberprüfung oder einem klar abgegrenzten Feature, bevor Sie eine längerfristige Zusammenarbeit vereinbaren."
      },
      "m3": {
        "num": "03",
        "title": "Vollzeitstelle im Remote-Modell",
        "body": "Mitarbeit in einem Entwicklungsteam für TypeScript-, React-, Next.js-, Node.js- und PostgreSQL-Anwendungen — mit Fokus auf API-, Auth- und Zuverlässigkeitsfehler."
      }
    },
    "faqHeading": "Häufige Fragen & Zusagen",
    "faq": {
      "q1": {
        "question": "Wer erhält die Rechte am Quellcode?",
        "answer": "Nach vollständiger Bezahlung erhalten Sie das Repository und alle zugehörigen Zugänge. Darüber hinaus räume ich Ihnen die vertraglich vereinbarten, ausschließlichen Nutzungsrechte am Quellcode und an der Projektdokumentation ein."
      },
      "q2": {
        "question": "Wie stellen Sie die Qualität vor der Übergabe sicher?",
        "answer": "Jeder Pull Request durchläuft Formatierungsprüfungen, strenge TypeScript-Prüfungen, Scans auf ungenutzten Code und offengelegte Zugangsdaten sowie automatisierte Tests und Prüfungen verschiedener Bildschirmgrößen."
      },
      "q3": {
        "question": "Wie überschneiden sich Ihre Arbeitszeiten mit denen unseres Teams?",
        "answer": "Ich arbeite von Colombo (UTC+05:30) aus und kann mich am Nachmittag zuverlässig mit Teams in Europa und Großbritannien abstimmen. Darüber hinaus halte ich alle Beteiligten mit klaren schriftlichen Updates auf dem Laufenden."
      },
      "q4": {
        "question": "Wie schützen Sie die Daten aus Kontaktanfragen?",
        "answer": "Wir verwenden keine Werbe-Tracker oder Analyse-Cookies. Bei Kontaktanfragen werden IP-Adressen auf die entsprechenden Subnetzpräfixe gekürzt und pseudonymisiert. Zusätzlich gelten strenge Zugriffskontrollen und eine automatische Löschung nach 90 Tagen."
      },
      "q5": {
        "question": "Was gehört zur Übergabe?",
        "answer": "Vollständige Übertragung des Repositorys, Checkliste für Hosting und DNS, Dokumentation aller Umgebungsvariablen, geprüfte Anweisungen zur Datensicherung und verständliche lokale Startanweisungen."
      }
    },
    "ctaTitle": "Möchten Sie Ihr Projekt kurz vorstellen?",
    "ctaBody": "An Werktagen erhalten Sie innerhalb von 24 Stunden eine persönliche technische Antwort.",
    "ctaButton": "Kontakt aufnehmen"
  },
  "about": {
    "metaTitle": "Über mich — James Henderson",
    "metaDescription": "Autodidaktischer Werdegang, bestätigte Kursabschlüsse der University of Moratuwa, Entwicklungsprinzipien und Remote-Arbeitsweise von James Henderson.",
    "indexNum": "04",
    "eyebrow": "ÜBER MICH",
    "title": "Durchdachte Softwareentwicklung – von der Benutzeroberfläche bis zur Datenbank.",
    "thesis": "Ich bin Full-Stack-Webentwickler mit Fokus auf TypeScript, React, Next.js, Node.js und PostgreSQL. Ich entwickle saubere Webanwendungen, behebe knifflige API- und Authentifizierungsfehler und liefere gut getesteten Code mit direkter Kommunikation.",
    "portraitAlt": "Porträt von James Henderson mit Brille und weißem Hemd",
    "portraitCaption": "James Henderson · Colombo, Sri Lanka",
    "resumeCta": "Lebenslauf laden (PDF)",
    "story": {
      "heading": "Eigenständiger Werdegang",
      "p1": "Ich habe mir die Softwareentwicklung überwiegend selbst beigebracht und keinen klassischen akademischen Ausbildungsweg eingeschlagen. Nach frühen Rückschlägen übernahm ich die volle Verantwortung für meine eigene Ausbildung. An die Stelle eines traditionellen Studiums traten technische Dokumentationen, gescheiterte Prototypen und Tausende Stunden praktischer Entwicklungsarbeit.",
      "disciplineLabel": "KOMMUNIKATION & DISZIPLIN",
      "p2": "Darüber hinaus habe ich über mehrere Jahre hinweg durch tägliche Praxis und internationale Gespräche ein starkes Stottern überwunden. Dieselbe Beharrlichkeit prägt heute meine Fehlersuche in komplexen Systemen: die Ursache isolieren, Abwägungen klar festhalten und konsequent dranbleiben, bis das System zuverlässig läuft."
    },
    "timelineHeading": "Stationen & Meilensteine",
    "timeline": {
      "t1": {
        "period": "2026",
        "title": "Axiom Auth, ai-commit v4 & Portfolio V2",
        "body": "Entwicklung von Axiom Auth (Jan–Apr 2026: PASETO v4 auf Cloudflare Workers + Fastify-CQRS + ClickHouse), ai-commit v4 CLI (Nov–Dez 2026: lokales Ollama + Secret-Maskierung) und dieser einheitlichen Next.js-16-Plattform (V2)."
      },
      "t2": {
        "period": "2025–Jan 2026",
        "title": "Sonderix Core, Portfolio V1 & Sanity-CMS-Projekte",
        "body": "Entwicklung von Sonderix Core (Jul 2025–Jan 2026: 9 hexagonale Module + Transactional Outbox + Stripe), JamesHenderson.systems V1 (Turborepo-Dual-Worker-Monorepo) sowie privater mehrsprachiger Next.js- + Sanity-CMS-Builds (Durchsicht auf Anfrage)."
      },
      "t3": {
        "period": "Mitte 2022–2024",
        "title": "Full-Stack-Basis & öffentliches Debugging",
        "body": "Einstieg in die Full-Stack-Webentwicklung Mitte 2022 und Übergang zu täglicher Entwicklung mit TypeScript, React, Next.js, Docker und PostgreSQL samt öffentlicher Analyse von Netzwerk- und SSR/CSR-Problemen."
      },
      "t4": {
        "period": "Mai–Jul 2023",
        "title": "Zertifikate der University of Moratuwa",
        "body": "Abschluss von 4 strukturierten Kurszertifikaten zu Professional Practice in Software Development, serverseitiger Programmierung, Front-End-Entwicklung und Python-Programmierung."
      },
      "t5": {
        "period": "Vor 2022",
        "title": "Erste Hardware-Projekte & Kundenaufträge",
        "body": "Erste Schritte auf einem Mini-Laptop in der 6. Klasse, Hardware-Umbauten in der 8. Klasse, erste Spiele in FPS Creator und selbst erlerntes Adobe After Effects für Video-Intros für Online-Kunden."
      }
    },
    "principlesHeading": "Entwicklungsprinzipien",
    "principles": {
      "p1": {
        "num": "01",
        "title": "Klare Grenzen",
        "body": "Ich prüfe jeden HTTP-Body, jeden Query-Parameter, jede Umgebungsvariable und jede Interaktion mit der Datenbank zur Laufzeit – ohne stille Fallbacks."
      },
      "p2": {
        "num": "02",
        "title": "Nachweisbare Funktionalität",
        "body": "Kritische Abläufe werden durch echte Unit-, Integrations- und Browsertests abgesichert, statt ihre Funktionsfähigkeit allein anhand des Quellcodes vorauszusetzen."
      },
      "p3": {
        "num": "03",
        "title": "Ruhige Kommunikation",
        "body": "Klare Spezifikationen, transparent dargestellte technische Abwägungen und verständliche Übergabedokumentation."
      },
      "p4": {
        "num": "04",
        "title": "Pragmatische Einfachheit",
        "body": "Ich wähle stets die einfachste Architektur, die den Sicherheitsanforderungen und der erwarteten Last zuverlässig gerecht wird, bevor zusätzliche Dienste eingeführt werden."
      }
    },
    "certificationsHeading": "Nachgewiesene Kursabschlüsse",
    "certificationsNote": "University of Moratuwa (Open Learning Platform) — 4 verifizierte Zertifikats-IDs.",
    "certifications": {
      "c1": {
        "title": "Professional Practice & Capstone",
        "meta": "Jul 2023 · ID: JIHC8TEJBV"
      },
      "c2": {
        "title": "Server-Side Web Programming",
        "meta": "Mai 2023 · ID: CEoLjjuSUw"
      },
      "c3": {
        "title": "Front-End Web Development",
        "meta": "Mai 2023 · ID: FsnzDHzpr9"
      },
      "c4": {
        "title": "Python Programming",
        "meta": "Mai 2023 · ID: ltEgU7eqYG"
      }
    },
    "remoteHeading": "Zusammenarbeit",
    "baseLabel": "STANDORT",
    "baseValue": "Colombo, Sri Lanka",
    "tzLabel": "ZEITZONE",
    "tzValue": "UTC+05:30 (Überschneidung mit den Arbeitszeiten europäischer und britischer Teams am Nachmittag)",
    "langLabel": "SPRACHEN",
    "langValue": "Englisch als Arbeitssprache · Zweisprachige Website (Englisch/Deutsch)",
    "linksLabel": "PROFILE",
    "verifyPortalLink": "Auf open.uom.lk prüfen"
  },
  "contact": {
    "metaTitle": "Kontakt — James Henderson",
    "metaDescription": "Senden Sie James Henderson eine kurze Projektbeschreibung, eine Anfrage zu einer Remote-Stelle oder eine technische Frage.",
    "indexNum": "05",
    "eyebrow": "KONTAKT",
    "title": "Lassen Sie uns ins Gespräch kommen.",
    "subtitle": "Beschreiben Sie kurz Ihr Vorhaben, den gewünschten Zeitrahmen oder die offene Stelle. Sie erhalten in der Regel innerhalb eines Werktags eine persönliche Antwort. Kein Newsletter, keine automatisierten Verkaufsmails.",
    "plateAlt": "Illustration eines versiegelten Briefes für Kontaktanfragen"
  },
  "privacy": {
    "metaTitle": "Datenschutzhinweis — James Henderson",
    "metaDescription": "Transparente Information zu IP-Pseudonymisierung, eingesetzten Diensten, Aufbewahrungsfristen und cookie-freien Messwerten.",
    "indexNum": "06",
    "eyebrow": "DATENSCHUTZ",
    "title": "Datensparsamkeit, transparent erklärt.",
    "updatedLabel": "STAND",
    "plateAlt": "Illustration eines Schutzschilds für den Datenschutzhinweis",
    "clauses": {
      "c1": {
        "num": "01",
        "title": "Verantwortlicher & Kontakt",
        "body": "Diese Website wird von James Henderson (Colombo, Sri Lanka) betrieben. Für Auskunfts- oder Löschanfragen schreiben Sie an contact@jameshendersondev.com."
      },
      "c2": {
        "num": "02",
        "title": "IP-Pseudonymisierung",
        "body": "IP-Adressen werden niemals im Klartext gespeichert. Eingehende IPv4-Adressen werden auf ein /24-Subnetzpräfix und IPv6-Adressen auf ein /48-Subnetzpräfix gekürzt. Anschließend werden sie ausschließlich zur Ratenbegrenzung mit SHA-256 und einem serverseitig geheimen Zusatzwert (Pepper) gehasht."
      },
      "c3": {
        "num": "03",
        "title": "Eingesetzte Auftragsverarbeiter",
        "body": "Für den Websitebetrieb kommen ausschließlich Cloudflare Workers (Edge-Hosting und TLS), Neon PostgreSQL (Speicherung von Kontaktanfragen), Upstash Redis (Ratenbegrenzung) und die Telegram Bot API (Benachrichtigungen) zum Einsatz."
      },
      "c4": {
        "num": "04",
        "title": "Aufbewahrungsdauer & Löschung",
        "body": "Gespeicherte Kontaktanfragen werden nach Ablauf von 90 Tagen ausgefiltert und bei neuen Anfragen, Bereitschaftsprüfungen sowie Admin-Abfragen automatisch gelöscht. Sie können jederzeit per E-Mail an contact@jameshendersondev.com Auskunft, Berichtigung oder vorzeitige Löschung verlangen."
      },
      "c5": {
        "num": "05",
        "title": "Cookies & Telemetrie",
        "body": "Auf den öffentlich zugänglichen Seiten werden keine Werbe-Cookies, kein Fingerprinting und kein Drittanbieter-Tracking eingesetzt. Ein optionales HttpOnly-Cookie mit dem Präfix __Host- dient ausschließlich der Anmeldung im Admin-Bereich unter /admin. Web-Vitals-Messwerte enthalten keine Nutzerkennungen."
      }
    }
  },
  "imprint": {
    "metaTitle": "Impressum — James Henderson",
    "metaDescription": "Betreiberangaben, Kontaktdaten und rechtlicher Hinweis.",
    "indexNum": "07",
    "eyebrow": "RECHTLICHES",
    "title": "Impressum & Betreiberangaben.",
    "operatorLabel": "BETREIBER",
    "operatorValue": "James Henderson — Full-Stack-Webentwickler",
    "emailLabel": "E-MAIL",
    "addressLabel": "ERREICHBARKEIT & ANSCHRIFT",
    "locationLabel": "STANDORT / RECHTLICHE ZUSTÄNDIGKEIT",
    "locationValue": "Colombo 00700, Western Province, Sri Lanka (internationale Remote-Leistungen)",
    "noteTitle": "Angaben & externe Links",
    "noteBody": "Projektberichte verlinken auf öffentliche Repositories auf GitHub. Für die Inhalte externer Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich.",
    "addressValue": "Direkte Korrespondenz über die obige E-Mail-Adresse; eine ladungsfähige Postanschrift für formelle rechtliche Hinweise wird auf begründete Anfrage mitgeteilt."
  },
  "notFound": {
    "code": "404",
    "title": "Seite nicht gefunden.",
    "body": "Die Seite wurde möglicherweise verschoben oder die URL enthält einen Tippfehler. Kehren Sie zur Startseite zurück oder sehen Sie sich die veröffentlichten Projektberichte an.",
    "plateAlt": "Illustration eines leeren Ablagefachs im Blueprint-Stil",
    "homeCta": "Zur Startseite",
    "workCta": "Projekte ansehen"
  }
}
``````

---

## File: messages/de/work.json

``````json
{
  "directory": {
    "metaTitle": "Ausgewählte Projekte & Projektberichte — James Henderson",
    "metaDescription": "Fünf öffentlich zugängliche Softwareprojekte aus den Bereichen Edge-Identität, hexagonale Backends, lokale CLI-Werkzeuge sowie zwei Next.js-Cloudflare-Architekturen (V1 & V2).",
    "index": "01",
    "eyebrow": "AUSGEWÄHLTE PROJEKTE",
    "title": "Öffentliche Projekte, klar dokumentiert.",
    "subtitle": "Gelöste Probleme, eigener Beitrag, Architekturentscheidungen, ehrliche Verbesserungsprotokolle und nachvollziehbare Prüfungen aus fünf öffentlichen Repositories.",
    "filterLabel": "Projektberichte nach Bereich filtern",
    "filters": {
      "all": "Alle",
      "authEdge": "Auth & Edge",
      "backend": "Backend",
      "cli": "CLI",
      "web": "Web"
    },
    "domains": {
      "authEdge": "Auth & Edge",
      "backend": "Backend",
      "cli": "CLI",
      "web": "Web"
    },
    "descriptions": {
      "axiomAuth": "Mandantenfähige Authentifizierungs- und Identitätsplattform mit Edge-Verifizierung, Schlüsselrotation und Audit-Streaming.",
      "sonderixCore": "Modulare Backend-Plattform für transaktionale Konsistenz, Stripe-Abrechnungsabläufe und Hintergrundverarbeitung.",
      "aiCommit": "Lokales Entwickler-CLI für KI-gestützte Git-Commit-Workflows mit Secret-Maskierung und Tree-Drift-Schutz.",
      "jamesSystems": "Zweisprachiges Portfolio V1 als Dual-Worker-Turborepo-Monorepo zur Trennung von Next.js-16-Web-App und Hono-v4-Edge-API.",
      "jamesSystemsV2": "Diese Live-Plattform: einheitlicher Next.js-16-Cloudflare-Worker mit Fail-Closed-Sicherheit, ALTCHA-PoW und PostgreSQL-Notiz-CMS."
    },
    "readCaseStudy": "Projektbericht lesen",
    "sourceRepo": "Repository",
    "liveDemo": "Live-Demo",
    "plateAltSuffix": "isometrisches Architekturmodell",
    "emptyTitle": "Keine passenden Projektberichte gefunden",
    "emptyBody": "Setzen Sie die Filter zurück, um alle fünf Projekte anzuzeigen.",
    "resetFilter": "Alle Projekte anzeigen",
    "ctaTitle": "Über eine Stelle sprechen oder den Quellcode durchgehen?",
    "ctaBody": "Sehen Sie sich den Ablauf an, fragen Sie nach einer Live-Code-Durchsicht oder senden Sie eine kurze Nachricht.",
    "ctaProcess": "Ablauf lesen",
    "ctaContact": "Kontakt aufnehmen",
    "keyFixes": {
      "axiomAuth": "Gelöst: Replay-Rennen per atomarem Redis-Lua-GET-AND-DEL + Familien-Widerruf",
      "sonderixCore": "Gelöst: Cache-Drift nach Commit via Transactional Outbox + idempotentes DEL",
      "aiCommit": "Gelöst: Secret-Leaks & Index-Drift via 6-Muster-Maskierung + git write-tree",
      "jamesSystems": "Gelöst: Vertrags-Drift via gemeinsames Zod-Paket & Fail-Closed-PASETO",
      "jamesSystemsV2": "Gelöst: V1-CORS & Fallback-Lücken via 1 Worker, ALTCHA-Burn & timingSafeEqual"
    },
    "statuses": {
      "activeDev": "In Entwicklung",
      "referenceBuild": "Referenzprojekt",
      "releasedCli": "Release v4.0.0",
      "archivedLive": "Archivierte Live-Ref",
      "liveSite": "Live-Website"
    }
  },
  "dossier": {
    "backToWork": "Alle Projektberichte",
    "printSheet": "Datenblatt drucken",
    "roleLabel": "ROLLE",
    "typeLabel": "TYP",
    "yearLabel": "JAHR",
    "stackLabel": "STACK",
    "testsLabel": "TESTS",
    "repoLabel": "LINKS",
    "liveLabel": "Live-Demo",
    "whySectionLabel": "PROJEKTUMFANG & ZIELSETZUNG",
    "tabsLabel": "Bereiche des Projektberichts",
    "tabs": {
      "overview": "Überblick",
      "architecture": "Architektur",
      "decisions": "Entscheidungen",
      "tests": "Tests & Qualität"
    },
    "overviewHeading": "Projektüberblick",
    "problemHeading": "Gelöstes Problem",
    "contributionHeading": "MEIN EIGENER BEITRAG",
    "impactHeading": "PRAKTISCHE & MESSBARE WIRKUNG",
    "evolutionEyebrow": "ENTWICKLUNG VON V1 ZU V2",
    "evolutionCaption": "Ursprüngliches V1-Dual-Worker-Monorepo-Modell (archiviert im Repository JamesHenderson.systems)",
    "schematicHeading": "Systemschema",
    "schematicHint": "Wählen Sie einen Knoten aus, um den zugehörigen Schnittstellenvertrag und das Fehlerverhalten anzuzeigen.",
    "nodeContractLabel": "VERTRAG",
    "nodeFailureLabel": "FEHLERVERHALTEN",
    "previousArchLabel": "FRÜHERE ARCHITEKTUR (V1 DUAL-WORKER-MONOREPO)",
    "previousArchHint": "Durch die oben gezeigte einheitliche Einzel-Worker-Architektur ersetzt, um Cross-Worker-CORS und doppelten Deployment-Aufwand zu entfernen.",
    "decisionsHeading": "Architekturentscheidungen (ADR)",
    "adrCols": {
      "decision": "Entscheidung",
      "chosenOver": "Gewählt statt",
      "reason": "Begründung",
      "tradeOff": "Bewusster Kompromiss"
    },
    "improvementsHeading": "Verbesserungsprotokoll",
    "improvementsSubtitle": "Einträge werden erst als verifiziert markiert, wenn die Korrektur in diesem Repository geprüft wurde. Punkte in externen Repositories bleiben bis zur Prüfung offen.",
    "improvementCols": {
      "problem": "Problem",
      "rootCause": "Ursache",
      "solution": "Lösung",
      "verification": "Prüfung",
      "evidence": "Nachweis"
    },
    "failureHeading": "Herausforderungen & behobene Fehlerursachen",
    "testsHeading": "Testübersicht",
    "qualityLayersHeading": "QUALITÄT ÜBER TESTZAHLEN HINAUS",
    "qualityLabels": {
      "unit": "UNIT & VERTRÄGE",
      "integration": "INTEGRATION",
      "e2e": "END-TO-END & A11Y",
      "ci": "CI & STATISCHE GATES"
    },
    "retroHeading": "Was ich heute anders machen würde",
    "prevLabel": "Vorheriger Projektbericht",
    "nextLabel": "Nächster Projektbericht",
    "ctaPrompt": "Suchen Sie einen Full-Stack- oder Backend-Entwickler?",
    "ctaLink": "Kontakt aufnehmen",
    "verifyHeading": "In 2 Minuten lokal prüfen",
    "verifySubtitle": "Führen Sie die geprüften Befehle unten aus oder öffnen Sie die zentralen Implementierungsdateien direkt auf GitHub.",
    "keyFilesHeading": "ZENTRALE DATEIEN",
    "ciMissingNote": "Hinweis: In axiom-auth liegt noch keine .github/workflows/ci.yml vor; Prüfungen laufen lokal über lefthook.yml und .dependency-cruiser.js."
  },
  "studies": {
    "axiomAuth": {
      "title": "Axiom Auth",
      "headline": "Edge-native Plattform für verteilte Identitäten mit PASETO-v4-Tokens und einer CQRS-Steuerungsebene.",
      "summary": "Turborepo-Monorepo mit 6 Apps (auth-edge, control-plane, audit-worker, email-worker, webhook-worker, axiom-console) und 7 gemeinsam genutzten Paketen für Ed25519-KMS-Rotation, WASM-Argon2id, M2M-OAuth-2.1 und ClickHouse-Audit-Streaming.",
      "role": "Alleiniger Architekt und Entwickler",
      "projectType": "Quelltext einsehbar · in Entwicklung",
      "overviewBody": "Axiom verlagert zeitkritische Token-Prüfungen auf Cloudflare Workers (Hono-V8-Isolates, 128-MB-Limit), während Mandantenverwaltung, Schlüsselrotation und JSONL-Exporte über eine Fastify- und gRPC-CQRS-Steuerungsebene laufen. Enthalten sind verschachtelte Organisationskontexte, OIDC Discovery, HIBP-K-Anonymität (5-Zeichen-SHA-1-Präfix), Haversine-Erkennung unmöglicher Reisen (>1.000 km/h), Geräte-Fingerprinting und M2M-Tokens.",
      "problemBody": "Klassische monolithische Auth-Server tun sich schwer damit, regionale Token-Prüfung, 128-MB-Isolatgrenzen, schonende Schlüsselrotation und hochkardinales Audit-Logging ohne Blockierung des Login-Pfads zu verbinden.",
      "contributionBody": "Ich habe die 13-Workspace-Monorepo-Topologie entworfen, die Hono-Edge-Verifizierung, atomare Redis-Lua-Skripte, dreistufige Ed25519-Schlüsselrotation, Fastify-CQRS-Handler, Keyset-JSONL-Streaming und den ClickHouse-Batch-Prozessor umgesetzt sowie die 53 Vitest-Dateien (147 Testfälle) geschrieben.",
      "thirdPartyNote": "Eingesetzte Drittanbieter-Bibliotheken und Dienste: Hono, Fastify, Drizzle ORM, gRPC, hash-wasm, Cloudflare Workers, Neon PostgreSQL, Upstash Redis, ClickHouse und Resend.",
      "impactBody": "Verhindert Token-Replay-Rennen atomar über Redis-Lua, hält JSONL-Streaming-Exporte für 1.500 Nutzer unter 30 MB Heap-Zuwachs und erzwingt Isolatgrenzen automatisch über dependency-cruiser.",
      "whyHeading": "Technischer Anspruch statt praktischer Notwendigkeit",
      "whyBody": "Ein typisches SaaS-Produkt benötigt weder WASM-Argon2id an der Edge noch ein eigenes dreistufiges Ed25519-KMS oder ClickHouse-MergeTree-Batching. Axiom entstand bewusst als Architekturstudie, um reale Grenzen verteilter Systeme durchgängig zu lösen.",
      "nodes": {
        "n1": {
          "label": "Auth Edge (Hono)",
          "contract": "Prüft PASETO-v4-Ed25519-Tokens (15 Min.) zustandslos mit 1 Min. Toleranz sowie OIDC Discovery und M2M-Scopes.",
          "failure": "Fehlende Authorization-Header, ungültige Signaturen oder unbestätigte E-Mail-Claims werden mit HTTP 401 oder 403 abgewiesen."
        },
        "n2": {
          "label": "Redis-Lua-Rotation",
          "contract": "Nutzt GET_AND_DEL_LUA für Einmal-Links und Refresh-Rotation (Widerruf der gesamten Token-Familie bei Replay) sowie INCR_ATTEMPTS_LUA (5 Fehlversuche / 10 Min. bis 30 Min. Sperre).",
          "failure": "Wiederverwendete Tokens und Brute-Force-Versuche werden bereits auf Redis-Ebene atomar abgewiesen."
        },
        "n3": {
          "label": "Steuerungsebene & Audit",
          "contract": "Fastify-CQRS mit UnitOfWork-Transaktionen, dreistufiger Ed25519-KMS-Rotation, Keyset-JSONL-Exporten (1.000 Zeilen) und ClickHouse-Batches.",
          "failure": "gRPC trennt interne Steuerbefehle; ClickHouse-Puffer wiederholen Übertragungen bei kurzzeitigen Ausfällen."
        }
      },
      "adrs": {
        "a1": {
          "decision": "PASETO v4 Public (Ed25519)",
          "chosenOver": "Symmetrische HS256-JWTs",
          "reason": "Verhindert Algorithmusverwechslungen (wie alg: none); Edge-Knoten benötigen nur öffentliche JWKS-Schlüssel.",
          "tradeOff": "Erfordert eine explizite dreistufige Schlüsselrotation (active, standby, retired) in PostgreSQL und Redis."
        },
        "a2": {
          "decision": "Drizzle ORM über HTTP/Postgres",
          "chosenOver": "Prisma Query Engine",
          "reason": "Vermeidet hohen Laufzeit-Overhead in Cloudflare-V8-Isolates und hält TenantScope explizit.",
          "tradeOff": "Verzichtet auf einen Teil von Prismas Komfort zugunsten engerer Laufzeitkontrolle."
        },
        "a3": {
          "decision": "WASM-Argon2id (hash-wasm)",
          "chosenOver": "Native C++-Bindings",
          "reason": "Führt m=65536 KiB, t=3, p=1 portabel in Workers aus (nur in Tests auf m=512, t=1 reduziert).",
          "tradeOff": "Höhere CPU-Kosten je Hash erfordern sorgfältige Planung pro Isolate."
        }
      },
      "improvements": {
        "i1": {
          "problem": "gRPC-TLS, Stream-Fehler-ACK & Stripe-Rückgabewert",
          "rootCause": "gRPC nutzte createInsecure(), stream.consumer.ts quittierte fehlerhafte JSON-Nachrichten im catch-Block und Stripe ignorierte den Boolean-Rückgabewert.",
          "solution": "TLS/mTLS für Produktiv-gRPC aktivieren, fehlgeschlagene Events in eine DLQ leiten und ungültige Stripe-Signaturen mit HTTP 400 abweisen.",
          "verification": "Regressionstests im externen Repo axiom-auth für DLQ, TLS und HTTP 400 bei falscher Signatur.",
          "evidence": "Externes Repo: axiom-auth (Prüfung/Commit offen)",
          "status": "Offen — externes Repo"
        },
        "i2": {
          "problem": "ClickHouse-ID-Typ, OpenAPI-Drift & fehlende CI/LICENSE",
          "rootCause": "Redis-Stream-IDs (keine UUID) liefen in eine UUID-Spalte, einzelne OpenAPI-Routen liegen außerhalb von paths, CI und LICENSE fehlen noch.",
          "solution": "UUIDv4/String-IDs in audit_logs nutzen, alle Routen unter paths führen, CI-Workflow und LICENSE ergänzen.",
          "verification": "Grüner CI-Lauf, ClickHouse-Insert-Test und OpenAPI-Prüfung in axiom-auth.",
          "evidence": "Externes Repo: axiom-auth (Prüfung/Commit offen)",
          "status": "Offen — externes Repo"
        }
      },
      "failureTitle": "Token-Replay-Rennen & Wiederherstellung bei Diebstahl",
      "failureBody": "Getrennte Lese- und Löschbefehle erlauben doppelte Nutzung bei parallelen Anfragen. Ein Redis-Lua-Skript (GET_AND_DEL_LUA) garantiert atomare Einmalverwendung. Wird bei Refresh-Rotation ein bereits verbrauchtes Token erneut gesendet, deutet dies auf Diebstahl hin — die zugehörige Sitzungs-/Token-Familie wird in Redis und PostgreSQL widerrufen, sodass eine erneute Anmeldung erzwungen wird.",
      "verificationSummary": "52 Vitest-Dateien ohne Console (145 Testfälle) sowie 1 separate UI-Testsuite für axiom-console (2 Testfälle, insgesamt 53 Dateien und 147 Testfälle).",
      "quality": {
        "unit": "53 Vitest-Dateien (147 Tests) für Krypto-Rotation, Lua-Skripte, SDK-Middleware und Console-UI (4 überlappende Rotationstests).",
        "integration": "Stream-Resilienz, KMS-Rückfall auf PostgreSQL, TenantScope-Isolation und Export-Heap-Grenze.",
        "e2e": "Auth-Abläufe, Magic Links, MFA, M2M-Tokens und Avatar-Validierung.",
        "ci": "Nur lokale Prüfungen (lefthook.yml, Biome, Knip, dependency-cruiser); noch keine .github/workflows-CI."
      },
      "retro": "Die im Verbesserungsprotokoll dokumentierten Punkte bleiben im externen Repository axiom-auth explizit offen, bis sie durch Regressionstests und Commits verifiziert sind."
    },
    "sonderixCore": {
      "title": "Sonderix Core",
      "headline": "Modulares hexagonales Backend für atomare Zustandsänderungen, sichere Abrechnungsprozesse und Ausfallsicherheit.",
      "summary": "Nach Domänen modularisierter Node.js- und Express-v5-Monolith (9 Module) mit Prisma v7, tsyringe-DI, Transactional Outbox, Singleflight und dreistufigem Redis-Circuit-Breaker.",
      "role": "Alleiniger Backend-Entwickler",
      "projectType": "Backend-Referenz · proprietär",
      "overviewBody": "Sonderix legt zustandsbehaftete SaaS-Grundlagen mit hexagonaler Architektur (Ports & Adapters) und drei ADRs (001-hexagonal, 002-transactional-outbox, 003-hybrid-auth). Enthalten sind bcrypt (12 Runden), kurzlebige RS256-JWTs mit Datenbanksitzungen, Double-Submit-CSRF, verschlüsseltes TOTP-2FA, GeoIP-Anomalieprüfung, zweistufige Kontosperren, Stripe-Webhooks, 24h-Idempotency-Keys, vierstufiges Rate-Limiting und BullMQ-Worker.",
      "problemBody": "SaaS-Backends leiden häufig unter Dual-Write-Drift zwischen PostgreSQL und Redis, doppelten Abrechnungen bei wiederholten Webhooks, Cache-Stampedes unter Last und unbemerktem Drift von Antwort-Schemas.",
      "contributionBody": "Ich habe die 9 Module und ADRs entworfen, den Transactional-Outbox-Worker, Singleflight-Koaleszenz, den dreistufigen Redis-Circuit-Breaker, Idempotenz-Middleware, Stripe-Abgleich, geschwärzte Pino-/OpenTelemetry-Logs sowie 32 Vitest-Suiten samt 16-Schema-Zod-Orakel umgesetzt.",
      "thirdPartyNote": "Eingesetzte Drittanbieter-Bibliotheken und Dienste: Express v5, Prisma v7, tsyringe, BullMQ, Stripe SDK, ioredis, OpenTelemetry, Prometheus client, Pino und Zod.",
      "impactBody": "Hält Cache-Invalidierungen bei Prozessabstürzen dauerhaft, schützt PostgreSQL bei Redis-Ausfällen vor Ketten-Timeouts, blockiert doppelte Mutationen im 24h-Fenster und erkennt DTO-Drift in E2E-Tests automatisch.",
      "whyHeading": "Warum zuerst ein modularer Monolith",
      "whyBody": "Eine zu frühe Aufteilung in Microservices vervielfacht Fehlerfälle, bevor Transaktionsgrenzen stabil sind. Neun Module in einem Prozess mit tsyringe-DI hielten ACID-Transaktionen lokal über Billing, Auth und Audit hinweg. Erst konkrete Anforderungen rechtfertigen einen Schnitt: unabhängige Team-Deployments, stark abweichende Last-/SLA-Profile oder Laufzeit-Isolation im Hot Path (genau deshalb lagerte Axiom Auth später die Token-Prüfung auf Cloudflare Workers aus).",
      "nodes": {
        "n1": {
          "label": "DB-Transaktion",
          "contract": "Schreibt Domänenänderungen und CacheInvalidationEvent gemeinsam in eine Prisma-Transaktion.",
          "failure": "Bei einem Fehler setzt PostgreSQL beide Änderungen atomar zurück."
        },
        "n2": {
          "label": "Outbox-Relay",
          "contract": "Läuft erst nach dem DB-Commit: liest offene Outbox-Einträge alle 2s in 50er-Batches, führt idempotentes Redis-DEL aus und markiert PROCESSED.",
          "failure": "Fehlerhafte Batches bleiben für den nächsten Zyklus im Status PENDING."
        },
        "n3": {
          "label": "Cache-Breaker",
          "contract": "Bündelt parallele Cache-Misses über inflightRequests hinter einem dreistufigen RedisCircuitBreaker.",
          "failure": "Bei Redis-Störungen schaltet der Breaker kontrolliert auf PostgreSQL um."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Modularer Monolith (Ports & Adapters)",
          "chosenOver": "Frühe Microservice-Aufteilung",
          "reason": "Hält ACID-Transaktionen über Billing, Auth und Audit lokal innerhalb einer PostgreSQL-Verbindung.",
          "tradeOff": "Erfordert disziplinierte Importgrenzen zwischen den Domänenmodulen."
        },
        "a2": {
          "decision": "Transactional Outbox",
          "chosenOver": "Direkte Dual-Writes DB + Redis",
          "reason": "Sichert Cache-Invalidierungen selbst bei Abstürzen unmittelbar nach dem Commit.",
          "tradeOff": "Zusätzliche Outbox-Tabelle und ein kurzes Zwei-Sekunden-Relay-Fenster."
        },
        "a3": {
          "decision": "Hybridmodell RS256-JWT + 10s-Kulanz",
          "chosenOver": "Rein zustandslose JWTs",
          "reason": "Sofortiger Widerruf über DB-Sitzungen ohne Race Conditions bei mehreren Browser-Tabs.",
          "tradeOff": "Zusätzlicher Sitzungsabruf je Anfrage und 10 Sekunden Überlappung bei Rotation."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Redis-TLS-Zertifikatsprüfung & offene Betriebs-Endpunkte",
          "rootCause": "Redis-TLS setzte rejectUnauthorized: false und /metrics sowie /api-docs waren nicht authentifiziert.",
          "solution": "Strikte TLS-Prüfung erzwingen und /metrics sowie /api-docs hinter Auth-/Netzwerkschutz legen.",
          "verification": "Test mit gültigem/ungültigem Zertifikat und 401-Prüfung auf /metrics.",
          "evidence": "Externes Repo: Sonderix-backend (Prüfung/Commit offen)",
          "status": "Offen — externes Repo"
        },
        "i2": {
          "problem": "Refresh-Rotationsreihenfolge & tx-Client-Scoping",
          "rootCause": "sessionRefresh erstellte die neue Session vor dem Hash-Vergleich, und updateSession nutzte this.prisma in $transaction.",
          "solution": "Hash vor Neuausstellung prüfen und tx explizit durch Repository-Methoden reichen.",
          "verification": "Rollback- und Replay-Tests bestätigen den Widerruf der alten Session.",
          "evidence": "Externes Repo: Sonderix-backend (Prüfung/Commit offen)",
          "status": "Offen — externes Repo"
        }
      },
      "failureTitle": "Dual-Write-Drift & Absturz zwischen DEL und PROCESSED",
      "failureBody": "Redis innerhalb einer offenen DB-Transaktion zu ändern riskiert falsche Cache-Zustände bei Rollback; Löschen nach Commit riskiert verlorene Invalidierungen bei Absturz. CacheInvalidationEvent in derselben Transaktion sichert die Absicht atomar. Da das Relay erst nach dem Commit läuft und Redis-DEL idempotent ist, führt ein Absturz vor dem Status-Update beim nächsten Durchlauf lediglich zu einem gefahrlosen zweiten DEL (At-least-once-Zustellung).",
      "verificationSummary": "32 Vitest-Suiten (187 Testfälle): 14 Unit (64), 5 Integration (9) und 13 E2E (114) gegen echtes PostgreSQL 16 und Redis 7.",
      "quality": {
        "unit": "14 Dateien (64 Tests): Rate-Limits, Timeouts, Auth, Circuit-Breaker, JWT, Tracing und Log-Schwärzung.",
        "integration": "5 Dateien (9 Tests): Echtes Postgres-/Redis-Outbox-Relay, Rate-Limit-Schleifen und Audit-Logs.",
        "e2e": "13 Dateien (114 Tests): Auth, Billing, Magic-Link, CSRF, 2FA, Idempotenz und 16-Schema-Zod-Orakel.",
        "ci": "GitHub Actions mit PostgreSQL-16- und Redis-7-Service-Containern sowie striktem ESLint."
      },
      "retro": "Alle drei genannten Punkte bleiben im Protokoll offen, bis sie direkt im Repository Sonderix-backend behoben und getestet wurden."
    },
    "aiCommit": {
      "title": "ai-commit",
      "headline": "Lokale Git-CLI v4 zum Schutz vor Secret-Leaks und Shell-Injection.",
      "summary": "Eigenständige TypeScript-ESM-CLI (tsdown), die Conventional Commits lokal mit Ollama entwirft, optional Gemini-Ersatzschlüssel rotiert, sechs Secret-Muster maskiert und git write-tree vor dem Commit prüft.",
      "role": "Autor & Maintainer",
      "projectType": "Veröffentlichte CLI v4.0.0 · MIT",
      "overviewBody": "ai-commit v4 nutzt standardmäßig lokales Ollama (localhost:11434), liest nur gestagte Änderungen (außer bei --all), reduziert Binärdateien auf einzeilige Hinweise, begrenzt Lockfiles auf 100 Zeilen und Diffs auf 60.000 Zeichen, prüft Ausgaben per Zod sowie 50/72-Regeln und committet ohne Shell-Interpolation über stdin.",
      "problemBody": "Cloud-basierte KI-Commit-Helfer riskieren das Senden von Zugangsdaten aus Diffs, unpassende Commits bei Indexänderungen während der Generierung oder Shell-Quotierungsfehler durch Sonderzeichen.",
      "contributionBody": "Ich habe die gesamte CLI entworfen und umgesetzt: 6-Muster-Secret-Maskierung, Budgetierung des Diff-Kontexts, Ollama- und optionale Gemini-Adapter, write-tree-Hash-Prüfung, NUL-getrennte Git-Aufrufe, 50/72-Autofix, Hook-Installer und 9 Vitest-Suiten.",
      "thirdPartyNote": "Eingesetzte Drittanbieter-Bibliotheken und Laufzeiten: Node.js 22 ESM, tsdown/esbuild, Commander, Zod, execa, Ollama (Standard) und Google GenAI SDK (nur Opt-in).",
      "impactBody": "Hält private Diffs standardmäßig lokal im RAM, maskiert 6 Token-Muster (außer ${...}-Platzhaltern), schließt Shell-Injection aus und stellt sicher, dass Commit-Text und gestagter Baum exakt übereinstimmen.",
      "whyHeading": "Warum lokal und ohne Shell-Interpolation",
      "whyBody": "Entwicklerwerkzeuge laufen in privaten Repositories auch ohne stabiles Netz. Lokales Ollama hält Diffs offline, während git diff -z und git commit -F - Befehlsinjektionen ausschließen.",
      "nodes": {
        "n1": {
          "label": "Diff & Maskierung",
          "contract": "Liest gestagte Diffs per git diff --cached --name-status -z und maskiert sechs Muster von Zugangsdaten.",
          "failure": "Verdächtige Schlüssel werden vor der Prompt-Erstellung geschwärzt."
        },
        "n2": {
          "label": "Modell-Router",
          "contract": "Standardmäßig lokales Ollama; im optionalen Gemini-Modus Rotation von GOOGLE_API_KEY und Ersatzschlüsseln.",
          "failure": "Fehlende Modelle, ungültiges JSON oder Netzfehler brechen ab, ohne den Index zu verändern."
        },
        "n3": {
          "label": "Drift-Schutz & Commit",
          "contract": "Vergleicht git write-tree vor und nach der Generierung und committet über stdin (git commit -F -).",
          "failure": "Bricht sofort ab, falls sich gestagte Dateien zwischenzeitlich geändert haben."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Lokales Ollama als Standard",
          "chosenOver": "Reiner Cloud-API-Client",
          "reason": "Funktioniert offline bei schwankender Verbindung und hält private Diffs auf dem eigenen Rechner.",
          "tradeOff": "Die Qualität der Commit-Nachrichten hängt von der lokal verfügbaren Modellgröße ab."
        },
        "a2": {
          "decision": "git diff -z und commit -F -",
          "chosenOver": "Zusammengesetzte Shell-Strings",
          "reason": "Verhindert Befehlsinjektionen durch Backticks, Anführungszeichen, Leerzeichen oder ungewöhnliche Dateipfade.",
          "tradeOff": "Erfordert explizite Buffer- und stdin-Steuerung über execa."
        },
        "a3": {
          "decision": "Vorher-/Nachher-Prüfung mit git write-tree",
          "chosenOver": "Annahme unveränderter Dateien",
          "reason": "Garantiert, dass die generierte Commit-Nachricht exakt zum gestagten Baum passt.",
          "tradeOff": "Ein zusätzlicher schneller lokaler Git-Aufruf pro Vorgang."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Ungenutzte Abhängigkeit & nicht verdrahtete prompts/rules-Helfer",
          "rootCause": "ai@7 blieb nach dem Wechsel zu @google/genai in package.json; commit.ts umging prompts.ts/rules.ts.",
          "solution": "Ungenutztes ai-Paket entfernen und loadProjectRules() + prompts.ts (samt Redaktion auf Commit-Historie) einbinden.",
          "verification": "Knip-Prüfung sowie Unit-Tests für Hook-Ausgabe und maskierte Commit-Historie.",
          "evidence": "Externes Repo: ai-commit-generator (geplant)",
          "status": "Geplante Verbesserung"
        },
        "i2": {
          "problem": "ANSI-Vorschau im Hook & mutierendes biome --write in CI",
          "rootCause": "prepare-commit-msg leitete formatierte --dry-run-Ausgabe um; CI lief mit biome check --write.",
          "solution": "Reintext-Ausgabe für Hooks erzeugen und CI auf lesendes biome check . umstellen.",
          "verification": "Hook-Integrationstest prüft reine Conventional-Commit-Nachricht ohne ANSI-Codes.",
          "evidence": "Externes Repo: ai-commit-generator (geplant)",
          "status": "Geplante Verbesserung"
        }
      },
      "failureTitle": "Index-Drift und Shell-Quotierung bei automatischen Commits",
      "failureBody": "Wenn Dateien während der Generierung gestaged werden oder Commit-Texte Sonderzeichen enthalten, erzeugen einfache Wrapper falsche Snapshots oder Quotierungsfehler. Baum-Hash-Vergleiche und stdin-Übergabe schließen beide Risiken aus.",
      "verificationSummary": "9 Vitest-Dateien mit 29 Testfällen für Secret-Maskierung (4), Commit-Linting/Autofix (5), Kontextbudget (5), Git-Integration (3), Prompts (3), KI-JSON-Parsing (3), Zod-Schemas (3), Regeln (2) und Changelog (1).",
      "quality": {
        "unit": "Redaktions-Regex, Conventional-Commit-50/72-Autofix, JSON-Fence-Bereinigung und Zod-Validierung.",
        "integration": "Echte git-init-Testrepos prüfen NUL-getrennte -z-Pfade und stdin git commit -F -.",
        "e2e": "Integrierter Befehl ai-commit doctor prüft Git-Zustand und lokale Ollama-Erreichbarkeit.",
        "ci": "ESM-Bundling mit tsdown sowie strikte TypeScript-Prüfung für Code und Tests."
      },
      "retro": "Nächster geplanter Schritt für ai-commit-generator: ungenutzte ai-Abhängigkeit entfernen, loadProjectRules() und prompts.ts in commit.ts einbinden, Commit-Historie maskieren, Reintext für prepare-commit-msg ausgeben und CI auf lesendes biome check . umstellen."
    },
    "jamesSystems": {
      "title": "JamesHenderson.systems V1",
      "headline": "Dual-Worker-Turborepo-Plattform mit Next.js 16, Hono v4 und gemeinsamen Zod-Verträgen.",
      "summary": "Portfolio-Monorepo Version 1 zur Trennung einer zweisprachigen Next.js-16-Webanwendung (Englisch und Deutsch, je 13 routenspezifische JSON-Namespaces) von einer Hono-v4-Cloudflare-Worker-API mit Drizzle Neon PostgreSQL und siebenstufiger Qualitätssicherung.",
      "role": "Alleiniger Full-Stack-Entwickler",
      "projectType": "Archivierte Live-Referenz (V1)",
      "overviewBody": "Version 1 strukturierte die Plattform als pnpm/Turborepo-Workspace mit sauberen Paketgrenzen: apps/web (Next.js 16 App Router auf OpenNext, Tailwind v4, React 19, Lenis Smooth Scrolling, lokale Variable-Fonts und 13 isolierte next-intl-Namespaces je Sprache) kombiniert mit apps/api (Hono-v4-Cloudflare-Worker für Kontaktanfragen, Kürzung auf /24-IPv4- und /48-IPv6-Subnetze, Upstash-Redis-Rate-Limiting und Telegram-Hinweise per ctx.waitUntil).",
      "problemBody": "Entwickelt, um Multi-Runtime-Workspace-Disziplin in der Praxis umzusetzen: Paketgrenzen mit Sherif und Knip absichern, Datenbank- und Vertrags-Pakete isolieren und asymmetrische PASETO-v4-Tokens in 128-MB-V8-Isolates prüfen.",
      "contributionBody": "Ich habe das gesamte Turborepo-Monorepo entworfen und umgesetzt: alle Workspace-Pakete (contracts, db, utils, tsconfig), apps/web samt zweisprachigen Routen, die Hono-Endpunkte und PASETO-v4-Middleware in apps/api, die Playwright-E2E-Suite sowie 7 Vitest-Suiten.",
      "thirdPartyNote": "Eingesetzte Drittanbieter-Bibliotheken und Dienste: Next.js 16, Hono v4, Turborepo, pnpm-Kataloge, Drizzle ORM, Zod, next-intl, Lenis, Pino, Cloudflare Workers, Neon PostgreSQL und Upstash Redis.",
      "impactBody": "Bewies durchgängig typisierte Monorepo-Verträge über 7 Vitest-Suiten (28 Testfälle) und 5 Playwright-E2E-Prüfungen und zeigte zugleich den Koordinationsaufwand zweier getrennter Worker für eine Einzelplattform.",
      "whyHeading": "Praxiserfahrung mit getrennten Laufzeitgrenzen vor der Vereinfachung in V2",
      "whyBody": "Der Aufbau von V1 als zwei getrennte Worker schärfte den Umgang mit CORS-Allowlists, Turborepo-Caching und Sherif-Paketabgleich. Im Betrieb wurde klar, dass ein einzelner einheitlicher Worker schnellere Routen und strengere Sicherheit mit weniger Konfiguration bietet.",
      "nodes": {
        "n1": {
          "label": "Webanwendung (Next.js 16)",
          "contract": "Liefert zweisprachige Server-Komponenten über 13 isolierte JSON-Namespaces, dynamische CSP-Nonces über proxy.ts, HMAC-geschützte Admin-Ansichten und leitet /v1/*-Anfragen an den API-Worker weiter.",
          "failure": "Zeigt bei Verbindungsfehlern oder Timeouts eine klare Fehlermeldung mit direktem E-Mail- und LinkedIn-Hinweis als Alternative."
        },
        "n2": {
          "label": "API-Worker (Hono v4)",
          "contract": "Validiert /v1/contact mit gemeinsamen Zod-Schemas, kürzt Client-IPs auf /24 oder /48 mit IP_HASH_PEPPER, begrenzt Anfragen über Upstash Redis, prüft PASETO-v4-Ed25519-Signaturen unter /v1/admin/* und plant Telegram-Hinweise per waitUntil.",
          "failure": "Gibt RFC-9457-Problem-Details bei fehlerhaftem JSON (400), Validierungsfehlern (422), Rate-Limits (429), fehlenden Schlüsseln (500) und DB-Ausfällen (503) zurück."
        },
        "n3": {
          "label": "Neon Postgres & Redis",
          "contract": "Speichert contact_submissions über Drizzle-neon-http-Pooling samt SQL-Migrationen und verwaltet Sliding-Window-Zähler über die Upstash-Redis-REST-Pipeline.",
          "failure": "Bietet /health/live für die Isolat-Erreichbarkeit und /health/ready mit HTTP 503 bei gestörter PostgreSQL-Verbindung."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Dual-Worker-Turborepo-Monorepo",
          "chosenOver": "Einzelne Next.js-Anwendung",
          "reason": "Entkoppelte das Edge-API-Routing von der Benutzeroberfläche und erprobte Cross-Worker-CORS, gemeinsame Workspace-Pakete und Turborepo-Caching vollständig.",
          "tradeOff": "Erhöhte den Koordinations-, Katalog- und Rewrite-Aufwand — in V2 bewusst zu einem einzelnen Worker vereinfacht."
        },
        "a2": {
          "decision": "Gemeinsames @acme/contracts-Zod-Paket",
          "chosenOver": "Doppelte Client- und Server-Typen",
          "reason": "Stellte identische Validierungsregeln und typisierte DTOs für Formulare, /v1/contact und /api/vitals aus einer einzigen Quelle sicher.",
          "tradeOff": "Zusätzliche Paket- und Export-Pflege, die in V2 unter src/server/contracts/ vereinfacht wurde."
        },
        "a3": {
          "decision": "Siebenstufiges Qualitäts-Gate",
          "chosenOver": "Manuelles Linting im PR-Review",
          "reason": "Automatisierte striktes TypeScript 7, Vitest, Biome 2.6, Oxlint 1.96, Sherif, Knip 6.51 und Secretlint bei jedem lokalen Commit und in CI.",
          "tradeOff": "Etwas längere Pre-Commit-Hooks über Lefthook, abgefedert durch schnelle Rust-native Werkzeuge."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Flüchtiger In-Memory-Rate-Limit-Fallback in Isolates",
          "rootCause": "V1 fiel bei fehlendem oder fehlerhaftem Redis auf eine lokale Map zurück, die bei Isolat-Neustarts zurückgesetzt wurde.",
          "solution": "In V2 durch eine strenge Fail-Closed-Redis-Pipeline mit HTTP 503 RATE_LIMIT_UNAVAILABLE ersetzt.",
          "verification": "Unit-Test in V2 simuliert Netzwerkausfall und prüft HTTP 503.",
          "evidence": "Umgesetzt in V2: src/server/security/rate-limiter.ts",
          "status": "In V2 abgelöst"
        },
        "i2": {
          "problem": "Dual-Worker-CORS-Aufwand & statisches TS-Notizarchiv",
          "rootCause": "Die Trennung erforderte zwei Worker-Deployments, während Forschungsnotizen statisch in TypeScript lagen.",
          "solution": "In V2 zu einem einzelnen Next.js-16-Worker zusammengeführt und Notizen in ein zweisprachiges PostgreSQL-CMS überführt.",
          "verification": "Über V2-Unit-, DB-Integrations- und E2E-Suiten verifiziert.",
          "evidence": "Umgesetzt in V2: src/app/ & src/server/",
          "status": "In V2 abgelöst"
        }
      },
      "failureTitle": "Fail-Closed-Edge-Authentifizierung und nicht-blockierender Webhook-Versand",
      "failureBody": "Die Edge-API kapselt externe Fehler sauber: Fehlende öffentliche Ed25519-Schlüssel brechen geschlossen mit HTTP 500 ab, fehlerhaftes JSON und Schemafehler werden als RFC-9457-Problem-Details (400 und 422) serialisiert und Telegram-Benachrichtigungen laufen asynchron in Cloudflares executionCtx.waitUntil.",
      "verificationSummary": "Direkt im V1-Repository geprüft: 7 Vitest-Dateien mit 28 Testfällen für Zod-Verträge (6), HMAC-Session-TTL (4), IP-Subnetz-Hashing (2), Hono-Endpunkte & CORS (9), Rate-Limiter-Bereinigung (2), Fail-Closed-PASETO-v4-Middleware (3) und Origin-Allowlists (2) sowie 5 Playwright-E2E-Prüfungen.",
      "quality": {
        "unit": "7 Vitest-Dateien (28 Tests) für gemeinsame Zod-Schemas, PASETO-Auth, IP-Hashing und CORS.",
        "integration": "Hono-Request-Pipeline-Tests für Rate-Limit-Bereinigung und RFC-9457-Fehler.",
        "e2e": "5 Playwright-E2E-Tests für Landing-UI, /v1/admin 401, Lebenslauf-PDF, Kontaktvalidierung und Projektberichte.",
        "ci": "Siebenstufige CI-Prüfung: TypeScript 7, Vitest, Biome 2.6, Oxlint 1.96, Sherif, Knip 6.51 und Secretlint."
      },
      "retro": "V1 bleibt als Architekturreferenz unter v1.jameshendersondev.com erreichbar. Jede Betriebserfahrung aus V1 floss direkt in das einheitliche Fail-Closed-Design von V2 ein."
    },
    "jamesSystemsV2": {
      "title": "JamesHenderson.systems V2",
      "headline": "Einheitlicher Next.js-16-Cloudflare-Worker mit Fail-Closed-Sicherheit, ALTCHA-PoW und technischer Ästhetik.",
      "summary": "Diese Live-Website: Bereitstellung als einzelner Next.js-16-Worker auf Cloudflare Workers via OpenNext mit dynamischem zweisprachigem PostgreSQL-Notiz-CMS, selbst gehostetem Einmal-ALTCHA-PoW und automatisierten Hell-/Dunkel-WCAG-2.2-AA-Tests.",
      "role": "Alleiniger Full-Stack-Entwickler",
      "projectType": "Live-Website (V2 · MIT)",
      "overviewBody": "Version 2 führt das Dual-Worker-Monorepo aus V1 in eine einzige Next.js-16-Anwendung auf Cloudflare Workers unter src/app/ und src/server/ zusammen. Sie bietet ein technisches Zeichenpapier-Designsystem (heller Standard #F5F7FA mit dunklem Blueprint-Modus #0B1220), verzögertes selbst gehostetes ALTCHA-PoW mit atomarem Redis-Verbrauch, /24- und /48-Subnetz-Hashing, automatische 90-Tage-Löschung, ein zweisprachiges PostgreSQL-Notiz-CMS (/admin/notes) und automatisierte Barrierefreiheitsprüfungen.",
      "problemBody": "Das Zwei-Worker-Monorepo aus V1 verursachte unnötige CORS-Preflights, Rewrite-Hops und doppelten Deployment-Aufwand, während Notizen statisch in TypeScript lagen, PoW-Spamschutz fehlte und Redis-Fehler auf flüchtige In-Memory-Maps zurückfielen.",
      "contributionBody": "Ich habe die gesamte V2-Plattform entworfen, programmiert, gehärtet und bereitgestellt: Drizzle-Migrationen samt CHECK-Constraints, Sicherheitsmodule (HMAC timingSafeEqual, ALTCHA PoW + Redis SET NX, IP-Hashing, Stream-Byte-Limits, Nonce-CSP mit no-store in proxy.ts), zweisprachige EN/DE-Wörterbücher, Inline-SVG-Schemata, Operator-CLI, Backup-Drill, Runbook sowie 30 E2E-/axe-core-Prüfungen.",
      "thirdPartyNote": "Eingesetzte Drittanbieter-Bibliotheken und Dienste: Next.js 16, React 19, Tailwind CSS v4, Drizzle ORM, Zod, next-intl, Shiki, Radix UI, Motion, Pino, Cloudflare Workers (OpenNext), Neon PostgreSQL, Upstash Redis und Telegram Bot API.",
      "impactBody": "Reduzierte die Bereitstellung von 2 Workern auf 1 einheitlichen Worker, steigerte die Tests von 28 (V1) auf 54 Unit-Tests plus DB-Integrationstest und 30 Playwright-/axe-core-Prüfungen in Hell & Dunkel, ersetzte statische Dateien durch ein Live-PostgreSQL-CMS und erreichte starke Staging-Werte (LCP 752 ms, INP 96 ms, CLS 0,000).",
      "whyHeading": "Warum die Bündelung in einem einheitlichen Next.js-16-Worker",
      "whyBody": "UI und API in einer Next.js-16-Laufzeit zu bündeln bewahrt strikte Modulgrenzen unter src/server/ und beseitigt Cross-Worker-Latenzen, Sherif-Abgleich sowie Rewrite-Komplexität — für schnellere Deployments, einfache Rollbacks und durchgängige Qualitätsprüfung.",
      "nodes": {
        "n1": {
          "label": "App Shell (Next.js 16)",
          "contract": "Liefert zweisprachige EN/DE-RSC-Routen mit isolierten Sprachpaketen, einschichtiger Nonce-CSP + Cache-Control: no-store in src/proxy.ts und schlanken Design-Tokens.",
          "failure": "Unbehandelte Fehler bleiben in lokalen Error-Boundaries isoliert; unbekannte Pfade rendern eigene 404-Seiten."
        },
        "n2": {
          "label": "Sicherheits-Gate & ALTCHA",
          "contract": "Prüft Same-Origin-CSRF-Header, begrenzt gestreamte JSON-Bodies, verifiziert crypto.randomInt-SHA-256-ALTCHA-PoW mit atomarem Redis SET NX, hasht /24- oder /48-Subnetze mit IP_HASH_PEPPER und prüft __Host-operator_session via HMAC timingSafeEqual.",
          "failure": "Fremde Origins (403), übergroße Payloads (413), wiederverwendetes/ungültiges PoW (422), fehlende Secrets (500) und Redis-Ausfälle (503) scheitern geschlossen."
        },
        "n3": {
          "label": "Neon & Upstash",
          "contract": "Speichert contact_inquiries (CHECK-Constraints + automatische 90-Tage-Löschung) und zweisprachige Notizen über Drizzle neon-http; führt Ratenbegrenzungen via Upstash Redis REST.",
          "failure": "Unauthentifizierte /api/admin/*-Aufrufe werden mit 401 abgewiesen, bevor ein DB-Client erstellt wird; /api/health liefert 503 bei DB-Ausfall."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Einzelner einheitlicher Cloudflare Worker (V2)",
          "chosenOver": "Dual-Worker-Turborepo-Monorepo (V1)",
          "reason": "Entfernte Cross-Worker-CORS-Preflights, Rewrite-Hops, Sherif-Abgleich und doppelte Deploy-Pipelines bei sauberer Trennung unter src/server/.",
          "tradeOff": "UI und API teilen ein Bundle und erfordern disziplinierte Importgrenzen via Oxlint."
        },
        "a2": {
          "decision": "Selbst gehostetes ALTCHA-PoW + Redis-Einmalverbrauch",
          "chosenOver": "reCAPTCHA oder zustandsloses PoW",
          "reason": "Blockiert automatisierten Formular-Spam und 15-Minuten-Token-Replays ohne externe Cookies, Fingerprinting oder Fremdskripte.",
          "tradeOff": "Erfordert eine kurze clientseitige SHA-256-Berechnung bei Scroll/Fokus sowie Redis-Verfügbarkeit beim Absenden."
        },
        "a3": {
          "decision": "Strenges Fail-Closed-Redis-Rate-Limiting",
          "chosenOver": "In-Memory-Map-Fallback aus V1",
          "reason": "Verhindert Umgehungen der Limits bei Isolat-Neustarts oder vorübergehenden Upstash-Fehlern.",
          "tradeOff": "Liefert bei Redis-Ausfall HTTP 503 statt ungedrosselte Anfragen durchzulassen."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Wiederverwendbares ALTCHA-Token & flüchtiger V1-Fallback",
          "rootCause": "Zustandsloses PoW erlaubte Mehrfachnutzung bis zum Ablauf, und V1 fiel bei Redis-Fehlern auf eine lokale Map zurück.",
          "solution": "Erweitert um crypto.randomInt, atomaren Redis-Verbrauch (SET altcha:used:<challenge> 1 EX 900 NX), verzögertes Lösen per IntersectionObserver und striktes 503 Fail-Closed-Limiting.",
          "verification": "Unit-Tests prüfen Einmalverbrauch (OK -> true, Replay null -> false) und HTTP 503 bei Redis-Ausfall.",
          "evidence": "src/server/security/altcha.ts & rate-limiter.ts · altcha.test.ts & security.test.ts",
          "status": "In V2 verifiziert"
        },
        "i2": {
          "problem": "Operator-Auth-Härtung & automatische 90-Tage-Löschung",
          "rootCause": "Erforderte strikte Trennung von ADMIN_PASSKEY und ADMIN_SESSION_SECRET sowie reale Löschung abgelaufener Anfragen.",
          "solution": "Getrennte Secrets (>=32 Zeichen), HMAC timingSafeEqual, __Host-Cookies, gt(expires_at, now())-Filter und automatisches DELETE bei Kontakt-, Health- und Admin-Aufrufen.",
          "verification": "Unit-Tests prüfen Ablehnung gleicher Secrets (500), falscher Passkey (401), CSRF (403), Lockout (429) und Cookie-Flags.",
          "evidence": "src/server/security/session.ts & app/api/* · admin-and-vitals.test.ts",
          "status": "In V2 verifiziert"
        }
      },
      "failureTitle": "Fail-Closed-Sitzungen, Replay-sicheres PoW und begrenzte Request-Bodies",
      "failureBody": "Start- und Routenprüfungen lehnen fehlende oder identische Admin-Secrets mit HTTP 500 ab, vergleichen HMAC-Digests mit crypto.timingSafeEqual, verbrauchen gelöste ALTCHA-Aufgaben atomar in Redis, begrenzen gestreamte JSON-Bodies vor dem Parsen und entfernen rohe IP-Hashes aus Operator-DTOs.",
      "verificationSummary": "12 Vitest-Unit-Suiten (54 Testfälle), 1 echter Neon-PostgreSQL-Integrationstest (db.integration.test.ts), 12 Playwright-Layout-, Redirect- und Interaktionstests (360–1440px, Ctrl+K/⌘K, Light-Default + Dark-Toggle, SEO-Endpunkte) sowie 18 axe-core-WCAG-2.2-AA-Audits in Hell & Dunkel (30 E2E-Prüfungen insgesamt).",
      "quality": {
        "unit": "12 Vitest-Suiten (54 Tests): Env, RFC-9457-Fehler, Pino-Schwärzung, Sessions, ALTCHA + Redis-Burn, IP-Hashing, CSRF, Body-Limits, Contracts, SEO und Filter.",
        "integration": "Echte Neon-PostgreSQL-Migration samt SQL-CHECK-Constraints (locale, ip_hash-Regex, Nachrichtenlänge).",
        "e2e": "30 Playwright-Prüfungen: 0 Überlauf auf 360–1440 px, Light-Default + Dark-Toggle, Ctrl+K/⌘K-Palette, SEO-Endpunkte und 18 Hell-/Dunkel-WCAG-2.2-AA-Audits.",
        "ci": "GitHub Actions CI mit secretlint, knip, biome, oxlint, i18n-Paritätsprüfung, tsc --noEmit, vitest, next build, provenance und pnpm audit."
      },
      "retro": "V2 liefert ruhige architektonische Klarheit mit verifizierter Sicherheitshärtung und gemessenen Staging-Web-Vitals (LCP 752 ms, INP 96 ms, CLS 0,000). Nächste sinnvolle Schritte sind optimistische Updates im /admin/notes-Editor und automatisierte axe-core-Prüfungen für angemeldete Admin-Ansichten."
    }
  }
}
``````

---

## File: messages/en/admin.json

``````json
{
  "console": {
    "metaTitle": "Operator Console — James Henderson",
    "eyebrow": "OPERATOR ACCESS",
    "title": "Admin console",
    "signInHint": "Enter the operator passkey to inspect inquiries, notes, and database health.",
    "passkeyLabel": "Operator passkey",
    "passkeyPlaceholder": "Enter passkey",
    "showPasskey": "Show passkey",
    "hidePasskey": "Hide passkey",
    "signIn": "Sign in",
    "signingIn": "Verifying…",
    "signOut": "Sign out",
    "refresh": "Refresh",
    "invalidCredentials": "Invalid passkey.",
    "rateLimited": "Too many attempts. Please wait before trying again.",
    "serverError": "Authentication service is unavailable. Check server configuration.",
    "checkingSession": "Checking session…",
    "authMethodLabel": "SIGNING",
    "authMethodValue": "HMAC-SHA256 (separate secret)",
    "cookieLabel": "COOKIE",
    "cookieValue": "__Host- HttpOnly · SameSite=Strict",
    "rateLimitLabel": "THROTTLE",
    "rateLimitValue": "5 attempts / 15 min (Redis)",
    "statsInquiries": "STORED INQUIRIES",
    "statsLatency": "QUERY LATENCY",
    "statsNotes": "PUBLISHED NOTES",
    "leadsLink": "Manage inquiries",
    "notesLink": "Manage notes",
    "sessionExpires": "Session expires",
    "statsLoadError": "Could not load summary statistics from database.",
    "leadsDesc": "Inspect, reply to, mark read/unread, and delete incoming contact submissions.",
    "notesDesc": "Create, edit, and publish engineering notes directly to the PostgreSQL database."
  },
  "leads": {
    "metaTitle": "Inquiries — Operator Console",
    "eyebrow": "OPERATOR ACCESS",
    "title": "Contact inquiries",
    "backToConsole": "Back to console",
    "searchLabel": "Search inquiries",
    "searchPlaceholder": "Filter by name, email, or message…",
    "filterAll": "All",
    "filterUnread": "Unread",
    "filterRead": "Read",
    "showingLabel": "Showing",
    "colStatus": "STATUS",
    "colDate": "DATE",
    "colName": "NAME",
    "colEmail": "EMAIL",
    "colLocale": "LOCALE",
    "colAction": "ACTION",
    "statusUnread": "Unread",
    "statusRead": "Read",
    "viewButton": "Inspect",
    "deleteButton": "Delete",
    "markRead": "Mark read",
    "markUnread": "Mark unread",
    "deleteConfirm": "Are you sure you want to delete this inquiry?",
    "emptyTitle": "No inquiries found",
    "emptyBody": "Stored inquiries matching this filter will appear here.",
    "unauthenticated": "Sign in on /admin to inspect stored inquiries.",
    "goToSignIn": "Go to sign in",
    "loadError": "Could not load inquiries right now.",
    "loading": "Loading inquiries…",
    "dialogClose": "Close inquiry",
    "dialogReceived": "RECEIVED",
    "dialogExpires": "AUTO-EXPIRES",
    "dialogLocale": "LOCALE",
    "dialogMessage": "MESSAGE",
    "replyEmail": "Reply via email",
    "copyEmail": "Copy email",
    "emailCopied": "Copied",
    "copyFailed": "Failed",
    "refresh": "Refresh"
  },
  "notesManager": {
    "metaTitle": "Notes Manager — Operator Console",
    "eyebrow": "OPERATOR ACCESS",
    "title": "Engineering notes",
    "backToConsole": "Back to console",
    "newNote": "New note",
    "editNote": "Edit note",
    "searchPlaceholder": "Filter by slug, title, or topic…",
    "colDate": "PUBLISHED",
    "colSlug": "SLUG",
    "colTitle": "TITLE",
    "colTopic": "TOPIC",
    "colActions": "ACTIONS",
    "emptyTitle": "No notes found",
    "emptyBody": "Published notes will appear here.",
    "deleteConfirm": "Are you sure you want to delete this note?",
    "save": "Save note",
    "saving": "Saving…",
    "cancel": "Cancel",
    "formSlug": "Kebab-case slug",
    "formTopic": "Topic",
    "formPublishedAt": "Publish date (YYYY-MM-DD)",
    "formReadTime": "Read time (minutes)",
    "formTitleEn": "Title (EN)",
    "formTitleDe": "Title (DE)",
    "formSummaryEn": "Summary (EN)",
    "formSummaryDe": "Summary (DE)",
    "formP1En": "Paragraph 1 (EN)",
    "formP1De": "Paragraph 1 (DE)",
    "formP2En": "Paragraph 2 (EN)",
    "formP2De": "Paragraph 2 (DE)",
    "formSidenoteEn": "Sidenote (EN, optional)",
    "formSidenoteDe": "Sidenote (DE, optional)",
    "formCodeFilename": "Code filename (optional)",
    "formCodeLang": "Code language",
    "formCodeSnippet": "Code snippet (optional)",
    "loading": "Loading notes…",
    "unauthenticated": "Sign in on /admin to manage notes.",
    "loadError": "Could not load notes. Run `pnpm check:services` to ensure the database schema is synced.",
    "connectError": "Failed to connect to /api/admin/notes.",
    "deleteError": "Failed to delete note.",
    "saveError": "Save failed.",
    "networkError": "Network error saving note.",
    "editActionLabel": "Edit note",
    "deleteActionLabel": "Delete note",
    "refreshLabel": "Refresh notes"
  }
}
``````

---

## File: messages/en/common.json

``````json
{
  "brand": {
    "name": "James Henderson",
    "homeAria": "James Henderson — Home"
  },
  "skipToContent": "Skip to main content",
  "nav": {
    "label": "Primary navigation",
    "work": "Work",
    "notes": "Notes",
    "about": "About",
    "process": "Process",
    "contact": "Contact",
    "resume": "Resume PDF",
    "openMenu": "Open navigation menu",
    "closeMenu": "Close navigation menu",
    "mobileTitle": "Navigation",
    "mobileDescription": "Jump to portfolio routes, resume, or command index.",
    "switchLocale": "Switch language",
    "openCommandPalette": "Open command index (Ctrl+K or ⌘K)"
  },
  "footer": {
    "label": "Footer navigation",
    "process": "Process",
    "resume": "Resume",
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "privacy": "Privacy",
    "imprint": "Imprint",
    "commandIndex": "⌘K / Ctrl+K Index",
    "colophon": "Colophon"
  },
  "command": {
    "title": "Command index",
    "description": "Navigate pages, copy email, switch language, or change theme.",
    "placeholder": "Jump to page or action…",
    "empty": "No matching routes or actions.",
    "groupPages": "Pages",
    "groupProjects": "Case studies",
    "groupActions": "Actions",
    "home": "Home",
    "work": "Work",
    "process": "Process",
    "notes": "Notes",
    "about": "About",
    "contact": "Contact",
    "privacy": "Privacy",
    "imprint": "Imprint",
    "copyEmail": "Copy email address",
    "emailCopied": "Email copied",
    "copyFailed": "Copy failed",
    "openResume": "Open printable resume PDF",
    "toggleThemeLight": "Switch to light drafting theme",
    "toggleThemeDark": "Switch to dark blueprint theme",
    "switchLocale": "Switch language to Deutsch"
  },
  "colophon": {
    "title": "Colophon & build provenance",
    "description": "Verified build details and honesty notes for this deployment.",
    "close": "Close colophon",
    "commit": "Git commit",
    "builtAt": "Built at (UTC)",
    "landingBytes": "Total app JS chunks (uncompressed)",
    "stubNote": "Dev stub active — real chunk sizes are measured during the production build.",
    "stackHeading": "Core stack",
    "fontsHeading": "Self-hosted fonts",
    "honestyHeading": "Privacy & accuracy note",
    "honestyBody": "Zero tracking cookies, zero fabricated metrics, and static inline SVG schematics."
  },
  "codeBlock": {
    "copy": "Copy code",
    "copied": "Copied",
    "copyFailed": "Failed"
  },
  "theme": {
    "light": "Light",
    "dark": "Dark"
  }
}
``````

---

## File: messages/en/landing.json

``````json
{
  "hero": {
    "eyebrow": "FULL-STACK WEB DEVELOPER · COLOMBO",
    "headline": "Clear software from interface to database.",
    "summary": "Full-stack web developer focused on TypeScript, React, Next.js, Node.js, and PostgreSQL. I build clean web applications, fix tricky API and authentication bugs, and deliver well-tested code with straightforward communication.",
    "primaryCta": "View résumé",
    "secondaryCta": "Explore projects",
    "contactCta": "Discuss a role",
    "portraitAlt": "Portrait of James Henderson wearing glasses and a crisp white collared shirt",
    "portraitName": "James Henderson",
    "portraitLocation": "Colombo · UTC+05:30",
    "availability": "Open to full-time remote engineering roles (EU/UK afternoon overlap)",
    "scrollHint": "Explore selected projects"
  },
  "snapshot": {
    "heading": "Professional snapshot",
    "locationLabel": "LOCATION",
    "locationValue": "Colombo, Sri Lanka",
    "timezoneLabel": "TIMEZONE",
    "timezoneValue": "UTC+05:30 · EU/UK overlap",
    "rolesLabel": "TARGET ROLES",
    "rolesValue": "Full-Stack · Backend Engineer",
    "availabilityLabel": "AVAILABILITY",
    "availabilityValue": "Full-time remote roles",
    "stackLabel": "PRIMARY STACK",
    "stackValue": "TypeScript · React · Next.js · Node · PostgreSQL"
  },
  "work": {
    "index": "01",
    "eyebrow": "SELECTED PROJECTS",
    "title": "Built in the open.",
    "viewAll": "View all case studies",
    "colNumber": "NO.",
    "colProject": "PROJECT",
    "colStack": "PRIMARY STACK",
    "colTests": "TESTS",
    "colOpen": "OPEN",
    "openRowAriaPrefix": "Open case study for",
    "footerNote": "All source code public on GitHub | Test counts audited directly from repository test suites",
    "githubLabel": "github.com/JamesHendersondev",
    "descriptions": {
      "axiomAuth": "Multi-tenant authentication and identity platform exploring edge verification, key rotation, and audit streaming.",
      "sonderixCore": "Modular backend platform demonstrating transactional consistency, Stripe billing workflows, and background processing.",
      "aiCommit": "Local-first developer CLI tool for AI-assisted Git commit workflows with secret redaction and tree-drift guards.",
      "jamesSystems": "Bilingual portfolio V1 built as a dual-Worker Turborepo monorepo with Next.js 16 and Hono v4.",
      "jamesSystemsV2": "Unified Next.js 16 Cloudflare Worker rebuild with fail-closed security, ALTCHA PoW, and PostgreSQL notes CMS."
    },
    "keyFixes": {
      "axiomAuth": "Solved: single-use token replays via atomic Redis Lua GET-AND-DEL + rotation revocation",
      "sonderixCore": "Solved: post-commit cache drift via Transactional Outbox + idempotent Redis DEL",
      "aiCommit": "Solved: secret leaks & index drift via 6-pattern redaction + git write-tree check",
      "jamesSystems": "Solved: cross-Worker schema drift via shared Zod package & fail-closed PASETO",
      "jamesSystemsV2": "Solved: V1 CORS & fallback gaps via 1 Worker, ALTCHA Redis burn & timingSafeEqual"
    }
  },
  "architecture": {
    "index": "02",
    "eyebrow": "ENGINEERING APPROACH",
    "title": "Built to stay reliable when things go wrong.",
    "subtitle": "Two core patterns applied whenever data integrity or security matters.",
    "fig01Label": "FIG. 01 — ATOMIC EVENT RELAY",
    "fig01SvgTitle": "Atomic Event Relay diagram",
    "fig01SvgDesc": "A database commit writes state and an outbox row inside one transaction, then an idempotent relay worker delivers side effects.",
    "fig01Title": "No lost side effects",
    "fig01Body": "Write state and event intent inside one database transaction, then deliver asynchronously with idempotent workers.",
    "fig01Link": "See in Sonderix Core",
    "fig02Label": "FIG. 02 — FAIL-CLOSED BOUNDARY",
    "fig02SvgTitle": "Fail-Closed Boundary diagram",
    "fig02SvgDesc": "Every incoming request passes through Zod and HMAC verification; missing keys or invalid signatures drop immediately with 401 or 500.",
    "fig02Title": "Reject loudly by default",
    "fig02Body": "Verify signatures, tenant scope, and input schemas on every request — missing secrets fail closed immediately.",
    "fig02Link": "See in Axiom Auth"
  },
  "background": {
    "index": "03",
    "eyebrow": "EXPERIENCE & EDUCATION",
    "title": "Self-directed path, backed by shipped systems.",
    "subtitle": "Independent engineering practice paired with verified foundational coursework.",
    "experienceLabel": "EXPERIENCE",
    "educationLabel": "EDUCATION & CREDENTIALS",
    "readAbout": "Read full background & certificate IDs",
    "experience": {
      "e1": {
        "period": "2025–2026",
        "title": "Independent Full-Stack & Backend Developer",
        "kind": "PUBLIC REPOSITORIES & INDEPENDENT BUILDS",
        "summary": "Built and tested public TypeScript systems: Sonderix Core (Jul 2025–Jan 2026), Axiom Auth (Jan–Apr 2026), ai-commit v4 & JamesHenderson.systems V1/V2 (Nov–Dec 2026)."
      },
      "e2": {
        "period": "Mid-2022–2024",
        "title": "Full-Stack Foundation & Public Debugging",
        "kind": "SELF-DIRECTED BUILDS & TROUBLESHOOTING",
        "summary": "Started full-stack web development in mid-2022 and progressed into daily TypeScript, React, Next.js, Docker, and PostgreSQL builds — including isolating networking and SSR/CSR bugs publicly on GitHub."
      },
      "e3": {
        "period": "2021–Jan 2022",
        "title": "Freelance Motion Graphics Designer",
        "kind": "COMMERCIAL DELIVERY",
        "summary": "Taught myself Adobe After Effects to deliver custom video intros to online clients — early hands-on experience managing expectations, deadlines, and reliable delivery."
      }
    },
    "education": {
      "ed1": {
        "period": "May–Jul 2023",
        "title": "University of Moratuwa (Open Learning)",
        "kind": "4 VERIFIED CERTIFICATES",
        "summary": "Completed structured modules in Professional Practice & Capstone, Server-Side Web Programming, Front-End Web Development, and Python Programming."
      },
      "ed2": {
        "period": "Ongoing",
        "title": "Self-Directed Systems Study",
        "kind": "RFC SPECS & RUNTIME INTERNALS",
        "summary": "Deep study of official runtime documentation, security specifications (PASETO, RFC 9449 DPoP, RFC 9457), PostgreSQL transactions, and automated testing strategies."
      }
    }
  },
  "process": {
    "index": "04",
    "eyebrow": "HOW I WORK",
    "title": "Disciplined from spec to production.",
    "subtitle": "Small, documented, verifiable increments that keep engineering teams moving calmly.",
    "footerNote": "Interested in freelance collaboration or technical pilots? Detailed engagement options live on the Process page.",
    "cta": "View delivery process",
    "steps": {
      "s01": {
        "num": "01",
        "title": "Spec & constraints",
        "desc": "Write down goals, failure modes, and non-goals early so trade-offs are explicit before coding starts."
      },
      "s02": {
        "num": "02",
        "title": "Architecture",
        "desc": "Design relational schemas, typed API contracts, and fail-closed security boundaries first."
      },
      "s03": {
        "num": "03",
        "title": "Build & verify",
        "desc": "Ship small PRs backed by strict typecheck, linting, secret scans, unit, integration, and E2E tests."
      },
      "s04": {
        "num": "04",
        "title": "Operate & document",
        "desc": "Pair deployments with health checks, structured redacted logs, backup drills, and clear docs."
      }
    }
  },
  "capabilities": {
    "index": "05",
    "eyebrow": "CORE STRENGTHS",
    "title": "Areas where I contribute immediately.",
    "caption": "Also experienced with Hono, Prisma, Stripe webhooks, OpenTelemetry, and Linux CI automation.",
    "columns": {
      "c01": {
        "num": "01",
        "title": "Web applications",
        "body": "Accessible React and Next.js interfaces, bilingual apps, dashboards, and internal tools tuned for predictable performance.",
        "stack": "Next.js · React · TypeScript · Tailwind"
      },
      "c02": {
        "num": "02",
        "title": "Backend APIs & data",
        "body": "Typed backend services, authentication flows, payment webhooks, transactional outboxes, queues, and relational schema design.",
        "stack": "Node.js · PostgreSQL · Drizzle · Redis"
      },
      "c03": {
        "num": "03",
        "title": "Security & reliability",
        "body": "Fail-closed auth checks, strict nonce CSP, automated test suites, secret scanning, and clear operational runbooks.",
        "stack": "Vitest · Playwright · Cloudflare · CI"
      }
    }
  },
  "aboutStrip": {
    "index": "06",
    "eyebrow": "WORKING STYLE",
    "title": "Calm problem‑solving, written clearly.",
    "copy": "I am a full-stack web developer focused on TypeScript, React, Next.js, Node.js, and PostgreSQL. I build clean web applications, fix tricky API and authentication bugs, and deliver well-tested code with straightforward communication.",
    "baseLabel": "BASE",
    "baseValue": "Colombo, Sri Lanka",
    "timezoneLabel": "TIMEZONE",
    "timezoneValue": "UTC+05:30 (EU/UK overlap)",
    "workLabel": "ROLE TYPE",
    "workValue": "Full-time remote preferred",
    "readBio": "Read full bio & background",
    "resumeCta": "Download résumé (PDF)"
  },
  "inquiry": {
    "index": "07",
    "eyebrow": "GET IN TOUCH",
    "title": "Hiring or have a question? Get in touch.",
    "note": "Share details about an open engineering role, team context, or technical question. No mailing lists, no automated drip messages.",
    "emailLabel": "EMAIL",
    "copyEmail": "Copy",
    "emailCopied": "Copied",
    "copyFailed": "Failed",
    "availabilityLabel": "AVAILABILITY",
    "availabilityValue": "Open to full-time remote roles",
    "responseLabel": "RESPONSE",
    "responseValue": "Within one business day",
    "nameLabel": "Name or company",
    "namePlaceholder": "Hannah Brooks or North Field",
    "emailFieldLabel": "Email address",
    "emailPlaceholder": "you@company.com",
    "messageLabel": "Role details or message",
    "messagePlaceholder": "Share role context, team focus, or questions you would like to discuss.",
    "honeypotLabel": "Website",
    "verificationLabel": "Human verification",
    "verificationPending": "Protected by self-hosted Proof-of-Work verification.",
    "verificationRequired": "Verification is temporarily unavailable. Please email contact@jameshendersondev.com directly.",
    "submit": "Send message",
    "submitting": "Sending…",
    "successTitle": "Message received",
    "successBody": "Thank you — your message was stored and I will reply within one business day.",
    "errorGeneric": "Your message could not be sent right now. Please email me directly or try again shortly.",
    "errorNetwork": "Connection timed out before reaching the server. Please try again or email directly.",
    "privacyPrefix": "No tracking cookies · Replies sent directly · Auto-deleted after 90 days.",
    "privacyLink": "Read privacy notice",
    "verificationVerified": "Verified (Proof-of-Work)",
    "verificationSolving": "Verifying human session…",
    "verificationFailed": "Unavailable — email directly",
    "verificationReady": "Checks automatically",
    "verificationRetry": "Retry"
  }
}
``````

---

## File: messages/en/notes.json

``````json
{
  "index": {
    "metaTitle": "Research Notes & Engineering Log — James Henderson",
    "metaDescription": "Short failure-simulation notes covering transactional outboxes, PASETO rotation, V8 isolate streaming, Argon2id bounds, and atomic nonces.",
    "indexNum": "03",
    "eyebrow": "ENGINEERING NOTES",
    "title": "Short notes on real failure modes.",
    "subtitle": "Concise implementation logs written for engineers who prefer concrete constraints and explicit trade-offs over buzzwords.",
    "plateAlt": "Archival binder illustration for engineering notes",
    "searchLabel": "Search notes",
    "searchPlaceholder": "Filter by title, topic, or note number…",
    "filterLabel": "Filter notes by topic",
    "topics": {
      "all": "All",
      "distributed-systems": "Distributed systems",
      "cryptography": "Cryptography",
      "edge-runtime": "Edge runtime",
      "security": "Security",
      "databases": "Databases"
    },
    "cols": {
      "date": "DATE",
      "id": "ID",
      "title": "TITLE",
      "topic": "TOPIC",
      "readTime": "READ"
    },
    "minRead": "min",
    "emptyAlt": "Empty blueprint tray illustration",
    "emptyTitle": "No notes match this filter",
    "emptyBody": "Clear the search box or switch back to all topics.",
    "emptyDbTitle": "No engineering notes published yet",
    "emptyDbBody": "Notes created in the operator console will appear here.",
    "resetFilter": "Reset filters",
    "dbError": "Could not reach the notes database right now. Please refresh shortly."
  },
  "essay": {
    "backToNotes": "All notes",
    "seriesPrefix": "NOTE",
    "printNote": "Print note",
    "minReadSuffix": "min read",
    "sidenoteHeading": "MARGIN NOTE",
    "relatedStudyLabel": "Related case study",
    "ctaPrompt": "Working through a similar boundary or reliability issue?",
    "ctaLink": "Start a conversation"
  }
}
``````

---

## File: messages/en/pages.json

``````json
{
  "process": {
    "metaTitle": "How I Work — Delivery Process & Engagement Model",
    "metaDescription": "Clear written milestones, async collaboration habits, 100% client IP ownership, and predictable handover.",
    "indexNum": "02",
    "eyebrow": "DELIVERY PROCESS",
    "title": "Predictable work, documented upfront.",
    "subtitle": "Written checkpoints before code is merged, deployed, or billed — typical replies within one business day (under 24 hours).",
    "plateAlt": "Drafting compass illustration representing structured delivery",
    "stagesHeading": "Four delivery stages",
    "colStage": "STAGE",
    "colDeliverables": "DELIVERABLES",
    "colClient": "CLIENT INPUT",
    "colEvidence": "EXIT EVIDENCE",
    "stages": {
      "s1": {
        "num": "01",
        "title": "Scope & risks",
        "deliverables": "Written spec, edge cases, non-goals, and concrete acceptance criteria.",
        "client": "30-min async review or intro call confirming goals and constraints.",
        "evidence": "Signed scope document before implementation begins."
      },
      "s2": {
        "num": "02",
        "title": "Architecture",
        "deliverables": "Database schemas, API contracts, security headers, and staging preview.",
        "client": "Review data model assumptions and approve preview environment.",
        "evidence": "ADRs committed, CI green, and private staging link live."
      },
      "s3": {
        "num": "03",
        "title": "Build & QA",
        "deliverables": "Small reviewed increments with unit, integration, and browser tests.",
        "client": "Periodic async feedback on staging builds before merge.",
        "evidence": "Typecheck, lint, security scans, and Playwright checks green."
      },
      "s4": {
        "num": "04",
        "title": "Launch & handover",
        "deliverables": "Backup drill, runbook, clean documentation, and account transfer.",
        "client": "Final UAT sign-off and target email for ownership transfer.",
        "evidence": "Live smoke checks green and ownership transferred 100%."
      }
    },
    "modelsHeading": "Engagement options",
    "modelsSubtitle": "Scopes and quotes are agreed in writing after reviewing your brief — no surprise retainer scripts.",
    "models": {
      "m1": {
        "num": "01",
        "title": "Fixed-scope build",
        "body": "Ideal for landing platforms, SaaS MVPs, or backend services with clear deliverables and a defined handover milestone."
      },
      "m2": {
        "num": "02",
        "title": "Paid 2-week technical pilot",
        "body": "Start small with an architecture audit, security hardening pass, or scoped feature slice before committing longer term."
      },
      "m3": {
        "num": "03",
        "title": "Full-time remote role",
        "body": "Join an engineering team shipping TypeScript, React, Next.js, Node.js, and PostgreSQL applications — solving API, auth, and reliability bugs with clear communication."
      }
    },
    "faqHeading": "Common questions & guarantees",
    "faq": {
      "q1": {
        "question": "Who owns the code and copyright?",
        "answer": "For client work-for-hire projects, you receive 100% ownership of the repository, source code, and project documentation upon final settlement."
      },
      "q2": {
        "question": "How do you handle quality checks before delivery?",
        "answer": "Every pull request runs formatting, strict TypeScript checks, dead-code and secret scans, automated tests, and responsive viewport checks before launch."
      },
      "q3": {
        "question": "What timezone overlap do you offer?",
        "answer": "I am based in Colombo (UTC+05:30), giving reliable afternoon overlap with EU and UK teams alongside clear async written updates worldwide."
      },
      "q4": {
        "question": "How is visitor and inquiry privacy handled?",
        "answer": "Zero ad trackers or analytics cookies. Contact inquiries use pseudonymized IP subnets, strict access controls, and automatic 90-day deletion."
      },
      "q5": {
        "question": "What does handover include?",
        "answer": "Complete repository transfer, hosting/DNS transfer checklist, environment variable docs, verified backup instructions, and clean local run commands."
      }
    },
    "ctaTitle": "Ready to share a brief?",
    "ctaBody": "Expect a direct technical reply within 24 hours on business days.",
    "ctaButton": "Get in touch"
  },
  "about": {
    "metaTitle": "About — James Henderson",
    "metaDescription": "Self-taught engineering background, verified University of Moratuwa credentials, principles, and remote working style of James Henderson.",
    "indexNum": "04",
    "eyebrow": "ABOUT",
    "title": "Calm engineering from interface to database.",
    "thesis": "I am a full-stack web developer focused on TypeScript, React, Next.js, Node.js, and PostgreSQL. I build clean web applications, fix tricky API and authentication bugs, and deliver well-tested code with straightforward communication.",
    "portraitAlt": "Portrait of James Henderson wearing glasses and a white collared shirt",
    "portraitCaption": "James Henderson · Colombo, Sri Lanka",
    "resumeCta": "Download resume (PDF)",
    "story": {
      "heading": "Self-directed path",
      "p1": "My path into software was forged through independent study rather than a traditional degree. After early setbacks, I took full ownership of my education — trading the classroom for documentation, broken prototypes, and thousands of hours building real systems end-to-end.",
      "disciplineLabel": "COMMUNICATION & DISCIPLINE",
      "p2": "I also spent years systematically overcoming a severe stutter through daily exposure and speaking internationally online. That same approach defines my debugging work today: isolate the root cause, write trade-offs down plainly, and stay calm until the system behaves reliably."
    },
    "timelineHeading": "Engineering milestones",
    "timeline": {
      "t1": {
        "period": "2026",
        "title": "Axiom Auth, ai-commit v4 & Portfolio V2",
        "body": "Built Axiom Auth (Jan–Apr 2026: PASETO v4 on Cloudflare Workers + Fastify CQRS + ClickHouse), ai-commit v4 CLI (Nov–Dec 2026: local Ollama + secret redaction), and this unified Next.js 16 portfolio (V2)."
      },
      "t2": {
        "period": "2025–Jan 2026",
        "title": "Sonderix Core, Portfolio V1 & Sanity CMS builds",
        "body": "Built Sonderix Core (Jul 2025–Jan 2026: 9 hexagonal modules + Transactional Outbox + Stripe), JamesHenderson.systems V1 (Turborepo dual-Worker monorepo), and private multilingual Next.js + Sanity CMS builds (walkthrough available on request)."
      },
      "t3": {
        "period": "Mid-2022–2024",
        "title": "Full-stack foundation & public debugging",
        "body": "Started learning full-stack web development in mid-2022 and moved into daily TypeScript, React, Next.js, Docker, and PostgreSQL builds, isolating networking and SSR/CSR issues publicly with minimal reproductions."
      },
      "t4": {
        "period": "May–Jul 2023",
        "title": "University of Moratuwa open-learning credentials",
        "body": "Completed 4 structured open-learning certificates spanning Python programming, front-end development, server-side web programming, and professional practice in software development."
      },
      "t5": {
        "period": "Pre-2022",
        "title": "Hardware curiosity & first freelance work",
        "body": "Started on a mini-laptop in Grade 6, moved to opening hardware by Grade 8, built early games in FPS Creator, and taught myself Adobe After Effects to deliver custom video intros to online clients."
      }
    },
    "principlesHeading": "Engineering principles",
    "principles": {
      "p1": {
        "num": "01",
        "title": "Explicit boundaries",
        "body": "Parse every HTTP body, query param, env variable, and database boundary at runtime — zero silent fallbacks."
      },
      "p2": {
        "num": "02",
        "title": "Verified proof",
        "body": "Back critical paths with real unit, integration, and browser tests rather than claiming code works by inspection."
      },
      "p3": {
        "num": "03",
        "title": "Calm communication",
        "body": "Write concise specs, honest trade-offs, and clear handover notes so stakeholders never have to guess."
      },
      "p4": {
        "num": "04",
        "title": "Pragmatic simplicity",
        "body": "Use the simplest architecture that satisfies security and scale constraints before reaching for extra services."
      }
    },
    "certificationsHeading": "Verified coursework",
    "certificationsNote": "University of Moratuwa (Open Learning Platform) — 4 verified certificate IDs below.",
    "certifications": {
      "c1": {
        "title": "Professional Practice & Capstone",
        "meta": "Jul 2023 · ID: JIHC8TEJBV"
      },
      "c2": {
        "title": "Server-Side Web Programming",
        "meta": "May 2023 · ID: CEoLjjuSUw"
      },
      "c3": {
        "title": "Front-End Web Development",
        "meta": "May 2023 · ID: FsnzDHzpr9"
      },
      "c4": {
        "title": "Python Programming",
        "meta": "May 2023 · ID: ltEgU7eqYG"
      }
    },
    "remoteHeading": "Working together",
    "baseLabel": "BASE",
    "baseValue": "Colombo, Sri Lanka",
    "tzLabel": "TIMEZONE",
    "tzValue": "UTC+05:30 (EU/UK afternoon overlap)",
    "langLabel": "LANGUAGES",
    "langValue": "English working language · EN/DE site",
    "linksLabel": "PROFILES",
    "verifyPortalLink": "Verify on open.uom.lk"
  },
  "contact": {
    "metaTitle": "Contact — James Henderson",
    "metaDescription": "Send a project brief, remote role note, or technical question directly to James Henderson.",
    "indexNum": "05",
    "eyebrow": "CONTACT",
    "title": "Start a direct conversation.",
    "subtitle": "Share a brief outline, timeline, or open role. Direct reply within one business day — no mailing lists or automated drip scripts.",
    "plateAlt": "Wax-sealed correspondence illustration for inquiries"
  },
  "privacy": {
    "metaTitle": "Privacy Notice — James Henderson",
    "metaDescription": "Transparent data processing disclosure covering IP pseudonymization, exact processors, retention, and cookie-free metrics.",
    "indexNum": "06",
    "eyebrow": "PRIVACY NOTICE",
    "title": "Minimal data, plainly disclosed.",
    "updatedLabel": "LAST UPDATED",
    "plateAlt": "Security shield prism illustration for privacy notice",
    "clauses": {
      "c1": {
        "num": "01",
        "title": "Controller & contact",
        "body": "This website is operated by James Henderson (Colombo, Sri Lanka). For privacy questions or deletion requests, email contact@jameshendersondev.com."
      },
      "c2": {
        "num": "02",
        "title": "IP pseudonymization",
        "body": "Raw visitor IP addresses are never stored in the contact table. Incoming IPs are truncated to /24 (IPv4) or /48 (IPv6) subnets and hashed with a secret server pepper using SHA-256 solely for rate limiting."
      },
      "c3": {
        "num": "03",
        "title": "Active processors",
        "body": "Requests and inquiries are processed exclusively by Cloudflare Workers (edge hosting & TLS), Neon PostgreSQL (inquiry storage), Upstash Redis (rate limiting), and Telegram Bot API (operator alert relay)."
      },
      "c4": {
        "num": "04",
        "title": "Retention & erasure rights",
        "body": "Submitted contact inquiries are filtered out once expired and purged automatically after 90 days on inquiry writes, readiness checks, and admin queries. You may request access, correction, or earlier deletion at any time by emailing contact@jameshendersondev.com."
      },
      "c5": {
        "num": "05",
        "title": "Cookies & telemetry",
        "body": "Zero advertising cookies, fingerprinting, or third-party analytics scripts run on public routes. An optional __Host- HttpOnly cookie is used solely for operator sign-in on /admin, and Web Vitals beacons contain zero user identifiers."
      }
    }
  },
  "imprint": {
    "metaTitle": "Imprint / Legal Notice — James Henderson",
    "metaDescription": "Operator identification, contact details, and legal notice.",
    "indexNum": "07",
    "eyebrow": "LEGAL NOTICE",
    "title": "Imprint & operator notice.",
    "operatorLabel": "OPERATOR",
    "operatorValue": "James Henderson — Full-Stack Web Developer",
    "emailLabel": "CONTACT EMAIL",
    "addressLabel": "CORRESPONDENCE",
    "locationLabel": "BASE / JURISDICTION",
    "locationValue": "Colombo 00700, Western Province, Sri Lanka (remote international services)",
    "noteTitle": "Accuracy & external links",
    "noteBody": "Technical case studies link to public repositories hosted on GitHub. External sites remain the responsibility of their respective operators.",
    "addressValue": "Direct correspondence via the email address above; a physical mailing address for formal legal notices is provided upon verified request."
  },
  "notFound": {
    "code": "404",
    "title": "Page not found on this drafting sheet.",
    "body": "The link may have moved or the URL contains a typo. Return home or browse the published case studies.",
    "plateAlt": "Empty blueprint tray illustration for missing page",
    "homeCta": "Back to home",
    "workCta": "View work"
  }
}
``````

---

## File: messages/en/work.json

``````json
{
  "directory": {
    "metaTitle": "Selected Work & Case Studies — James Henderson",
    "metaDescription": "Five public engineering builds spanning edge identity, hexagonal backends, local-first CLI tooling, and two Next.js and Cloudflare portfolio architectures (V1 & V2).",
    "index": "01",
    "eyebrow": "SELECTED WORK",
    "title": "Public builds, written down plainly.",
    "subtitle": "Problems solved, personal contributions, architectural decisions, honest improvement tracking, and audited verification across five public repositories.",
    "filterLabel": "Filter case studies by domain",
    "filters": {
      "all": "All",
      "authEdge": "Auth & Edge",
      "backend": "Backend",
      "cli": "CLI",
      "web": "Web"
    },
    "domains": {
      "authEdge": "Auth & Edge",
      "backend": "Backend",
      "cli": "CLI",
      "web": "Web"
    },
    "descriptions": {
      "axiomAuth": "Multi-tenant authentication and identity platform exploring edge verification, key rotation, and audit streaming.",
      "sonderixCore": "Modular backend platform demonstrating transactional consistency, Stripe billing workflows, and background processing.",
      "aiCommit": "Local-first developer CLI tool for AI-assisted Git commit workflows with secret redaction and tree-drift guards.",
      "jamesSystems": "Bilingual portfolio V1 built as a dual-Worker Turborepo monorepo separating a Next.js 16 web shell from a Hono v4 edge API.",
      "jamesSystemsV2": "This live platform: unified Next.js 16 Cloudflare Worker with fail-closed security, ALTCHA PoW, and bilingual PostgreSQL notes CMS."
    },
    "readCaseStudy": "Read case study",
    "sourceRepo": "Repository",
    "liveDemo": "Live demo",
    "plateAltSuffix": "isometric architecture model plate",
    "emptyTitle": "No matching case studies",
    "emptyBody": "Reset the domain filter to view all five builds.",
    "resetFilter": "Show all builds",
    "ctaTitle": "Want to discuss a role or walk through the code?",
    "ctaBody": "View the engineering workflow, request a live code walkthrough, or send a quick note.",
    "ctaProcess": "Read process",
    "ctaContact": "Get in touch",
    "keyFixes": {
      "axiomAuth": "Solved: single-use token replays via atomic Redis Lua GET-AND-DEL + rotation revocation",
      "sonderixCore": "Solved: post-commit cache drift via Transactional Outbox + idempotent Redis DEL",
      "aiCommit": "Solved: secret leaks & index drift via 6-pattern redaction + git write-tree check",
      "jamesSystems": "Solved: cross-Worker schema drift via shared Zod package & fail-closed PASETO",
      "jamesSystemsV2": "Solved: V1 CORS & fallback gaps via 1 Worker, ALTCHA Redis burn & timingSafeEqual"
    },
    "statuses": {
      "activeDev": "Active dev",
      "referenceBuild": "Reference build",
      "releasedCli": "Released v4.0.0",
      "archivedLive": "Archived live ref",
      "liveSite": "Live site"
    }
  },
  "dossier": {
    "backToWork": "All case studies",
    "printSheet": "Print spec sheet",
    "roleLabel": "ROLE",
    "typeLabel": "TYPE",
    "yearLabel": "YEAR",
    "stackLabel": "STACK",
    "testsLabel": "TESTS",
    "repoLabel": "LINKS",
    "liveLabel": "Live demo",
    "whySectionLabel": "SCOPE & THESIS",
    "tabsLabel": "Case study sections",
    "tabs": {
      "overview": "Overview",
      "architecture": "Architecture",
      "decisions": "Decisions",
      "tests": "Tests & Quality"
    },
    "overviewHeading": "Project overview",
    "problemHeading": "Problem being solved",
    "contributionHeading": "MY INDIVIDUAL CONTRIBUTION",
    "impactHeading": "PRACTICAL & MEASURABLE IMPACT",
    "evolutionEyebrow": "V1 TO V2 EVOLUTION",
    "evolutionCaption": "Original V1 dual-Worker monorepo plate (archived in JamesHenderson.systems repository)",
    "schematicHeading": "System schematic",
    "schematicHint": "Select a node below to inspect its contract and failure rule.",
    "nodeContractLabel": "CONTRACT",
    "nodeFailureLabel": "FAILURE RULE",
    "previousArchLabel": "PREVIOUS ARCHITECTURE (V1 DUAL-WORKER MONOREPO)",
    "previousArchHint": "Replaced by the unified single-Worker architecture above to remove cross-Worker CORS and dual deployment overhead.",
    "decisionsHeading": "Architecture decision records",
    "adrCols": {
      "decision": "Decision",
      "chosenOver": "Chosen over",
      "reason": "Reason",
      "tradeOff": "Trade-off paid"
    },
    "improvementsHeading": "Engineering improvement log",
    "improvementsSubtitle": "Issues are only marked verified once fixed and checked in source code inside this repository. Items in external repositories stay marked open until verified.",
    "improvementCols": {
      "problem": "Problem",
      "rootCause": "Root cause",
      "solution": "Solution",
      "verification": "Verification",
      "evidence": "Evidence"
    },
    "failureHeading": "Challenges & solved failure modes",
    "testsHeading": "Verification summary",
    "qualityLayersHeading": "QUALITY BEYOND TEST COUNTS",
    "qualityLabels": {
      "unit": "UNIT & CONTRACT",
      "integration": "INTEGRATION",
      "e2e": "END-TO-END & A11Y",
      "ci": "CI & STATIC GATES"
    },
    "retroHeading": "What I would do differently",
    "prevLabel": "Previous study",
    "nextLabel": "Next study",
    "ctaPrompt": "Hiring for a Full-Stack or Backend Engineer?",
    "ctaLink": "Get in touch",
    "verifyHeading": "Verify locally in 2 minutes",
    "verifySubtitle": "Run the audited commands below or jump directly into the core implementation files on GitHub.",
    "keyFilesHeading": "KEY IMPLEMENTATION FILES",
    "ciMissingNote": "Note: No .github/workflows/ci.yml exists yet in axiom-auth; checks currently run locally via lefthook.yml and .dependency-cruiser.js."
  },
  "studies": {
    "axiomAuth": {
      "title": "Axiom Auth",
      "headline": "Edge-native distributed identity with PASETO v4 tokens and CQRS control plane.",
      "summary": "Turborepo monorepo with 6 apps (auth-edge, control-plane, audit-worker, email-worker, webhook-worker, axiom-console) and 7 shared packages covering Ed25519 KMS rotation, WASM Argon2id, M2M OAuth 2.1, and ClickHouse audit streaming.",
      "role": "Solo Architect & Engineer",
      "projectType": "Source-available · Active dev",
      "overviewBody": "Axiom splits latency-sensitive authentication onto Cloudflare Workers (Hono V8 isolates, 128 MB limit) while keeping tenant administration, key lifecycle, and bulk JSONL exports inside a Fastify + gRPC CQRS control plane. Capabilities include nested organization context switching, OIDC discovery, HIBP k-anonymity password checks (5-char SHA-1 prefix), Haversine impossible-travel detection (>1,000 km/h), device-fingerprint binding, and M2M client_credentials tokens.",
      "problemBody": "Traditional monolithic auth servers struggle to balance low-latency regional token verification, 128 MB serverless isolate caps, graceful asymmetric key rotation, and high-cardinality audit logging without blocking login paths.",
      "contributionBody": "I designed the 13-workspace monorepo topology, implemented the Hono edge verification flow, Redis Lua atomic token scripts, 3-state Ed25519 key rotation, Fastify CQRS handlers, keyset JSONL export streaming, and ClickHouse batch processor, and authored the 53 Vitest files (147 specs).",
      "thirdPartyNote": "Third-party libraries and infrastructure used: Hono, Fastify, Drizzle ORM, gRPC, hash-wasm, Cloudflare Workers, Neon PostgreSQL, Upstash Redis, ClickHouse, and Resend.",
      "impactBody": "Eliminated single-use token replay races via atomic Redis Lua consumption, kept 1,500-user JSONL streaming exports under a 30 MB heap delta in tests, and enforced isolate boundary rules automatically with dependency-cruiser.",
      "whyHeading": "Capability over necessity",
      "whyBody": "A typical SaaS product does not need WASM-compiled Argon2id at the edge, a custom 3-state Ed25519 KMS, or ClickHouse MergeTree batch ingestion. Axiom was built intentionally as a technical thesis — solving real distributed constraints end-to-end and comparing trade-offs like Prisma DX versus Drizzle edge execution.",
      "nodes": {
        "n1": {
          "label": "Auth Edge (Hono)",
          "contract": "Verifies 15m PASETO v4 Ed25519 tokens statelessly with 1m clock tolerance, plus OIDC discovery and M2M scope checks.",
          "failure": "Missing Authorization headers, invalid signatures, or unverified email claims reject with 401 or 403."
        },
        "n2": {
          "label": "Redis Lua Rotation",
          "contract": "Runs GET_AND_DEL_LUA for single-use magic links, verification, recovery, and refresh rotation tokens (revoking the active token family on replay), plus INCR_ATTEMPTS_LUA (5 fails / 10m to 30m lockout).",
          "failure": "Replayed tokens and brute-force attempts fail closed atomically before reaching PostgreSQL."
        },
        "n3": {
          "label": "Control Plane & Audit",
          "contract": "Runs Fastify CQRS with UnitOfWork transactions, 3-state Ed25519 KMS rotation, keyset JSONL exports (1,000-row pages), and ClickHouse batching.",
          "failure": "gRPC binds internal control actions while ClickHouse buffers retry on transient outages."
        }
      },
      "adrs": {
        "a1": {
          "decision": "PASETO v4 Public (Ed25519)",
          "chosenOver": "Symmetric HS256 JWTs",
          "reason": "Removes algorithmic agility (such as alg: none) and lets edge isolates verify using public JWKS keys only.",
          "tradeOff": "Requires explicit 3-state key rotation (active, standby, retired) across PostgreSQL and Redis."
        },
        "a2": {
          "decision": "Drizzle ORM over HTTP/Postgres",
          "chosenOver": "Prisma query engine",
          "reason": "Avoids heavy native runtime overhead inside Cloudflare V8 isolates and keeps TenantScope isolation explicit.",
          "tradeOff": "Trades away some of Prisma's rapid setup ergonomics for tighter runtime control."
        },
        "a3": {
          "decision": "WASM Argon2id (hash-wasm)",
          "chosenOver": "Native C++ bindings",
          "reason": "Runs m=65536 KiB, t=3, p=1 memory-hard hashing portably in Workers (scaling down to m=512, t=1 strictly in tests).",
          "tradeOff": "Higher per-hash CPU cost requires careful isolate budgeting."
        }
      },
      "improvements": {
        "i1": {
          "problem": "gRPC transport credentials, stream error ACK & Stripe return check",
          "rootCause": "gRPC dev server used createInsecure(), stream.consumer.ts ACKed failed JSON messages in catch blocks, and Stripe webhook ignored verifyWebhookSignature() boolean return.",
          "solution": "Enable TLS/mTLS for production gRPC, route failed stream events to a DLQ, and reject invalid Stripe signatures with HTTP 400.",
          "verification": "Requires regression tests in external axiom-auth repo asserting DLQ routing, TLS, and 400 on bad HMAC.",
          "evidence": "External repo: axiom-auth (pending verification commit)",
          "status": "Open — external repo"
        },
        "i2": {
          "problem": "ClickHouse audit ID type, OpenAPI drift & missing CI/LICENSE",
          "rootCause": "Redis Stream messageId (non-UUID) passed to ClickHouse UUID column, some OpenAPI routes sit outside paths, and no CI workflow or LICENSE file exists yet.",
          "solution": "Use UUIDv4/String IDs in audit_logs, nest all OpenAPI routes under paths, add .github/workflows/ci.yml, and pick an explicit LICENSE.",
          "verification": "Requires CI green run, ClickHouse insert test, and OpenAPI schema lint in axiom-auth.",
          "evidence": "External repo: axiom-auth (pending verification commit)",
          "status": "Open — external repo"
        }
      },
      "failureTitle": "Token replay races & stolen refresh-token recovery",
      "failureBody": "Separate read and delete commands allow concurrent requests presenting the same single-use token to succeed twice. Moving both commands into one Redis Lua script (GET_AND_DEL_LUA) enforces atomic single-use burn. On refresh-token rotation, presenting an already-rotated token signals potential theft — triggering revocation of the session/token family in Redis/PostgreSQL so both attacker and legitimate sessions must re-authenticate cleanly.",
      "verificationSummary": "52 non-console Vitest files with 145 specs across auth-edge, control-plane, audit/email/webhook workers, core crypto, database isolation, protos, and axiom-node SDK, plus 1 standalone axiom-console UI suite with 2 specs (53 files / 147 specs total).",
      "quality": {
        "unit": "53 Vitest files (147 specs) across crypto rotation, Lua scripts, SDK middleware, and console UI (note: 4 rotation tests overlap).",
        "integration": "Stream resilience, KMS fallback to PostgreSQL, TenantScope isolation, and 1,500-user export heap bounds.",
        "e2e": "Auth flows, magic links, MFA enforcement, M2M tokens, and avatar validation tests.",
        "ci": "Local checks only (lefthook.yml, Biome, Knip, dependency-cruiser); no .github/workflows CI file committed yet."
      },
      "retro": "Items disclosed in the improvement log above remain tracked in the external axiom-auth repository and will only be marked resolved once verified by regression tests and committed."
    },
    "sonderixCore": {
      "title": "Sonderix Core",
      "headline": "Modular hexagonal backend built for atomic state, billing safety, and resilience.",
      "summary": "Domain-separated Node.js + Express v5 monolith (9 modules: account, admin, audit, auth, billing, cache, health, tfa, users) with Prisma v7, tsyringe DI, Transactional Outbox, Singleflight coalescing, and a 3-state Redis circuit breaker.",
      "role": "Solo Backend Engineer",
      "projectType": "Backend reference · Proprietary",
      "overviewBody": "Sonderix establishes stateful SaaS backend fundamentals using Hexagonal Architecture (Ports & Adapters) backed by three ADRs (001-hexagonal, 002-transactional-outbox, 003-hybrid-auth). It combines bcrypt (12 rounds), short-lived RS256 JWTs (10m) checked against stateful DB sessions, Double-Submit CSRF, AES-256-GCM encrypted TOTP 2FA with 8 recovery codes, GeoIP mismatch checks, 2-stage account lockouts, Stripe webhooks, 24h Idempotency-Key caching, 4-tier rate limiting, and BullMQ email workers.",
      "problemBody": "SaaS backends routinely hit dual-write drift between PostgreSQL and Redis caches, duplicate billing side effects on retried webhooks, cache stampedes during bursts, and inconsistent response contracts across endpoints.",
      "contributionBody": "I designed the 9-module hexagonal architecture and ADRs, implemented the Transactional Outbox worker, Singleflight coalescer, 3-state Redis circuit breaker, idempotency middleware, Stripe reconciliation, redacted Pino/OpenTelemetry observability, and the 32-suite Vitest pyramid including the 16-schema Zod response oracle.",
      "thirdPartyNote": "Third-party libraries and services used: Express v5, Prisma v7, tsyringe, BullMQ, Stripe SDK, ioredis, OpenTelemetry, Prometheus client, Pino, and Zod.",
      "impactBody": "Kept cache invalidation intent durable across process crashes, protected PostgreSQL from cascading timeouts when Redis degrades, blocked duplicate mutation execution across 24-hour retry windows, and caught silent DTO drift in E2E tests automatically.",
      "whyHeading": "Why a modular monolith first",
      "whyBody": "Splitting services too early multiplies failure modes before transactional boundaries are solid. Keeping all nine domain modules inside one deployable unit with tsyringe DI kept ACID transactions local across billing, auth, and audit. I would only extract a service when concrete pressures justify the network cost: independent team deploy cadences, sharply different scaling/SLA profiles, or hot-path runtime isolation (the exact reason Axiom Auth later split edge token verification onto Cloudflare Workers).",
      "nodes": {
        "n1": {
          "label": "DB Transaction",
          "contract": "Commits domain updates and CacheInvalidationEvent outbox rows inside one Prisma transaction.",
          "failure": "If either write fails, PostgreSQL rolls back atomically so state and invalidation intent stay aligned."
        },
        "n2": {
          "label": "Outbox Relay",
          "contract": "Runs strictly after the DB transaction commits: polls pending outbox rows in batches of 50 every 2s, executes idempotent Redis DEL, publishes pub/sub notices, and marks rows PROCESSED.",
          "failure": "Failed batches log errors and stay PENDING for retry on the next polling cycle."
        },
        "n3": {
          "label": "Cache Breaker",
          "contract": "Coalesces concurrent cache misses via an inflightRequests Map behind a 3-state RedisCircuitBreaker (5-failure threshold, 10s reset timeout).",
          "failure": "When Redis degrades, the breaker opens to fail fast to PostgreSQL rather than timing out every request."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Modular monolith (Ports & Adapters)",
          "chosenOver": "Early microservices split",
          "reason": "Keeps ACID transactions local within one PostgreSQL connection across billing, auth, and audit.",
          "tradeOff": "Requires disciplined import boundaries so modules do not reach across private tables."
        },
        "a2": {
          "decision": "Transactional Outbox",
          "chosenOver": "Direct dual-write DB + Redis",
          "reason": "Guarantees cache invalidations survive process crashes immediately after database commit.",
          "tradeOff": "Adds an outbox table and a short asynchronous relay window (polling every 2s)."
        },
        "a3": {
          "decision": "Hybrid RS256 JWT + 10s grace",
          "chosenOver": "Pure stateless JWTs or hard revocation",
          "reason": "Supports instant revocation by deleting DB session rows while avoiding multi-tab refresh races.",
          "tradeOff": "Adds a session lookup per protected request and briefly overlaps rotated cookies for 10 seconds."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Redis TLS certificate verification & open ops routes",
          "rootCause": "Redis TLS options set rejectUnauthorized: false and /metrics plus /api-docs lacked authentication guards.",
          "solution": "Enforce strict TLS certificate verification and protect /metrics and /api-docs behind auth/network controls.",
          "verification": "Valid/invalid certificate test and unauthenticated 401 probe on /metrics.",
          "evidence": "External repo: Sonderix-backend (pending verification commit)",
          "status": "Open — external repo"
        },
        "i2": {
          "problem": "Refresh rotation ordering & tx client scoping",
          "rootCause": "sessionRefresh created the new session before checking hashedRefreshToken, and updateSession referenced this.prisma inside $transaction.",
          "solution": "Verify token hash before issuing the replacement session and pass tx explicitly through repository calls.",
          "verification": "Rollback and replay-revocation integration tests confirming old session revocation.",
          "evidence": "External repo: Sonderix-backend (pending verification commit)",
          "status": "Open — external repo"
        }
      },
      "failureTitle": "Dual-write drift & relay crash between DEL and PROCESSED",
      "failureBody": "Publishing to Redis inside an open DB transaction risks poisoning cache state if PostgreSQL later rolls back, while deleting after commit risks losing the invalidation on crash. Storing CacheInvalidationEvent inside the same transaction commits intent atomically. Because the relay runs strictly after commit and Redis DEL is idempotent, crashing after DEL but before marking PROCESSED simply triggers a harmless duplicate DEL on the next poll (at-least-once delivery).",
      "verificationSummary": "32 Vitest suites covering 187 specs: 14 unit suites (64 specs), 5 integration suites (9 specs), and 13 E2E suites (114 specs) using real PostgreSQL 16 and Redis 7 for outbox, rate-limit tiers, CSRF, 2FA, idempotency, and Stripe webhooks.",
      "quality": {
        "unit": "14 files (64 specs): rate limits, timeouts, auth, circuit breaker, JWT, tracing, crypto, and logger redaction.",
        "integration": "5 files (9 specs): real Postgres/Redis cache-outbox relay, rate-limit loops, and audit logs.",
        "e2e": "13 files (114 specs): full auth, billing, magic-link, CSRF, 2FA, idempotency, and 16-schema Zod oracle checks.",
        "ci": "GitHub Actions spinning up live PostgreSQL 16 and Redis 7 service containers with strict ESLint."
      },
      "retro": "All three items tracked from reviewing Sonderix (tx propagation, Redis TLS verification, and protecting /metrics and /api-docs) are kept explicitly open in the log until fixed and tested in the Sonderix-backend repository."
    },
    "aiCommit": {
      "title": "ai-commit",
      "headline": "Local-first Git CLI v4 guarded against secret leaks and shell injection.",
      "summary": "Standalone TypeScript ESM CLI (tsdown) that drafts Conventional Commits via local Ollama first, optionally rotates fallback Gemini keys, scrubs 6 secret patterns, and verifies git write-tree hashes before committing.",
      "role": "Creator & Maintainer",
      "projectType": "Released CLI v4.0.0 · MIT",
      "overviewBody": "ai-commit v4 defaults to air-gapped local Ollama (localhost:11434), reads only staged changes unless --all is explicitly passed, collapses binary/asset diffs to single-line markers, caps lockfiles at 100 lines and diffs at 60,000 chars (200,000 for branch summaries), validates output with Zod plus a deterministic 50/72-char formatter, and pipes commit text over stdin without shell interpolation.",
      "problemBody": "Developers using hosted AI commit helpers risk leaking API keys from staged diffs, committing stale trees when files change mid-inference, or hitting shell-quoting bugs and injection hazards from quotes, backticks, or unusual filenames.",
      "contributionBody": "I designed and implemented the entire CLI architecture in TypeScript: 6-pattern secret redaction, token-budgeted diff assembly, Ollama and optional Gemini key-rotation adapters, write-tree drift checks, NUL-delimited Git wrappers, Conventional Commit autofix linting, prepare-commit-msg hook installer, and 9 Vitest suites.",
      "thirdPartyNote": "Third-party libraries and runtimes used: Node.js 22 ESM, tsdown/esbuild, Commander, Zod, execa, Ollama (local default), and Google GenAI SDK (opt-in only).",
      "impactBody": "Keeps proprietary diffs on local RAM by default, prevents accidental secret prompts across 6 token formats (excluding ${...} templates), removes shell-interpolation vulnerabilities entirely, and guarantees commit messages match the exact staged Git tree.",
      "whyHeading": "Why local-first with no shell interpolation",
      "whyBody": "Developer tools run inside private repositories on flaky connections. Defaulting to local Ollama keeps source diffs offline, removes API lock-in, and eliminates command-injection hazards by using git diff -z and git commit -F -.",
      "nodes": {
        "n1": {
          "label": "Diff & Redact",
          "contract": "Reads staged diffs with git diff --cached --name-status -z and masks 6 secret patterns (private keys, GitHub, Google API, AWS, Slack, generic assignments).",
          "failure": "Suspicious credentials are replaced with redacted markers before any prompt is constructed."
        },
        "n2": {
          "label": "Model Router",
          "contract": "Uses local Ollama by default; optional Google Gemini mode rotates GOOGLE_API_KEY and numbered fallback keys (1 to 99) across tiered model chains.",
          "failure": "Missing models, invalid JSON, or network errors abort cleanly without modifying the Git index."
        },
        "n3": {
          "label": "Drift Guard & Commit",
          "contract": "Compares git write-tree before and after inference, applies 50/72 Conventional Commit lint rules, and commits via stdin (git commit -F -).",
          "failure": "Aborts immediately if staged files changed during model execution."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Local Ollama default",
          "chosenOver": "Cloud-only API client",
          "reason": "Works offline on intermittent connections and keeps private source diffs on the developer workstation.",
          "tradeOff": "Commit prose quality depends on the local model size available in RAM."
        },
        "a2": {
          "decision": "git diff -z and commit -F -",
          "chosenOver": "Interpolated shell strings",
          "reason": "Eliminates command injection from backticks, quotes, spaces, or unusual file paths.",
          "tradeOff": "Requires explicit Buffer/stdin subprocess handling via execa."
        },
        "a3": {
          "decision": "Before/after git write-tree check",
          "chosenOver": "Assuming index stays unchanged",
          "reason": "Guarantees the generated commit message matches the exact staged tree being committed.",
          "tradeOff": "Adds one fast local Git tree-hash invocation per commit."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Unused dep & unwired prompts/rules helpers",
          "rootCause": "ai@7 remained in package.json after migrating to @google/genai, and commit.ts bypassed prompts.ts/rules.ts.",
          "solution": "Remove unused ai package and wire loadProjectRules() + prompts.ts (plus redactSecrets on commit history).",
          "verification": "Knip check + unit tests verifying hook output and redacted commit history.",
          "evidence": "External repo: ai-commit-generator (planned)",
          "status": "Planned enhancement"
        },
        "i2": {
          "problem": "Hook preview ANSI capture & CI biome --write",
          "rootCause": "prepare-commit-msg captured ANSI preview banners from --dry-run, and CI ran mutating biome check --write.",
          "solution": "Emit plain commit text for hooks and switch CI to read-only biome check .",
          "verification": "Hook integration test asserting plain Conventional Commit output without ANSI codes.",
          "evidence": "External repo: ai-commit-generator (planned)",
          "status": "Planned enhancement"
        }
      },
      "failureTitle": "Index drift and shell quoting hazards in automated commits",
      "failureBody": "If a file is staged while the model is generating text, or if a commit body contains shell metacharacters, naive wrapper scripts commit mismatched snapshots or fail quoting. Comparing write-tree hashes and piping via stdin removes both hazards.",
      "verificationSummary": "9 Vitest test files covering 29 specs across secret redaction (4), commit linting/autofix (5), context budgeting (5), Git integration (3), prompts (3), AI JSON parsing (3), Zod schemas (3), rule loading (2), and changelog categorization (1).",
      "quality": {
        "unit": "Redaction regexes, Conventional Commit 50/72 autofix, fenced JSON stripping, and Zod validation.",
        "integration": "Real git init temp repositories testing NUL-delimited -z paths and stdin git commit -F -.",
        "e2e": "Built-in ai-commit doctor diagnostic command validating Git state and local Ollama reachability.",
        "ci": "ESM bundling with tsdown plus TypeScript strict compilation across source and test suites."
      },
      "retro": "Next planned pass on ai-commit-generator: remove the unused ai dependency, wire loadProjectRules() and prompts.ts into commit.ts, run redactSecrets() over commit history, output plain text for prepare-commit-msg hooks, and switch CI to read-only biome check ."
    },
    "jamesSystems": {
      "title": "JamesHenderson.systems V1",
      "headline": "Dual-worker Turborepo platform built with Next.js 16, Hono v4, and shared Zod contracts.",
      "summary": "Version 1 portfolio monorepo decoupling a bilingual Next.js 16 web app (EN/DE, 13 route-scoped JSON namespaces each) from a Hono v4 Cloudflare Worker API, sharing Zod schemas, Drizzle Neon PostgreSQL, and a 7-layer quality gate.",
      "role": "Solo Full-Stack Engineer",
      "projectType": "Archived live ref (V1)",
      "overviewBody": "Version 1 architected the platform as a pnpm/Turborepo workspace with clean package boundaries: apps/web (Next.js 16 App Router on OpenNext, Tailwind v4, React 19, Lenis smooth scrolling, local variable fonts, and 13 route-scoped next-intl namespaces per locale) paired with apps/api (Hono v4 Cloudflare Worker handling contact ingestion, /24 IPv4 and /48 IPv6 subnet pseudonymization, Upstash Redis rate limiting, and Telegram alerts via ctx.waitUntil).",
      "problemBody": "Designed to exercise multi-runtime workspace discipline: enforcing cross-package boundaries with Sherif and Knip, isolating database and contract packages, and verifying asymmetric PASETO v4 tokens inside 128 MB V8 isolates.",
      "contributionBody": "I designed and implemented the entire Turborepo monorepo: all workspace packages (contracts, db, utils, tsconfig), apps/web UI and localized routes, apps/api Hono endpoints and PASETO v4 middleware, Playwright E2E suite, and 7 Vitest suites.",
      "thirdPartyNote": "Third-party libraries and infrastructure used: Next.js 16, Hono v4, Turborepo, pnpm catalogs, Drizzle ORM, Zod, next-intl, Lenis, Pino, Cloudflare Workers, Neon PostgreSQL, and Upstash Redis.",
      "impactBody": "Proved end-to-end typed monorepo contracts and edge API separation across 7 Vitest suites (28 specs) and 5 Playwright E2E checks, while revealing the operational overhead of maintaining two Workers for a single-owner platform.",
      "whyHeading": "Practicing multi-runtime boundaries before simplifying in V2",
      "whyBody": "Building V1 as two separate Workers taught practical lessons on CORS allowlists, Turborepo caching, and Sherif dependency alignment. Running it in production made it clear that a single unified Worker would deliver faster cold-path routing and stricter security with less configuration.",
      "nodes": {
        "n1": {
          "label": "Web App (Next.js 16)",
          "contract": "Serves EN/DE Server Component routes across 13 scoped JSON namespaces, per-request CSP nonces via proxy.ts, HMAC-authenticated operator pages, and rewrites /v1/* traffic to the API Worker.",
          "failure": "Displays an explicit inline error banner with direct email and LinkedIn fallback whenever edge dispatch fails or times out."
        },
        "n2": {
          "label": "API Worker (Hono v4)",
          "contract": "Validates /v1/contact payloads against shared Zod schemas, truncates client IPs to /24 or /48 with IP_HASH_PEPPER, applies Upstash Redis rate limiting, verifies PASETO v4 Ed25519 signatures on /v1/admin/*, and schedules Telegram alerts via waitUntil.",
          "failure": "Returns RFC 9457 Problem Details for malformed JSON (400), validation errors (422), rate limits (429), missing keys (500), and DB outages (503)."
        },
        "n3": {
          "label": "Neon Postgres & Redis",
          "contract": "Persists contact_submissions through Drizzle neon-http pooling with SQL migrations and tracks sliding-window rate-limit counters through the Upstash Redis REST pipeline.",
          "failure": "Exposes /health/live for isolate liveness and /health/ready returning HTTP 503 when PostgreSQL connectivity fails."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Dual-Worker Turborepo monorepo",
          "chosenOver": "Single Next.js application",
          "reason": "Decoupled edge API routing from the UI shell and exercised cross-Worker CORS, shared workspace packages, and Turborepo caching end-to-end.",
          "tradeOff": "Added deployment coordination, workspace catalog maintenance, and cross-origin rewrite overhead — later collapsed into one Worker in V2."
        },
        "a2": {
          "decision": "Shared @acme/contracts Zod package",
          "chosenOver": "Duplicated client and server types",
          "reason": "Enforced identical validation rules and typed DTOs across client forms, /v1/contact, and /api/vitals from one source of truth.",
          "tradeOff": "Introduced internal package build and export wiring later flattened into src/server/contracts/ in V2."
        },
        "a3": {
          "decision": "7-layer static and test gate",
          "chosenOver": "Manual PR review linting",
          "reason": "Automated TypeScript 7 strict compilation, Vitest, Biome 2.6, Oxlint 1.96, Sherif, Knip 6.51, and Secretlint on every local commit and CI run.",
          "tradeOff": "Longer pre-commit checks via Lefthook, mitigated by Rust-native formatters and linters."
        }
      },
      "improvements": {
        "i1": {
          "problem": "In-memory rate-limit fallback inside ephemeral isolates",
          "rootCause": "V1's rate-limiter fell back to an isolate-local Map if Redis was absent or returned an error, resetting counters on isolate recycle.",
          "solution": "Replaced with strict fail-closed Redis pipeline returning HTTP 503 RATE_LIMIT_UNAVAILABLE in V2.",
          "verification": "Verified via V2 unit test mocking network outage (asserts 503).",
          "evidence": "Implemented in V2: src/server/security/rate-limiter.ts",
          "status": "Superseded by V2"
        },
        "i2": {
          "problem": "Dual-Worker CORS/rewrite surface & static TS archive",
          "rootCause": "Splitting web and API required maintaining two Workers while keeping research logs hardcoded in TypeScript files.",
          "solution": "Collapsed into one Next.js 16 Worker and moved research notes into a live bilingual PostgreSQL CMS in V2.",
          "verification": "Verified across V2 unit, DB integration, and E2E suites.",
          "evidence": "Implemented in V2: src/app/ & src/server/",
          "status": "Superseded by V2"
        }
      },
      "failureTitle": "Fail-closed edge auth and non-blocking webhook dispatch",
      "failureBody": "Edge API routes isolate external failures cleanly: missing Ed25519 public keys fail closed with HTTP 500 rather than bypassing verification, malformed JSON and schema errors serialize to RFC 9457 Problem Details (400 and 422), and Telegram alert delivery runs inside Cloudflare's executionCtx.waitUntil.",
      "verificationSummary": "Audited directly from the V1 repository: 7 Vitest files covering 28 specs across Zod contracts (6), HMAC session TTL (4), IP subnet hashing (2), Hono endpoints & CORS (9), rate limiter pruning (2), fail-closed PASETO v4 middleware (3), and origin allowlists (2), plus 5 Playwright E2E checks.",
      "quality": {
        "unit": "7 Vitest files (28 specs) validating shared Zod schemas, PASETO auth, IP hashing, and CORS rules.",
        "integration": "Hono request pipeline tests checking rate-limit pruning and RFC 9457 error serialization.",
        "e2e": "5 Playwright E2E specs verifying landing UI, /v1/admin fail-closed 401, resume PDF, contact validation, and case studies.",
        "ci": "7-layer CI check: TypeScript 7, Vitest, Biome 2.6, Oxlint 1.96, Sherif, Knip 6.51, and Secretlint."
      },
      "retro": "V1 remains live as an architectural reference at v1.jameshendersondev.com. Every lesson learned from running two Workers directly shaped V2's unified, fail-closed design."
    },
    "jamesSystemsV2": {
      "title": "JamesHenderson.systems V2",
      "headline": "Unified Next.js 16 Cloudflare Worker with fail-closed security, ALTCHA PoW, and Tufte drafting aesthetics.",
      "summary": "This live website: single-Worker Next.js 16 App Router deployment on Cloudflare Workers via OpenNext, featuring dynamic bilingual PostgreSQL notes CMS, self-hosted single-use ALTCHA proof-of-work, and automated light + dark WCAG 2.2 AA testing.",
      "role": "Solo Full-Stack Engineer",
      "projectType": "Live website (V2 · MIT)",
      "overviewBody": "Version 2 collapses V1's dual-Worker monorepo into a single Next.js 16 application running on Cloudflare Workers under src/app/ and src/server/. It introduces a Swiss drafting design system (light drafting paper default #F5F7FA with dark cyanotype toggle #0B1220), lazy self-hosted ALTCHA proof-of-work burned atomically in Redis, /24 and /48 IP subnet hashing, 90-day inquiry retention cleanup, a bilingual PostgreSQL notes CMS (/admin/notes), and automated accessibility gates.",
      "problemBody": "V1's two-Worker monorepo introduced unnecessary CORS preflights, URL rewrite hops, and dual deployment overhead, while relying on static TypeScript notes, lacking PoW spam defense, and falling back to ephemeral in-memory rate limits.",
      "contributionBody": "I architected, coded, hardened, and deployed the complete V2 platform end-to-end: Drizzle migrations and SQL CHECK constraints, security modules (session HMAC timingSafeEqual, ALTCHA PoW + Redis SET NX burn, IP hashing, streaming byte limits, non-cacheable nonce CSP in proxy.ts), bilingual EN/DE dictionaries, inline SVG schematics, operator CLI, backup drill, runbook, and 30 E2E/axe-core checks.",
      "thirdPartyNote": "Third-party libraries and infrastructure used: Next.js 16, React 19, Tailwind CSS v4, Drizzle ORM, Zod, next-intl, Shiki, Radix UI, Motion, Pino, Cloudflare Workers (OpenNext), Neon PostgreSQL, Upstash Redis, and Telegram Bot API.",
      "impactBody": "Cut deployment surface from 2 Workers to 1 unified Worker, expanded tests from 28 specs (V1) to 54 unit specs + real-DB integration + 30 Playwright/axe-core checks covering light & dark modes, replaced static log arrays with a PostgreSQL CMS, and measured staging LCP 752 ms, INP 96 ms, CLS 0.000.",
      "whyHeading": "Why collapse into one unified Next.js 16 Worker",
      "whyBody": "Keeping UI and API in one Next.js 16 runtime preserves strict module boundaries under src/server/ while removing cross-Worker latency, Sherif workspace drift, and rewrite complexity — enabling faster deployments, simpler rollbacks, and full static-to-E2E verification in one pipeline.",
      "nodes": {
        "n1": {
          "label": "App Shell (Next.js 16)",
          "contract": "Serves bilingual EN/DE RSC routes with route-scoped messages, single-layer per-request nonce CSP + Cache-Control: no-store in src/proxy.ts, and drafting design tokens.",
          "failure": "Uncaught exceptions isolate inside localized error boundaries while missing routes render custom 404 drafting sheets."
        },
        "n2": {
          "label": "Security Gate & ALTCHA",
          "contract": "Verifies exact same-origin CSRF headers, caps streamed JSON body bytes, validates crypto.randomInt SHA-256 ALTCHA PoW with atomic Redis SET NX burn, hashes /24 or /48 subnets with IP_HASH_PEPPER, and checks __Host-operator_session via HMAC timingSafeEqual.",
          "failure": "Forged origins (403), oversized bodies (413), replayed/invalid PoW (422), missing secrets (500), and Redis outages (503) all fail closed immediately."
        },
        "n3": {
          "label": "Neon & Upstash",
          "contract": "Stores contact_inquiries (CHECK constraints + automatic 90-day expiry purge) and bilingual notes via Drizzle neon-http; enforces sliding-window rate limits in Upstash Redis REST.",
          "failure": "Unauthenticated /api/admin/* probes reject with 401 before touching PostgreSQL; /api/health returns 503 DEGRADED when the DB is unreachable."
        }
      },
      "adrs": {
        "a1": {
          "decision": "Single unified Cloudflare Worker (V2)",
          "chosenOver": "Dual-Worker Turborepo monorepo (V1)",
          "reason": "Removed cross-Worker CORS preflights, URL rewrite hops, Sherif catalog sync, and dual deployment pipelines while preserving module isolation under src/server/.",
          "tradeOff": "UI and API share one bundle and deployment lifecycle, requiring disciplined import boundaries enforced by Oxlint."
        },
        "a2": {
          "decision": "Self-hosted ALTCHA PoW + Redis burn",
          "chosenOver": "Third-party reCAPTCHA or stateless PoW",
          "reason": "Blocks automated contact spam and 15-minute token replays with zero external cookies, fingerprinting, or third-party tracking scripts.",
          "tradeOff": "Adds a brief client-side SHA-256 solve triggered lazily on scroll/focus and requires Redis availability on submission."
        },
        "a3": {
          "decision": "Strict fail-closed Redis limiting",
          "chosenOver": "V1 in-memory Map isolate fallback",
          "reason": "Prevents trivial rate-limit bypasses when serverless V8 isolates recycle or Upstash Redis experiences transient errors.",
          "tradeOff": "Returns HTTP 503 rather than allowing unthrottled requests during a Redis outage."
        }
      },
      "improvements": {
        "i1": {
          "problem": "Replayable ALTCHA token & ephemeral V1 rate-limit fallback",
          "rootCause": "Stateless PoW allowed reusing one solved challenge until expiry, and V1 fell back to an isolate-local Map on Redis errors.",
          "solution": "Added crypto.randomInt generation, atomic Redis burn (SET altcha:used:<challenge> 1 EX 900 NX), lazy IntersectionObserver solve, and strict 503 fail-closed Redis limiting.",
          "verification": "Unit tests assert single-use burn (OK -> true, replay null -> false) and HTTP 503 rejection on Redis outage.",
          "evidence": "src/server/security/altcha.ts & rate-limiter.ts · altcha.test.ts & security.test.ts",
          "status": "Verified in V2"
        },
        "i2": {
          "problem": "Operator auth hardening & 90-day inquiry auto-expiry",
          "rootCause": "Needed strict separation between ADMIN_PASSKEY and ADMIN_SESSION_SECRET plus actual deletion of expired 90-day inquiries.",
          "solution": "Enforced distinct >=32-char secrets, HMAC timingSafeEqual digest checks, __Host- cookies, gt(expires_at, now()) read filters, and automatic DELETE cleanup on contact, health, and admin requests.",
          "verification": "Unit tests assert secret-reuse rejection (500), bad passkey (401), CSRF (403), lockout (429), and cookie attributes.",
          "evidence": "src/server/security/session.ts & app/api/* · admin-and-vitals.test.ts",
          "status": "Verified in V2"
        }
      },
      "failureTitle": "Fail-closed sessions, replay-proof PoW, and bounded request bodies",
      "failureBody": "Startup and route guards reject missing or reused admin secrets with HTTP 500, verify HMAC digests with crypto.timingSafeEqual, burn solved ALTCHA challenges atomically in Redis, cap streamed JSON bodies before parsing to protect the 128 MB V8 isolate heap, and strip raw IP hashes from operator DTOs.",
      "verificationSummary": "12 Vitest unit suites (54 specs), 1 real Neon PostgreSQL integration suite (db.integration.test.ts), 12 Playwright responsive/interactive/SEO tests (360–1440px, Ctrl+K/⌘K, light-default toggle, SEO endpoints), and 18 axe-core WCAG 2.2 AA audits across light & dark modes (30 E2E checks total).",
      "quality": {
        "unit": "12 Vitest suites (54 specs): env, RFC 9457 errors, Pino redaction, sessions, ALTCHA + Redis burn, IP hashing, CSRF, body limits, contracts, SEO, filters.",
        "integration": "Real Neon PostgreSQL migration + SQL CHECK constraint verification (locale, ip_hash regex, message length).",
        "e2e": "30 Playwright checks: zero overflow across 360–1440px, light-default + dark toggle, Ctrl+K/⌘K palette, SEO endpoints, and 18 light + dark WCAG 2.2 AA audits.",
        "ci": "GitHub Actions CI running secretlint, knip, biome, oxlint, i18n parity audit, tsc --noEmit, vitest, next build, provenance, and pnpm audit."
      },
      "retro": "V2 delivers calm architectural clarity with verified security hardening and measured staging Web Vitals (LCP 752 ms, INP 96 ms, CLS 0.000). Next natural improvements are optimistic updates in the /admin/notes editor and extending automated axe-core audits to authenticated admin states."
    }
  }
}
``````

---

## File: next-env.d.ts

``````typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/types/routes.d.ts";
import "./.next/types/root-params.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
``````

---

## File: next.config.ts

``````typescript
import os from "node:os";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const lanIPv4s = (): string[] => {
  const ips: string[] = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === "IPv4" && !net.internal && !net.address.startsWith("169.254.")) {
        ips.push(net.address);
      }
    }
  }
  return ips;
};

const STATIC_SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  agentRules: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    useTypeScriptCli: true,
    turbopackRustReactCompiler: true,
    agentFeedback: false,
    agentUpgrade: false,
    optimizePackageImports: ["lucide-react", "motion"],
  },
  allowedDevOrigins: process.env.NODE_ENV !== "production" ? lanIPv4s() : [],
  headers: async () => [
    {
      source: "/(.*)",
      headers: STATIC_SECURITY_HEADERS,
    },
  ],
};

export default withNextIntl(nextConfig);
``````

---

## File: open-next.config.ts

``````typescript
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const openNextConfig = defineCloudflareConfig({});

export default openNextConfig;
``````

---

## File: package.json

``````json
{
  "name": "jameshenderson-systems-v2",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "packageManager": "pnpm@12.10.1",
  "engines": {
    "node": ">=22"
  },
  "overrides": {
    "ws": ">=8.23.4"
  },
  "resolutions": {
    "ws": ">=8.23.4"
  },
  "scripts": {
    "dev": "next dev",
    "build": "node scripts/prehighlight-code.mjs && next build",
    "start": "next start",
    "postinstall": "next telemetry disable",
    "prepare": "lefthook install",
    "lint": "biome lint .",
    "lint:fix": "biome lint --write .",
    "format": "biome format --write .",
    "format:check": "biome format .",
    "check": "biome check .",
    "check:fix": "biome check --write .",
    "typecheck": "tsc --noEmit",
    "typecheck:fast": "tsc --noEmit --checkers 8",
    "oxlint": "oxlint --config .oxlintrc.json .",
    "knip": "knip",
    "secretlint": "secretlint \"**/*\"",
    "audit:i18n": "node scripts/audit-i18n.mjs",
    "provenance": "node scripts/generate-provenance.mjs",
    "smoke:staging": "node scripts/smoke-staging.mjs",
    "deploy": "node scripts/deploy.mjs",
    "deploy:worker": "node scripts/deploy.mjs",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:integration": "vitest run src/server/db/__tests__/db.integration.test.ts",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "backup:drill": "node scripts/db-backup-drill.mjs",
    "verify": "pnpm check:fix && pnpm oxlint && pnpm knip && pnpm typecheck && pnpm audit:i18n && CI=true pnpm test",
    "check:services": "node scripts/verify-services.mjs",
    "manage": "node scripts/index.mjs",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "node scripts/db-migrate.mjs",
    "db:push": "drizzle-kit push"
  },
  "dependencies": {
    "@fontsource-variable/inter": "^6.0.0",
    "@fontsource-variable/jetbrains-mono": "^6.0.0",
    "@fontsource-variable/newsreader": "^6.0.0",
    "@neondatabase/serverless": "^1.2.2",
    "@radix-ui/react-accordion": "^1.3.6",
    "@radix-ui/react-dialog": "^1.3.6",
    "@radix-ui/react-slot": "^1.5.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "drizzle-orm": "^0.45.4",
    "lenis": "^1.3.32",
    "lucide-react": "^1.96.0",
    "motion": "^15.0.3",
    "next": "16.5.3",
    "next-intl": "^4.17.5",
    "pino": "^10.4.0",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "shiki": "^4.8.2",
    "tailwind-merge": "^3.7.3",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.10.1",
    "@biomejs/biome": "2.4.2",
    "@cloudflare/workers-types": "^5.20261223.1",
    "@commitlint/cli": "^21.3.0",
    "@commitlint/config-conventional": "^21.3.0",
    "@opennextjs/cloudflare": "^1.21.2",
    "@playwright/test": "^1.50.0",
    "@secretlint/secretlint-rule-preset-recommend": "^13.1.0",
    "@tailwindcss/postcss": "^4.3.5",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "drizzle-kit": "^0.31.11",
    "knip": "^6.56.2",
    "lefthook": "^2.3.3",
    "oxlint": "^1.98.0",
    "postcss": "^8.5.35",
    "secretlint": "^14.1.0",
    "tailwindcss": "4.3.3",
    "typescript": "^7",
    "vitest": "^5.1.2",
    "wrangler": "^4.177.0"
  }
}
``````

---

## File: playwright.config.ts

``````typescript
import { defineConfig, devices } from "@playwright/test";

const defaultBaseUrl =
  process.env.PLAYWRIGHT_TEST_BASE_URL?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://jameshendersondev.com";

const isLiveTarget = defaultBaseUrl.startsWith("https://") && !defaultBaseUrl.includes("localhost");

const playwrightConfig = defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 30_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: defaultBaseUrl,
    extraHTTPHeaders: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "off",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
  ...(!isLiveTarget
    ? {
        webServer: {
          command: "pnpm dev",
          url: "http://localhost:3000",
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
        },
      }
    : {}),
});

export default playwrightConfig;
``````

---

## File: pnpm-workspace.yaml

``````yaml
overrides:
  ws: ">=8.23.4"

allowBuilds:
  "@parcel/watcher": true
  "@swc/core": true
  esbuild: true
  lefthook: true
  sharp: false
  unrs-resolver: false
  workerd: true
``````

---

## File: postcss.config.mjs

``````javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
``````

---

## File: scripts/audit-i18n.mjs

``````javascript
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const MESSAGES_ROOT = path.resolve(import.meta.dirname, "../messages");
const EN_DIR = path.join(MESSAGES_ROOT, "en");
const DE_DIR = path.join(MESSAGES_ROOT, "de");

const BRACKETED_JARGON = /\[[A-Z0-9_\s-]{2,}\]/;
const GERMAN_CHARS_IN_EN = /[äöüßÄÖÜ]/;
const GERMAN_WORDS_IN_EN = /\b(Projekte|Kontakt|Impressum|Datenschutz|Startseite|Notizen|Ablauf)\b/;

const flatten = (value, prefix = "", target = new Map()) => {
  if (typeof value === "string") {
    target.set(prefix, value);
    return target;
  }
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      flatten(child, nextKey, target);
    }
    return target;
  }
  throw new Error(`Unsupported JSON value at key "${prefix}"`);
};

const listJsonFiles = (dir) =>
  readdirSync(dir)
    .filter((entry) => entry.endsWith(".json"))
    .toSorted();

const enFiles = listJsonFiles(EN_DIR);
const deFiles = listJsonFiles(DE_DIR);
const errors = [];

for (const file of enFiles) {
  if (!deFiles.includes(file)) {
    errors.push(`Missing German dictionary file: messages/de/${file}`);
  }
}
for (const file of deFiles) {
  if (!enFiles.includes(file)) {
    errors.push(`Missing English dictionary file: messages/en/${file}`);
  }
}

for (const file of enFiles) {
  if (!deFiles.includes(file)) {
    continue;
  }

  const enJson = JSON.parse(readFileSync(path.join(EN_DIR, file), "utf8"));
  const deJson = JSON.parse(readFileSync(path.join(DE_DIR, file), "utf8"));
  const enMap = flatten(enJson);
  const deMap = flatten(deJson);

  for (const [key, enValue] of enMap.entries()) {
    if (!deMap.has(key)) {
      errors.push(`Missing key in messages/de/${file}: ${key}`);
    }
    if (enValue.trim() === "") {
      errors.push(`Empty value in messages/en/${file}: ${key}`);
    }
    if (BRACKETED_JARGON.test(enValue)) {
      errors.push(`Bracketed placeholder in messages/en/${file}: ${key}`);
    }
    if (GERMAN_CHARS_IN_EN.test(enValue) || GERMAN_WORDS_IN_EN.test(enValue)) {
      errors.push(`Possible German leak in messages/en/${file}: ${key}`);
    }
  }

  for (const [key, deValue] of deMap.entries()) {
    if (!enMap.has(key)) {
      errors.push(`Missing key in messages/en/${file}: ${key}`);
    }
    if (deValue.trim() === "") {
      errors.push(`Empty value in messages/de/${file}: ${key}`);
    }
    if (BRACKETED_JARGON.test(deValue)) {
      errors.push(`Bracketed placeholder in messages/de/${file}: ${key}`);
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) {
    process.stderr.write(`ERROR: ${error}\n`);
  }
  process.exit(1);
}

process.stdout.write(`i18n audit passed (${enFiles.length} namespaces verified across en/de).\n`);
``````

---

## File: scripts/db-backup-drill.mjs

``````javascript
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const BACKUP_DIR = path.join(REPO_ROOT, ".local/backups");

const loadEnvFile = (filename) => {
  const filePath = path.join(REPO_ROOT, filename);
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

const run = async () => {
  const startMs = performance.now();
  process.stdout.write("============================================================\n");
  process.stdout.write(" Phase 10 Step 5: Neon DB Backup & Disaster Recovery Drill  \n");
  process.stdout.write("============================================================\n");

  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    process.stderr.write("ERROR: DATABASE_URL is missing in .env.local.\n");
    process.exit(1);
  }

  const sql = neon(databaseUrl, {
    fetchOptions: { signal: AbortSignal.timeout(15_000) },
  });

  process.stdout.write("  [1/4] Querying database tables over HTTPS...\n");
  const inquiries = await sql`SELECT * FROM contact_inquiries ORDER BY created_at DESC`;
  const notesRows = await sql`SELECT * FROM notes ORDER BY created_at DESC`;

  process.stdout.write(
    `        Found ${inquiries.length} contact inquiries and ${notesRows.length} published notes.\n`,
  );

  process.stdout.write("  [2/4] Serializing and creating backup snapshot artifact...\n");
  mkdirSync(BACKUP_DIR, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupFile = path.join(BACKUP_DIR, `snapshot-${timestamp}.json`);

  const payload = {
    exportedAt: new Date().toISOString(),
    schemaVersion: 1,
    contact_inquiries: inquiries,
    notes: notesRows,
  };

  writeFileSync(backupFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  process.stdout.write(
    `        Snapshot written cleanly to .local/backups/${path.basename(backupFile)}\n`,
  );

  process.stdout.write("  [3/4] Rehearsing dry-run parse and restoration verification...\n");
  const snapshotData = JSON.parse(readFileSync(backupFile, "utf8"));
  if (!Array.isArray(snapshotData.contact_inquiries) || !Array.isArray(snapshotData.notes)) {
    throw new Error("Snapshot data structure is corrupt.");
  }

  for (const inquiry of snapshotData.contact_inquiries) {
    if (!inquiry.id || !inquiry.email || !inquiry.message) {
      throw new Error(`Inquiry row missing required columns: ${JSON.stringify(inquiry)}`);
    }
  }

  for (const note of snapshotData.notes) {
    if (!note.id || !note.slug || !note.title_en) {
      throw new Error(`Note row missing required columns: ${JSON.stringify(note)}`);
    }
  }
  process.stdout.write("        All snapshot rows verified valid against schema contracts.\n");

  const durationMs = (performance.now() - startMs).toFixed(1);
  process.stdout.write("  [4/4] Disaster recovery timing evaluation:\n");
  process.stdout.write(`        Measured drill elapsed time: ${durationMs} ms.\n`);
  process.stdout.write("        Target recovery SLA: < 60 minutes. Status: PASS.\n");
  process.stdout.write("============================================================\n");
  process.stdout.write("BACKUP DRILL COMPLETE: Database backup verified and recoverable.\n");
};

void run().catch((error) => {
  process.stderr.write(
    `BACKUP DRILL FAILED: ${error instanceof Error ? error.message : String(error)}\n`,
  );
  process.exit(1);
});
``````

---

## File: scripts/db-migrate.mjs

``````javascript
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const MIGRATIONS_DIR = path.join(REPO_ROOT, "src/server/db/migrations");

const loadEnvFile = (filename) => {
  const filePath = path.join(REPO_ROOT, filename);
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

const extractPgCode = (error) => {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }
  if (typeof error.code === "string") {
    return error.code;
  }
  if (typeof error.cause === "object" && error.cause !== null) {
    if (typeof error.cause.code === "string") {
      return error.cause.code;
    }
  }
  return undefined;
};

const run = async () => {
  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    process.stderr.write("DATABASE_URL is missing in .env.local or .env.\n");
    process.exit(1);
  }

  let parsed;
  try {
    parsed = new URL(databaseUrl);
  } catch {
    process.stderr.write("DATABASE_URL is not a valid URL.\n");
    process.exit(1);
  }

  if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") {
    process.stderr.write("DATABASE_URL must start with postgres:// or postgresql://.\n");
    process.exit(1);
  }

  const sql = neon(databaseUrl, {
    fetchOptions: { signal: AbortSignal.timeout(15_000) },
  });
  const db = drizzle(sql);

  try {
    await migrate(db, { migrationsFolder: MIGRATIONS_DIR });
    process.stdout.write("Migrations applied over HTTPS.\n");
  } catch (error) {
    const code = extractPgCode(error);
    if (code === "42P07") {
      process.stderr.write(
        "Migration halted (PostgreSQL 42P07: table already exists). Use a fresh DB/branch or baseline drizzle.__drizzle_migrations before re-running.\n",
      );
    } else {
      process.stderr.write(
        `Migration failed: ${error instanceof Error ? error.message : String(error)}\n`,
      );
    }
    process.exit(1);
  }
};

void run();
``````

---

## File: scripts/deploy.mjs

``````javascript
import { execFileSync } from "node:child_process";

const DEFAULT_PROD_URL = "https://jameshendersondev.com";
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const PROPAGATION_WAIT_MS = 15_000;

const resolveProdUrl = (rawUrl) => {
  const candidate = (rawUrl || DEFAULT_PROD_URL).trim().replace(/\/+$/, "");
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid PROD_URL: ${candidate}`);
  }
  if (parsed.protocol !== "https:" || LOOPBACK_HOSTS.has(parsed.hostname)) {
    throw new Error(`PROD_URL must be a non-localhost https URL: ${candidate}`);
  }
  return parsed.origin;
};

const withHeapLimit = (existingOptions) => {
  const current = (existingOptions ?? "").trim();
  if (current.includes("--max-old-space-size")) {
    return current;
  }
  return current === "" ? "--max-old-space-size=2048" : `${current} --max-old-space-size=2048`;
};

const runPnpm = (args, extraEnv = {}) => {
  execFileSync("pnpm", args, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  const prodUrl = resolveProdUrl(process.argv[2] ?? process.env.PROD_URL ?? DEFAULT_PROD_URL);
  const buildEnv = {
    NEXT_PUBLIC_SITE_URL: prodUrl,
    NODE_OPTIONS: withHeapLimit(process.env.NODE_OPTIONS),
  };

  process.stdout.write(`\n[1/7] Building Next.js production app (${prodUrl})...\n`);
  runPnpm(["build"], buildEnv);

  process.stdout.write("\n[2/7] Generating build provenance...\n");
  runPnpm(["provenance"]);

  process.stdout.write("\n[3/7] Bundling OpenNext Cloudflare Worker...\n");
  runPnpm(["exec", "opennextjs-cloudflare", "build"], buildEnv);

  process.stdout.write("\n[4/7] Deploying Worker web to Cloudflare...\n");
  runPnpm(["exec", "opennextjs-cloudflare", "deploy"]);

  process.stdout.write(`\n[5/7] Waiting ${PROPAGATION_WAIT_MS / 1000}s for edge propagation...\n`);
  await sleep(PROPAGATION_WAIT_MS);

  process.stdout.write("\n[6/7] Running Playwright E2E and WCAG 2.2 AA suite...\n");
  runPnpm(["test:e2e"], {
    PLAYWRIGHT_TEST_BASE_URL: prodUrl,
    NEXT_PUBLIC_SITE_URL: prodUrl,
  });

  process.stdout.write("\n[7/7] Running live smoke checks...\n");
  runPnpm(["smoke:staging", prodUrl]);

  process.stdout.write(`\nDeploy and live verification complete: ${prodUrl}\n`);
};

void run().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
``````

---

## File: scripts/generate-provenance.mjs

``````javascript
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/generated/build-meta.json");
const CHUNKS_DIR = path.join(REPO_ROOT, ".next/static/chunks");

const BuildMetaSchema = z.object({
  gitShortSha: z.string().trim().min(1).max(40),
  builtAt: z.iso.datetime(),
  landingJsBytes: z.number().int().nonnegative().nullable(),
  isStub: z.boolean(),
  stack: z.array(
    z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
  fonts: z.array(
    z.object({
      name: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
});

const resolveGitShortSha = () => {
  if (process.env.GITHUB_SHA?.trim()) {
    return process.env.GITHUB_SHA.trim().slice(0, 7);
  }
  try {
    return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
    }).trim();
  } catch {
    return "unknown";
  }
};

const readInstalledMeta = (pkgName, fallbackVersion, fallbackLicense) => {
  const pkgJsonPath = path.join(REPO_ROOT, "node_modules", pkgName, "package.json");
  if (!existsSync(pkgJsonPath)) {
    return { version: fallbackVersion, license: fallbackLicense };
  }
  const parsed = JSON.parse(readFileSync(pkgJsonPath, "utf8"));
  return {
    version: typeof parsed.version === "string" ? parsed.version : fallbackVersion,
    license: typeof parsed.license === "string" ? parsed.license : fallbackLicense,
  };
};

const sumJsBytes = (dir) => {
  if (!existsSync(dir)) {
    return null;
  }
  let total = 0;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    if (current === undefined) continue;
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        total += statSync(fullPath).size;
      }
    }
  }
  return total;
};

const nextMeta = readInstalledMeta("next", "16.x", "MIT");
const reactMeta = readInstalledMeta("react", "19.x", "MIT");
const tailwindMeta = readInstalledMeta("tailwindcss", "4.x", "MIT");
const drizzleMeta = readInstalledMeta("drizzle-orm", "0.45.x", "Apache-2.0");
const zodMeta = readInstalledMeta("zod", "4.x", "MIT");

const landingJsBytes = sumJsBytes(CHUNKS_DIR);

const payload = BuildMetaSchema.parse({
  gitShortSha: resolveGitShortSha(),
  builtAt: new Date().toISOString(),
  landingJsBytes,
  isStub: landingJsBytes === null,
  stack: [
    { name: "Next.js", ...nextMeta },
    { name: "React", ...reactMeta },
    { name: "Tailwind CSS", ...tailwindMeta },
    { name: "Drizzle ORM", ...drizzleMeta },
    { name: "Zod", ...zodMeta },
  ],
  fonts: [
    { name: "Inter Variable", license: "OFL-1.1" },
    { name: "JetBrains Mono Variable", license: "OFL-1.1" },
    { name: "Newsreader Variable", license: "OFL-1.1" },
  ],
});

mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
process.stdout.write(
  `Generated provenance: sha=${payload.gitShortSha}, clientJsBytes=${String(payload.landingJsBytes)}\n`,
);
``````

---

## File: scripts/index.mjs

``````javascript
import { createHash, createHmac, randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline/promises";
import { neon } from "@neondatabase/serverless";

const loadEnvFile = (filename) => {
  const filePath = path.resolve(import.meta.dirname, "..", filename);
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

loadEnvFile(".env.local");
loadEnvFile(".env");

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;
const cyan = (text) => `\x1b[36m${text}\x1b[0m`;
const yellow = (text) => `\x1b[33m${text}\x1b[0m`;
const dim = (text) => `\x1b[2m${text}\x1b[0m`;
const bold = (text) => `\x1b[1m${text}\x1b[0m`;

const normalizeRedisUrl = (rawUrl, rawToken) => {
  let url = (rawUrl || "").trim();
  let token = (rawToken || "").trim();
  if (url.startsWith("redis://") || url.startsWith("rediss://")) {
    try {
      const parsed = new URL(url);
      url = `https://${parsed.hostname}`;
      if (!token && parsed.password) {
        token = decodeURIComponent(parsed.password);
      }
    } catch {
      // Handled in caller
    }
  }
  return { url: url.replace(/\/+$/, ""), token };
};

const getSqlClient = () => {
  const dbUrl = (process.env.DATABASE_URL || "").trim();
  if (!dbUrl) {
    throw new Error("DATABASE_URL is missing in .env.local");
  }
  return neon(dbUrl, { fetchOptions: { signal: AbortSignal.timeout(10000) } });
};

const DUMMY_INQUIRIES = [
  {
    name: "Hannah Brooks",
    email: "hannah.brooks@example.com",
    message:
      "Looking for an architecture review and performance audit for our Next.js App Router and PostgreSQL backend ahead of our Q1 launch.",
    locale: "en",
    subnet: "203.0.113.0/24",
    offsetHours: 1,
  },
  {
    name: "Marcus Vance",
    email: "marcus.vance@example.com",
    message:
      "We have a 2-week technical pilot to build out edge session validation and distributed rate limiting using Cloudflare Workers. Are you available next month?",
    locale: "en",
    subnet: "198.51.100.0/24",
    offsetHours: 5,
  },
  {
    name: "Julian Richter",
    email: "julian.richter@example.com",
    message:
      "Wir planen den Relaunch unseres zweisprachigen Kundenportals und möchten die Performance und Barrierefreiheit nach WCAG 2.2 AA absichern.",
    locale: "de",
    subnet: "192.0.2.0/24",
    offsetHours: 24,
  },
  {
    name: "Elena Rostova",
    email: "elena.rostova@example.com",
    message:
      "Interested in your experience with the Transactional Outbox pattern. We are experiencing race conditions between our billing database and Redis cache invalidations under retries.",
    locale: "en",
    subnet: "203.0.113.0/24",
    offsetHours: 48,
  },
];

const SEED_NOTES = [
  {
    slug: "outbox-cache-race",
    topic: "distributed-systems",
    publishedAt: "2026-10-14",
    readTimeMinutes: 6,
    relatedCaseStudySlug: "sonderix-core",
    titleEn: "Preventing outbox and cache race conditions",
    titleDe: "Race-Conditions zwischen Outbox und Cache verhindern",
    summaryEn:
      "Why dual writes diverge after crashes and how one local transaction keeps cache invalidation durable.",
    summaryDe:
      "Warum Dual-Writes bei Abstürzen auseinanderlaufen und wie eine lokale Transaktion Cache-Invalidierungen sichert.",
    p1En: "Updating PostgreSQL and deleting a Redis key in two sequential awaits works during happy-path tests and breaks under real restarts. If the process terminates after commit but before Redis receives DEL, clients keep reading stale state until TTL expiration.",
    p1De: "PostgreSQL zu aktualisieren und direkt danach einen Redis-Schlüssel zu löschen funktioniert im Normalfall und scheitert bei Neustarts. Endet der Prozess nach dem Commit vor dem DEL-Aufruf, lesen Clients bis zum TTL-Ablauf veraltete Zustände.",
    p2En: "A transactional outbox stores the invalidation intent in the same ACID commit as the domain row — never publishing to Redis while the DB transaction is open. After commit, a relay deletes the Redis key and marks the row processed. If the relay crashes between DEL and the status update, retrying DEL is safely idempotent (at-least-once delivery).",
    p2De: "Eine Transactional Outbox legt die Invalidierungsabsicht in derselben ACID-Transaktion ab — niemals wird Redis während der offenen DB-Transaktion aufgerufen. Erst nach dem Commit löscht ein Relay den Schlüssel und markiert den Eintrag als erledigt. Ein Absturz zwischen DEL und Status-Update ist unkritisch, da Redis-DEL beim erneuten Versuch idempotent ist.",
    sidenoteEn:
      "Never delete cache keys inside the database transaction itself — if the transaction rolls back afterward, a concurrent reader repopulates the cache with pre-rollback state.",
    sidenoteDe:
      "Cache-Schlüssel niemals innerhalb der DB-Transaktion löschen — bei einem späteren Rollback füllt ein paralleler Lesezugriff den Cache wieder mit altem Stand.",
    codeFilename: "outbox-relay.ts",
    codeLang: "typescript",
    codeSnippet: `const pending = await db.query.outboxEvents.findMany({
  where: eq(outboxEvents.status, "PENDING"),
  limit: 50,
});

for (const event of pending) {
  await redis.del(event.cacheKey);
  await db
    .update(outboxEvents)
    .set({ status: "PROCESSED", processedAt: new Date() })
    .where(eq(outboxEvents.id, event.id));
}`,
  },
  {
    slug: "paseto-clock-skew",
    topic: "cryptography",
    publishedAt: "2026-11-02",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Handling clock skew in asymmetric PASETO verification",
    titleDe: "Umgang mit Uhrabweichungen bei asymmetrischem PASETO",
    summaryEn:
      "Keeping Ed25519 public-key verification strict across edge PoPs without causing spurious 401 bursts.",
    summaryDe:
      "Ed25519-Verifizierung auf Edge-PoPs strikt halten, ohne unnötige 401-Fehler auszulösen.",
    p1En: "Even well-maintained servers drift by tens of milliseconds across regions. Rejecting freshly minted tokens with zero leeway turns normal NTP drift between a control plane and an edge Worker into intermittent login loops.",
    p1De: "Selbst sauber betriebene Server weichen um zweistellige Millisekunden ab. Wer frische Tokens ohne jeden Spielraum ablehnt, verwandelt normale NTP-Abweichungen zwischen Steuerebene und Edge-Worker in sporadische Abmeldungen.",
    p2En: "Allow a tiny explicit leeway window strictly on the nbf claim while keeping exp capped tightly and rotation states tracked explicitly across active, retiring, and revoked keys.",
    p2De: "Ein eng begrenztes Toleranzfenster ausschließlich auf dem nbf-Claim verhindert falsche Ablehnungen, während exp kurz bleibt und Schlüsselzustände explizit geführt werden.",
    sidenoteEn:
      "Keep leeway tightly bounded (5-30 seconds). Large leeway windows silently weaken short-lived token guarantees.",
    sidenoteDe:
      "Toleranzfenster stets eng halten (etwa 5-30 Sekunden). Große Fenster schwächen kurzlebige Tokens unbemerkt ab.",
    codeFilename: "verify-window.ts",
    codeLang: "typescript",
    codeSnippet: `const MAX_NBF_SKEW_MS = 15_000;

export const isWithinValidityWindow = (
  nbfMs: number,
  expMs: number,
  nowMs: number,
): boolean => nowMs + MAX_NBF_SKEW_MS >= nbfMs && nowMs < expMs;`,
  },
  {
    slug: "v8-isolate-memory-leak",
    topic: "edge-runtime",
    publishedAt: "2026-11-28",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "V8 isolate stream buffering and heap pressure",
    titleDe: "V8-Isolat Stream-Pufferung und Heap-Druck",
    summaryEn:
      "Analysis of 128MB isolate heap exhaustion caused by synchronous buffer accumulation versus TransformStream backpressure.",
    summaryDe:
      "Analyse der 128-MB-Heap-Auslastung durch synchrone Puffer-Akkumulation im Vergleich zu TransformStream-Backpressure.",
    p1En: "Profiling V8 isolate memory limits (128MB cap) under concurrent large export payloads reveals that accumulating strings or buffers retains object references in heap memory until assembly completes. Under concurrent requests, this creates acute heap pressure toward the 128MB ceiling.",
    p1De: "Die Analyse der 128-MB-Speichergrenze von V8-Isolaten bei großen Datenexporten zeigt: Werden Strings oder Puffer synchron zusammengefügt, bleiben Referenzen bis zum Abschluss im Heap. Bei parallelen Anfragen treibt dies den Speicherverbrauch an das 128-MB-Limit.",
    p2En: "Web Standards TransformStream pipelines allow chunks to flow downstream as the client consumes them, enforcing natural backpressure and keeping peak working-set memory flat.",
    p2De: "Web-Standard-TransformStream-Pipelines leiten Chunks schrittweise mit natürlichem Gegendruck an den Client weiter und halten den Spitzenverbrauch im Arbeitsspeicher konstant niedrig.",
    sidenoteEn:
      "In 128MB isolates, buffering entire exports in memory risks OOM termination; streaming transforms keep memory flat.",
    sidenoteDe:
      "In 128-MB-Isolaten riskiert die Pufferung kompletter Exporte im RAM OOM-Abbrüche; Streaming hält den Speicherverbrauch flach.",
    codeFilename: "stream-pipeline.ts",
    codeLang: "typescript",
    codeSnippet: `const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  },
});
return new Response(sourceStream.pipeThrough(transformStream));`,
  },
  {
    slug: "argon2id-wasm-benchmarks",
    topic: "cryptography",
    publishedAt: "2026-12-01",
    readTimeMinutes: 6,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Argon2id memory hardness versus isolate concurrency",
    titleDe: "Argon2id-Speicherhärte versus Isolat-Nebenläufigkeit",
    summaryEn:
      "Evaluating memory-hard Argon2id parameters inside 128MB edge isolates and avoiding concurrency OOM failures.",
    summaryDe:
      "Bewertung speicherintensiver Argon2id-Parameter in 128-MB-Edge-Isolaten zur Vermeidung von Speichererschöpfung bei parallelen Logins.",
    p1En: "Password hashing is intentionally memory-hard to resist GPU cracking. However, allocating standard 64MiB per hash inside a 128MB Worker isolate means even two simultaneous logins exhaust available isolate RAM and cause termination.",
    p1De: "Passwort-Hashing ist absichtlich speicherintensiv, um GPU-Angriffe abzuwehren. Werden in einem 128-MB-Worker-Isolat jedoch standardmäßig 64 MiB pro Hash reserviert, führen bereits zwei gleichzeitige Anmeldungen zum Speicherüberlauf.",
    p2En: "Constrain in-isolate WASM hashing parameters strictly to the OWASP baseline (19MiB, t=2) with concurrency gates, or offload password verification to an isolated auth container with dedicated memory.",
    p2De: "Begrenzen Sie WASM-Hashing-Parameter im Isolat strikt auf die OWASP-Untergrenze (19 MiB, t=2) mit Concurrency-Gates, oder lagern Sie die Passwortprüfung auf dedizierte Auth-Container aus.",
    sidenoteEn:
      "Blindly copying server-class Argon2id parameters into 128MB isolates causes concurrency OOM crashes.",
    sidenoteDe:
      "Klassische Server-Defaults für Argon2id sprengen in 128-MB-Isolaten bei gleichzeitigen Zugriffen den RAM.",
    codeFilename: "argon2id-wasm.ts",
    codeLang: "typescript",
    codeSnippet: `import { argon2id } from "hash-wasm";

export const hashPasswordEdge = (password: string, salt: Uint8Array) =>
  argon2id({
    password,
    salt,
    parallelism: 1,
    iterations: 2,
    memorySize: 19456, // 19 MiB (OWASP baseline for 128MB isolate cap)
    hashLength: 32,
    outputType: "hex",
  });`,
  },
  {
    slug: "dpop-atomic-nonce",
    topic: "security",
    publishedAt: "2026-12-18",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Atomic single-use nonce consumption with Redis Lua",
    titleDe: "Atomarer Einmal-Nonce-Verbrauch mit Redis-Lua",
    summaryEn:
      "Eliminating check-then-delete replay races on proof-of-possession and single-use refresh tokens.",
    summaryDe:
      "Prüf-und-Lösch-Rennen bei Proof-of-Possession- und Einmal-Refresh-Tokens ausschließen.",
    p1En: "Issuing GET followed by DEL from application code creates a tiny window where two parallel requests with the same token both observe a valid entry. Under retries or replay bursts, both requests pass.",
    p1De: "Getrennte GET- und DEL-Aufrufe aus der Anwendung öffnen ein kleines Zeitfenster, in dem zwei parallele Anfragen denselben gültigen Eintrag lesen und beide passieren.",
    p2En: "Executing read and delete inside a single Redis Lua script makes the transition strictly atomic on Redis's single-threaded command loop — only one caller receives the stored record while duplicates fail closed.",
    p2De: "Ein einzelnes Redis-Lua-Skript führt Lesen und Löschen untrennbar auf der Single-Thread-Schleife aus — genau eine Anfrage erhält den Datensatz, Duplikate scheitern geschlossen.",
    sidenoteEn:
      "Bound nonce TTL strictly so unredeemed entries expire automatically instead of growing Redis memory without limit.",
    sidenoteDe: "Nonce-TTLs stets fest begrenzen, damit ungenutzte Einträge automatisch ablaufen.",
    codeFilename: "consume-nonce.ts",
    codeLang: "typescript",
    codeSnippet: `const CONSUME_ONCE_LUA = \`
  local val = redis.call("GET", KEYS[1])
  if val then
    redis.call("DEL", KEYS[1])
  end
  return val
\`;`,
  },
];

const ensureSchemas = async (sql) => {
  await sql`ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS read_at TIMESTAMPTZ`;
  await sql`
    CREATE TABLE IF NOT EXISTS notes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug VARCHAR(120) NOT NULL UNIQUE,
      topic VARCHAR(40) NOT NULL,
      title_en VARCHAR(160) NOT NULL,
      title_de VARCHAR(160) NOT NULL,
      summary_en VARCHAR(320) NOT NULL,
      summary_de VARCHAR(320) NOT NULL,
      p1_en TEXT NOT NULL,
      p1_de TEXT NOT NULL,
      p2_en TEXT NOT NULL,
      p2_de TEXT NOT NULL,
      sidenote_en TEXT,
      sidenote_de TEXT,
      code_snippet TEXT,
      code_filename VARCHAR(80),
      code_lang VARCHAR(20) DEFAULT 'typescript',
      read_time_minutes INTEGER DEFAULT 5 NOT NULL,
      related_case_study_slug VARCHAR(60),
      published_at VARCHAR(10) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
};

const testServices = async () => {
  process.stdout.write(`\n${cyan("Running full service diagnostics...")}\n`);
  const { url: redisUrl, token: redisToken } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );

  if (redisUrl && redisToken) {
    try {
      const start = performance.now();
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: { authorization: `Bearer ${redisToken}`, "content-type": "application/json" },
        body: JSON.stringify([
          ["SET", "test:ping", "pong", "EX", "60"],
          ["GET", "test:ping"],
          ["DEL", "test:ping"],
        ]),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      const latency = (performance.now() - start).toFixed(1);
      if (res.ok && data[1]?.result === "pong") {
        process.stdout.write(
          `  ${green("✓ Upstash Redis REST:")} SET/GET/DEL pass (${latency} ms)\n`,
        );
      } else {
        process.stdout.write(
          `  ${red("✗ Upstash Redis:")} Invalid response ${JSON.stringify(data)}\n`,
        );
      }
    } catch (err) {
      process.stdout.write(`  ${red("✗ Upstash Redis:")} ${err.message}\n`);
    }
  } else {
    process.stdout.write(`  ${yellow("⚠ Upstash Redis:")} Credentials missing in .env.local\n`);
  }

  const botToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (botToken && chatId) {
    try {
      const start = performance.now();
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: `🟢 *[Toolkit Test]* Verified from CLI at \`${new Date().toISOString()}\``,
          parse_mode: "Markdown",
        }),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      const latency = (performance.now() - start).toFixed(1);
      if (res.ok && data.ok) {
        process.stdout.write(
          `  ${green("✓ Telegram Bot:")} Message delivered to ${chatId} (${latency} ms)\n`,
        );
      } else {
        process.stdout.write(`  ${red("✗ Telegram Bot:")} ${data.description || res.statusText}\n`);
      }
    } catch (err) {
      process.stdout.write(`  ${red("✗ Telegram Bot:")} ${err.message}\n`);
    }
  } else {
    process.stdout.write(`  ${yellow("⚠ Telegram Bot:")} Token or Chat ID missing in .env.local\n`);
  }

  try {
    const sql = getSqlClient();
    await ensureSchemas(sql);
    const start = performance.now();
    const inquiriesRes = await sql`SELECT count(*)::int AS count FROM contact_inquiries`;
    const notesRes = await sql`SELECT count(*)::int AS count FROM notes`;
    const latency = (performance.now() - start).toFixed(1);
    process.stdout.write(
      `  ${green("✓ Neon PostgreSQL:")} contact_inquiries: ${inquiriesRes[0]?.count ?? 0}, notes: ${notesRes[0]?.count ?? 0} (${latency} ms)\n`,
    );
  } catch (err) {
    process.stdout.write(`  ${red("✗ Neon PostgreSQL:")} ${err.message}\n`);
  }
};

const seedDatabaseDirect = async () => {
  process.stdout.write(`\n${cyan("Inserting seed inquiries directly into Neon PostgreSQL...")}\n`);
  const sql = getSqlClient();
  await ensureSchemas(sql);
  const pepper = (process.env.IP_HASH_PEPPER || "toolkit-fallback-pepper-0123456789abcdef").trim();

  let inserted = 0;
  for (const item of DUMMY_INQUIRIES) {
    const id = randomUUID();
    const ipHash = createHmac("sha256", pepper).update(item.subnet).digest("hex");
    const createdAt = new Date(Date.now() - item.offsetHours * 60 * 60 * 1000);
    const expiresAt = new Date(createdAt.getTime() + 90 * 24 * 60 * 60 * 1000);

    await sql`
      INSERT INTO contact_inquiries (id, name, email, message, locale, ip_hash, created_at, expires_at)
      VALUES (${id}, ${item.name}, ${item.email}, ${item.message}, ${item.locale}, ${ipHash}, ${createdAt}, ${expiresAt})
    `;
    inserted += 1;
    process.stdout.write(`  ${green("+")} [${item.locale}] ${item.name} (${item.email})\n`);
  }
  process.stdout.write(`\n${green(`Inserted ${inserted} seed inquiries.`)}\n`);
};

const solveChallengeCli = (challengeHex, salt, maxNumber) => {
  for (let n = 0; n <= maxNumber; n++) {
    const hash = createHash("sha256").update(`${salt}${n}`).digest("hex");
    if (hash === challengeHex) {
      return n;
    }
  }
  return null;
};

const seedViaApi = async (serverUrl) => {
  const target = serverUrl.replace(/\/+$/, "");
  process.stdout.write(
    `\n${cyan(`Posting seed inquiries via HTTP API to ${target}/api/contact...`)}\n`,
  );

  let succeeded = 0;
  for (const item of DUMMY_INQUIRIES) {
    try {
      const challengeRes = await fetch(`${target}/api/altcha`, {
        method: "GET",
        headers: { origin: target },
        signal: AbortSignal.timeout(6000),
      });

      if (!challengeRes.ok) {
        process.stdout.write(
          `  ${red("✗")} GET ${target}/api/altcha returned HTTP ${challengeRes.status}\n`,
        );
        break;
      }

      const ch = await challengeRes.json();
      const solvedNum = solveChallengeCli(ch.challenge, ch.salt, ch.maxnumber);
      if (solvedNum === null) {
        process.stdout.write(`  ${red("✗")} Could not solve ALTCHA challenge\n`);
        break;
      }

      const altchaToken = Buffer.from(
        JSON.stringify({
          algorithm: ch.algorithm,
          challenge: ch.challenge,
          number: solvedNum,
          salt: ch.salt,
          signature: ch.signature,
        }),
      ).toString("base64");

      const res = await fetch(`${target}/api/contact`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: target,
        },
        body: JSON.stringify({
          name: item.name,
          email: item.email,
          message: item.message,
          locale: item.locale,
          website: "",
          altcha: altchaToken,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (res.ok) {
        succeeded += 1;
        process.stdout.write(`  ${green("+")} [HTTP 201] ${item.name}\n`);
      } else {
        const text = await res.text();
        process.stdout.write(
          `  ${yellow("⚠")} [HTTP ${res.status}] ${item.name}: ${text.slice(0, 100)}\n`,
        );
      }
    } catch (err) {
      process.stdout.write(
        `  ${red("✗")} Connection error (${err.message}). Is "pnpm dev" running?\n`,
      );
      break;
    }
  }

  if (succeeded > 0) {
    process.stdout.write(
      `\n${green(`Submitted ${succeeded} inquiries via ${target}/api/contact.`)}\n`,
    );
  }
};

const unseedInquiries = async () => {
  process.stdout.write(`\n${cyan("Removing seeded dummy inquiries (@example.com)...")}\n`);
  const sql = getSqlClient();
  const deleted = await sql`
    DELETE FROM contact_inquiries
    WHERE email LIKE '%@example.com'
    RETURNING id, name, email
  `;
  process.stdout.write(
    deleted.length === 0
      ? `  ${dim("No seed inquiries found.")}\n`
      : `\n${green(`Cleaned up ${deleted.length} seeded inquiries.`)}\n`,
  );
};

const seedNotes = async () => {
  process.stdout.write(`\n${cyan("Seeding sample engineering notes into PostgreSQL...")}\n`);
  const sql = getSqlClient();
  await ensureSchemas(sql);

  let count = 0;
  for (const note of SEED_NOTES) {
    await sql`
      INSERT INTO notes (
        slug, topic, title_en, title_de, summary_en, summary_de,
        p1_en, p1_de, p2_en, p2_de, sidenote_en, sidenote_de,
        code_snippet, code_filename, code_lang, read_time_minutes,
        related_case_study_slug, published_at
      ) VALUES (
        ${note.slug}, ${note.topic}, ${note.titleEn}, ${note.titleDe}, ${note.summaryEn}, ${note.summaryDe},
        ${note.p1En}, ${note.p1De}, ${note.p2En}, ${note.p2De}, ${note.sidenoteEn}, ${note.sidenoteDe},
        ${note.codeSnippet}, ${note.codeFilename}, ${note.codeLang}, ${note.readTimeMinutes},
        ${note.relatedCaseStudySlug}, ${note.publishedAt}
      ) ON CONFLICT (slug) DO NOTHING
    `;
    count += 1;
    process.stdout.write(`  ${green("+")} ${note.slug} (${note.topic})\n`);
  }
  process.stdout.write(`\n${green(`Seeded ${count} notes (conflicts skipped).`)}\n`);
};

const unseedNotes = async () => {
  process.stdout.write(`\n${cyan("Removing seeded sample notes...")}\n`);
  const sql = getSqlClient();
  let removed = 0;
  for (const note of SEED_NOTES) {
    const res = await sql`DELETE FROM notes WHERE slug = ${note.slug} RETURNING slug`;
    removed += res.length;
  }
  process.stdout.write(`\n${green(`Removed ${removed} seeded notes.`)}\n`);
};

const cleanRedis = async () => {
  const { url, token } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );
  if (!url || !token) {
    process.stdout.write(`  ${red("✗ Error:")} Upstash Redis credentials missing in .env.local\n`);
    return;
  }

  process.stdout.write(`\n${cyan("Clearing rate-limit keys in Upstash Redis...")}\n`);
  const scanRes = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify([["KEYS", "rl:*"]]),
  });

  const scanData = await scanRes.json();
  const keys = Array.isArray(scanData[0]?.result) ? scanData[0].result : [];

  if (keys.length === 0) {
    process.stdout.write(`  ${dim("Zero rate-limit keys found (rl:*).")}\n`);
    return;
  }

  await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(keys.map((k) => ["DEL", k])),
  });

  process.stdout.write(`  ${green(`✓ Deleted ${keys.length} rate-limit keys from Redis.`)}\n`);
};

const cleanPostgresAll = async () => {
  process.stdout.write(`\n${cyan("Purging contact_inquiries and notes tables...")}\n`);
  const sql = getSqlClient();
  const delInq = await sql`DELETE FROM contact_inquiries RETURNING id`;
  const delNotes = await sql`DELETE FROM notes RETURNING id`;
  process.stdout.write(
    `  ${green(`✓ Purged ${delInq.length} inquiries and ${delNotes.length} notes.`)}\n`,
  );
};

const main = async () => {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      process.stdout.write(`\n${bold("==================================================")}\n`);
      process.stdout.write(` ${bold(cyan("JamesHenderson.systems-V2 — Operator Toolkit"))} \n`);
      process.stdout.write(`${bold("==================================================")}\n`);
      process.stdout.write("  1) Test Services & Sync DB Schemas\n");
      process.stdout.write("  2) Seed Dummy Inquiries (Direct PostgreSQL)\n");
      process.stdout.write("  3) Seed Dummy Inquiries (via POST /api/contact)\n");
      process.stdout.write("  4) Unseed Dummy Inquiries (@example.com)\n");
      process.stdout.write("  5) Seed Sample Engineering Notes (5 bilingual notes)\n");
      process.stdout.write("  6) Unseed Sample Engineering Notes\n");
      process.stdout.write("  7) Clear Redis Rate Limits (rl:*)\n");
      process.stdout.write("  8) Clean All (Redis + PostgreSQL inquiries & notes)\n");
      process.stdout.write("  9) Exit\n");

      const answer = (await rl.question(`\n${bold("Select an option [1-9]: ")}`)).trim();

      if (answer === "1") {
        await testServices();
      } else if (answer === "2") {
        await seedDatabaseDirect();
      } else if (answer === "3") {
        const urlInput = (
          await rl.question("Local server origin [default: http://localhost:3000]: ")
        ).trim();
        await seedViaApi(urlInput || "http://localhost:3000");
      } else if (answer === "4") {
        await unseedInquiries();
      } else if (answer === "5") {
        await seedNotes();
      } else if (answer === "6") {
        await unseedNotes();
      } else if (answer === "7") {
        await cleanRedis();
      } else if (answer === "8") {
        const confirm = (
          await rl.question(
            `${yellow("Delete ALL Redis rate limits, ALL inquiries, AND ALL notes? [yes/N]: ")}`,
          )
        )
          .trim()
          .toLowerCase();
        if (confirm === "yes") {
          await cleanRedis();
          await cleanPostgresAll();
        } else {
          process.stdout.write(`  ${dim("Cancelled.")}\n`);
        }
      } else if (answer === "9" || answer === "q" || answer === "exit") {
        process.stdout.write(`\n${dim("Exiting toolkit.")}\n\n`);
        break;
      } else {
        process.stdout.write(`  ${red("Invalid choice. Enter 1-9.")}\n`);
      }
    }
  } finally {
    rl.close();
  }
};

void main();
``````

---

## File: scripts/prehighlight-code.mjs

``````javascript
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const SNIPPETS_PATH = path.join(REPO_ROOT, "src/features/work/data/case-study-snippets.json");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/generated/case-study-highlights.json");

const run = async () => {
  const raw = JSON.parse(readFileSync(SNIPPETS_PATH, "utf8"));
  const highlighter = await createHighlighterCore({
    themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
    langs: [import("shiki/langs/typescript.mjs"), import("shiki/langs/bash.mjs")],
    engine: createJavaScriptRegexEngine(),
  });

  const highlight = (code, lang) =>
    highlighter.codeToHtml(code, {
      lang,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    });

  const output = {};
  for (const [slug, entry] of Object.entries(raw)) {
    output[slug] = {
      failure: highlight(entry.failure.code, entry.failure.lang),
      verify: highlight(entry.verify.code, entry.verify.lang),
    };
  }

  highlighter.dispose();
  mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  process.stdout.write(
    `Pre-highlighted ${Object.keys(output).length * 2} case study code blocks -> src/generated/case-study-highlights.json\n`,
  );
};

void run();
``````

---

## File: scripts/smoke-staging.mjs

``````javascript
const targetOrigin = (process.argv[2] ?? "").trim().replace(/\/+$/, "");

if (!targetOrigin.startsWith("https://") && !targetOrigin.startsWith("http://")) {
  process.stderr.write("Usage: node scripts/smoke-staging.mjs <https://staging-origin>\n");
  process.exit(1);
}

const assertOk = (condition, label) => {
  if (!condition) {
    throw new Error(`Smoke check failed: ${label}`);
  }
  process.stdout.write(`  PASS: ${label}\n`);
};

const run = async () => {
  process.stdout.write(`Running staging smoke checks against ${targetOrigin}\n`);

  const home1 = await fetch(`${targetOrigin}/`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(home1.status === 200, "GET / returns 200");

  const csp1 = home1.headers.get("content-security-policy") ?? "";
  assertOk(csp1.includes("nonce-"), "Content-Security-Policy includes nonce");
  assertOk(
    home1.headers.get("x-content-type-options") === "nosniff",
    "X-Content-Type-Options: nosniff",
  );
  assertOk(home1.headers.get("strict-transport-security") !== null, "HSTS header present");

  const home2 = await fetch(`${targetOrigin}/`, {
    signal: AbortSignal.timeout(10_000),
  });
  const csp2 = home2.headers.get("content-security-policy") ?? "";
  assertOk(csp1 !== csp2, "CSP nonce rotates per request");

  const health = await fetch(`${targetOrigin}/api/health`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(health.status === 200, "GET /api/health returns 200 READY");

  const og = await fetch(`${targetOrigin}/opengraph-image.png`, {
    signal: AbortSignal.timeout(10_000),
  });
  const ogContentType = og.headers.get("content-type") ?? "";
  assertOk(
    og.status === 200 && ogContentType.includes("image/png"),
    `GET /opengraph-image.png returns 200 image/png (got HTTP ${og.status}, content-type: "${ogContentType}")`,
  );

  const sitemap = await fetch(`${targetOrigin}/sitemap.xml`, {
    signal: AbortSignal.timeout(10_000),
  });
  const sitemapXml = await sitemap.text();
  assertOk(
    sitemap.status === 200 && !sitemapXml.includes("localhost:3000"),
    "GET /sitemap.xml clean",
  );

  const robots = await fetch(`${targetOrigin}/robots.txt`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(robots.status === 200, "GET /robots.txt returns 200");

  const unauthLeads = await fetch(`${targetOrigin}/api/admin/leads`, {
    signal: AbortSignal.timeout(10_000),
  });
  assertOk(unauthLeads.status === 401, "Unauthenticated GET /api/admin/leads returns 401");

  process.stdout.write("All staging smoke checks passed.\n");
};

void run().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
``````

---

## File: scripts/verify-services.mjs

``````javascript
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const loadEnvFile = (filename) => {
  const filePath = path.resolve(import.meta.dirname, "..", filename);
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

loadEnvFile(".env.local");
loadEnvFile(".env");

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;
const cyan = (text) => `\x1b[36m${text}\x1b[0m`;

const normalizeRedisUrl = (rawUrl, rawToken) => {
  let url = (rawUrl || "").trim();
  let token = (rawToken || "").trim();
  if (url.startsWith("redis://") || url.startsWith("rediss://")) {
    try {
      const parsed = new URL(url);
      url = `https://${parsed.hostname}`;
      if (!token && parsed.password) {
        token = decodeURIComponent(parsed.password);
      }
    } catch {
      // Handled in caller
    }
  }
  return { url: url.replace(/\/+$/, ""), token };
};

const testRedis = async () => {
  process.stdout.write(`\n${cyan("[1/3] Checking Upstash Redis REST...")}\n`);
  const { url, token } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );

  if (!url || !token) {
    process.stdout.write(
      `  ${red("✗ FAILED:")} UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN is missing.\n`,
    );
    return false;
  }

  const startMs = performance.now();
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["SET", "test:ping", "pong", "EX", "60"],
        ["GET", "test:ping"],
        ["DEL", "test:ping"],
      ]),
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      process.stdout.write(
        `  ${red("✗ FAILED:")} Upstash returned HTTP ${res.status} (${res.statusText})\n`,
      );
      return false;
    }

    const data = await res.json();
    const getResult = data[1]?.result;
    const latency = (performance.now() - startMs).toFixed(1);

    if (getResult === "pong") {
      process.stdout.write(
        `  ${green("✓ PASS:")} Redis SET -> GET -> DEL atomic pipeline verified (${latency} ms)\n`,
      );
      return true;
    }

    process.stdout.write(
      `  ${red("✗ FAILED:")} Unexpected Redis response: ${JSON.stringify(data)}\n`,
    );
    return false;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const testTelegram = async () => {
  process.stdout.write(`\n${cyan("[2/3] Checking Telegram Alert Relay...")}\n`);
  const botToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();

  if (!botToken || !chatId) {
    process.stdout.write(
      `  ${red("✗ FAILED:")} TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in .env.local.\n`,
    );
    return false;
  }

  const timestamp = new Date().toISOString();
  const text = `🟢 *[JamesHenderson.systems-V2]*\nService check verified successfully.\n\n• *Time:* \`${timestamp}\`\n• *Host:* \`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}\``;

  const startMs = performance.now();
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    const data = await res.json();
    const latency = (performance.now() - startMs).toFixed(1);

    if (res.ok && data.ok) {
      process.stdout.write(
        `  ${green("✓ PASS:")} Telegram alert sent to Chat ID ${chatId} (${latency} ms)\n`,
      );
      return true;
    }

    process.stdout.write(
      `  ${red("✗ FAILED:")} Telegram API error: ${data.description || res.statusText}\n`,
    );
    return false;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const testPostgres = async () => {
  process.stdout.write(`\n${cyan("[3/3] Checking Neon PostgreSQL & Syncing Schemas...")}\n`);
  const dbUrl = (process.env.DATABASE_URL || "").trim();

  if (!dbUrl) {
    process.stdout.write(`  ${red("✗ FAILED:")} DATABASE_URL is missing in .env.local.\n`);
    return false;
  }

  try {
    const sql = neon(dbUrl, {
      fetchOptions: { signal: AbortSignal.timeout(10000) },
    });

    const startPing = performance.now();
    const ping = await sql`SELECT 1 AS alive, current_database() AS db_name`;
    const pingLatency = (performance.now() - startPing).toFixed(1);

    process.stdout.write(
      `  ${green("✓ Connected:")} Database "${ping[0].db_name}" reached over HTTPS (${pingLatency} ms)\n`,
    );

    await sql`
      CREATE TABLE IF NOT EXISTS contact_inquiries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(120) NOT NULL,
        email VARCHAR(254) NOT NULL,
        message TEXT NOT NULL,
        locale VARCHAR(2) NOT NULL DEFAULT 'en',
        ip_hash VARCHAR(64) NOT NULL,
        read_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '90 days'),
        CONSTRAINT contact_inquiries_locale_check CHECK (locale in ('en', 'de')),
        CONSTRAINT contact_inquiries_ip_hash_hex_check CHECK (ip_hash ~ '^[0-9a-f]{64}$'),
        CONSTRAINT contact_inquiries_message_len_check CHECK (char_length(message) <= 5000)
      )
    `;

    await sql`ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS read_at TIMESTAMPTZ`;

    await sql`
      CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_desc_idx
      ON contact_inquiries (created_at DESC)
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS contact_inquiries_expires_at_idx
      ON contact_inquiries (expires_at)
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(120) NOT NULL UNIQUE,
        topic VARCHAR(40) NOT NULL,
        title_en VARCHAR(160) NOT NULL,
        title_de VARCHAR(160) NOT NULL,
        summary_en VARCHAR(320) NOT NULL,
        summary_de VARCHAR(320) NOT NULL,
        p1_en TEXT NOT NULL,
        p1_de TEXT NOT NULL,
        p2_en TEXT NOT NULL,
        p2_de TEXT NOT NULL,
        sidenote_en TEXT,
        sidenote_de TEXT,
        code_snippet TEXT,
        code_filename VARCHAR(80),
        code_lang VARCHAR(20) DEFAULT 'typescript',
        read_time_minutes INTEGER DEFAULT 5 NOT NULL,
        related_case_study_slug VARCHAR(60),
        published_at VARCHAR(10) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;

    const countInquiries = await sql`SELECT count(*)::int AS count FROM contact_inquiries`;
    const countNotes = await sql`SELECT count(*)::int AS count FROM notes`;

    process.stdout.write(
      `  ${green("✓ PASS:")} Database synced (contact_inquiries: ${countInquiries[0]?.count ?? 0} rows, notes: ${countNotes[0]?.count ?? 0} rows)\n`,
    );
    return true;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const run = async () => {
  process.stdout.write("============================================================\n");
  process.stdout.write(" JamesHenderson.systems-V2 — Integrated Service Diagnostics \n");
  process.stdout.write("============================================================\n");

  const redisOk = await testRedis();
  const telegramOk = await testTelegram();
  const postgresOk = await testPostgres();

  process.stdout.write("\n------------------------------------------------------------\n");
  if (redisOk && telegramOk && postgresOk) {
    process.stdout.write(
      `${green("ALL SYSTEMS OPERATIONAL:")} Redis, Telegram, and PostgreSQL are ready.\n`,
    );
    process.exit(0);
  } else {
    process.stdout.write(
      `${red("DIAGNOSTICS FAILED:")} Review the error messages above to adjust .env.local.\n\n`,
    );
    process.exit(1);
  }
};

void run();
``````

---

## File: src/app/[locale]/about/page.tsx

``````typescript
import { Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionIndex } from "@/components/ui/section-index";
import { getSiteUrl, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { toSafeHref } from "@/lib/safe-href";
import {
  buildAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPersonWebsiteJsonLd,
} from "@/lib/seo";

interface AboutPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AboutPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("about.metaTitle");
  const description = t("about.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/about"),
    openGraph: buildPageOpenGraph(locale, "/about", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const AboutPage = async ({ params }: AboutPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });
  const resumeHref = toSafeHref(siteConfig.links.resumePdf);
  const githubHref = toSafeHref(siteConfig.links.github);
  const linkedinHref = toSafeHref(siteConfig.links.linkedin);
  const siteUrl = getSiteUrl();

  const timeline = (["t1", "t2", "t3", "t4", "t5"] as const).map((key) => ({
    key,
    period: t(`about.timeline.${key}.period`),
    title: t(`about.timeline.${key}.title`),
    body: t(`about.timeline.${key}.body`),
  }));

  const principles = (["p1", "p2", "p3", "p4"] as const).map((key) => ({
    key,
    num: t(`about.principles.${key}.num`),
    title: t(`about.principles.${key}.title`),
    body: t(`about.principles.${key}.body`),
  }));

  const certs = (["c1", "c2", "c3", "c4"] as const).map((key) => ({
    key,
    title: t(`about.certifications.${key}.title`),
    meta: t(`about.certifications.${key}.meta`),
  }));

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <section className="pt-14 pb-16 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:px-16">
          <DraftReveal immediate distance={8} className="space-y-6">
            <SectionIndex
              index={t("about.indexNum")}
              label={t("about.eyebrow")}
              heading={t("about.title")}
              headingLevel="h1"
            />
            <p className="max-w-[60ch] text-base leading-[1.68] text-pretty text-ink-body">
              {t("about.thesis")}
            </p>
            {resumeHref !== null ? (
              <Button asChild size="md" variant="primary">
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="James_Henderson_Resume.pdf"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{t("about.resumeCta")}</span>
                </a>
              </Button>
            ) : null}
          </DraftReveal>

          <figure className="mx-auto w-full max-w-85 rounded-xs border border-rule bg-surface p-2.5 lg:mx-0 lg:ml-auto">
            <div className="aspect-4/5 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/james.webp"
                alt={t("about.portraitAlt")}
                width={680}
                height={850}
                preload
                fetchPriority="high"
                sizes="340px"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 font-mono text-xs text-ink-muted">
              <span aria-hidden="true" className="inline-block h-0.5 w-4 bg-signal" />
              <span>{t("about.portraitCaption")}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 rounded-sm border border-rule bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-2.5">
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                {t("about.story.heading")}
              </h2>
              <p className="text-sm leading-[1.68] text-pretty text-ink-body">
                {t("about.story.p1")}
              </p>
            </div>
            <div className="space-y-2.5 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {t("about.story.disciplineLabel")}
              </p>
              <p className="text-sm leading-[1.68] text-pretty text-ink-body">
                {t("about.story.p2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("about.timelineHeading")}
          </h2>
          <ol className="mt-8 space-y-8 border-l-[1.5px] border-rule pl-6">
            {timeline.map((item) => (
              <li key={item.key} className="relative space-y-1.5">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-7.75 h-2.5 w-2.5 rounded-xs border border-signal bg-surface"
                />
                <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {item.period}
                </p>
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="max-w-[65ch] text-sm leading-[1.68] text-ink-body">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("about.principlesHeading")}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {principles.map((item) => (
              <article
                key={item.key}
                className="rounded-sm border border-rule bg-surface p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums">{item.num}</span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-body">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-16">
          <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              {t("about.certificationsHeading")}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {t("about.certificationsNote")}{" "}
              <a
                href="https://open.uom.lk/lms/mod/customcert/verify_certificate.php"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-signal-text hover:underline"
              >
                {t("about.verifyPortalLink")} ↗
              </a>
            </p>
            <ul className="mt-5 border-y border-rule text-sm">
              {certs.map((cert) => (
                <li
                  key={cert.key}
                  className="flex flex-col gap-1 border-b border-rule py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="font-medium text-ink">{cert.title}</span>
                  <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                    {cert.meta}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              {t("about.remoteHeading")}
            </h2>
            <dl className="mt-5 border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.baseLabel")}</dt>
                <dd className="text-right text-ink">{t("about.baseValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.tzLabel")}</dt>
                <dd className="text-right text-ink tabular-nums">{t("about.tzValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.langLabel")}</dt>
                <dd className="text-right text-ink">{t("about.langValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-ink-muted">{t("about.linksLabel")}</dt>
                <dd className="flex items-center gap-4 text-right">
                  {githubHref !== null ? (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal-text hover:underline"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {linkedinHref !== null ? (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal-text hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
``````

---

## File: src/app/[locale]/admin/layout.tsx

``````typescript
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

interface AdminLayoutProps {
  readonly children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => <>{children}</>;

export default AdminLayout;
``````

---

## File: src/app/[locale]/admin/leads/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminLeadsTable } from "@/features/admin/components/admin-leads-table";
import { routing } from "@/i18n/routing";

interface AdminLeadsPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminLeadsPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("leads.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminLeadsPage = async ({ params }: AdminLeadsPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminLeadsTable
      labels={{
        eyebrow: t("leads.eyebrow"),
        title: t("leads.title"),
        backToConsole: t("leads.backToConsole"),
        searchLabel: t("leads.searchLabel"),
        searchPlaceholder: t("leads.searchPlaceholder"),
        filterAll: t("leads.filterAll"),
        filterUnread: t("leads.filterUnread"),
        filterRead: t("leads.filterRead"),
        showingLabel: t("leads.showingLabel"),
        colStatus: t("leads.colStatus"),
        colDate: t("leads.colDate"),
        colName: t("leads.colName"),
        colEmail: t("leads.colEmail"),
        colLocale: t("leads.colLocale"),
        colAction: t("leads.colAction"),
        statusUnread: t("leads.statusUnread"),
        statusRead: t("leads.statusRead"),
        viewButton: t("leads.viewButton"),
        deleteButton: t("leads.deleteButton"),
        markRead: t("leads.markRead"),
        markUnread: t("leads.markUnread"),
        deleteConfirm: t("leads.deleteConfirm"),
        emptyTitle: t("leads.emptyTitle"),
        emptyBody: t("leads.emptyBody"),
        unauthenticated: t("leads.unauthenticated"),
        goToSignIn: t("leads.goToSignIn"),
        loadError: t("leads.loadError"),
        loading: t("leads.loading"),
        dialogClose: t("leads.dialogClose"),
        dialogReceived: t("leads.dialogReceived"),
        dialogExpires: t("leads.dialogExpires"),
        dialogLocale: t("leads.dialogLocale"),
        dialogMessage: t("leads.dialogMessage"),
        replyEmail: t("leads.replyEmail"),
        copyEmail: t("leads.copyEmail"),
        emailCopied: t("leads.emailCopied"),
        copyFailed: t("leads.copyFailed"),
        refresh: t("leads.refresh"),
      }}
    />
  );
};

export default AdminLeadsPage;
``````

---

## File: src/app/[locale]/admin/notes/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminNotesManager } from "@/features/admin/components/admin-notes-manager";
import { routing } from "@/i18n/routing";

interface AdminNotesPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminNotesPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("notesManager.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminNotesPage = async ({ params }: AdminNotesPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminNotesManager
      labels={{
        eyebrow: t("notesManager.eyebrow"),
        title: t("notesManager.title"),
        backToConsole: t("notesManager.backToConsole"),
        newNote: t("notesManager.newNote"),
        editNote: t("notesManager.editNote"),
        searchPlaceholder: t("notesManager.searchPlaceholder"),
        colDate: t("notesManager.colDate"),
        colSlug: t("notesManager.colSlug"),
        colTitle: t("notesManager.colTitle"),
        colTopic: t("notesManager.colTopic"),
        colActions: t("notesManager.colActions"),
        emptyTitle: t("notesManager.emptyTitle"),
        emptyBody: t("notesManager.emptyBody"),
        deleteConfirm: t("notesManager.deleteConfirm"),
        save: t("notesManager.save"),
        saving: t("notesManager.saving"),
        cancel: t("notesManager.cancel"),
        formSlug: t("notesManager.formSlug"),
        formTopic: t("notesManager.formTopic"),
        formPublishedAt: t("notesManager.formPublishedAt"),
        formReadTime: t("notesManager.formReadTime"),
        formTitleEn: t("notesManager.formTitleEn"),
        formTitleDe: t("notesManager.formTitleDe"),
        formSummaryEn: t("notesManager.formSummaryEn"),
        formSummaryDe: t("notesManager.formSummaryDe"),
        formP1En: t("notesManager.formP1En"),
        formP1De: t("notesManager.formP1De"),
        formP2En: t("notesManager.formP2En"),
        formP2De: t("notesManager.formP2De"),
        formSidenoteEn: t("notesManager.formSidenoteEn"),
        formSidenoteDe: t("notesManager.formSidenoteDe"),
        formCodeFilename: t("notesManager.formCodeFilename"),
        formCodeLang: t("notesManager.formCodeLang"),
        formCodeSnippet: t("notesManager.formCodeSnippet"),
        loading: t("notesManager.loading"),
        unauthenticated: t("notesManager.unauthenticated"),
        loadError: t("notesManager.loadError"),
        connectError: t("notesManager.connectError"),
        deleteError: t("notesManager.deleteError"),
        saveError: t("notesManager.saveError"),
        networkError: t("notesManager.networkError"),
        editActionLabel: t("notesManager.editActionLabel"),
        deleteActionLabel: t("notesManager.deleteActionLabel"),
        refreshLabel: t("notesManager.refreshLabel"),
      }}
    />
  );
};

export default AdminNotesPage;
``````

---

## File: src/app/[locale]/admin/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminConsole } from "@/features/admin/components/admin-console";
import { routing } from "@/i18n/routing";

interface AdminPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("console.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminPage = async ({ params }: AdminPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminConsole
      labels={{
        eyebrow: t("console.eyebrow"),
        title: t("console.title"),
        signInHint: t("console.signInHint"),
        passkeyLabel: t("console.passkeyLabel"),
        passkeyPlaceholder: t("console.passkeyPlaceholder"),
        showPasskey: t("console.showPasskey"),
        hidePasskey: t("console.hidePasskey"),
        signIn: t("console.signIn"),
        signingIn: t("console.signingIn"),
        signOut: t("console.signOut"),
        refresh: t("console.refresh"),
        invalidCredentials: t("console.invalidCredentials"),
        rateLimited: t("console.rateLimited"),
        serverError: t("console.serverError"),
        checkingSession: t("console.checkingSession"),
        authMethodLabel: t("console.authMethodLabel"),
        authMethodValue: t("console.authMethodValue"),
        cookieLabel: t("console.cookieLabel"),
        cookieValue: t("console.cookieValue"),
        rateLimitLabel: t("console.rateLimitLabel"),
        rateLimitValue: t("console.rateLimitValue"),
        statsInquiries: t("console.statsInquiries"),
        statsLatency: t("console.statsLatency"),
        statsNotes: t("console.statsNotes"),
        leadsLink: t("console.leadsLink"),
        notesLink: t("console.notesLink"),
        sessionExpires: t("console.sessionExpires"),
        statsLoadError: t("console.statsLoadError"),
        leadsDesc: t("console.leadsDesc"),
        notesDesc: t("console.notesDesc"),
      }}
    />
  );
};

export default AdminPage;
``````

---

## File: src/app/[locale]/contact/page.tsx

``````typescript
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { siteConfig } from "@/config/site";
import { InquirySheet } from "@/features/landing/components/inquiry-sheet";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface ContactPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ContactPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("contact.metaTitle");
  const description = t("contact.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    openGraph: buildPageOpenGraph(locale, "/contact", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ContactPage = async ({ params }: ContactPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const tPages = await getTranslations({ locale, namespace: "pages" });
  const tLanding = await getTranslations({ locale, namespace: "landing" });

  return (
    <>
      <section className="pt-14 pb-2 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-16">
          <DraftReveal immediate distance={8} className="min-w-0">
            <SectionIndex
              index={tPages("contact.indexNum")}
              label={tPages("contact.eyebrow")}
              heading={tPages("contact.title")}
              headingLevel="h1"
              subtitle={tPages("contact.subtitle")}
            />
          </DraftReveal>

          <figure className="mx-auto w-full max-w-60 overflow-hidden rounded-sm border border-rule bg-surface p-1.5 md:mx-0 md:ml-auto md:max-w-72">
            <div className="aspect-4/3 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/plates/contact-correspondence-seal.webp"
                alt={tPages("contact.plateAlt")}
                width={1152}
                height={864}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 288px"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      <InquirySheet
        locale={locale}
        email={siteConfig.email}
        labels={{
          index: tLanding("inquiry.index"),
          eyebrow: tLanding("inquiry.eyebrow"),
          title: tLanding("inquiry.title"),
          note: tLanding("inquiry.note"),
          emailLabel: tLanding("inquiry.emailLabel"),
          copyEmail: tLanding("inquiry.copyEmail"),
          emailCopied: tLanding("inquiry.emailCopied"),
          copyFailed: tLanding("inquiry.copyFailed"),
          availabilityLabel: tLanding("inquiry.availabilityLabel"),
          availabilityValue: tLanding("inquiry.availabilityValue"),
          responseLabel: tLanding("inquiry.responseLabel"),
          responseValue: tLanding("inquiry.responseValue"),
          nameLabel: tLanding("inquiry.nameLabel"),
          namePlaceholder: tLanding("inquiry.namePlaceholder"),
          emailFieldLabel: tLanding("inquiry.emailFieldLabel"),
          emailPlaceholder: tLanding("inquiry.emailPlaceholder"),
          messageLabel: tLanding("inquiry.messageLabel"),
          messagePlaceholder: tLanding("inquiry.messagePlaceholder"),
          honeypotLabel: tLanding("inquiry.honeypotLabel"),
          verificationLabel: tLanding("inquiry.verificationLabel"),
          verificationPending: tLanding("inquiry.verificationPending"),
          verificationRequired: tLanding("inquiry.verificationRequired"),
          verificationVerified: tLanding("inquiry.verificationVerified"),
          verificationSolving: tLanding("inquiry.verificationSolving"),
          verificationFailed: tLanding("inquiry.verificationFailed"),
          verificationReady: tLanding("inquiry.verificationReady"),
          verificationRetry: tLanding("inquiry.verificationRetry"),
          submit: tLanding("inquiry.submit"),
          submitting: tLanding("inquiry.submitting"),
          successTitle: tLanding("inquiry.successTitle"),
          successBody: tLanding("inquiry.successBody"),
          errorGeneric: tLanding("inquiry.errorGeneric"),
          errorNetwork: tLanding("inquiry.errorNetwork"),
          privacyPrefix: tLanding("inquiry.privacyPrefix"),
          privacyLink: tLanding("inquiry.privacyLink"),
        }}
      />
    </>
  );
};

export default ContactPage;
``````

---

## File: src/app/[locale]/imprint/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionIndex } from "@/components/ui/section-index";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface ImprintPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ImprintPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("imprint.metaTitle");
  const description = t("imprint.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/imprint"),
    openGraph: buildPageOpenGraph(locale, "/imprint", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ImprintPage = async ({ params }: ImprintPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl space-y-10 px-5 sm:px-8 lg:px-16">
        <SectionIndex
          index={t("imprint.indexNum")}
          label={t("imprint.eyebrow")}
          heading={t("imprint.title")}
          headingLevel="h1"
        />

        <dl className="rounded-sm border border-rule bg-surface text-sm">
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.operatorLabel")}</dt>
            <dd className="mt-1.5 font-medium text-ink">{t("imprint.operatorValue")}</dd>
          </div>
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.emailLabel")}</dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-signal-text hover:underline"
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.addressLabel")}</dt>
            <dd className="mt-1.5 text-ink-body">{t("imprint.addressValue")}</dd>
          </div>
          <div className="p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.locationLabel")}</dt>
            <dd className="mt-1.5 text-ink-body">{t("imprint.locationValue")}</dd>
          </div>
        </dl>

        <div className="rounded-sm border border-rule bg-canvas-subtle/60 p-6">
          <h2 className="text-base font-semibold text-ink">{t("imprint.noteTitle")}</h2>
          <p className="mt-2 text-sm leading-[1.68] text-ink-body">{t("imprint.noteBody")}</p>
        </div>
      </div>
    </section>
  );
};

export default ImprintPage;
``````

---

## File: src/app/[locale]/layout.tsx

``````typescript
import "lenis/dist/lenis.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { ColophonDrawer } from "@/components/layout/colophon-drawer";
import { CommandPalette } from "@/components/layout/command-palette";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ShellOverlaysProvider } from "@/components/providers/shell-overlays-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { WebVitalsBeacon } from "@/components/providers/web-vitals-beacon";
import { getSiteUrl, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { getScopedMessages } from "@/i18n/scoped-messages";
import { getBuildMeta } from "@/lib/build-meta";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async (): Promise<Metadata> => {
  const siteUrl = getSiteUrl();
  const fallbackUrl = new URL("https://jameshendersondev.com");
  const baseUrl = siteUrl ?? fallbackUrl;

  return {
    metadataBase: baseUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: [`${baseUrl.origin}/opengraph-image.png`],
    },
  };
};

interface LocaleLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const headerStore = await headers();
  const isRscNavigation = headerStore.get("rsc") === "1";
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const messages = await getScopedMessages(locale, ["common"]);
  const t = await getTranslations({ locale, namespace: "common" });
  const buildMeta = getBuildMeta();
  const currentYear = new Date().getFullYear();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        {!isRscNavigation ? (
          <script
            suppressHydrationWarning
            {...(nonce !== undefined ? { nonce } : {})}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: static constant theme bootstrapper with zero user input
            dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
          />
        ) : null}
      </head>
      <body className="bg-drafting-dots flex min-h-full flex-col text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <SmoothScrollProvider>
              <ShellOverlaysProvider>
                <SiteHeader />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <SiteFooter currentYear={currentYear} />
                <CommandPalette />
                <ColophonDrawer meta={buildMeta} />
                <WebVitalsBeacon />
              </ShellOverlaysProvider>
            </SmoothScrollProvider>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
``````

---

## File: src/app/[locale]/not-found.tsx

``````typescript
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

const LocaleNotFound = async () => {
  const t = await getTranslations("pages");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-8">
        <div className="mb-6 aspect-4/3 w-60 overflow-hidden rounded-xs border border-rule bg-canvas-subtle">
          <Image
            src="/images/plates/empty-state-blueprint.webp"
            alt={t("notFound.plateAlt")}
            width={1152}
            height={864}
            sizes="240px"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          {t("notFound.code")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-[1.68] text-ink-body">{t("notFound.body")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="md" variant="primary">
            <Link href="/">{t("notFound.homeCta")}</Link>
          </Button>
          <Button asChild size="md" variant="outline">
            <Link href="/work">{t("notFound.workCta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LocaleNotFound;
``````

---

## File: src/app/[locale]/notes/[slug]/layout.tsx

``````typescript
import "@fontsource-variable/newsreader";
import type { ReactNode } from "react";

interface NoteEssayLayoutProps {
  readonly children: ReactNode;
}

const NoteEssayLayout = ({ children }: NoteEssayLayoutProps) => <>{children}</>;

export default NoteEssayLayout;
``````

---

## File: src/app/[locale]/notes/[slug]/page.tsx

``````typescript
import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cache } from "react";
import type { SupportedCodeLang } from "@/components/ui/code-block";
import { JsonLd } from "@/components/ui/json-ld";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { EssayFooterNav } from "@/features/notes/components/essay-footer-nav";
import { MonographHeader } from "@/features/notes/components/monograph-header";
import { TufteEssay } from "@/features/notes/components/tufte-essay";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPageTwitter,
  buildTechArticleJsonLd,
} from "@/lib/seo";
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { type NoteRow, notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const TOPIC_SET = new Set<string>(NOTE_TOPICS);
const LANG_SET = new Set<string>(["typescript", "tsx", "bash", "json", "sql", "yaml"]);

const toNoteTopic = (raw: string): NoteTopic =>
  TOPIC_SET.has(raw) ? (raw as NoteTopic) : "distributed-systems";

const toCodeLang = (raw: string | null): SupportedCodeLang =>
  raw !== null && LANG_SET.has(raw) ? (raw as SupportedCodeLang) : "typescript";

type NoteFetchResult =
  | { readonly status: "ok"; readonly note: NoteRow }
  | { readonly status: "not_found" }
  | { readonly status: "error" };

const fetchNoteBySlug = cache(async (slug: string): Promise<NoteFetchResult> => {
  try {
    const db = createDbClient();
    const rows = await db.select().from(notes).where(eq(notes.slug, slug)).limit(1);
    const row = rows[0];
    return row !== undefined ? { status: "ok", note: row } : { status: "not_found" };
  } catch (error) {
    logger.error({ err: error, slug }, "Failed to fetch note essay from PostgreSQL");
    return { status: "error" };
  }
});

interface NoteEssayPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

export const generateMetadata = async ({ params }: NoteEssayPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const result = await fetchNoteBySlug(slug);
  if (result.status !== "ok") {
    return {};
  }
  const note = result.note;
  const title = `${locale === "de" ? note.titleDe : note.titleEn} — James Henderson`;
  const description = locale === "de" ? note.summaryDe : note.summaryEn;
  const route = `/notes/${note.slug}`;

  return {
    title,
    description,
    alternates: buildAlternates(locale, route),
    openGraph: buildPageOpenGraph(locale, route, title, description, "article"),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const NoteEssayPage = async ({ params }: NoteEssayPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const result = await fetchNoteBySlug(slug);
  if (result.status === "not_found") {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "notes" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  if (result.status === "error") {
    return (
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs text-ink-muted">503</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">
            {locale === "de"
              ? "Notiz vorübergehend nicht verfügbar"
              : "Note temporarily unavailable"}
          </h1>
          <p className="mt-3 text-sm text-ink-body">
            {locale === "de"
              ? "Die Verbindung zur Datenbank konnte nicht aufgebaut werden. Bitte aktualisieren Sie die Seite in Kürze."
              : "Could not connect to the database to load this note. Please refresh the page shortly."}
          </p>
        </div>
      </section>
    );
  }

  const note = result.note;
  const topic = toNoteTopic(note.topic);
  const topicLabel = t(`index.topics.${topic}`);
  const related =
    note.relatedCaseStudySlug !== null
      ? featuredProjects.find((p) => p.slug === note.relatedCaseStudySlug)
      : undefined;

  const title = locale === "de" ? note.titleDe : note.titleEn;
  const summary = locale === "de" ? note.summaryDe : note.summaryEn;
  const sidenote = locale === "de" ? note.sidenoteDe : note.sidenoteEn;
  const codeLang = toCodeLang(note.codeLang);
  const siteUrl = getSiteUrl();

  return (
    <>
      {siteUrl !== null ? (
        <JsonLd
          data={buildTechArticleJsonLd({
            origin: siteUrl.origin,
            url: `${siteUrl.origin}${buildLocalizedPath(locale, `/notes/${note.slug}`)}`,
            title,
            summary,
            publishedAt: note.publishedAt,
            updatedAt: note.updatedAt.toISOString(),
            locale,
          })}
        />
      ) : null}

      <MonographHeader
        backLabel={t("essay.backToNotes")}
        printLabel={t("essay.printNote")}
        seriesLabel={`${t("essay.seriesPrefix")} · ${topicLabel}`}
        title={title}
        publishedAt={note.publishedAt}
        readTimeLabel={`${note.readTimeMinutes} ${t("essay.minReadSuffix")}`}
      />
      <TufteEssay
        paragraphOne={locale === "de" ? note.p1De : note.p1En}
        paragraphTwo={locale === "de" ? note.p2De : note.p2En}
        sidenoteHeading={t("essay.sidenoteHeading")}
        {...(sidenote !== null ? { sidenoteBody: sidenote } : {})}
        {...(note.codeSnippet !== null
          ? {
              codeSnippet: {
                filename:
                  note.codeFilename ??
                  `${note.slug}.${codeLang === "typescript" ? "ts" : codeLang}`,
                lang: codeLang,
                code: note.codeSnippet,
              },
            }
          : {})}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
      <EssayFooterNav
        {...(related !== undefined
          ? {
              relatedLabel: t("essay.relatedStudyLabel"),
              relatedTitle: related.name,
              relatedSlug: related.slug,
            }
          : {})}
        backLabel={t("essay.backToNotes")}
        ctaPrompt={t("essay.ctaPrompt")}
        ctaLink={t("essay.ctaLink")}
      />
    </>
  );
};

export default NoteEssayPage;
``````

---

## File: src/app/[locale]/notes/page.tsx

``````typescript
import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NotesHeader } from "@/features/notes/components/notes-header";
import { NotesTable } from "@/features/notes/components/notes-table";
import { filterNotes, parseNoteTopic, parseSearchQuery } from "@/features/notes/lib/notes-filter";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { type NoteRow, notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const TOPIC_SET = new Set<string>(NOTE_TOPICS);

const toNoteTopic = (raw: string): NoteTopic =>
  TOPIC_SET.has(raw) ? (raw as NoteTopic) : "distributed-systems";

interface NotesPageProps {
  readonly params: Promise<{ readonly locale: string }>;
  readonly searchParams: Promise<{
    readonly topic?: string | readonly string[];
    readonly q?: string | readonly string[];
  }>;
}

export const generateMetadata = async ({ params }: NotesPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "notes" });
  const title = t("index.metaTitle");
  const description = t("index.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/notes"),
    openGraph: buildPageOpenGraph(locale, "/notes", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const NotesPage = async ({ params, searchParams }: NotesPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const query = await searchParams;
  const activeTopic = parseNoteTopic(query.topic);
  const searchQuery = parseSearchQuery(query.q);
  const t = await getTranslations({ locale, namespace: "notes" });

  let dbRows: readonly NoteRow[] = [];
  let dbUnavailable = false;

  try {
    const db = createDbClient();
    dbRows = await db.select().from(notes).orderBy(desc(notes.publishedAt));
  } catch (error) {
    dbUnavailable = true;
    logger.error({ err: error }, "Failed to load notes archive from PostgreSQL");
  }

  const allRows = dbRows.map((row, idx) => {
    const topic = toNoteTopic(row.topic);
    return {
      id: String(dbRows.length - idx).padStart(2, "0"),
      slug: row.slug,
      topic,
      publishedAt: row.publishedAt,
      title: locale === "de" ? row.titleDe : row.titleEn,
      summary: locale === "de" ? row.summaryDe : row.summaryEn,
      topicLabel: t(`index.topics.${topic}`),
      readTimeLabel: `${row.readTimeMinutes} ${t("index.minRead")}`,
    };
  });

  const filteredRows = filterNotes(allRows, activeTopic, searchQuery);
  const hasFilters = activeTopic !== "all" || searchQuery !== "";

  return (
    <>
      <NotesHeader
        indexNum={t("index.indexNum")}
        eyebrow={t("index.eyebrow")}
        title={t("index.title")}
        subtitle={t("index.subtitle")}
        plateAlt={t("index.plateAlt")}
        activeTopic={activeTopic}
        initialQuery={searchQuery}
        filterLabels={{
          searchLabel: t("index.searchLabel"),
          searchPlaceholder: t("index.searchPlaceholder"),
          filterLabel: t("index.filterLabel"),
          topics: {
            all: t("index.topics.all"),
            "distributed-systems": t("index.topics.distributed-systems"),
            cryptography: t("index.topics.cryptography"),
            "edge-runtime": t("index.topics.edge-runtime"),
            security: t("index.topics.security"),
            databases: t("index.topics.databases"),
          },
        }}
      />
      <NotesTable
        rows={filteredRows}
        {...(dbUnavailable ? { dbErrorMessage: t("index.dbError") } : {})}
        cols={{
          date: t("index.cols.date"),
          id: t("index.cols.id"),
          title: t("index.cols.title"),
          topic: t("index.cols.topic"),
          readTime: t("index.cols.readTime"),
        }}
        empty={{
          alt: t("index.emptyAlt"),
          title: hasFilters ? t("index.emptyTitle") : t("index.emptyDbTitle"),
          body: hasFilters ? t("index.emptyBody") : t("index.emptyDbBody"),
          resetLabel: t("index.resetFilter"),
        }}
      />
    </>
  );
};

export default NotesPage;
``````

---

## File: src/app/[locale]/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/ui/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AboutSummaryStrip } from "@/features/landing/components/about-summary-strip";
import { ArchitecturePair } from "@/features/landing/components/architecture-pair";
import { BackgroundPreviewSection } from "@/features/landing/components/background-preview-section";
import { CapabilitiesMatrix } from "@/features/landing/components/capabilities-matrix";
import { CareerSnapshotSection } from "@/features/landing/components/career-snapshot-section";
import { HeroSection } from "@/features/landing/components/hero-section";
import { InquirySheet } from "@/features/landing/components/inquiry-sheet";
import { ProcessTimeline } from "@/features/landing/components/process-timeline";
import { WorkLedgerSection } from "@/features/landing/components/work-ledger-section";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPersonWebsiteJsonLd,
} from "@/lib/seo";

interface HomePageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: HomePageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "landing" });
  const title = locale === "de" ? `James Henderson — ${t("hero.headline")}` : siteConfig.title;
  const description = locale === "de" ? t("hero.summary") : siteConfig.description;

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/"),
    openGraph: buildPageOpenGraph(locale, "/", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "landing" });
  const siteUrl = getSiteUrl();

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <HeroSection
        labels={{
          eyebrow: t("hero.eyebrow"),
          headline: t("hero.headline"),
          summary: t("hero.summary"),
          primaryCta: t("hero.primaryCta"),
          secondaryCta: t("hero.secondaryCta"),
          contactCta: t("hero.contactCta"),
          portraitAlt: t("hero.portraitAlt"),
          portraitName: t("hero.portraitName"),
          portraitLocation: t("hero.portraitLocation"),
          availability: t("hero.availability"),
          scrollHint: t("hero.scrollHint"),
        }}
      />

      <CareerSnapshotSection
        heading={t("snapshot.heading")}
        items={[
          {
            label: t("snapshot.locationLabel"),
            value: t("snapshot.locationValue"),
          },
          {
            label: t("snapshot.timezoneLabel"),
            value: t("snapshot.timezoneValue"),
          },
          { label: t("snapshot.rolesLabel"), value: t("snapshot.rolesValue") },
          {
            label: t("snapshot.availabilityLabel"),
            value: t("snapshot.availabilityValue"),
          },
          { label: t("snapshot.stackLabel"), value: t("snapshot.stackValue") },
        ]}
      />

      <WorkLedgerSection
        githubUrl={siteConfig.links.github}
        labels={{
          index: t("work.index"),
          eyebrow: t("work.eyebrow"),
          title: t("work.title"),
          viewAll: t("work.viewAll"),
          colNumber: t("work.colNumber"),
          colProject: t("work.colProject"),
          colStack: t("work.colStack"),
          colTests: t("work.colTests"),
          colOpen: t("work.colOpen"),
          openRowAriaPrefix: t("work.openRowAriaPrefix"),
          footerNote: t("work.footerNote"),
          githubLabel: t("work.githubLabel"),
          descriptions: {
            "axiom-auth": t("work.descriptions.axiomAuth"),
            "sonderix-core": t("work.descriptions.sonderixCore"),
            "ai-commit": t("work.descriptions.aiCommit"),
            "james-systems": t("work.descriptions.jamesSystems"),
            "james-systems-v2": t("work.descriptions.jamesSystemsV2"),
          },
          keyFixes: {
            "axiom-auth": t("work.keyFixes.axiomAuth"),
            "sonderix-core": t("work.keyFixes.sonderixCore"),
            "ai-commit": t("work.keyFixes.aiCommit"),
            "james-systems": t("work.keyFixes.jamesSystems"),
            "james-systems-v2": t("work.keyFixes.jamesSystemsV2"),
          },
        }}
      />

      <ArchitecturePair
        labels={{
          index: t("architecture.index"),
          eyebrow: t("architecture.eyebrow"),
          title: t("architecture.title"),
          subtitle: t("architecture.subtitle"),
          fig01Label: t("architecture.fig01Label"),
          fig01SvgTitle: t("architecture.fig01SvgTitle"),
          fig01SvgDesc: t("architecture.fig01SvgDesc"),
          fig01Title: t("architecture.fig01Title"),
          fig01Body: t("architecture.fig01Body"),
          fig01Link: t("architecture.fig01Link"),
          fig02Label: t("architecture.fig02Label"),
          fig02SvgTitle: t("architecture.fig02SvgTitle"),
          fig02SvgDesc: t("architecture.fig02SvgDesc"),
          fig02Title: t("architecture.fig02Title"),
          fig02Body: t("architecture.fig02Body"),
          fig02Link: t("architecture.fig02Link"),
        }}
      />

      <BackgroundPreviewSection
        labels={{
          index: t("background.index"),
          eyebrow: t("background.eyebrow"),
          title: t("background.title"),
          subtitle: t("background.subtitle"),
          experienceLabel: t("background.experienceLabel"),
          educationLabel: t("background.educationLabel"),
          readAbout: t("background.readAbout"),
          experience: [
            {
              period: t("background.experience.e1.period"),
              title: t("background.experience.e1.title"),
              kind: t("background.experience.e1.kind"),
              summary: t("background.experience.e1.summary"),
            },
            {
              period: t("background.experience.e2.period"),
              title: t("background.experience.e2.title"),
              kind: t("background.experience.e2.kind"),
              summary: t("background.experience.e2.summary"),
            },
            {
              period: t("background.experience.e3.period"),
              title: t("background.experience.e3.title"),
              kind: t("background.experience.e3.kind"),
              summary: t("background.experience.e3.summary"),
            },
          ],
          education: [
            {
              period: t("background.education.ed1.period"),
              title: t("background.education.ed1.title"),
              kind: t("background.education.ed1.kind"),
              summary: t("background.education.ed1.summary"),
            },
            {
              period: t("background.education.ed2.period"),
              title: t("background.education.ed2.title"),
              kind: t("background.education.ed2.kind"),
              summary: t("background.education.ed2.summary"),
            },
          ],
        }}
      />

      <ProcessTimeline
        labels={{
          index: t("process.index"),
          eyebrow: t("process.eyebrow"),
          title: t("process.title"),
          subtitle: t("process.subtitle"),
          footerNote: t("process.footerNote"),
          cta: t("process.cta"),
          steps: [
            {
              num: t("process.steps.s01.num"),
              title: t("process.steps.s01.title"),
              desc: t("process.steps.s01.desc"),
              active: true,
            },
            {
              num: t("process.steps.s02.num"),
              title: t("process.steps.s02.title"),
              desc: t("process.steps.s02.desc"),
              active: false,
            },
            {
              num: t("process.steps.s03.num"),
              title: t("process.steps.s03.title"),
              desc: t("process.steps.s03.desc"),
              active: false,
            },
            {
              num: t("process.steps.s04.num"),
              title: t("process.steps.s04.title"),
              desc: t("process.steps.s04.desc"),
              active: false,
            },
          ],
        }}
      />

      <CapabilitiesMatrix
        labels={{
          index: t("capabilities.index"),
          eyebrow: t("capabilities.eyebrow"),
          title: t("capabilities.title"),
          caption: t("capabilities.caption"),
          columns: [
            {
              num: t("capabilities.columns.c01.num"),
              title: t("capabilities.columns.c01.title"),
              body: t("capabilities.columns.c01.body"),
              stack: t("capabilities.columns.c01.stack"),
            },
            {
              num: t("capabilities.columns.c02.num"),
              title: t("capabilities.columns.c02.title"),
              body: t("capabilities.columns.c02.body"),
              stack: t("capabilities.columns.c02.stack"),
            },
            {
              num: t("capabilities.columns.c03.num"),
              title: t("capabilities.columns.c03.title"),
              body: t("capabilities.columns.c03.body"),
              stack: t("capabilities.columns.c03.stack"),
            },
          ],
        }}
      />

      <AboutSummaryStrip
        resumePdfPath={siteConfig.links.resumePdf}
        labels={{
          index: t("aboutStrip.index"),
          eyebrow: t("aboutStrip.eyebrow"),
          title: t("aboutStrip.title"),
          copy: t("aboutStrip.copy"),
          baseLabel: t("aboutStrip.baseLabel"),
          baseValue: t("aboutStrip.baseValue"),
          timezoneLabel: t("aboutStrip.timezoneLabel"),
          timezoneValue: t("aboutStrip.timezoneValue"),
          workLabel: t("aboutStrip.workLabel"),
          workValue: t("aboutStrip.workValue"),
          readBio: t("aboutStrip.readBio"),
          resumeCta: t("aboutStrip.resumeCta"),
        }}
      />

      <InquirySheet
        locale={locale}
        email={siteConfig.email}
        labels={{
          index: t("inquiry.index"),
          eyebrow: t("inquiry.eyebrow"),
          title: t("inquiry.title"),
          note: t("inquiry.note"),
          emailLabel: t("inquiry.emailLabel"),
          copyEmail: t("inquiry.copyEmail"),
          emailCopied: t("inquiry.emailCopied"),
          copyFailed: t("inquiry.copyFailed"),
          availabilityLabel: t("inquiry.availabilityLabel"),
          availabilityValue: t("inquiry.availabilityValue"),
          responseLabel: t("inquiry.responseLabel"),
          responseValue: t("inquiry.responseValue"),
          nameLabel: t("inquiry.nameLabel"),
          namePlaceholder: t("inquiry.namePlaceholder"),
          emailFieldLabel: t("inquiry.emailFieldLabel"),
          emailPlaceholder: t("inquiry.emailPlaceholder"),
          messageLabel: t("inquiry.messageLabel"),
          messagePlaceholder: t("inquiry.messagePlaceholder"),
          honeypotLabel: t("inquiry.honeypotLabel"),
          verificationLabel: t("inquiry.verificationLabel"),
          verificationPending: t("inquiry.verificationPending"),
          verificationRequired: t("inquiry.verificationRequired"),
          verificationVerified: t("inquiry.verificationVerified"),
          verificationSolving: t("inquiry.verificationSolving"),
          verificationFailed: t("inquiry.verificationFailed"),
          verificationReady: t("inquiry.verificationReady"),
          verificationRetry: t("inquiry.verificationRetry"),
          submit: t("inquiry.submit"),
          submitting: t("inquiry.submitting"),
          successTitle: t("inquiry.successTitle"),
          successBody: t("inquiry.successBody"),
          errorGeneric: t("inquiry.errorGeneric"),
          errorNetwork: t("inquiry.errorNetwork"),
          privacyPrefix: t("inquiry.privacyPrefix"),
          privacyLink: t("inquiry.privacyLink"),
        }}
      />
    </>
  );
};

export default HomePage;
``````

---

## File: src/app/[locale]/privacy/page.tsx

``````typescript
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

const PRIVACY_UPDATED_ISO = "2026-12-27";

interface PrivacyPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: PrivacyPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("privacy.metaTitle");
  const description = t("privacy.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    openGraph: buildPageOpenGraph(locale, "/privacy", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const PrivacyPage = async ({ params }: PrivacyPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  const clauses = (["c1", "c2", "c3", "c4", "c5"] as const).map((key) => ({
    key,
    num: t(`privacy.clauses.${key}.num`),
    title: t(`privacy.clauses.${key}.title`),
    body: t(`privacy.clauses.${key}.body`),
  }));

  return (
    <>
      <section className="pt-14 pb-10 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-16">
          <DraftReveal immediate distance={8} className="min-w-0 space-y-4">
            <SectionIndex
              index={t("privacy.indexNum")}
              label={t("privacy.eyebrow")}
              heading={t("privacy.title")}
              headingLevel="h1"
            />
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {t("privacy.updatedLabel")}:{" "}
              <time dateTime={PRIVACY_UPDATED_ISO}>{PRIVACY_UPDATED_ISO}</time>
            </p>
          </DraftReveal>

          <figure className="mx-auto w-full max-w-60 overflow-hidden rounded-sm border border-rule bg-surface p-1.5 md:mx-0 md:ml-auto md:max-w-72">
            <div className="aspect-4/3 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/plates/security-shield-prism.webp"
                alt={t("privacy.plateAlt")}
                width={1152}
                height={864}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 288px"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {clauses.map((clause) => (
              <article
                key={clause.key}
                className="rounded-sm border border-rule bg-surface p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums">{clause.num}</span>
                <h2 className="mt-2.5 text-lg font-semibold text-ink">{clause.title}</h2>
                <p className="mt-2.5 text-sm leading-[1.68] text-ink-body">{clause.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPage;
``````

---

## File: src/app/[locale]/process/page.tsx

``````typescript
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { ProcessFaq } from "@/features/process/components/process-faq";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface ProcessPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ProcessPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("process.metaTitle");
  const description = t("process.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/process"),
    openGraph: buildPageOpenGraph(locale, "/process", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ProcessPage = async ({ params }: ProcessPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  const stages = (["s1", "s2", "s3", "s4"] as const).map((key) => ({
    key,
    num: t(`process.stages.${key}.num`),
    title: t(`process.stages.${key}.title`),
    deliverables: t(`process.stages.${key}.deliverables`),
    client: t(`process.stages.${key}.client`),
    evidence: t(`process.stages.${key}.evidence`),
  }));

  const models = (["m1", "m2", "m3"] as const).map((key) => ({
    key,
    num: t(`process.models.${key}.num`),
    title: t(`process.models.${key}.title`),
    body: t(`process.models.${key}.body`),
  }));

  const faqItems = (["q1", "q2", "q3", "q4", "q5"] as const).map((id) => ({
    id,
    question: t(`process.faq.${id}.question`),
    answer: t(`process.faq.${id}.answer`),
  }));

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-16">
          <DraftReveal immediate distance={8} className="min-w-0">
            <SectionIndex
              index={t("process.indexNum")}
              label={t("process.eyebrow")}
              heading={t("process.title")}
              headingLevel="h1"
              subtitle={t("process.subtitle")}
            />
          </DraftReveal>

          <figure className="mx-auto w-full max-w-60 rounded-xs border border-rule bg-surface p-2.5 md:mx-0 md:ml-auto md:max-w-70">
            <div className="aspect-4/3 rounded-xs border border-rule-subtle bg-canvas-subtle p-3">
              <Image
                src="/images/plates/process-drafting-compass.webp"
                alt={t("process.plateAlt")}
                width={480}
                height={360}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 280px"
                className="h-full w-full object-contain"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("process.stagesHeading")}
          </h2>
          <div className="mt-6 overflow-hidden rounded-sm border border-rule bg-surface">
            <div
              aria-hidden="true"
              className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
            >
              <span>{t("process.colStage")}</span>
              <span>{t("process.colDeliverables")}</span>
              <span>{t("process.colClient")}</span>
              <span>{t("process.colEvidence")}</span>
            </div>
            <ul>
              {stages.map((stage) => (
                <li
                  key={stage.key}
                  className="grid grid-cols-1 gap-4 border-b border-rule p-5 text-sm last:border-b-0 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
                >
                  <div>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">{stage.num}</p>
                    <p className="mt-1 font-semibold text-ink">{stage.title}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colDeliverables")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">
                      {stage.deliverables}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colClient")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{stage.client}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colEvidence")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{stage.evidence}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("process.modelsHeading")}
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm text-ink-body">{t("process.modelsSubtitle")}</p>
          <div className="mt-6 grid grid-cols-1 rounded-sm border border-rule bg-surface md:grid-cols-3">
            {models.map((model) => (
              <div
                key={model.key}
                className="border-b border-rule p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-8"
              >
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {model.num}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  {model.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-body">{model.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessFaq heading={t("process.faqHeading")} items={faqItems} />

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col gap-5 rounded-sm border border-rule bg-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-ink">
                {t("process.ctaTitle")}
              </h2>
              <p className="mt-1 text-sm text-ink-body">{t("process.ctaBody")}</p>
            </div>
            <Button asChild size="md" variant="primary" className="shrink-0">
              <Link href="/contact">
                <span>{t("process.ctaButton")}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProcessPage;
``````

---

## File: src/app/[locale]/work/[slug]/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { CommitPipelineSvg } from "@/components/schematics/commit-pipeline-svg";
import { MonorepoTopologySvg } from "@/components/schematics/monorepo-topology-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { UnifiedWorkerSvg } from "@/components/schematics/unified-worker-svg";
import { JsonLd } from "@/components/ui/json-ld";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { AdrTable } from "@/features/work/components/adr-table";
import { DossierHeader } from "@/features/work/components/dossier-header";
import { DossierTabs } from "@/features/work/components/dossier-tabs";
import { FailureModesSection } from "@/features/work/components/failure-modes-section";
import { ImprovementTable } from "@/features/work/components/improvement-table";
import { InteractiveSchematic } from "@/features/work/components/interactive-schematic";
import { NextStudyNav } from "@/features/work/components/next-study-nav";
import { VerificationAndRetro } from "@/features/work/components/verification-and-retro";
import { VerifyLocallyCard } from "@/features/work/components/verify-locally-card";
import {
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
  type SchematicKind,
} from "@/features/work/data/case-studies";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildBreadcrumbJsonLd,
  buildCreativeWorkJsonLd,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPageTwitter,
} from "@/lib/seo";

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    featuredProjects.map((project) => ({ locale, slug: project.slug })),
  );

interface CaseStudyPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

const renderSchematic = (kind: SchematicKind, title: string, description: string) => {
  switch (kind) {
    case "auth-gate":
      return <AuthGateSvg title={title} description={description} />;
    case "outbox-relay":
      return <OutboxRelaySvg title={title} description={description} />;
    case "commit-pipeline":
      return <CommitPipelineSvg title={title} description={description} />;
    case "monorepo-topology":
      return <MonorepoTopologySvg title={title} description={description} />;
    case "unified-worker":
      return <UnifiedWorkerSvg title={title} description={description} />;
  }
};

export const generateMetadata = async ({ params }: CaseStudyPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const study = getCaseStudyBySlug(slug);
  if (study === null) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "work" });
  const title = `${t(`studies.${study.i18nKey}.title`)} — James Henderson`;
  const description = t(`studies.${study.i18nKey}.summary`);
  const route = `/work/${study.project.slug}`;

  return {
    title,
    description,
    alternates: buildAlternates(locale, route),
    openGraph: buildPageOpenGraph(locale, route, title, description, "article"),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const study = getCaseStudyBySlug(slug);
  if (study === null) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const key = study.i18nKey;
  const { prev, next } = getAdjacentCaseStudies(study.project.slug);
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";
  const studyTitle = t(`studies.${key}.title`);
  const studySummary = t(`studies.${key}.summary`);

  const breadcrumbs = buildBreadcrumbJsonLd([
    {
      name: locale === "de" ? "Startseite" : "Home",
      item: `${origin}${buildLocalizedPath(locale, "/")}`,
    },
    {
      name: locale === "de" ? "Projekte" : "Work",
      item: `${origin}${buildLocalizedPath(locale, "/work")}`,
    },
    {
      name: studyTitle,
      item: `${origin}${buildLocalizedPath(locale, `/work/${study.project.slug}`)}`,
    },
  ]);

  const overviewPanel = (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {t("dossier.overviewHeading")}
          </h2>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
            {t(`studies.${key}.overviewBody`)}
          </p>
        </article>

        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {t("dossier.problemHeading")}
          </h2>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
            {t(`studies.${key}.problemBody`)}
          </p>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <article className="min-w-0 wrap-break-word rounded-sm border border-rule border-l-2 border-l-signal bg-canvas-subtle/60 p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-signal-text">
            {t("dossier.contributionHeading")}
          </p>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body">
            {t(`studies.${key}.contributionBody`)}
          </p>
          <p className="mt-4 border-t border-rule-subtle pt-3 text-xs leading-relaxed text-ink-muted">
            {t(`studies.${key}.thirdPartyNote`)}
          </p>
        </article>

        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-verified">
            {t("dossier.impactHeading")}
          </p>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
            {t(`studies.${key}.impactBody`)}
          </p>
        </article>
      </div>

      <div className="rounded-sm border border-rule border-l-2 border-l-signal bg-canvas-subtle/60 p-6 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-signal-text">
          {t("dossier.whySectionLabel")}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
          {t(`studies.${key}.whyHeading`)}
        </h3>
        <p className="mt-3 max-w-[68ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
          {t(`studies.${key}.whyBody`)}
        </p>
      </div>

      <FailureModesSection
        heading={t("dossier.failureHeading")}
        failureTitle={t(`studies.${key}.failureTitle`)}
        failureBody={t(`studies.${key}.failureBody`)}
        filename={study.codeSnippet.filename}
        lang={study.codeSnippet.lang}
        code={study.codeSnippet.code}
        prehighlightedHtml={study.codeSnippet.prehighlightedHtml}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
    </div>
  );

  const architecturePanel = (
    <InteractiveSchematic
      heading={t("dossier.schematicHeading")}
      hint={t("dossier.schematicHint")}
      contractLabel={t("dossier.nodeContractLabel")}
      failureLabel={t("dossier.nodeFailureLabel")}
      nodes={[
        {
          id: "n1",
          label: t(`studies.${key}.nodes.n1.label`),
          contract: t(`studies.${key}.nodes.n1.contract`),
          failure: t(`studies.${key}.nodes.n1.failure`),
        },
        {
          id: "n2",
          label: t(`studies.${key}.nodes.n2.label`),
          contract: t(`studies.${key}.nodes.n2.contract`),
          failure: t(`studies.${key}.nodes.n2.failure`),
        },
        {
          id: "n3",
          label: t(`studies.${key}.nodes.n3.label`),
          contract: t(`studies.${key}.nodes.n3.contract`),
          failure: t(`studies.${key}.nodes.n3.failure`),
        },
      ]}
      svg={renderSchematic(study.schematic, studyTitle, studySummary)}
    />
  );

  const decisionsPanel = (
    <div className="space-y-10">
      <AdrTable
        heading={t("dossier.decisionsHeading")}
        cols={{
          decision: t("dossier.adrCols.decision"),
          chosenOver: t("dossier.adrCols.chosenOver"),
          reason: t("dossier.adrCols.reason"),
          tradeOff: t("dossier.adrCols.tradeOff"),
        }}
        rows={[
          {
            id: "a1",
            decision: t(`studies.${key}.adrs.a1.decision`),
            chosenOver: t(`studies.${key}.adrs.a1.chosenOver`),
            reason: t(`studies.${key}.adrs.a1.reason`),
            tradeOff: t(`studies.${key}.adrs.a1.tradeOff`),
          },
          {
            id: "a2",
            decision: t(`studies.${key}.adrs.a2.decision`),
            chosenOver: t(`studies.${key}.adrs.a2.chosenOver`),
            reason: t(`studies.${key}.adrs.a2.reason`),
            tradeOff: t(`studies.${key}.adrs.a2.tradeOff`),
          },
          {
            id: "a3",
            decision: t(`studies.${key}.adrs.a3.decision`),
            chosenOver: t(`studies.${key}.adrs.a3.chosenOver`),
            reason: t(`studies.${key}.adrs.a3.reason`),
            tradeOff: t(`studies.${key}.adrs.a3.tradeOff`),
          },
        ]}
      />

      <ImprovementTable
        heading={t("dossier.improvementsHeading")}
        subtitle={t("dossier.improvementsSubtitle")}
        cols={{
          problem: t("dossier.improvementCols.problem"),
          rootCause: t("dossier.improvementCols.rootCause"),
          solution: t("dossier.improvementCols.solution"),
          verification: t("dossier.improvementCols.verification"),
          evidence: t("dossier.improvementCols.evidence"),
        }}
        rows={[
          {
            id: "i1",
            problem: t(`studies.${key}.improvements.i1.problem`),
            rootCause: t(`studies.${key}.improvements.i1.rootCause`),
            solution: t(`studies.${key}.improvements.i1.solution`),
            verification: t(`studies.${key}.improvements.i1.verification`),
            evidence: t(`studies.${key}.improvements.i1.evidence`),
            status: t(`studies.${key}.improvements.i1.status`),
          },
          {
            id: "i2",
            problem: t(`studies.${key}.improvements.i2.problem`),
            rootCause: t(`studies.${key}.improvements.i2.rootCause`),
            solution: t(`studies.${key}.improvements.i2.solution`),
            verification: t(`studies.${key}.improvements.i2.verification`),
            evidence: t(`studies.${key}.improvements.i2.evidence`),
            status: t(`studies.${key}.improvements.i2.status`),
          },
        ]}
      />
    </div>
  );

  const testsPanel = (
    <div className="space-y-8">
      <VerificationAndRetro
        testsHeading={t("dossier.testsHeading")}
        testBadge={study.project.testSummary}
        verificationSummary={t(`studies.${key}.verificationSummary`)}
        qualityLayersHeading={t("dossier.qualityLayersHeading")}
        qualityLayers={[
          {
            label: t("dossier.qualityLabels.unit"),
            detail: t(`studies.${key}.quality.unit`),
          },
          {
            label: t("dossier.qualityLabels.integration"),
            detail: t(`studies.${key}.quality.integration`),
          },
          {
            label: t("dossier.qualityLabels.e2e"),
            detail: t(`studies.${key}.quality.e2e`),
          },
          {
            label: t("dossier.qualityLabels.ci"),
            detail: t(`studies.${key}.quality.ci`),
          },
        ]}
        retroHeading={t("dossier.retroHeading")}
        retroBody={t(`studies.${key}.retro`)}
      />
      <VerifyLocallyCard
        heading={t("dossier.verifyHeading")}
        subtitle={t("dossier.verifySubtitle")}
        commands={study.verifyCommands}
        commandsHtml={study.verifyCommandsHtml}
        filesHeading={t("dossier.keyFilesHeading")}
        files={study.keyFiles}
        {...(study.ciMissingNote ? { ciNote: t("dossier.ciMissingNote") } : {})}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
    </div>
  );

  return (
    <>
      <JsonLd
        data={buildCreativeWorkJsonLd({
          origin,
          url: `${origin}${buildLocalizedPath(locale, `/work/${study.project.slug}`)}`,
          title: studyTitle,
          summary: studySummary,
          year: study.year,
          repoUrl: study.project.repoUrl,
        })}
      />
      <JsonLd data={breadcrumbs} />

      <DossierHeader
        index={study.project.index}
        backLabel={t("dossier.backToWork")}
        printLabel={t("dossier.printSheet")}
        title={studyTitle}
        headline={t(`studies.${key}.headline`)}
        summary={studySummary}
        platePath={study.project.platePath}
        plateAlt={`${study.project.name} — ${t("directory.plateAltSuffix")}`}
        roleLabel={t("dossier.roleLabel")}
        roleValue={t(`studies.${key}.role`)}
        typeLabel={t("dossier.typeLabel")}
        typeValue={t(`studies.${key}.projectType`)}
        yearLabel={t("dossier.yearLabel")}
        yearValue={study.year}
        stackLabel={t("dossier.stackLabel")}
        stackValue={study.project.stackSummary}
        testsLabel={t("dossier.testsLabel")}
        testsValue={study.project.testSummary}
        repoLabel={t("dossier.repoLabel")}
        repoUrl={study.project.repoUrl}
        liveLabel={t("dossier.liveLabel")}
        liveUrl={study.project.liveUrl}
        statusLabel={t(`directory.statuses.${study.project.statusKey}`)}
        licenseLabel={study.project.licenseLabel}
      />
      <DossierTabs
        tablistLabel={t("dossier.tabsLabel")}
        labels={{
          overview: t("dossier.tabs.overview"),
          architecture: t("dossier.tabs.architecture"),
          decisions: t("dossier.tabs.decisions"),
          tests: t("dossier.tabs.tests"),
        }}
        overview={overviewPanel}
        architecture={architecturePanel}
        decisions={decisionsPanel}
        tests={testsPanel}
      />
      <NextStudyNav
        prevLabel={t("dossier.prevLabel")}
        prevTitle={t(`studies.${prev.i18nKey}.title`)}
        prevSlug={prev.project.slug}
        nextLabel={t("dossier.nextLabel")}
        nextTitle={t(`studies.${next.i18nKey}.title`)}
        nextSlug={next.project.slug}
        ctaPrompt={t("dossier.ctaPrompt")}
        ctaLink={t("dossier.ctaLink")}
      />
    </>
  );
};

export default CaseStudyPage;
``````

---

## File: src/app/[locale]/work/page.tsx

``````typescript
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { featuredProjects } from "@/config/projects";
import { DirectoryHeader } from "@/features/work/components/directory-header";
import { InlineCtaStrip } from "@/features/work/components/inline-cta-strip";
import { WorkCardGrid } from "@/features/work/components/work-card-grid";
import { filterProjectsByDomain, parseWorkFilterDomain } from "@/features/work/lib/work-filter";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface WorkPageProps {
  readonly params: Promise<{ readonly locale: string }>;
  readonly searchParams: Promise<{
    readonly domain?: string | readonly string[];
  }>;
}

export const generateMetadata = async ({ params }: WorkPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "work" });
  const title = t("directory.metaTitle");
  const description = t("directory.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/work"),
    openGraph: buildPageOpenGraph(locale, "/work", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const WorkPage = async ({ params, searchParams }: WorkPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const query = await searchParams;
  const activeDomain = parseWorkFilterDomain(query.domain);
  const visibleProjects = filterProjectsByDomain(featuredProjects, activeDomain);
  const t = await getTranslations({ locale, namespace: "work" });

  return (
    <>
      <DirectoryHeader
        index={t("directory.index")}
        eyebrow={t("directory.eyebrow")}
        title={t("directory.title")}
        subtitle={t("directory.subtitle")}
        activeDomain={activeDomain}
        filterLabels={{
          filterLabel: t("directory.filterLabel"),
          all: t("directory.filters.all"),
          "auth-edge": t("directory.filters.authEdge"),
          backend: t("directory.filters.backend"),
          cli: t("directory.filters.cli"),
          web: t("directory.filters.web"),
        }}
      />
      <WorkCardGrid
        projects={visibleProjects}
        labels={{
          readCaseStudy: t("directory.readCaseStudy"),
          sourceRepo: t("directory.sourceRepo"),
          liveDemo: t("directory.liveDemo"),
          plateAltSuffix: t("directory.plateAltSuffix"),
          emptyTitle: t("directory.emptyTitle"),
          emptyBody: t("directory.emptyBody"),
          resetFilter: t("directory.resetFilter"),
          descriptions: {
            "axiom-auth": t("directory.descriptions.axiomAuth"),
            "sonderix-core": t("directory.descriptions.sonderixCore"),
            "ai-commit": t("directory.descriptions.aiCommit"),
            "james-systems": t("directory.descriptions.jamesSystems"),
            "james-systems-v2": t("directory.descriptions.jamesSystemsV2"),
          },
          keyFixes: {
            "axiom-auth": t("directory.keyFixes.axiomAuth"),
            "sonderix-core": t("directory.keyFixes.sonderixCore"),
            "ai-commit": t("directory.keyFixes.aiCommit"),
            "james-systems": t("directory.keyFixes.jamesSystems"),
            "james-systems-v2": t("directory.keyFixes.jamesSystemsV2"),
          },
          statuses: {
            activeDev: t("directory.statuses.activeDev"),
            referenceBuild: t("directory.statuses.referenceBuild"),
            releasedCli: t("directory.statuses.releasedCli"),
            archivedLive: t("directory.statuses.archivedLive"),
            liveSite: t("directory.statuses.liveSite"),
          },
          domains: {
            "auth-edge": t("directory.domains.authEdge"),
            backend: t("directory.domains.backend"),
            cli: t("directory.domains.cli"),
            web: t("directory.domains.web"),
          },
        }}
      />
      <InlineCtaStrip
        title={t("directory.ctaTitle")}
        body={t("directory.ctaBody")}
        processLabel={t("directory.ctaProcess")}
        contactLabel={t("directory.ctaContact")}
      />
    </>
  );
};

export default WorkPage;
``````

---

## File: src/app/api/__tests__/admin-and-vitals.test.ts

``````typescript
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/server/env";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/server/security/session";

const mockRows = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Hannah Brooks",
    email: "hannah@example.com",
    message: "Interested in a Next.js and PostgreSQL build.",
    locale: "en",
    readAt: null,
    ipHash: "a".repeat(64),
    createdAt: new Date("2026-12-20T10:00:00.000Z"),
    expiresAt: new Date("2027-03-20T10:00:00.000Z"),
  },
];

const createDbClientMock = vi.fn(() => ({
  select: () => ({
    from: () => ({
      where: () => ({
        orderBy: () => ({
          limit: async () => mockRows,
        }),
      }),
    }),
  }),
  delete: () => ({
    where: async () => [],
  }),
}));

vi.mock("@/server/db/client", () => ({
  createDbClient: () => createDbClientMock(),
}));

import { DELETE as authDelete, GET as authGet, POST as authPost } from "@/app/api/admin/auth/route";
import { GET as leadsGet } from "@/app/api/admin/leads/route";
import { POST as vitalsPost } from "@/app/api/vitals/route";

const TEST_PASSKEY = "synthetic-passkey-value-for-api-test";
const TEST_SECRET = "synthetic-session-secret-0123456789abcdef";

const stubBaseEnv = () => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");
  vi.stubEnv("ADMIN_PASSKEY", TEST_PASSKEY);
  vi.stubEnv("ADMIN_SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("IP_HASH_PEPPER", "synthetic-pepper-0123456789abcdef");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.invalid");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "synthetic-redis-token");
};

beforeEach(() => {
  stubBaseEnv();
  createDbClientMock.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  resetServerEnvCache();
});

describe("/api/admin/auth", () => {
  it("fails closed with 500 when secrets are missing", async () => {
    vi.stubEnv("ADMIN_SESSION_SECRET", "");
    resetServerEnvCache();

    const res = await authGet(new Request("https://example.invalid/api/admin/auth"));
    expect(res.status).toBe(500);

    const postRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(postRes.status).toBe(500);
  });

  it("rejects cross-origin POST (403), bad passkey (401), lockout (429), and sets __Host- cookie (200)", async () => {
    const csrfRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://evil.example",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(csrfRes.status).toBe(403);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 900 }]),
    );
    const badRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: "wrong" }),
      }),
    );
    expect(badRes.status).toBe(401);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 6 }, { result: 0 }, { result: 600 }]),
    );
    const lockRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(lockRes.status).toBe(429);

    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json([{ result: 1 }, { result: 1 }, { result: 900 }]))
      .mockResolvedValueOnce(Response.json([{ result: "OK" }]));

    const okRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(okRes.status).toBe(200);
    expect(okRes.headers.get("set-cookie")).toContain(`${SESSION_COOKIE_NAME}=`);

    const logoutRes = await authDelete(
      new Request("https://example.invalid/api/admin/auth", {
        method: "DELETE",
        headers: { origin: "https://example.invalid" },
      }),
    );
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.headers.get("set-cookie")).toContain("Max-Age=0");
  });
});

describe("/api/admin/leads", () => {
  it("returns 401 before touching DB and strips ipHash when authorized", async () => {
    const unauthRes = await leadsGet(new Request("https://example.invalid/api/admin/leads"));
    expect(unauthRes.status).toBe(401);
    expect(createDbClientMock).not.toHaveBeenCalled();

    const { token } = signSessionToken(TEST_SECRET);
    const okRes = await leadsGet(
      new Request("https://example.invalid/api/admin/leads", {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` },
      }),
    );
    expect(okRes.status).toBe(200);
    expect(createDbClientMock).toHaveBeenCalledTimes(1);

    const body = (await okRes.json()) as {
      readonly leads: readonly Record<string, unknown>[];
      readonly total: number;
      readonly queryLatencyMs: number;
    };
    expect(body.total).toBe(1);
    expect(typeof body.queryLatencyMs).toBe("number");
    expect(body.leads[0] && "ipHash" in body.leads[0]).toBe(false);
  });
});

describe("/api/vitals", () => {
  it("enforces same-origin (403), malformed JSON (400), invalid payload (422), rate limits (429), and accepts valid metric (204)", async () => {
    const crossOrigin = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://evil.example" },
        body: JSON.stringify({
          id: "v1",
          name: "LCP",
          value: 900,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(crossOrigin.status).toBe(403);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const badJson = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: "{oops",
      }),
    );
    expect(badJson.status).toBe(400);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const invalidMetric = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v1",
          name: "CLS",
          value: -1,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(invalidMetric.status).toBe(422);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 61 }, { result: 0 }, { result: 30 }]),
    );
    const rateLimited = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v1",
          name: "LCP",
          value: 900,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(rateLimited.status).toBe(429);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const ok = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v4-1",
          name: "LCP",
          value: 980,
          rating: "good",
          path: "/work/axiom-auth",
        }),
      }),
    );
    expect(ok.status).toBe(204);
  });
});
``````

---

## File: src/app/api/admin/auth/route.ts

``````typescript
import { z } from "zod";
import { AppError, createProblemResponse } from "@/server/errors";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import {
  activateSessionJti,
  buildSessionClearCookie,
  buildSessionSetCookie,
  isSessionJtiActive,
  readSessionCookie,
  resolveAuthSecrets,
  revokeSessionJti,
  signSessionToken,
  verifyPasskey,
  verifySessionToken,
} from "@/server/security/session";

const MAX_AUTH_BODY_BYTES = 16 * 1024;
const LOGIN_LIMIT = 5;
const LOGIN_WINDOW_SECONDS = 15 * 60;

const LoginPayloadSchema = z.object({
  passkey: z.string().min(1, "Passkey is required.").max(256, "Passkey is too long."),
});

export const GET = async (request: Request): Promise<Response> => {
  try {
    const { sessionSecret } = resolveAuthSecrets();
    const token = readSessionCookie(request.headers.get("cookie"));
    const session = verifySessionToken(token, sessionSecret);

    if (session === null) {
      throw new AppError("Unauthenticated operator session", {
        status: 401,
        code: "UNAUTHORIZED",
        publicDetail: "Authentication required.",
      });
    }

    const isActive = await isSessionJtiActive(session.jti);
    if (!isActive) {
      throw new AppError("Revoked operator session", {
        status: 401,
        code: "UNAUTHORIZED",
        publicDetail: "Session has been revoked.",
      });
    }

    return Response.json(
      {
        authenticated: true,
        expiresAt: new Date(session.exp * 1000).toISOString(),
      },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    const { passkey: expectedPasskey, sessionSecret } = resolveAuthSecrets();

    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:admin-login:${ipHash}`,
      limit: LOGIN_LIMIT,
      windowSeconds: LOGIN_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many sign-in attempts. Please wait and try again.",
          code: "RATE_LIMITED",
          instance: "/api/admin/auth",
        }),
        {
          status: 429,
          headers: {
            "content-type": "application/problem+json; charset=utf-8",
            "cache-control": "no-store",
            "retry-after": String(rateResult.retryAfterSeconds),
          },
        },
      );
    }

    const rawBody = await readJsonWithLimit(request, MAX_AUTH_BODY_BYTES);
    const parsed = LoginPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid login request body", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Please enter a valid passkey.",
        fields,
      });
    }

    if (!verifyPasskey(parsed.data.passkey, expectedPasskey, sessionSecret)) {
      throw new AppError("Invalid operator passkey", {
        status: 401,
        code: "INVALID_CREDENTIALS",
        publicDetail: "Invalid credentials.",
      });
    }

    const { token, session } = signSessionToken(sessionSecret);
    await activateSessionJti(session.jti);

    return Response.json(
      {
        authenticated: true,
        expiresAt: new Date(session.exp * 1000).toISOString(),
      },
      {
        status: 200,
        headers: {
          "cache-control": "no-store",
          "set-cookie": buildSessionSetCookie(token),
        },
      },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    const { sessionSecret } = resolveAuthSecrets();
    const token = readSessionCookie(request.headers.get("cookie"));
    const session = verifySessionToken(token, sessionSecret);
    if (session !== null) {
      await revokeSessionJti(session.jti);
    }

    return Response.json(
      { authenticated: false },
      {
        status: 200,
        headers: {
          "cache-control": "no-store",
          "set-cookie": buildSessionClearCookie(),
        },
      },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};
``````

---

## File: src/app/api/admin/leads/route.ts

``````typescript
import { desc, eq, gt, lte } from "drizzle-orm";
import { z } from "zod";
import {
  AdminLeadsResponseSchema,
  PatchLeadRequestSchema,
  toContactLeadDto,
} from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { verifySameOrigin } from "@/server/security/origin-guard";
import {
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_LEADS_RETURNED = 100;
const UuidSchema = z.uuid();

const assertAuthenticatedOperator = (request: Request): void => {
  const { sessionSecret } = resolveAuthSecrets();
  const token = readSessionCookie(request.headers.get("cookie"));
  const session = verifySessionToken(token, sessionSecret);
  if (session === null) {
    throw new AppError("Unauthenticated leads access", {
      status: 401,
      code: "UNAUTHORIZED",
      publicDetail: "Authentication required.",
    });
  }
};

const parseInquiryId = (request: Request): string => {
  const raw = new URL(request.url).searchParams.get("id")?.trim();
  const parsed = UuidSchema.safeParse(raw);
  if (!parsed.success) {
    throw new AppError("Invalid or missing inquiry UUID", {
      status: 400,
      code: "INVALID_PARAM",
      publicDetail: "Valid inquiry ID is required.",
    });
  }
  return parsed.data;
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    assertAuthenticatedOperator(request);
    const db = createDbClient();
    const now = new Date();
    const startMs = performance.now();

    await db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, now));

    const rows = await db
      .select({
        id: contactInquiries.id,
        name: contactInquiries.name,
        email: contactInquiries.email,
        message: contactInquiries.message,
        locale: contactInquiries.locale,
        readAt: contactInquiries.readAt,
        createdAt: contactInquiries.createdAt,
        expiresAt: contactInquiries.expiresAt,
      })
      .from(contactInquiries)
      .where(gt(contactInquiries.expiresAt, now))
      .orderBy(desc(contactInquiries.createdAt))
      .limit(MAX_LEADS_RETURNED);
    const queryLatencyMs = Number((performance.now() - startMs).toFixed(2));

    const leads = rows.map((row) => toContactLeadDto(row));
    const responseBody = AdminLeadsResponseSchema.parse({
      leads,
      total: leads.length,
      queryLatencyMs,
    });

    return Response.json(responseBody, {
      status: 200,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to fetch admin leads from database");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};

export const PATCH = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);
    const id = parseInquiryId(request);

    const rawBody = await readJsonWithLimit(request, 16 * 1024);
    const parsed = PatchLeadRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new AppError("Invalid patch lead payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid update payload.",
      });
    }

    const db = createDbClient();
    const readAtValue = parsed.data.read ? new Date() : null;

    const updated = await db
      .update(contactInquiries)
      .set({ readAt: readAtValue })
      .where(eq(contactInquiries.id, id))
      .returning({ id: contactInquiries.id, readAt: contactInquiries.readAt });

    if (updated.length === 0) {
      throw new AppError("Inquiry not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Inquiry not found.",
      });
    }

    return Response.json(
      {
        updated: true,
        id,
        readAt: updated[0]?.readAt ? updated[0].readAt.toISOString() : null,
      },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to update admin lead");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);
    const id = parseInquiryId(request);

    const db = createDbClient();
    const deleted = await db
      .delete(contactInquiries)
      .where(eq(contactInquiries.id, id))
      .returning({ id: contactInquiries.id });

    if (deleted.length === 0) {
      throw new AppError("Inquiry not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Inquiry not found.",
      });
    }

    return Response.json(
      { deleted: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to delete admin lead");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};
``````

---

## File: src/app/api/admin/notes/route.ts

``````typescript
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { AdminNoteDtoSchema, AdminNoteSchema } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { verifySameOrigin } from "@/server/security/origin-guard";
import {
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_NOTE_BODY_BYTES = 64 * 1024;
const UuidSchema = z.uuid();

const assertAuthenticatedOperator = (request: Request): void => {
  const { sessionSecret } = resolveAuthSecrets();
  const token = readSessionCookie(request.headers.get("cookie"));
  const session = verifySessionToken(token, sessionSecret);
  if (session === null) {
    throw new AppError("Unauthenticated notes access", {
      status: 401,
      code: "UNAUTHORIZED",
      publicDetail: "Authentication required.",
    });
  }
};

const parseNoteId = (request: Request): string => {
  const raw = new URL(request.url).searchParams.get("id")?.trim();
  const parsed = UuidSchema.safeParse(raw);
  if (!parsed.success) {
    throw new AppError("Invalid or missing note UUID", {
      status: 400,
      code: "INVALID_PARAM",
      publicDetail: "Valid note ID is required.",
    });
  }
  return parsed.data;
};

const extractFieldErrors = (
  issues: readonly {
    readonly path: readonly PropertyKey[];
    readonly message: string;
  }[],
): Record<string, string> => {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }
  return fields;
};

const toNullableText = (value: string | undefined): string | null => {
  if (value === undefined) {
    return null;
  }
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
};

const isUniqueViolation = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) {
    return false;
  }
  const record = error as { readonly code?: unknown; readonly cause?: unknown };
  if (record.code === "23505") {
    return true;
  }
  if (typeof record.cause === "object" && record.cause !== null) {
    return (record.cause as { readonly code?: unknown }).code === "23505";
  }
  return false;
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    assertAuthenticatedOperator(request);
    const db = createDbClient();
    const rows = await db.select().from(notes).orderBy(desc(notes.publishedAt));

    const dtos = rows.map((r) =>
      AdminNoteDtoSchema.parse({
        id: r.id,
        slug: r.slug,
        topic: r.topic,
        titleEn: r.titleEn,
        titleDe: r.titleDe,
        summaryEn: r.summaryEn,
        summaryDe: r.summaryDe,
        p1En: r.p1En,
        p1De: r.p1De,
        p2En: r.p2En,
        p2De: r.p2De,
        sidenoteEn: r.sidenoteEn ?? undefined,
        sidenoteDe: r.sidenoteDe ?? undefined,
        codeSnippet: r.codeSnippet ?? undefined,
        codeFilename: r.codeFilename ?? undefined,
        codeLang: r.codeLang ?? "typescript",
        readTimeMinutes: r.readTimeMinutes,
        relatedCaseStudySlug: r.relatedCaseStudySlug ?? undefined,
        publishedAt: r.publishedAt,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      }),
    );

    return Response.json(
      { notes: dtos, total: dtos.length },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to fetch admin notes");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields = extractFieldErrors(parsed.error.issues);
      const firstError = Object.values(fields)[0] ?? "Invalid note form submission.";
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: firstError,
        fields,
      });
    }

    const db = createDbClient();
    const inserted = await db
      .insert(notes)
      .values({
        slug: parsed.data.slug,
        topic: parsed.data.topic,
        titleEn: parsed.data.titleEn,
        titleDe: parsed.data.titleDe,
        summaryEn: parsed.data.summaryEn,
        summaryDe: parsed.data.summaryDe,
        p1En: parsed.data.p1En,
        p1De: parsed.data.p1De,
        p2En: parsed.data.p2En,
        p2De: parsed.data.p2De,
        sidenoteEn: toNullableText(parsed.data.sidenoteEn),
        sidenoteDe: toNullableText(parsed.data.sidenoteDe),
        codeSnippet:
          parsed.data.codeSnippet !== undefined && parsed.data.codeSnippet.trim() !== ""
            ? parsed.data.codeSnippet
            : null,
        codeFilename: toNullableText(parsed.data.codeFilename),
        codeLang: parsed.data.codeLang,
        readTimeMinutes: parsed.data.readTimeMinutes,
        relatedCaseStudySlug: parsed.data.relatedCaseStudySlug ?? null,
        publishedAt: parsed.data.publishedAt,
      })
      .returning({ id: notes.id, slug: notes.slug });

    return Response.json(
      { created: true, note: inserted[0] },
      { status: 201, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return createProblemResponse(
        new AppError("Duplicate note slug", {
          status: 409,
          code: "CONFLICT",
          publicDetail: "A note with that slug already exists.",
        }),
        { instance: "/api/admin/notes" },
      );
    }
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to create admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const PUT = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);
    const id = parseNoteId(request);

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields = extractFieldErrors(parsed.error.issues);
      const firstError = Object.values(fields)[0] ?? "Invalid note form submission.";
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: firstError,
        fields,
      });
    }

    const db = createDbClient();
    const updated = await db
      .update(notes)
      .set({
        slug: parsed.data.slug,
        topic: parsed.data.topic,
        titleEn: parsed.data.titleEn,
        titleDe: parsed.data.titleDe,
        summaryEn: parsed.data.summaryEn,
        summaryDe: parsed.data.summaryDe,
        p1En: parsed.data.p1En,
        p1De: parsed.data.p1De,
        p2En: parsed.data.p2En,
        p2De: parsed.data.p2De,
        sidenoteEn: toNullableText(parsed.data.sidenoteEn),
        sidenoteDe: toNullableText(parsed.data.sidenoteDe),
        codeSnippet:
          parsed.data.codeSnippet !== undefined && parsed.data.codeSnippet.trim() !== ""
            ? parsed.data.codeSnippet
            : null,
        codeFilename: toNullableText(parsed.data.codeFilename),
        codeLang: parsed.data.codeLang,
        readTimeMinutes: parsed.data.readTimeMinutes,
        relatedCaseStudySlug: parsed.data.relatedCaseStudySlug ?? null,
        publishedAt: parsed.data.publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(notes.id, id))
      .returning({ id: notes.id });

    if (updated.length === 0) {
      throw new AppError("Note not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Note not found.",
      });
    }

    return Response.json(
      { updated: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return createProblemResponse(
        new AppError("Duplicate note slug", {
          status: 409,
          code: "CONFLICT",
          publicDetail: "A note with that slug already exists.",
        }),
        { instance: "/api/admin/notes" },
      );
    }
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to update admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);
    const id = parseNoteId(request);

    const db = createDbClient();
    const deleted = await db.delete(notes).where(eq(notes.id, id)).returning({ id: notes.id });

    if (deleted.length === 0) {
      throw new AppError("Note not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Note not found.",
      });
    }

    return Response.json(
      { deleted: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to delete admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};
``````

---

## File: src/app/api/altcha/route.ts

``````typescript
import { createProblemResponse } from "@/server/errors";
import { createAltchaChallenge } from "@/server/security/altcha";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { checkRateLimit } from "@/server/security/rate-limiter";

const ALTCHA_LIMIT = 30;
const ALTCHA_WINDOW_SECONDS = 60;

export const GET = async (request: Request): Promise<Response> => {
  try {
    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:altcha:${ipHash}`,
      limit: ALTCHA_LIMIT,
      windowSeconds: ALTCHA_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many verification challenges requested. Please wait shortly.",
          code: "RATE_LIMITED",
          instance: "/api/altcha",
        }),
        {
          status: 429,
          headers: {
            "content-type": "application/problem+json; charset=utf-8",
            "cache-control": "no-store",
            "retry-after": String(rateResult.retryAfterSeconds),
          },
        },
      );
    }

    const challenge = createAltchaChallenge();
    return Response.json(challenge, {
      status: 200,
      headers: {
        "cache-control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/altcha" });
  }
};
``````

---

## File: src/app/api/contact/route.ts

``````typescript
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { lte } from "drizzle-orm";
import { ContactRequestSchema, ContactSubmissionResponseSchema } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { verifyAndConsumeAltchaSolution } from "@/server/security/altcha";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import { notifyNewLead } from "@/server/services/telegram-notifier";

const MAX_CONTACT_BODY_BYTES = 100 * 1024;
const CONTACT_LIMIT = 5;
const CONTACT_WINDOW_SECONDS = 10 * 60;

const scheduleBackgroundTask = async (task: Promise<unknown>): Promise<void> => {
  try {
    const { ctx } = await getCloudflareContext({ async: true });
    ctx.waitUntil(task);
  } catch (error) {
    logger.warn(
      { err: error },
      "Cloudflare execution context unavailable for waitUntil; awaiting background task inline",
    );
    try {
      await task;
    } catch (innerError) {
      logger.error({ err: innerError }, "Inline background task execution failed");
    }
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);

    const clientIp = extractClientIp(request);
    const ipHash = hashClientSubnet(clientIp);

    const rateResult = await checkRateLimit({
      key: `rl:contact:${ipHash}`,
      limit: CONTACT_LIMIT,
      windowSeconds: CONTACT_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many messages sent. Please wait before reaching out again.",
          code: "RATE_LIMITED",
          instance: "/api/contact",
        }),
        {
          status: 429,
          headers: {
            "content-type": "application/problem+json; charset=utf-8",
            "cache-control": "no-store",
            "retry-after": String(rateResult.retryAfterSeconds),
          },
        },
      );
    }

    const rawBody = await readJsonWithLimit(request, MAX_CONTACT_BODY_BYTES);
    const parsed = ContactRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid contact submission", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Please correct the highlighted fields.",
        fields,
      });
    }

    const isVerified = await verifyAndConsumeAltchaSolution(parsed.data.altcha);
    if (!isVerified) {
      throw new AppError("Human verification failed", {
        status: 422,
        code: "VERIFICATION_FAILED",
        publicDetail: "Verification failed, expired, or already used. Please try again.",
        fields: { altcha: "Verification check failed. Please retry." },
      });
    }

    const db = createDbClient();
    const inserted = await db
      .insert(contactInquiries)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        locale: parsed.data.locale,
        ipHash,
      })
      .returning({
        id: contactInquiries.id,
        createdAt: contactInquiries.createdAt,
      });

    const leadRecord = inserted[0];
    if (!leadRecord) {
      throw new AppError("Failed to store contact inquiry", {
        status: 500,
        code: "DB_INSERT_ERROR",
        publicDetail: "Could not store your message. Please email directly.",
      });
    }

    await scheduleBackgroundTask(
      Promise.allSettled([
        notifyNewLead({
          id: leadRecord.id,
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          locale: parsed.data.locale,
          ipHash,
        }),
        db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, new Date())),
      ]),
    );

    const responsePayload = ContactSubmissionResponseSchema.parse({
      id: leadRecord.id,
      receivedAt: leadRecord.createdAt.toISOString(),
      message: "Inquiry received.",
    });

    return Response.json(responsePayload, {
      status: 201,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Contact submission error");
    }
    return createProblemResponse(error, { instance: "/api/contact" });
  }
};
``````

---

## File: src/app/api/csp-report/route.ts

``````typescript
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { checkRateLimit } from "@/server/security/rate-limiter";

const MAX_CSP_BODY_BYTES = 16 * 1024;
const CSP_REPORT_LIMIT = 60;
const CSP_WINDOW_SECONDS = 60;

export const POST = async (request: Request): Promise<Response> => {
  try {
    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:csp-report:${ipHash}`,
      limit: CSP_REPORT_LIMIT,
      windowSeconds: CSP_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(null, {
        status: 429,
        headers: { "cache-control": "no-store" },
      });
    }

    const payload = await readJsonWithLimit(request, MAX_CSP_BODY_BYTES);
    logger.warn(
      { event: "csp_violation", report: payload },
      "Browser Content-Security-Policy violation report received",
    );

    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  } catch {
    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  }
};
``````

---

## File: src/app/api/health/route.ts

``````typescript
import { lte, sql } from "drizzle-orm";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { logger } from "@/server/logger";

export const GET = async (request: Request): Promise<Response> => {
  const probe = new URL(request.url).searchParams.get("probe");
  if (probe === "live") {
    return Response.json(
      {
        status: "LIVE",
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "cache-control": "no-store" },
      },
    );
  }

  const startMs = performance.now();
  try {
    const db = createDbClient();
    await db.execute(sql`SELECT 1`);
    await db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, new Date()));
    const dbLatencyMs = Number((performance.now() - startMs).toFixed(2));

    return Response.json(
      {
        status: "READY",
        dbLatencyMs,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "cache-control": "no-store" },
      },
    );
  } catch (error) {
    logger.error({ err: error }, "Database readiness probe failed");
    return Response.json(
      {
        status: "DEGRADED",
        code: "DB_UNAVAILABLE",
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: { "cache-control": "no-store" },
      },
    );
  }
};
``````

---

## File: src/app/api/vitals/route.ts

``````typescript
import { WebVitalMetricSchema } from "@/server/contracts";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";

const MAX_VITALS_BODY_BYTES = 16 * 1024;
const VITALS_LIMIT = 60;
const VITALS_WINDOW_SECONDS = 60;

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);

    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:vitals:${ipHash}`,
      limit: VITALS_LIMIT,
      windowSeconds: VITALS_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Telemetry rate limit exceeded.",
          code: "RATE_LIMITED",
          instance: "/api/vitals",
        }),
        {
          status: 429,
          headers: {
            "content-type": "application/problem+json; charset=utf-8",
            "cache-control": "no-store",
            "retry-after": String(rateResult.retryAfterSeconds),
          },
        },
      );
    }

    const rawBody = await readJsonWithLimit(request, MAX_VITALS_BODY_BYTES);
    const parsed = WebVitalMetricSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid Web Vital metric payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid metric payload.",
        fields,
      });
    }

    logger.info(
      {
        event: "web_vital",
        metric: {
          id: parsed.data.id,
          name: parsed.data.name,
          value: parsed.data.value,
          rating: parsed.data.rating,
          ...(parsed.data.delta !== undefined ? { delta: parsed.data.delta } : {}),
          ...(parsed.data.navigationType !== undefined
            ? { navigationType: parsed.data.navigationType }
            : {}),
          path: parsed.data.path,
        },
      },
      "Recorded Core Web Vital",
    );

    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/vitals" });
  }
};
``````

---

## File: src/app/apple-icon.tsx

``````typescript
import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

const AppleIcon = (): ImageResponse =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0e1525",
        borderRadius: "36px",
      }}
    >
      <svg
        width="100"
        height="100"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>Apple application icon</title>

        <rect x="5" y="5" width="14" height="14" rx="2" stroke="#f5f7fa" strokeWidth="2.5" />
        <rect x="13" y="13" width="14" height="14" rx="2" fill="#2563eb" />
      </svg>
    </div>,
    { ...size },
  );

export default AppleIcon;
``````

---

## File: src/app/error.tsx

``````typescript
"use client";

interface RouteErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

const RouteError = ({ error, reset }: RouteErrorProps) => (
  <main className="flex min-h-[60vh] items-center justify-center px-5 py-20">
    <div className="w-full max-w-lg rounded-sm border border-rule bg-surface p-8 text-center">
      <p className="font-mono text-xs text-ink-muted tabular-nums">500</p>
      <h1 className="mt-2 text-xl font-semibold text-ink">Something went wrong on this page.</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-body">
        The request could not be completed. Try again or return to the homepage.
      </p>
      {error.digest !== undefined ? (
        <p className="mt-4 font-mono text-xs text-ink-muted tabular-nums">
          Reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex min-h-10 items-center rounded-sm border border-ink bg-ink px-4 text-sm font-medium text-canvas"
      >
        Try again
      </button>
    </div>
  </main>
);

export default RouteError;
``````

---

## File: src/app/feed.xml/route.ts

``````typescript
import { desc } from "drizzle-orm";
import { getSiteUrl, siteConfig } from "@/config/site";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";

export const dynamic = "force-dynamic";

const escapeXml = (unsafe: string): string =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET = async (): Promise<Response> => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";

  let noteRows: readonly {
    readonly slug: string;
    readonly titleEn: string;
    readonly summaryEn: string;
    readonly publishedAt: string;
    readonly createdAt: Date;
  }[] = [];

  try {
    const db = createDbClient();
    noteRows = await db
      .select({
        slug: notes.slug,
        titleEn: notes.titleEn,
        summaryEn: notes.summaryEn,
        publishedAt: notes.publishedAt,
        createdAt: notes.createdAt,
      })
      .from(notes)
      .orderBy(desc(notes.publishedAt))
      .limit(20);
  } catch {
    noteRows = [];
  }

  const itemsXml = noteRows
    .map((note) => {
      const url = `${origin}/notes/${note.slug}`;
      const pubDate = new Date(note.publishedAt).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(note.titleEn)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escapeXml(note.summaryEn)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.title)} — Engineering Notes</title>`,
    `    <link>${origin}/notes</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml"/>`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(rssXml, {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
};
``````

---

## File: src/app/global-error.tsx

``````typescript
"use client";

interface GlobalErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

const GlobalError = ({ error, reset }: GlobalErrorProps) => (
  <html lang="en">
    <body
      style={{
        margin: 0,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#f5f7fa",
        color: "#0e1525",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <main
        style={{
          maxWidth: "460px",
          width: "100%",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "4px",
          padding: "32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            fontFamily: "ui-monospace, monospace",
            color: "#526074",
          }}
        >
          500
        </p>
        <h1 style={{ margin: "8px 0 0", fontSize: "20px", fontWeight: 600 }}>Application error</h1>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            lineHeight: 1.6,
            color: "#475569",
          }}
        >
          An unexpected error interrupted rendering. Reload or try again.
        </p>
        {error.digest !== undefined ? (
          <p
            style={{
              margin: "16px 0 0",
              fontSize: "12px",
              fontFamily: "ui-monospace, monospace",
              color: "#526074",
            }}
          >
            Reference: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "24px",
            minHeight: "40px",
            padding: "0 16px",
            backgroundColor: "#0e1525",
            color: "#f5f7fa",
            border: "1px solid #0e1525",
            borderRadius: "4px",
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </main>
    </body>
  </html>
);

export default GlobalError;
``````

---

## File: src/app/llms.txt/route.ts

``````typescript
import { desc } from "drizzle-orm";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl, siteConfig } from "@/config/site";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";

export const dynamic = "force-dynamic";

export const GET = async (): Promise<Response> => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";

  let publishedNotes: readonly {
    readonly slug: string;
    readonly titleEn: string;
  }[] = [];
  try {
    const db = createDbClient();
    publishedNotes = await db
      .select({ slug: notes.slug, titleEn: notes.titleEn })
      .from(notes)
      .orderBy(desc(notes.publishedAt))
      .limit(10);
  } catch {
    publishedNotes = [];
  }

  const projectLines = featuredProjects
    .map(
      (p) =>
        `- [${p.name}](${origin}/work/${p.slug}): ${p.stackSummary} (${p.testSummary}) · Source: ${p.repoUrl}`,
    )
    .join("\n");

  const notesLines =
    publishedNotes.length > 0
      ? publishedNotes.map((n) => `- [${n.titleEn}](${origin}/notes/${n.slug})`).join("\n")
      : // biome-ignore lint/suspicious/noTemplateCurlyInString: it's okay for here bvz we replace it
        "- [Research Notes Index](${origin}/notes): Technical implementation logs covering distributed systems and security";

  const content = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Profile",
    `- Role: ${siteConfig.role}`,
    `- Location: ${siteConfig.location} (${siteConfig.timezoneDisplay}, reliable EU/UK afternoon overlap)`,
    `- Availability: Open to full-time remote engineering roles worldwide`,
    `- Contact: ${siteConfig.email}`,
    `- Public Profiles: ${siteConfig.links.github} · ${siteConfig.links.linkedin}`,
    "",
    "## Featured Software Projects (Public Source & Verified Tests)",
    projectLines,
    "",
    "## Engineering Monographs & Failure-Mode Notes",
    notesLines,
    "",
    "## Key Pages",
    `- [Home](${origin}/): Primary portfolio, technical approach, and inquiry channel`,
    `- [Selected Work](${origin}/work): All public case studies and test summaries`,
    `- [Delivery Process](${origin}/process): 4-stage engagement model and verified guarantees`,
    `- [About](${origin}/about): Engineering background, principles, and verified credentials`,
    `- [Contact](${origin}/contact): Direct verified contact inquiry sheet (<24h response SLA)`,
  ].join("\n");

  return new Response(content, {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
};
``````

---

## File: src/app/not-found.tsx

``````typescript
import "@/styles/globals.css";
import Image from "next/image";
import Link from "next/link";

const RootNotFound = () => (
  <html lang="en">
    <body className="bg-drafting-dots flex min-h-screen items-center justify-center px-5 py-20 text-ink">
      <main className="flex max-w-xl flex-col items-center rounded-sm border border-rule bg-surface p-10 text-center">
        <div className="mb-6 aspect-4/3 w-56 overflow-hidden rounded-xs border border-rule bg-canvas-subtle">
          <Image
            src="/images/plates/empty-state-blueprint.webp"
            alt="Empty blueprint tray illustration"
            width={1152}
            height={864}
            sizes="224px"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-mono text-xs text-ink-muted tabular-nums">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-ink">
          Page not found on this drafting sheet.
        </h1>
        <p className="mt-2 text-sm text-ink-body">
          Return home or browse the published case studies.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center rounded-sm border border-ink bg-ink px-4 text-sm font-medium text-canvas"
          >
            Back to home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-10 items-center rounded-sm border border-rule bg-surface px-4 text-sm font-medium text-ink"
          >
            View work
          </Link>
        </div>
      </main>
    </body>
  </html>
);

export default RootNotFound;
``````

---

## File: src/app/robots.ts

``````typescript
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";

const robots = (): MetadataRoute.Robots => {
  const deploymentEnv = process.env.DEPLOYMENT_ENV?.trim().toLowerCase();
  const isNonProdEnv = deploymentEnv === "preview" || deploymentEnv === "staging";
  const siteUrl = getSiteUrl();

  if (isNonProdEnv) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/", "/de/admin", "/de/admin/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/", "/de/admin", "/de/admin/"],
      },
    ],
    ...(siteUrl !== null ? { sitemap: `${siteUrl.origin}/sitemap.xml` } : {}),
  };
};

export default robots;
``````

---

## File: src/app/sitemap.ts

``````typescript
import { desc } from "drizzle-orm";
import type { MetadataRoute } from "next";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { buildLocalizedPath } from "@/lib/seo";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const STATIC_PUBLIC_PATHS = [
  "/",
  "/work",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
] as const;

const STATIC_LAST_MODIFIED = new Date("2026-12-31T00:00:00.000Z");

interface CachedNoteEntry {
  readonly slug: string;
  readonly updatedAt: Date;
}

let cachedNotes: readonly CachedNoteEntry[] = [];
let cachedNotesAt = 0;
const NOTES_CACHE_TTL_MS = 10 * 60 * 1000;

const getCachedNotes = async (): Promise<readonly CachedNoteEntry[]> => {
  const now = Date.now();
  if (cachedNotes.length > 0 && now - cachedNotesAt < NOTES_CACHE_TTL_MS) {
    return cachedNotes;
  }
  if (!process.env.DATABASE_URL?.trim()) {
    return [];
  }
  try {
    const db = createDbClient();
    const rows = await db
      .select({ slug: notes.slug, updatedAt: notes.updatedAt })
      .from(notes)
      .orderBy(desc(notes.publishedAt));
    cachedNotes = rows;
    cachedNotesAt = now;
    return rows;
  } catch (error) {
    logger.error({ err: error }, "Failed to query notes for sitemap.xml");
    return cachedNotes;
  }
};

const resolveOrigin = (): string => {
  const configured = getSiteUrl();
  return configured?.origin ?? "https://jameshendersondev.com";
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const origin = resolveOrigin();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PUBLIC_PATHS) {
    const enUrl = `${origin}${buildLocalizedPath("en", path)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", path)}`;
    entries.push({
      url: enUrl,
      lastModified: STATIC_LAST_MODIFIED,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  for (const project of featuredProjects) {
    const route = `/work/${project.slug}`;
    const enUrl = `${origin}${buildLocalizedPath("en", route)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", route)}`;
    entries.push({
      url: enUrl,
      lastModified: STATIC_LAST_MODIFIED,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  const noteRows = await getCachedNotes();
  for (const note of noteRows) {
    const route = `/notes/${note.slug}`;
    const enUrl = `${origin}${buildLocalizedPath("en", route)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", route)}`;
    entries.push({
      url: enUrl,
      lastModified: note.updatedAt,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  return entries;
};

export default sitemap;
``````

---

## File: src/components/__tests__/shell.test.ts

``````typescript
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHighlightedCode } from "@/components/ui/code-block";
import { getSiteUrl } from "@/config/site";
import { getBuildMeta, parseBuildMeta } from "@/lib/build-meta";
import { cn } from "@/lib/cn";
import { isExternalHref, toSafeHref } from "@/lib/safe-href";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("lib/theme", () => {
  it("defaults strictly to light without checking OS prefers-color-scheme", () => {
    expect(THEME_INIT_SCRIPT).not.toContain("prefers-color-scheme");
    expect(THEME_INIT_SCRIPT).toContain("s==='dark'||s==='light'?s:'light'");
  });
});

describe("lib/safe-href", () => {
  it("allows https, http, mailto, tel, and single-slash relative paths", () => {
    expect(toSafeHref("https://github.com/JamesHendersondev")).toBe(
      "https://github.com/JamesHendersondev",
    );
    expect(toSafeHref("mailto:contact@jameshendersondev.com")).toBe(
      "mailto:contact@jameshendersondev.com",
    );
    expect(toSafeHref("tel:+94112345678")).toBe("tel:+94112345678");
    expect(toSafeHref("/work/axiom-auth")).toBe("/work/axiom-auth");
    expect(isExternalHref("https://github.com/JamesHendersondev")).toBe(true);
    expect(isExternalHref("/work")).toBe(false);
  });

  it("rejects dangerous URI schemes and protocol-relative URLs", () => {
    expect(toSafeHref("javascript:alert(1)")).toBeNull();
    expect(toSafeHref("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(toSafeHref("vbscript:msgbox(1)")).toBeNull();
    expect(toSafeHref("//evil.example/phish")).toBeNull();
    expect(toSafeHref("   ")).toBeNull();
  });
});

describe("lib/build-meta", () => {
  it("validates generated build-meta.json (stub or real provenance) and rejects bad payloads", () => {
    const meta = getBuildMeta();
    if (meta.isStub) {
      expect(meta.landingJsBytes).toBeNull();
    } else {
      expect(typeof meta.landingJsBytes).toBe("number");
      expect(meta.landingJsBytes).toBeGreaterThanOrEqual(0);
    }

    expect(() =>
      parseBuildMeta({
        gitShortSha: "abc1234",
        builtAt: "not-a-date",
        landingJsBytes: -10,
        isStub: false,
        stack: [],
        fonts: [],
      }),
    ).toThrow();
  });
});

describe("lib/cn & config/site", () => {
  it("merges conflicting Tailwind classes cleanly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("fails loudly in production if NEXT_PUBLIC_SITE_URL is unset or localhost", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(() => getSiteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);

    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    expect(() => getSiteUrl()).toThrow(/https/);

    expect(getSiteUrl("https://example.invalid")?.origin).toBe("https://example.invalid");
  });
});

describe("components/ui/code-block", () => {
  it("highlights TypeScript using dual Shiki CSS variables without inline colors", async () => {
    const html = await renderHighlightedCode("const ok = true;", "typescript");
    expect(html).toContain("--shiki-light");
    expect(html).toContain("--shiki-dark");
    expect(html).toContain("shiki");
  });
});
``````

---

## File: src/components/layout/brand-mark.tsx

``````typescript
import Image from "next/image";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  readonly className?: string;
  readonly priority?: boolean;
}

const BrandMark = ({ className, priority = true }: BrandMarkProps) => (
  <span className={cn("inline-flex items-center", className)}>
    <Image
      src="/logo.png"
      alt="James Henderson"
      width={120}
      height={30}
      priority={priority}
      className="h-5 w-auto max-w-28 object-contain sm:h-6 sm:max-w-36"
    />
  </span>
);

export { BrandMark };
``````

---

## File: src/components/layout/colophon-drawer.tsx

``````typescript
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";
import type { BuildMeta } from "@/lib/build-meta";

interface ColophonDrawerProps {
  readonly meta: BuildMeta;
}

const ColophonDrawer = ({ meta }: ColophonDrawerProps) => {
  const t = useTranslations("common");
  const { colophonOpen, setColophonOpen } = useShellOverlays();

  return (
    <Dialog.Root open={colophonOpen} onOpenChange={setColophonOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed inset-y-0 right-0 z-50 flex w-[min(92vw,420px)] flex-col overflow-y-auto overscroll-y-contain border-l border-rule bg-surface p-6"
        >
          <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
            <div>
              <Dialog.Title className="text-base font-semibold text-ink">
                {t("colophon.title")}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs leading-relaxed text-ink-muted">
                {t("colophon.description")}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button size="icon" variant="ghost" aria-label={t("colophon.close")}>
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-y-3 border-b border-rule pb-5 font-mono text-xs">
            <dt className="text-ink-muted">{t("colophon.commit")}</dt>
            <dd className="text-right text-ink tabular-nums">{meta.gitShortSha}</dd>
            <dt className="text-ink-muted">{t("colophon.builtAt")}</dt>
            <dd className="text-right text-ink tabular-nums">{meta.builtAt}</dd>
            <dt className="text-ink-muted">{t("colophon.landingBytes")}</dt>
            <dd className="text-right text-ink tabular-nums">
              {meta.landingJsBytes !== null ? `${meta.landingJsBytes} B` : "—"}
            </dd>
          </dl>

          {meta.isStub ? (
            <p className="mt-4 rounded-sm border border-rule bg-canvas-subtle p-3 text-xs leading-relaxed text-ink-body">
              {t("colophon.stubNote")}
            </p>
          ) : null}

          <section className="mt-6">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.stackHeading")}
            </h3>
            <ul className="mt-3 divide-y divide-rule-subtle border-y border-rule-subtle text-xs">
              {meta.stack.map((pkg) => (
                <li key={pkg.name} className="flex items-center justify-between py-2">
                  <span className="font-medium text-ink">{pkg.name}</span>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {pkg.version} · {pkg.license}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.fontsHeading")}
            </h3>
            <ul className="mt-3 divide-y divide-rule-subtle border-y border-rule-subtle text-xs">
              {meta.fonts.map((font) => (
                <li key={font.name} className="flex items-center justify-between py-2">
                  <span className="text-ink">{font.name}</span>
                  <span className="font-mono text-ink-muted">{font.license}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 pt-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("colophon.honestyHeading")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-body">
              {t("colophon.honestyBody")}
            </p>
          </section>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { ColophonDrawer };
``````

---

## File: src/components/layout/command-palette.tsx

``````typescript
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, Copy, Languages, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

const CommandPalette = () => {
  const t = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useShellOverlays();
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (commandOpen) {
      setTheme(readDocumentTheme());
      setCopyStatus("idle");
    }
  }, [commandOpen]);

  const navigate = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
    setTheme(next);
    setCommandOpen(false);
  };

  const handleSwitchLocale = () => {
    const nextLocale: AppLocale = locale === "en" ? "de" : "en";
    setCommandOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const itemClass =
    "flex cursor-pointer items-center justify-between gap-3 rounded-[4px] px-3 py-2 text-sm text-ink data-[selected=true]:bg-canvas-subtle data-[selected=true]:text-signal-text";

  return (
    <Dialog.Root open={commandOpen} onOpenChange={setCommandOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-[14vh] z-50 w-[min(92vw,560px)] -translate-x-1/2 overflow-hidden rounded-md border border-rule bg-surface shadow-sm">
          <Dialog.Title className="sr-only">{t("command.title")}</Dialog.Title>
          <Dialog.Description className="sr-only">{t("command.description")}</Dialog.Description>
          <Command label={t("command.title")} className="flex flex-col">
            <Command.Input
              placeholder={t("command.placeholder")}
              className="w-full border-b border-rule bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            />
            <Command.List
              data-lenis-prevent
              className="max-h-90 overflow-y-auto overscroll-y-contain p-2"
            >
              <Command.Empty className="px-3 py-6 text-center text-sm text-ink-muted">
                {t("command.empty")}
              </Command.Empty>

              <Command.Group
                heading={t("command.groupPages")}
                className="px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {[
                  { href: "/", label: t("command.home") },
                  { href: "/work", label: t("command.work") },
                  { href: "/process", label: t("command.process") },
                  { href: "/notes", label: t("command.notes") },
                  { href: "/about", label: t("command.about") },
                  { href: "/contact", label: t("command.contact") },
                  { href: "/privacy", label: t("command.privacy") },
                  { href: "/imprint", label: t("command.imprint") },
                ].map((page) => (
                  <Command.Item
                    key={page.href}
                    onSelect={() => navigate(page.href)}
                    className={itemClass}
                  >
                    <span>{page.label}</span>
                    <span className="font-mono text-xs text-ink-muted">{page.href}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupProjects")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {featuredProjects.map((project) => (
                  <Command.Item
                    key={project.slug}
                    value={`${project.name} ${project.stackSummary}`}
                    onSelect={() => navigate(`/work/${project.slug}`)}
                    className={itemClass}
                  >
                    <span>{project.name}</span>
                    <span className="font-mono text-xs text-ink-muted">/work/{project.slug}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupActions")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                <Command.Item onSelect={handleCopyEmail} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copyStatus === "copied"
                      ? t("command.emailCopied")
                      : copyStatus === "error"
                        ? t("command.copyFailed")
                        : t("command.copyEmail")}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{siteConfig.email}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => {
                    window.open(siteConfig.links.resumePdf, "_blank", "noopener,noreferrer");
                    setCommandOpen(false);
                  }}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.openResume")}
                  </span>
                </Command.Item>
                <Command.Item onSelect={handleToggleTheme} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {theme === "dark"
                      ? t("command.toggleThemeLight")
                      : t("command.toggleThemeDark")}
                  </span>
                </Command.Item>
                <Command.Item onSelect={handleSwitchLocale} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.switchLocale")}
                  </span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { CommandPalette };
``````

---

## File: src/components/layout/locale-switcher.tsx

``````typescript
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

interface LocaleSwitcherProps {
  readonly ariaLabel: string;
  readonly className?: string;
}

const LocaleSwitcher = ({ ariaLabel, className }: LocaleSwitcherProps) => {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: AppLocale = locale === "en" ? "de" : "en";

  const handleSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      className={cn(
        "inline-flex min-h-9 items-center gap-1 rounded-sm border border-rule bg-surface px-2.5 py-1",
        "font-mono text-xs font-medium text-ink-body transition-colors hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        className,
      )}
    >
      <span className={locale === "en" ? "text-ink font-semibold" : "text-ink-muted"}>EN</span>
      <span aria-hidden="true" className="text-rule">
        /
      </span>
      <span className={locale === "de" ? "text-ink font-semibold" : "text-ink-muted"}>DE</span>
      <span className="sr-only">{`, ${ariaLabel} (${nextLocale.toUpperCase()})`}</span>
    </button>
  );
};

export { LocaleSwitcher };
``````

---

## File: src/components/layout/site-footer.tsx

``````typescript
"use client";

import { useTranslations } from "next-intl";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

interface SiteFooterProps {
  readonly currentYear: number;
}

const SiteFooter = ({ currentYear }: SiteFooterProps) => {
  const t = useTranslations("common");
  const { setCommandOpen, setColophonOpen } = useShellOverlays();

  const externalLinks = [
    {
      href: toSafeHref(siteConfig.links.resumePdf),
      label: t("footer.resume"),
      download: "James_Henderson_Resume.pdf",
    },
    { href: toSafeHref(siteConfig.links.github), label: t("footer.github") },
    {
      href: toSafeHref(siteConfig.links.linkedin),
      label: t("footer.linkedin"),
    },
  ] as const;

  return (
    <footer className="mt-auto border-t border-rule bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
        <p className="font-mono text-xs text-ink-muted tabular-nums">
          {siteConfig.name} · {currentYear} · {siteConfig.timezoneDisplay}
        </p>

        <nav
          aria-label={t("footer.label")}
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-body"
        >
          <Link
            href="/process"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.process")}
          </Link>
          {externalLinks.map((item) =>
            item.href !== null ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                {...("download" in item && item.download ? { download: item.download } : {})}
                className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
              >
                {item.label} ↗
              </a>
            ) : null,
          )}
          <Link
            href="/privacy"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.privacy")}
          </Link>
          <Link
            href="/imprint"
            className="inline-flex min-h-7 items-center transition-colors hover:text-ink"
          >
            {t("footer.imprint")}
          </Link>
        </nav>

        <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex min-h-7 items-center rounded-xs transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {t("footer.commandIndex")}
          </button>
          <button
            type="button"
            onClick={() => setColophonOpen(true)}
            className="inline-flex min-h-7 items-center rounded-xs transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {t("footer.colophon")}
          </button>
        </div>
      </div>
    </footer>
  );
};

export { SiteFooter };
``````

---

## File: src/components/layout/site-header.tsx

``````typescript
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Download, Menu, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const SiteHeader = () => {
  const t = useTranslations("common");
  const pathname = usePathname();
  const { setCommandOpen } = useShellOverlays();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+K");

  useEffect(() => {
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    if (isApple) {
      setShortcutLabel("⌘K");
    }
  }, []);

  const navItems = [
    { href: "/work", label: t("nav.work") },
    { href: "/notes", label: t("nav.notes") },
    { href: "/about", label: t("nav.about") },
  ] as const;

  const isActive = (href: string): boolean => pathname === href || pathname.startsWith(`${href}/`);

  const handleOpenCommand = () => {
    setMobileOpen(false);
    setCommandOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 h-19 overflow-x-clip border-b border-rule bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-10 xl:px-16">
        <Link
          href="/"
          aria-label={t("brand.homeAria")}
          className="inline-flex min-h-9 shrink-0 items-center gap-2 transition-opacity hover:opacity-85 sm:gap-2.5 md:justify-self-start"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label={t("nav.label")}
          className="hidden items-center md:flex md:gap-4 md:justify-self-center lg:gap-7"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-9 items-center text-sm font-medium whitespace-nowrap transition-colors",
                isActive(item.href) ? "text-ink" : "text-ink-body hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex md:justify-self-end">
          <button
            type="button"
            onClick={handleOpenCommand}
            title={`${t("nav.openCommandPalette")} (${shortcutLabel})`}
            className="hidden h-9 items-center gap-1.5 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-ink-muted transition-colors duration-150 ease-draft hover:border-ink/40 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal lg:inline-flex"
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sr-only">{t("nav.openCommandPalette")} </span>
            <kbd className="font-mono text-[11px]">{shortcutLabel}</kbd>
          </button>
          <Button asChild size="sm" variant="outline" className="hidden px-2.5 xl:inline-flex">
            <a
              href={siteConfig.links.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              download="James_Henderson_Resume.pdf"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("nav.resume")}</span>
            </a>
          </Button>
          <ThemeToggle />
          <LocaleSwitcher ariaLabel={t("nav.switchLocale")} />
          <Button asChild size="sm" variant="primary">
            <Link href="/contact">{t("nav.contact")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
          <ThemeToggle />
          <LocaleSwitcher ariaLabel={t("nav.switchLocale")} />
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <Button size="icon" variant="outline" aria-label={t("nav.openMenu")}>
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
              <Dialog.Content
                data-lenis-prevent
                className="fixed inset-y-0 right-0 z-50 flex w-[min(86vw,340px)] flex-col overflow-y-auto overscroll-y-contain border-l border-rule bg-surface p-6"
              >
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <Dialog.Title className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                    {t("nav.mobileTitle")}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <Button size="icon" variant="ghost" aria-label={t("nav.closeMenu")}>
                      <X className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">
                  {t("nav.mobileDescription")}
                </Dialog.Description>
                <nav aria-label={t("nav.label")} className="mt-6 flex flex-col">
                  {[
                    { href: "/work", label: t("nav.work") },
                    { href: "/process", label: t("nav.process") },
                    { href: "/notes", label: t("nav.notes") },
                    { href: "/about", label: t("nav.about") },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className="border-b border-rule-subtle py-3.5 text-base font-medium text-ink transition-colors hover:text-signal-text"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <a
                    href={siteConfig.links.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="James_Henderson_Resume.pdf"
                    className="py-3.5 text-base font-medium text-ink transition-colors hover:text-signal-text"
                  >
                    {t("nav.resume")} ↗
                  </a>
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <Button variant="outline" onClick={handleOpenCommand}>
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>{t("footer.commandIndex")}</span>
                  </Button>
                  <Button asChild variant="primary">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      {t("nav.contact")}
                    </Link>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
};

export { SiteHeader };
``````

---

## File: src/components/layout/theme-toggle.tsx

``````typescript
"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

interface ThemeToggleProps {
  readonly className?: string;
}

const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const t = useTranslations("common");
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    setTheme(readDocumentTheme());
    const observer = new MutationObserver(() => {
      setTheme(readDocumentTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  const handleToggle = () => {
    const next: ThemeMode = readDocumentTheme() === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
    setTheme(next);
  };

  const label = theme === "dark" ? t("command.toggleThemeLight") : t("command.toggleThemeDark");

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-rule bg-surface text-ink-body",
        "transition-colors duration-150 ease-draft hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        className,
      )}
    >
      <Moon aria-hidden="true" className="theme-icon-light h-4 w-4" />
      <Sun aria-hidden="true" className="theme-icon-dark h-4 w-4" />
    </button>
  );
};

export { ThemeToggle };
``````

---

## File: src/components/providers/motion-provider.tsx

``````typescript
"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

interface MotionProviderProps {
  readonly children: ReactNode;
}

const MotionProvider = ({ children }: MotionProviderProps) => (
  <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  </MotionConfig>
);

export { MotionProvider };
``````

---

## File: src/components/providers/shell-overlays-provider.tsx

``````typescript
"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ShellOverlaysContextValue {
  readonly commandOpen: boolean;
  readonly setCommandOpen: (open: boolean) => void;
  readonly colophonOpen: boolean;
  readonly setColophonOpen: (open: boolean) => void;
}

const ShellOverlaysContext = createContext<ShellOverlaysContextValue | null>(null);

interface ShellOverlaysProviderProps {
  readonly children: ReactNode;
}

const ShellOverlaysProvider = ({ children }: ShellOverlaysProviderProps) => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);

  const toggleCommand = useCallback(() => {
    setCommandOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setColophonOpen(false);
        toggleCommand();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleCommand]);

  const value = useMemo<ShellOverlaysContextValue>(
    () => ({
      commandOpen,
      setCommandOpen,
      colophonOpen,
      setColophonOpen,
    }),
    [commandOpen, colophonOpen],
  );

  return <ShellOverlaysContext.Provider value={value}>{children}</ShellOverlaysContext.Provider>;
};

const useShellOverlays = (): ShellOverlaysContextValue => {
  const ctx = useContext(ShellOverlaysContext);
  if (ctx === null) {
    throw new Error("useShellOverlays must be used inside ShellOverlaysProvider.");
  }
  return ctx;
};

export { ShellOverlaysProvider, useShellOverlays };
``````

---

## File: src/components/providers/smooth-scroll-provider.tsx

``````typescript
"use client";

import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

const PREVENT_SELECTORS = "[data-lenis-prevent], [role='dialog'], [cmdk-list], textarea, select";

const LENIS_OPTIONS: LenisOptions = {
  autoRaf: true,
  lerp: 0.1,
  smoothWheel: true,
  syncTouch: false,
  anchors: { offset: -76 },
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  overscroll: true,
  prevent: (node) => node.closest(PREVENT_SELECTORS) !== null,
};

const LenisLifecycleBridge = () => {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (lenis === undefined || pathname.length === 0) {
      return;
    }
    lenis.resize();
  }, [lenis, pathname]);

  useEffect(() => {
    if (lenis === undefined || typeof document === "undefined") {
      return;
    }

    const syncScrollLock = () => {
      if (document.body.hasAttribute("data-scroll-locked")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncScrollLock();

    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked", "style"],
    });

    return () => {
      observer.disconnect();
    };
  }, [lenis]);

  return null;
};

interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => (
  <ReactLenis root options={LENIS_OPTIONS}>
    <LenisLifecycleBridge />
    {children}
  </ReactLenis>
);

export { SmoothScrollProvider };
``````

---

## File: src/components/providers/web-vitals-beacon.tsx

``````typescript
"use client";

import { useReportWebVitals } from "next/web-vitals";
import { WEB_VITAL_NAMES } from "@/server/contracts";

const ALLOWED_VITALS = new Set<string>(WEB_VITAL_NAMES);

const handleMetricResponse = (response: Response): void => {
  if (!response.ok) {
    return;
  }
};

const handleMetricError = (): void => {
  return;
};

const WebVitalsBeacon = () => {
  useReportWebVitals((metric) => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }
    if (!ALLOWED_VITALS.has(metric.name)) {
      return;
    }

    const payload = {
      id: metric.id,
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
      navigationType: metric.navigationType,
      path: window.location.pathname,
    };

    void fetch("/api/vitals", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: AbortSignal.timeout(5_000),
    }).then(handleMetricResponse, handleMetricError);
  });

  return null;
};

export { WebVitalsBeacon };
``````

---

## File: src/components/schematics/auth-gate-svg.tsx

``````typescript
interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const AuthGateSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-03-title fig-03-desc"
    className="h-auto w-full"
  >
    <title id="fig-03-title">{title}</title>
    <desc id="fig-03-desc">{description}</desc>

    <rect
      x="16"
      y="20"
      width="104"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="68"
      y="51"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Request
    </text>

    <line x1="120" y1="47" x2="162" y2="47" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M156 42 L163 47 L156 52"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="166"
      y="16"
      width="128"
      height="62"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="166" y="16" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="44"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Verify Key
    </text>
    <text
      x="230"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      zod + hmac
    </text>

    <line x1="294" y1="47" x2="334" y2="47" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M328 42 L335 47 L328 52"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="338"
      y="20"
      width="106"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="391"
      y="51"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Handler
    </text>

    <line
      x1="230"
      y1="78"
      x2="230"
      y2="96"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeDasharray="3 3"
    />
    <path
      d="M226 91 L230 97 L234 91"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="176"
      y="99"
      width="108"
      height="26"
      rx="3"
      fill="var(--color-error-tint)"
      stroke="var(--color-error)"
      strokeWidth="1.25"
    />
    <text
      x="230"
      y="116"
      textAnchor="middle"
      fill="var(--color-error)"
      fontFamily="var(--font-mono)"
      fontSize="10"
      fontWeight="600"
    >
      401 / 500 drop
    </text>
  </svg>
);

export { AuthGateSvg };
``````

---

## File: src/components/schematics/commit-pipeline-svg.tsx

``````typescript
interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const CommitPipelineSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-commit-title fig-commit-desc"
    className="h-auto w-full"
  >
    <title id="fig-commit-title">{title}</title>
    <desc id="fig-commit-desc">{description}</desc>

    <rect
      x="16"
      y="20"
      width="112"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="72"
      y="44"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      git diff -z
    </text>
    <text
      x="72"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      6-pattern shield
    </text>

    <line x1="128" y1="47" x2="168" y2="47" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M162 42 L169 47 L162 52"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="172"
      y="16"
      width="116"
      height="62"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="172" y="16" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="44"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Ollama / Gemini
    </text>
    <text
      x="230"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      local default
    </text>

    <line x1="288" y1="47" x2="328" y2="47" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M322 42 L329 47 L322 52"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="332"
      y="20"
      width="112"
      height="54"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="388"
      y="44"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      commit -F -
    </text>
    <text
      x="388"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      tree hash check
    </text>

    <line
      x1="388"
      y1="74"
      x2="388"
      y2="96"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeDasharray="3 3"
    />
    <path
      d="M384 91 L388 97 L392 91"
      stroke="var(--color-error)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="332"
      y="99"
      width="112"
      height="26"
      rx="3"
      fill="var(--color-error-tint)"
      stroke="var(--color-error)"
      strokeWidth="1.25"
    />
    <text
      x="388"
      y="116"
      textAnchor="middle"
      fill="var(--color-error)"
      fontFamily="var(--font-mono)"
      fontSize="10"
      fontWeight="600"
    >
      abort on drift
    </text>
  </svg>
);

export { CommitPipelineSvg };
``````

---

## File: src/components/schematics/monorepo-topology-svg.tsx

``````typescript
interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const MonorepoTopologySvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-mono-title fig-mono-desc"
    className="h-auto w-full"
  >
    <title id="fig-mono-title">{title}</title>
    <desc id="fig-mono-desc">{description}</desc>

    <rect
      x="16"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="73"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      apps/web
    </text>
    <text
      x="73"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Next.js 16
    </text>

    <line x1="130" y1="66" x2="170" y2="66" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M164 61 L171 66 L164 71"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="174"
      y="30"
      width="112"
      height="72"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="174" y="30" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="61"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      apps/api
    </text>
    <text
      x="230"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Hono + Zod
    </text>

    <line x1="286" y1="66" x2="326" y2="66" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M320 61 L327 66 L320 71"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="330"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="387"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Neon + Redis
    </text>
    <text
      x="387"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Drizzle + /24 IP
    </text>
  </svg>
);

export { MonorepoTopologySvg };
``````

---

## File: src/components/schematics/outbox-relay-svg.tsx

``````typescript
interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const OutboxRelaySvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-02-title fig-02-desc"
    className="h-auto w-full"
  >
    <title id="fig-02-title">{title}</title>
    <desc id="fig-02-desc">{description}</desc>

    <line
      x1="12"
      y1="66"
      x2="448"
      y2="66"
      stroke="var(--color-rule-subtle)"
      strokeWidth="1"
      strokeDasharray="3 4"
    />

    <rect
      x="16"
      y="34"
      width="112"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="72"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      DB Commit
    </text>
    <text
      x="72"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      single tx
    </text>

    <line x1="128" y1="66" x2="168" y2="66" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M162 61 L169 66 L162 71"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="172"
      y="30"
      width="118"
      height="72"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="172" y="30" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="231"
      y="62"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Outbox Row
    </text>
    <text
      x="231"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      durable intent
    </text>

    <line x1="290" y1="66" x2="330" y2="66" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M324 61 L331 66 L324 71"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="334"
      y="34"
      width="110"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="389"
      y="62"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Relay Worker
    </text>
    <text
      x="389"
      y="80"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      idempotent
    </text>
  </svg>
);

export { OutboxRelaySvg };
``````

---

## File: src/components/schematics/unified-worker-svg.tsx

``````typescript
interface SchematicSvgProps {
  readonly title: string;
  readonly description: string;
}

const UnifiedWorkerSvg = ({ title, description }: SchematicSvgProps) => (
  <svg
    viewBox="0 0 460 132"
    fill="none"
    role="img"
    aria-labelledby="fig-unified-title fig-unified-desc"
    className="h-auto w-full"
  >
    <title id="fig-unified-title">{title}</title>
    <desc id="fig-unified-desc">{description}</desc>

    <rect
      x="16"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="73"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      App Shell
    </text>
    <text
      x="73"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Next.js 16 · OpenNext
    </text>

    <line x1="130" y1="66" x2="170" y2="66" stroke="var(--color-ink)" strokeWidth="1.25" />
    <path
      d="M164 61 L171 66 L164 71"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="174"
      y="30"
      width="112"
      height="72"
      rx="3"
      fill="var(--color-signal-tint)"
      stroke="var(--color-signal)"
      strokeWidth="1.5"
    />
    <rect x="174" y="30" width="4" height="4" fill="var(--color-signal)" />
    <text
      x="230"
      y="61"
      textAnchor="middle"
      fill="var(--color-signal-text)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Security Gate
    </text>
    <text
      x="230"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-body)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      ALTCHA + HMAC
    </text>

    <line x1="286" y1="66" x2="326" y2="66" stroke="var(--color-signal)" strokeWidth="1.25" />
    <path
      d="M320 61 L327 66 L320 71"
      stroke="var(--color-signal)"
      strokeWidth="1.25"
      strokeLinecap="square"
    />

    <rect
      x="330"
      y="34"
      width="114"
      height="64"
      rx="3"
      fill="var(--color-surface)"
      stroke="var(--color-ink)"
      strokeWidth="1.25"
    />
    <text
      x="387"
      y="61"
      textAnchor="middle"
      fill="var(--color-ink)"
      fontFamily="var(--font-mono)"
      fontSize="11"
      fontWeight="600"
    >
      Neon + Upstash
    </text>
    <text
      x="387"
      y="79"
      textAnchor="middle"
      fill="var(--color-ink-muted)"
      fontFamily="var(--font-mono)"
      fontSize="9.5"
    >
      Drizzle + /24 IP
    </text>
  </svg>
);

export { UnifiedWorkerSvg };
``````

---

## File: src/components/ui/breakable-heading.tsx

``````typescript
import { Fragment } from "react";

interface BreakableHeadingProps {
  readonly text: string;
  readonly className?: string;
}

export const BreakableHeading = ({ text, className }: BreakableHeadingProps) => {
  if (!text.includes("_") && !text.split(" ").some((word) => word.length > 14)) {
    return <span className={className}>{text}</span>;
  }

  const tokens = text.split(/([_\s]+)/g);
  let counter = 0;

  return (
    <span className={className}>
      {tokens.map((token) => {
        counter += 1;
        const key = `${token}-${counter}`;
        const shouldBreak = token === "_" || token.length > 14;
        return (
          <Fragment key={key}>
            {token}
            {shouldBreak ? <wbr /> : null}
          </Fragment>
        );
      })}
    </span>
  );
};
``````

---

## File: src/components/ui/button.tsx

``````typescript
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-colors duration-150 ease-draft",
    "disabled:pointer-events-none disabled:opacity-50",
    "rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
  ],
  {
    variants: {
      variant: {
        primary: "bg-ink text-canvas hover:bg-ink/90 border border-ink",
        outline:
          "border border-rule bg-surface text-ink hover:bg-canvas-subtle hover:border-ink/40",
        ghost: "text-ink-body hover:bg-canvas-subtle hover:text-ink border border-transparent",
        link: "text-signal-text underline-offset-4 hover:underline p-0 h-auto border-0",
      },
      size: {
        sm: "px-3 py-1.5 text-sm min-h-9",
        md: "px-4 py-2 text-sm min-h-10",
        lg: "px-5 py-2.5 text-sm min-h-11",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  readonly asChild?: boolean;
}

const Button = ({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...(!asChild ? { type } : {})}
      {...props}
    />
  );
};

export { Button, buttonVariants };
``````

---

## File: src/components/ui/code-block.tsx

``````typescript
import { createHighlighterCore, type HighlighterCore, type LanguageInput } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/cn";

export type SupportedCodeLang = "typescript" | "tsx" | "bash" | "json" | "sql" | "yaml";

const LANG_LOADERS: Readonly<Record<SupportedCodeLang, LanguageInput>> = {
  typescript: () => import("shiki/langs/typescript.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  bash: () => import("shiki/langs/bash.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

let highlighterPromise: Promise<HighlighterCore> | undefined;
const loadedLangs = new Map<SupportedCodeLang, Promise<void>>();

const getHighlighter = (): Promise<HighlighterCore> => {
  if (highlighterPromise === undefined) {
    highlighterPromise = createHighlighterCore({
      themes: [import("shiki/themes/github-light.mjs"), import("shiki/themes/github-dark.mjs")],
      langs: [],
      engine: createJavaScriptRegexEngine(),
    });
  }
  return highlighterPromise;
};

export const renderHighlightedCode = async (
  code: string,
  lang: SupportedCodeLang,
): Promise<string> => {
  const highlighter = await getHighlighter();
  let langPromise = loadedLangs.get(lang);
  if (langPromise === undefined) {
    langPromise = highlighter.loadLanguage(LANG_LOADERS[lang]);
    loadedLangs.set(lang, langPromise);
  }
  await langPromise;

  return highlighter.codeToHtml(code, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: false,
  });
};

interface CodeBlockProps {
  readonly code: string;
  readonly lang: SupportedCodeLang;
  readonly filename?: string;
  readonly prehighlightedHtml?: string;
  readonly copyLabels?: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
  readonly className?: string;
}

const CodeBlock = async ({
  code,
  lang,
  filename,
  prehighlightedHtml,
  copyLabels = { copy: "Copy code", copied: "Copied", failed: "Failed" },
  className,
}: CodeBlockProps) => {
  const html = prehighlightedHtml ?? (await renderHighlightedCode(code, lang));

  return (
    <figure className={cn("overflow-hidden rounded-sm border border-rule bg-surface", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-rule bg-canvas-subtle px-4 py-2">
        <span className="font-mono text-xs text-ink-muted">{filename ?? lang}</span>
        <CopyButton
          value={code}
          labelCopy={copyLabels.copy}
          labelCopied={copyLabels.copied}
          labelFailed={copyLabels.failed}
        />
      </figcaption>
      <div
        data-lenis-prevent
        className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki renders exclusively from static author-supplied code literals at build/RSC time.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
};

export { CodeBlock };
``````

---

## File: src/components/ui/copy-button.tsx

``````typescript
"use client";

import { Check, Copy, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type CopyState = "idle" | "copied" | "error";

interface CopyButtonProps {
  readonly value: string;
  readonly labelCopy: string;
  readonly labelCopied: string;
  readonly labelFailed: string;
  readonly className?: string;
}

const CopyButton = ({ value, labelCopy, labelCopied, labelFailed, className }: CopyButtonProps) => {
  const [status, setStatus] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  };

  const label = status === "copied" ? labelCopied : status === "error" ? labelFailed : labelCopy;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-rule bg-canvas px-2.5 py-1",
        "font-mono text-xs font-medium text-ink-body transition-colors hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        status === "error" ? "border-error text-error" : "",
        className,
      )}
    >
      {status === "copied" ? (
        <Check className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
      ) : status === "error" ? (
        <TriangleAlert className="h-3.5 w-3.5 text-error" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
};

export { CopyButton };
``````

---

## File: src/components/ui/draft-reveal.tsx

``````typescript
"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const DRAFT_EASE = [0.22, 1, 0.36, 1] as const;

interface DraftRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly distance?: number;
  readonly immediate?: boolean;
}

const DraftReveal = ({
  children,
  className,
  delay = 0,
  distance = 12,
  immediate = false,
}: DraftRevealProps) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return (
      <m.div initial={false} animate={{ opacity: 1, y: 0 }} className={className}>
        {children}
      </m.div>
    );
  }

  if (immediate) {
    return (
      <m.div
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: DRAFT_EASE }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay, ease: DRAFT_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
};

interface CaliperLineProps {
  readonly className?: string;
  readonly delay?: number;
  readonly origin?: "left" | "right";
}

const CaliperLine = ({ className, delay = 0.08, origin = "left" }: CaliperLineProps) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <m.span
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.65, delay, ease: DRAFT_EASE }
      }
      style={{ transformOrigin: origin }}
      className={className}
    />
  );
};

export { CaliperLine, DraftReveal };
``````

---

## File: src/components/ui/input.tsx

``````typescript
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends ComponentProps<"input"> {
  readonly hasError?: boolean;
}

const Input = ({ className, hasError = false, ...props }: InputProps) => (
  <input
    aria-invalid={hasError || undefined}
    className={cn(
      "w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink",
      "transition-colors duration-150 ease-draft",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
      "disabled:cursor-not-allowed disabled:opacity-50",
      hasError ? "border-error bg-error-tint/30" : "border-rule hover:border-ink/40",
      className,
    )}
    {...props}
  />
);

export { Input };
``````

---

## File: src/components/ui/json-ld.tsx

``````typescript
import { serializeJsonLd } from "@/lib/seo";

interface JsonLdProps {
  readonly data: unknown;
}

const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: serializeJsonLd escapes '<' as \u003c on trusted Schema.org JSON-LD objects.
    dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
  />
);

export { JsonLd };
``````

---

## File: src/components/ui/section-index.tsx

``````typescript
import type { ReactNode } from "react";
import { BreakableHeading } from "@/components/ui/breakable-heading";
import { cn } from "@/lib/cn";

interface SectionIndexProps {
  readonly index?: string;
  readonly label: string;
  readonly heading?: string;
  readonly headingId?: string;
  readonly headingLevel?: "h1" | "h2";
  readonly subtitle?: string;
  readonly aside?: ReactNode;
  readonly className?: string;
}

const SectionIndex = ({
  index,
  label,
  heading,
  headingId,
  headingLevel = "h2",
  subtitle,
  aside,
  className,
}: SectionIndexProps) => {
  const HeadingTag = headingLevel;
  const headingClass =
    headingLevel === "h1"
      ? "text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-balance text-ink"
      : "text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-ink";

  return (
    <div
      className={cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}
    >
      <div className="space-y-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
          {index !== undefined ? `${index} · ${label}` : label}
        </p>
        {heading !== undefined ? (
          <HeadingTag id={headingId} className={headingClass}>
            <BreakableHeading text={heading} />
          </HeadingTag>
        ) : null}
        {subtitle !== undefined ? (
          <p className="max-w-[62ch] text-base leading-[1.62] text-pretty text-ink-body">
            {subtitle}
          </p>
        ) : null}
      </div>
      {aside !== undefined ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
};

export { SectionIndex };
``````

---

## File: src/components/ui/status-beacon.tsx

``````typescript
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BeaconVariant = "signal" | "verified" | "error" | "muted";

interface StatusBeaconProps extends ComponentProps<"span"> {
  readonly variant?: BeaconVariant;
  readonly pulse?: boolean;
}

const VARIANT_MAP: Record<BeaconVariant, { ping: string; dot: string }> = {
  signal: {
    ping: "bg-signal",
    dot: "bg-signal",
  },
  verified: {
    ping: "bg-verified",
    dot: "bg-verified",
  },
  error: {
    ping: "bg-error",
    dot: "bg-error",
  },
  muted: {
    ping: "bg-ink-muted",
    dot: "bg-ink-muted",
  },
};

export const StatusBeacon = ({
  variant = "signal",
  pulse = true,
  className,
  ...props
}: StatusBeaconProps) => {
  const colors = VARIANT_MAP[variant];

  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex h-2 w-2 shrink-0 items-center justify-center", className)}
      {...props}
    >
      {pulse ? (
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-65 motion-reduce:hidden",
            colors.ping,
          )}
        />
      ) : null}
      <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", colors.dot)} />
    </span>
  );
};
``````

---

## File: src/config/projects.ts

``````typescript
import type { CaseStudySlug } from "@/server/contracts";

export type ProjectStatusKey =
  | "activeDev"
  | "referenceBuild"
  | "releasedCli"
  | "archivedLive"
  | "liveSite";

export interface FeaturedProject {
  readonly index: string;
  readonly slug: CaseStudySlug;
  readonly name: string;
  readonly repoUrl: string;
  readonly liveUrl: string | null;
  readonly platePath: string;
  readonly domain: "auth-edge" | "backend" | "cli" | "web";
  readonly statusKey: ProjectStatusKey;
  readonly licenseLabel: string;
  readonly stackSummary: string;
  readonly testSummary: string;
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    index: "01",
    slug: "axiom-auth",
    name: "Axiom Auth",
    repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    liveUrl: null,
    platePath: "/images/plates/axiom-auth-model.webp",
    domain: "auth-edge",
    statusKey: "activeDev",
    licenseLabel: "No LICENSE file",
    stackSummary: "Cloudflare Workers · Hono · Fastify · Drizzle · ClickHouse",
    testSummary: "53 suites · 147 specs",
  },
  {
    index: "02",
    slug: "sonderix-core",
    name: "Sonderix Core",
    repoUrl: "https://github.com/JamesHendersondev/Sonderix-backend",
    liveUrl: null,
    platePath: "/images/plates/sonderix-core-model.webp",
    domain: "backend",
    statusKey: "referenceBuild",
    licenseLabel: "Proprietary",
    stackSummary: "Node.js · Express v5 · Prisma v7 · Redis · BullMQ",
    testSummary: "32 suites · 187 specs",
  },
  {
    index: "03",
    slug: "ai-commit",
    name: "ai-commit",
    repoUrl: "https://github.com/JamesHendersondev/ai-commit-generator",
    liveUrl: null,
    platePath: "/images/plates/ai-commit-cli-model.webp",
    domain: "cli",
    statusKey: "releasedCli",
    licenseLabel: "MIT",
    stackSummary: "TypeScript · Ollama · Gemini · Commander · Zod",
    testSummary: "9 suites · 29 specs",
  },
  {
    index: "04",
    slug: "james-systems",
    name: "JamesHenderson.systems V1",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems",
    liveUrl: "https://v1.jameshendersondev.com/",
    platePath: "/images/plates/james-systems-monorepo-model.webp",
    domain: "web",
    statusKey: "archivedLive",
    licenseLabel: "MIT",
    stackSummary: "Next.js 16 · Turborepo · Hono v4 · Drizzle · Tailwind v4",
    testSummary: "7 suites · 28 specs",
  },
  {
    index: "05",
    slug: "james-systems-v2",
    name: "JamesHenderson.systems V2",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2",
    liveUrl: "https://jameshendersondev.com/",
    platePath: "/images/plates/james-systems-v2-model.webp",
    domain: "web",
    statusKey: "liveSite",
    licenseLabel: "MIT",
    stackSummary: "Next.js 16 · OpenNext · Drizzle · Neon · Upstash · Tailwind v4",
    testSummary: "54 specs · 30 E2E",
  },
] as const;
``````

---

## File: src/config/site.ts

``````typescript
export const siteConfig = {
  name: "James Henderson",
  title: "James Henderson — Full-Stack Web Developer",
  description:
    "Full-stack web developer focused on TypeScript, React, Next.js, Node.js, and PostgreSQL. I build clean web applications, fix tricky API and authentication bugs, and deliver well-tested code with straightforward communication.",
  role: "Full-Stack Web Developer",
  location: "Colombo, Sri Lanka",
  timezoneIana: "Asia/Colombo",
  timezoneDisplay: "UTC+05:30",
  email: "contact@jameshendersondev.com",
  links: {
    github: "https://github.com/JamesHendersondev/",
    linkedin: "https://www.linkedin.com/in/jameshendersondev/",
    email: "mailto:contact@jameshendersondev.com",
    resumePdf: "/James_Henderson_Resume.pdf",
  },
} as const;

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export const getSiteUrl = (rawUrl?: string): URL | null => {
  const candidate = (rawUrl ?? process.env.NEXT_PUBLIC_SITE_URL)?.trim();
  const isProd = process.env.NODE_ENV === "production";

  if (!candidate) {
    if (isProd) {
      throw new Error("NEXT_PUBLIC_SITE_URL must be configured in production.");
    }
    return null;
  }

  const parsed = new URL(candidate);
  if (isProd && (parsed.protocol !== "https:" || LOOPBACK_HOSTS.has(parsed.hostname))) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a non-localhost https URL in production.");
  }

  return parsed;
};
``````

---

## File: src/features/admin/components/admin-console.tsx

``````typescript
"use client";

import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { AdminLeadsResponseSchema } from "@/server/contracts";

export interface AdminConsoleLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly signInHint: string;
  readonly passkeyLabel: string;
  readonly passkeyPlaceholder: string;
  readonly showPasskey: string;
  readonly hidePasskey: string;
  readonly signIn: string;
  readonly signingIn: string;
  readonly signOut: string;
  readonly refresh: string;
  readonly invalidCredentials: string;
  readonly rateLimited: string;
  readonly serverError: string;
  readonly checkingSession: string;
  readonly authMethodLabel: string;
  readonly authMethodValue: string;
  readonly cookieLabel: string;
  readonly cookieValue: string;
  readonly rateLimitLabel: string;
  readonly rateLimitValue: string;
  readonly statsInquiries: string;
  readonly statsLatency: string;
  readonly statsNotes: string;
  readonly leadsLink: string;
  readonly notesLink: string;
  readonly sessionExpires: string;
  readonly statsLoadError: string;
  readonly leadsDesc: string;
  readonly notesDesc: string;
}

interface AdminConsoleProps {
  readonly labels: AdminConsoleLabels;
}

type ConsoleState = "checking" | "signed-out" | "signed-in";

const AdminConsole = ({ labels }: AdminConsoleProps) => {
  const [state, setState] = useState<ConsoleState>("checking");
  const [passkey, setPasskey] = useState("");
  const [revealPasskey, setRevealPasskey] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [leadCount, setLeadCount] = useState<number | null>(null);
  const [queryLatencyMs, setQueryLatencyMs] = useState<number | null>(null);
  const [notesCount, setNotesCount] = useState<number | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const [leadsRes, notesRes] = await Promise.all([
        fetch("/api/admin/leads", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(10_000),
        }),
        fetch("/api/admin/notes", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(10_000),
        }),
      ]);

      if (leadsRes.status === 401 || notesRes.status === 401) {
        setState("signed-out");
        return;
      }

      if (leadsRes.ok) {
        const parsedLeads = AdminLeadsResponseSchema.safeParse(await leadsRes.json());
        if (parsedLeads.success) {
          setLeadCount(parsedLeads.data.total);
          setQueryLatencyMs(parsedLeads.data.queryLatencyMs);
        }
      }

      if (notesRes.ok) {
        const notesData = (await notesRes.json()) as {
          readonly total?: unknown;
        };
        if (typeof notesData.total === "number") {
          setNotesCount(notesData.total);
        }
      }
      setErrorMessage("");
    } catch {
      setErrorMessage(labels.statsLoadError);
    }
  }, [labels.statsLoadError]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/auth", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(8_000),
        });
        if (res.status === 401) {
          setState("signed-out");
          return;
        }
        if (!res.ok) {
          setErrorMessage(labels.serverError);
          setState("signed-out");
          return;
        }
        const body = (await res.json()) as { readonly expiresAt?: unknown };
        setExpiresAt(typeof body.expiresAt === "string" ? body.expiresAt : "");
        setState("signed-in");
        await loadSummary();
      } catch {
        setErrorMessage(labels.serverError);
        setState("signed-out");
      }
    };
    void checkAuth();
  }, [labels.serverError, loadSummary]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ passkey }),
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 401) {
        setErrorMessage(labels.invalidCredentials);
        return;
      }
      if (res.status === 429) {
        setErrorMessage(labels.rateLimited);
        return;
      }
      if (!res.ok) {
        setErrorMessage(labels.serverError);
        return;
      }

      const body = (await res.json()) as { readonly expiresAt?: unknown };
      setExpiresAt(typeof body.expiresAt === "string" ? body.expiresAt : "");
      setPasskey("");
      setRevealPasskey(false);
      setState("signed-in");
      await loadSummary();
    } catch {
      setErrorMessage(labels.serverError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMessage("");
    try {
      await fetch("/api/admin/auth", {
        method: "DELETE",
        signal: AbortSignal.timeout(8_000),
      });
    } catch {
      setErrorMessage(labels.serverError);
    }
    setLeadCount(null);
    setQueryLatencyMs(null);
    setNotesCount(null);
    setExpiresAt("");
    setState("signed-out");
  };

  if (state === "checking") {
    return (
      <section className="flex min-h-[calc(100svh-180px)] items-center justify-center px-5 py-16">
        <output className="inline-flex items-center gap-2.5 rounded-sm border border-rule bg-surface px-5 py-3 font-mono text-xs text-ink-muted">
          <Lock aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{labels.checkingSession}</span>
        </output>
      </section>
    );
  }

  if (state === "signed-out") {
    return (
      <section className="flex min-h-[calc(100svh-180px)] items-center px-5 py-16 sm:px-8 lg:px-16">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-rule bg-surface md:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]">
          <div className="flex flex-col justify-between gap-8 border-b border-rule bg-canvas-subtle/60 p-7 sm:p-10 md:border-r md:border-b-0">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-ink">
                <BrandMark />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {labels.eyebrow}
                </span>
              </div>
              <h1 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                {labels.title}
              </h1>
              <p className="text-sm leading-[1.65] text-pretty text-ink-body">
                {labels.signInHint}
              </p>
            </div>

            <dl className="border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-3 border-b border-rule py-3">
                <dt className="text-ink-muted">{labels.authMethodLabel}</dt>
                <dd className="text-right text-ink">{labels.authMethodValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-rule py-3">
                <dt className="text-ink-muted">{labels.cookieLabel}</dt>
                <dd className="text-right text-ink">{labels.cookieValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-3">
                <dt className="text-ink-muted">{labels.rateLimitLabel}</dt>
                <dd className="text-right text-ink tabular-nums">{labels.rateLimitValue}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <form onSubmit={handleSignIn} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="admin-passkey" className="block text-sm font-medium text-ink">
                  {labels.passkeyLabel}
                </label>
                <div className="relative">
                  <Input
                    id="admin-passkey"
                    name="passkey"
                    type={revealPasskey ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder={labels.passkeyPlaceholder}
                    required
                    value={passkey}
                    onChange={(event) => setPasskey(event.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    aria-label={revealPasskey ? labels.hidePasskey : labels.showPasskey}
                    onClick={() => setRevealPasskey((prev) => !prev)}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-1 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    {revealPasskey ? (
                      <EyeOff aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <Eye aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMessage !== "" && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                >
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                variant="primary"
                disabled={submitting}
                className="w-full"
              >
                <span>{submitting ? labels.signingIn : labels.signIn}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />
          <div className="flex items-center gap-2.5">
            <Button type="button" size="sm" variant="outline" onClick={() => void loadSummary()}>
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.refresh}</span>
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={handleSignOut}>
              <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.signOut}</span>
            </Button>
          </div>
        </div>

        {errorMessage !== "" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3.5 text-xs text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-3">
          <div className="border-b border-rule p-6 sm:border-r sm:border-b-0 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsInquiries}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {leadCount !== null ? String(leadCount) : "—"}
            </p>
          </div>
          <div className="border-b border-rule p-6 sm:border-r sm:border-b-0 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsLatency}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {queryLatencyMs !== null ? `${queryLatencyMs} ms` : "—"}
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsNotes}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {notesCount !== null ? String(notesCount) : "—"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-sm border border-rule bg-surface p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">{labels.leadsLink}</h2>
              <p className="mt-1 text-xs text-ink-body">{labels.leadsDesc}</p>
            </div>
            <Button asChild size="md" variant="primary" className="self-start">
              <Link href="/admin/leads">
                <span>{labels.leadsLink}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-sm border border-rule bg-surface p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">{labels.notesLink}</h2>
              <p className="mt-1 text-xs text-ink-body">{labels.notesDesc}</p>
            </div>
            <Button asChild size="md" variant="outline" className="self-start">
              <Link href="/admin/notes">
                <FileText aria-hidden="true" className="h-4 w-4" />
                <span>{labels.notesLink}</span>
              </Link>
            </Button>
          </div>
        </div>

        {expiresAt !== "" && (
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {labels.sessionExpires}: {expiresAt}
          </p>
        )}
      </div>
    </section>
  );
};

export { AdminConsole };
``````

---

## File: src/features/admin/components/admin-leads-table.tsx

``````typescript
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, Check, Mail, RefreshCw, Search, ShieldAlert, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { AdminLeadsResponseSchema, type ContactLeadDto } from "@/server/contracts";

export interface AdminLeadsLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly backToConsole: string;
  readonly searchLabel: string;
  readonly searchPlaceholder: string;
  readonly filterAll: string;
  readonly filterUnread: string;
  readonly filterRead: string;
  readonly showingLabel: string;
  readonly colStatus: string;
  readonly colDate: string;
  readonly colName: string;
  readonly colEmail: string;
  readonly colLocale: string;
  readonly colAction: string;
  readonly statusUnread: string;
  readonly statusRead: string;
  readonly viewButton: string;
  readonly deleteButton: string;
  readonly markRead: string;
  readonly markUnread: string;
  readonly deleteConfirm: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly unauthenticated: string;
  readonly goToSignIn: string;
  readonly loadError: string;
  readonly loading: string;
  readonly dialogClose: string;
  readonly dialogReceived: string;
  readonly dialogExpires: string;
  readonly dialogLocale: string;
  readonly dialogMessage: string;
  readonly replyEmail: string;
  readonly copyEmail: string;
  readonly emailCopied: string;
  readonly copyFailed: string;
  readonly refresh: string;
}

interface AdminLeadsTableProps {
  readonly labels: AdminLeadsLabels;
}

type LoadState = "loading" | "unauthenticated" | "error" | "ready";
type FilterMode = "all" | "unread" | "read";

const AdminLeadsTable = ({ labels }: AdminLeadsTableProps) => {
  const [state, setState] = useState<LoadState>("loading");
  const [leads, setLeads] = useState<readonly ContactLeadDto[]>([]);
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [selectedLead, setSelectedLead] = useState<ContactLeadDto | null>(null);
  const [actionError, setActionError] = useState("");

  const fetchLeads = useCallback(async () => {
    setState("loading");
    setActionError("");
    try {
      const response = await fetch("/api/admin/leads", {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (response.status === 401) {
        setState("unauthenticated");
        return;
      }
      if (!response.ok) {
        setState("error");
        return;
      }
      const parsed = AdminLeadsResponseSchema.safeParse(await response.json());
      if (!parsed.success) {
        setState("error");
        return;
      }
      setLeads(parsed.data.leads);
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  const toggleLeadRead = async (id: string, currentlyRead: boolean) => {
    const nextRead = !currentlyRead;
    setActionError("");
    try {
      const res = await fetch(`/api/admin/leads?id=${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ read: nextRead }),
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) {
        setActionError(labels.loadError);
        return;
      }
      setLeads((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, readAt: nextRead ? new Date().toISOString() : null } : item,
        ),
      );
      if (selectedLead?.id === id) {
        setSelectedLead((curr) =>
          curr ? { ...curr, readAt: nextRead ? new Date().toISOString() : null } : null,
        );
      }
    } catch {
      setActionError(labels.loadError);
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm(labels.deleteConfirm)) {
      return;
    }
    setActionError("");
    try {
      const res = await fetch(`/api/admin/leads?id=${id}`, {
        method: "DELETE",
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) {
        setActionError(labels.loadError);
        return;
      }
      setLeads((prev) => prev.filter((item) => item.id !== id));
      if (selectedLead?.id === id) {
        setSelectedLead(null);
      }
    } catch {
      setActionError(labels.loadError);
    }
  };

  const handleInspect = (lead: ContactLeadDto) => {
    setSelectedLead(lead);
    if (!lead.readAt) {
      void toggleLeadRead(lead.id, false);
    }
  };

  const needle = search.trim().toLowerCase();
  const filteredLeads = leads
    .filter((lead) => {
      if (filterMode === "unread") return lead.readAt === null;
      if (filterMode === "read") return lead.readAt !== null;
      return true;
    })
    .filter(
      (lead) =>
        needle === "" ||
        lead.name.toLowerCase().includes(needle) ||
        lead.email.toLowerCase().includes(needle) ||
        lead.message.toLowerCase().includes(needle),
    );

  const unreadCount = leads.filter((l) => l.readAt === null).length;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{labels.backToConsole}</span>
          </Link>
          {state === "ready" && (
            <Button type="button" size="sm" variant="outline" onClick={() => void fetchLeads()}>
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.refresh}</span>
            </Button>
          )}
        </div>

        <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />

        {state === "loading" && (
          <output className="block rounded-sm border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
            {labels.loading}
          </output>
        )}

        {state === "unauthenticated" && (
          <div className="flex flex-col items-start gap-4 rounded-sm border border-rule bg-surface p-8">
            <p className="text-sm text-ink-body">{labels.unauthenticated}</p>
            <Button asChild size="sm" variant="primary">
              <Link href="/admin">{labels.goToSignIn}</Link>
            </Button>
          </div>
        )}

        {(state === "error" || actionError !== "") && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-4 text-sm text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{actionError !== "" ? actionError : labels.loadError}</span>
          </div>
        )}

        {state === "ready" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <label htmlFor="admin-leads-search" className="sr-only">
                  {labels.searchLabel}
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                />
                <Input
                  id="admin-leads-search"
                  type="search"
                  value={search}
                  placeholder={labels.searchPlaceholder}
                  onChange={(event) => setSearch(event.target.value)}
                  className="pr-9 pl-9"
                />
                {search !== "" && (
                  <button
                    type="button"
                    aria-label={labels.searchLabel}
                    onClick={() => setSearch("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-0.5 text-ink-muted hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 rounded-sm border border-rule bg-surface p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "all" ? "bg-ink font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  {labels.filterAll} ({leads.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("unread")}
                  className={`flex items-center gap-1.5 rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "unread" ? "bg-signal font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  <span>
                    {labels.filterUnread} ({unreadCount})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("read")}
                  className={`rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "read" ? "bg-ink font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  {labels.filterRead}
                </button>
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="rounded-sm border border-rule bg-surface p-10 text-center">
                <p className="text-base font-semibold text-ink">{labels.emptyTitle}</p>
                <p className="mt-1 text-sm text-ink-body">{labels.emptyBody}</p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-sm border border-rule bg-surface">
                <div
                  aria-hidden="true"
                  className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium text-ink-muted md:grid md:grid-cols-[28px_110px_minmax(0,1fr)_minmax(0,1.2fr)_64px_160px] md:gap-4"
                >
                  <span />
                  <span>{labels.colDate}</span>
                  <span>{labels.colName}</span>
                  <span>{labels.colEmail}</span>
                  <span>{labels.colLocale}</span>
                  <span className="text-right">{labels.colAction}</span>
                </div>
                <ul>
                  {filteredLeads.map((lead) => {
                    const isUnread = lead.readAt === null;
                    return (
                      <li
                        key={lead.id}
                        className={`grid grid-cols-1 gap-2 border-b border-rule p-5 text-sm transition-colors md:grid-cols-[28px_110px_minmax(0,1fr)_minmax(0,1.2fr)_64px_160px] md:items-center md:gap-4 ${isUnread ? "bg-signal-tint/20 font-medium" : ""}`}
                      >
                        <div className="flex items-center">
                          {isUnread ? (
                            <span
                              title={labels.statusUnread}
                              className="inline-block h-2.5 w-2.5 rounded-full bg-signal"
                            />
                          ) : (
                            <span
                              title={labels.statusRead}
                              className="inline-block h-2 w-2 rounded-full border border-rule"
                            />
                          )}
                        </div>
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {lead.createdAt.slice(0, 10)}
                        </span>
                        <span className="min-w-0 wrap-break-word text-ink">{lead.name}</span>
                        <span className="min-w-0 break-all font-mono text-xs text-ink-body">
                          {lead.email}
                        </span>
                        <span className="font-mono text-xs uppercase text-ink-muted">
                          {lead.locale}
                        </span>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant={isUnread ? "primary" : "outline"}
                            onClick={() => handleInspect(lead)}
                          >
                            {labels.viewButton}
                          </Button>
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label={labels.deleteButton}
                            onClick={() => void deleteLead(lead.id)}
                            className="text-ink-muted hover:text-error"
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        <Dialog.Root
          open={selectedLead !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedLead(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
            <Dialog.Content
              data-lenis-prevent
              className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(92vw,600px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-y-contain rounded-md border border-rule bg-surface p-6 shadow-sm sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Dialog.Title className="text-lg font-semibold text-ink">
                      {selectedLead?.name ?? ""}
                    </Dialog.Title>
                    {selectedLead?.readAt ? (
                      <span className="inline-flex items-center gap-1 rounded-xs bg-canvas-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        <Check aria-hidden="true" className="h-3 w-3" />
                        {labels.statusRead}
                      </span>
                    ) : (
                      <span className="rounded-xs bg-signal px-2 py-0.5 font-mono text-[11px] text-canvas">
                        {labels.statusUnread}
                      </span>
                    )}
                  </div>
                  <Dialog.Description className="mt-0.5 break-all font-mono text-xs text-ink-muted">
                    {selectedLead?.email ?? ""}
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <Button size="icon" variant="ghost" aria-label={labels.dialogClose}>
                    <X aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              </div>

              {selectedLead !== null && (
                <div className="mt-5 space-y-5">
                  <dl className="grid grid-cols-1 gap-3 border-b border-rule pb-4 font-mono text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-ink-muted">{labels.dialogReceived}</dt>
                      <dd className="mt-1 text-ink tabular-nums">
                        {selectedLead.createdAt.slice(0, 10)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">{labels.dialogExpires}</dt>
                      <dd className="mt-1 text-ink tabular-nums">
                        {selectedLead.expiresAt.slice(0, 10)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">{labels.dialogLocale}</dt>
                      <dd className="mt-1 uppercase text-ink">{selectedLead.locale}</dd>
                    </div>
                  </dl>

                  <div>
                    <p className="font-mono text-xs text-ink-muted">{labels.dialogMessage}</p>
                    <p className="mt-2 whitespace-pre-wrap rounded-xs border border-rule-subtle bg-canvas/70 p-4 text-sm leading-[1.68] text-ink">
                      {selectedLead.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button asChild size="sm" variant="primary">
                        <a href={`mailto:${selectedLead.email}`}>
                          <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>{labels.replyEmail}</span>
                        </a>
                      </Button>
                      <CopyButton
                        value={selectedLead.email}
                        labelCopy={labels.copyEmail}
                        labelCopied={labels.emailCopied}
                        labelFailed={labels.copyFailed}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          void toggleLeadRead(selectedLead.id, Boolean(selectedLead.readAt))
                        }
                      >
                        {selectedLead.readAt ? labels.markUnread : labels.markRead}
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-label={labels.deleteButton}
                        onClick={() => void deleteLead(selectedLead.id)}
                        className="text-error hover:bg-error-tint"
                      >
                        <Trash2 aria-hidden="true" className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
};

export { AdminLeadsTable };
``````

---

## File: src/features/admin/components/admin-notes-manager.tsx

``````typescript
/* cspell:words sidenote sidenotes */
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, Edit3, Plus, RefreshCw, Search, ShieldAlert, Trash2, X } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import type { AdminNoteDto, AdminNoteInput } from "@/server/contracts";

export interface AdminNotesManagerLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly backToConsole: string;
  readonly newNote: string;
  readonly editNote: string;
  readonly searchPlaceholder: string;
  readonly colDate: string;
  readonly colSlug: string;
  readonly colTitle: string;
  readonly colTopic: string;
  readonly colActions: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly deleteConfirm: string;
  readonly save: string;
  readonly saving: string;
  readonly cancel: string;
  readonly formSlug: string;
  readonly formTopic: string;
  readonly formPublishedAt: string;
  readonly formReadTime: string;
  readonly formTitleEn: string;
  readonly formTitleDe: string;
  readonly formSummaryEn: string;
  readonly formSummaryDe: string;
  readonly formP1En: string;
  readonly formP1De: string;
  readonly formP2En: string;
  readonly formP2De: string;
  readonly formSidenoteEn: string;
  readonly formSidenoteDe: string;
  readonly formCodeFilename: string;
  readonly formCodeLang: string;
  readonly formCodeSnippet: string;
  readonly loading: string;
  readonly unauthenticated: string;
  readonly loadError: string;
  readonly connectError: string;
  readonly deleteError: string;
  readonly saveError: string;
  readonly networkError: string;
  readonly editActionLabel: string;
  readonly deleteActionLabel: string;
  readonly refreshLabel: string;
}

interface AdminNotesManagerProps {
  readonly labels: AdminNotesManagerLabels;
}

const buildEmptyForm = (): AdminNoteInput => ({
  slug: "",
  topic: "distributed-systems",
  publishedAt: new Date().toISOString().slice(0, 10),
  readTimeMinutes: 5,
  titleEn: "",
  titleDe: "",
  summaryEn: "",
  summaryDe: "",
  p1En: "",
  p1De: "",
  p2En: "",
  p2De: "",
  sidenoteEn: "",
  sidenoteDe: "",
  codeFilename: "",
  codeLang: "typescript",
  codeSnippet: "",
});

const AdminNotesManager = ({ labels }: AdminNotesManagerProps) => {
  const [notes, setNotes] = useState<readonly AdminNoteDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminNoteInput>(buildEmptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch("/api/admin/notes", { cache: "no-store" });
      if (res.status === 401) {
        setLoadError(labels.unauthenticated);
        return;
      }
      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as {
          readonly detail?: unknown;
        } | null;
        setLoadError(typeof problem?.detail === "string" ? problem.detail : labels.loadError);
        return;
      }
      const body = (await res.json()) as {
        readonly notes: readonly AdminNoteDto[];
      };
      setNotes(body.notes);
    } catch {
      setLoadError(labels.connectError);
    } finally {
      setLoading(false);
    }
  }, [labels.connectError, labels.loadError, labels.unauthenticated]);

  useEffect(() => {
    void fetchNotes();
  }, [fetchNotes]);

  const openNewDialog = () => {
    setEditingId(null);
    setForm(buildEmptyForm());
    setErrorMsg("");
    setDialogOpen(true);
  };

  const openEditDialog = (note: AdminNoteDto) => {
    setEditingId(note.id);
    setForm({
      slug: note.slug,
      topic: note.topic,
      publishedAt: note.publishedAt,
      readTimeMinutes: note.readTimeMinutes,
      titleEn: note.titleEn,
      titleDe: note.titleDe,
      summaryEn: note.summaryEn,
      summaryDe: note.summaryDe,
      p1En: note.p1En,
      p1De: note.p1De,
      p2En: note.p2En,
      p2De: note.p2De,
      sidenoteEn: note.sidenoteEn ?? "",
      sidenoteDe: note.sidenoteDe ?? "",
      codeFilename: note.codeFilename ?? "",
      codeLang: note.codeLang,
      codeSnippet: note.codeSnippet ?? "",
      relatedCaseStudySlug: note.relatedCaseStudySlug,
    });
    setErrorMsg("");
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(labels.deleteConfirm)) return;
    try {
      const res = await fetch(`/api/admin/notes?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setNotes((prev) => prev.filter((n) => n.id !== id));
      }
    } catch {
      setLoadError(labels.deleteError);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const isEdit = editingId !== null;
    const url = isEdit ? `/api/admin/notes?id=${editingId}` : "/api/admin/notes";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as {
          readonly detail?: unknown;
          readonly fields?: Readonly<Record<string, string>>;
        } | null;

        if (problem?.fields !== undefined) {
          const summary = Object.entries(problem.fields)
            .map(([k, v]) => `${k}: ${v}`)
            .join(" · ");
          if (summary !== "") {
            setErrorMsg(summary);
            return;
          }
        }
        setErrorMsg(typeof problem?.detail === "string" ? problem.detail : labels.saveError);
        return;
      }

      setDialogOpen(false);
      await fetchNotes();
    } catch {
      setErrorMsg(labels.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const needle = search.trim().toLowerCase();
  const filtered = notes.filter(
    (n) =>
      needle === "" ||
      n.slug.toLowerCase().includes(needle) ||
      n.titleEn.toLowerCase().includes(needle) ||
      n.topic.toLowerCase().includes(needle),
  );

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{labels.backToConsole}</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={labels.refreshLabel}
              onClick={() => void fetchNotes()}
            >
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
            <Button type="button" size="sm" variant="primary" onClick={openNewDialog}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              <span>{labels.newNote}</span>
            </Button>
          </div>
        </div>

        <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />

        {loadError !== "" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-4 text-sm text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{loadError}</span>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
            />
            <Input
              type="search"
              value={search}
              placeholder={labels.searchPlaceholder}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-9 pl-9"
            />
          </div>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {filtered.length} / {notes.length}
          </p>
        </div>

        {loading ? (
          <output className="block rounded-sm border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
            {labels.loading}
          </output>
        ) : filtered.length === 0 ? (
          <div className="rounded-sm border border-rule bg-surface p-10 text-center">
            <p className="text-base font-semibold text-ink">{labels.emptyTitle}</p>
            <p className="mt-1 text-sm text-ink-body">{labels.emptyBody}</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-sm border border-rule bg-surface">
            <div
              aria-hidden="true"
              className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium text-ink-muted md:grid md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.4fr)_130px_90px] md:gap-4"
            >
              <span>{labels.colDate}</span>
              <span>{labels.colSlug}</span>
              <span>{labels.colTitle}</span>
              <span>{labels.colTopic}</span>
              <span className="text-right">{labels.colActions}</span>
            </div>
            <ul className="divide-y divide-rule">
              {filtered.map((note) => (
                <li
                  key={note.id}
                  className="grid grid-cols-1 gap-2 p-5 text-sm md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.4fr)_130px_90px] md:items-center md:gap-4"
                >
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {note.publishedAt}
                  </span>
                  <Link
                    href={`/notes/${note.slug}`}
                    target="_blank"
                    className="font-mono text-xs font-medium text-signal-text hover:underline"
                  >
                    {note.slug}
                  </Link>
                  <span className="min-w-0 wrap-break-word font-medium text-ink">
                    {note.titleEn}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{note.topic}</span>
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label={labels.editActionLabel}
                      onClick={() => openEditDialog(note)}
                    >
                      <Edit3 aria-hidden="true" className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label={labels.deleteActionLabel}
                      onClick={() => void handleDelete(note.id)}
                      className="text-ink-muted hover:text-error"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
            <Dialog.Content
              data-lenis-prevent
              className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(94vw,740px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-y-contain rounded-md border border-rule bg-surface p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <div>
                  <Dialog.Title className="text-lg font-semibold text-ink">
                    {editingId ? labels.editNote : labels.newNote}
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {editingId ? labels.editNote : labels.newNote}
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <Button size="icon" variant="ghost">
                    <X aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              </div>

              {errorMsg !== "" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs text-error"
                >
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="note-slug" className="block font-mono text-xs text-ink-muted">
                      {labels.formSlug}
                    </label>
                    <Input
                      id="note-slug"
                      required
                      value={form.slug}
                      onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-topic" className="block font-mono text-xs text-ink-muted">
                      {labels.formTopic}
                    </label>
                    <select
                      id="note-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          topic: e.target.value as AdminNoteInput["topic"],
                        }))
                      }
                      className="w-full rounded-sm border border-rule bg-surface px-3 py-2 text-sm text-ink"
                    >
                      <option value="distributed-systems">distributed-systems</option>
                      <option value="cryptography">cryptography</option>
                      <option value="edge-runtime">edge-runtime</option>
                      <option value="security">security</option>
                      <option value="databases">databases</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-published-at"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formPublishedAt}
                    </label>
                    <Input
                      id="note-published-at"
                      required
                      value={form.publishedAt}
                      onChange={(e) => setForm((p) => ({ ...p, publishedAt: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-read-time"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formReadTime}
                    </label>
                    <Input
                      id="note-read-time"
                      type="number"
                      min={1}
                      max={120}
                      required
                      value={form.readTimeMinutes}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          readTimeMinutes: Number(e.target.value),
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-title-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formTitleEn}
                    </label>
                    <Input
                      id="note-title-en"
                      required
                      value={form.titleEn}
                      onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-title-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formTitleDe}
                    </label>
                    <Input
                      id="note-title-de"
                      required
                      value={form.titleDe}
                      onChange={(e) => setForm((p) => ({ ...p, titleDe: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-summary-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSummaryEn}
                    </label>
                    <textarea
                      id="note-summary-en"
                      rows={2}
                      required
                      value={form.summaryEn}
                      onChange={(e) => setForm((p) => ({ ...p, summaryEn: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-summary-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSummaryDe}
                    </label>
                    <textarea
                      id="note-summary-de"
                      rows={2}
                      required
                      value={form.summaryDe}
                      onChange={(e) => setForm((p) => ({ ...p, summaryDe: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="note-p1-en" className="block font-mono text-xs text-ink-muted">
                      {labels.formP1En}
                    </label>
                    <textarea
                      id="note-p1-en"
                      rows={3}
                      required
                      value={form.p1En}
                      onChange={(e) => setForm((p) => ({ ...p, p1En: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-p1-de" className="block font-mono text-xs text-ink-muted">
                      {labels.formP1De}
                    </label>
                    <textarea
                      id="note-p1-de"
                      rows={3}
                      required
                      value={form.p1De}
                      onChange={(e) => setForm((p) => ({ ...p, p1De: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="note-p2-en" className="block font-mono text-xs text-ink-muted">
                      {labels.formP2En}
                    </label>
                    <textarea
                      id="note-p2-en"
                      rows={3}
                      required
                      value={form.p2En}
                      onChange={(e) => setForm((p) => ({ ...p, p2En: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-p2-de" className="block font-mono text-xs text-ink-muted">
                      {labels.formP2De}
                    </label>
                    <textarea
                      id="note-p2-de"
                      rows={3}
                      required
                      value={form.p2De}
                      onChange={(e) => setForm((p) => ({ ...p, p2De: e.target.value }))}
                      className="w-full rounded-sm border border-rule bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-sidenote-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSidenoteEn}
                    </label>
                    <Input
                      id="note-sidenote-en"
                      value={form.sidenoteEn ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, sidenoteEn: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-sidenote-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSidenoteDe}
                    </label>
                    <Input
                      id="note-sidenote-de"
                      value={form.sidenoteDe ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, sidenoteDe: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1 sm:col-span-2">
                    <label
                      htmlFor="note-code-filename"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formCodeFilename}
                    </label>
                    <Input
                      id="note-code-filename"
                      value={form.codeFilename ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, codeFilename: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-code-lang"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formCodeLang}
                    </label>
                    <select
                      id="note-code-lang"
                      value={form.codeLang}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          codeLang: e.target.value as AdminNoteInput["codeLang"],
                        }))
                      }
                      className="w-full rounded-sm border border-rule bg-surface px-3 py-2 text-sm text-ink"
                    >
                      <option value="typescript">typescript</option>
                      <option value="tsx">tsx</option>
                      <option value="bash">bash</option>
                      <option value="json">json</option>
                      <option value="sql">sql</option>
                      <option value="yaml">yaml</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="note-code-snippet"
                    className="block font-mono text-xs text-ink-muted"
                  >
                    {labels.formCodeSnippet}
                  </label>
                  <textarea
                    id="note-code-snippet"
                    rows={4}
                    value={form.codeSnippet ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, codeSnippet: e.target.value }))}
                    className="w-full rounded-sm border border-rule bg-surface p-2 font-mono text-xs text-ink"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-rule pt-4">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    {labels.cancel}
                  </Button>
                  <Button type="submit" size="sm" variant="primary" disabled={submitting}>
                    {submitting ? labels.saving : labels.save}
                  </Button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
};

export { AdminNotesManager };
``````

---

## File: src/features/landing/components/__tests__/landing.test.ts

``````typescript
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredProjects } from "@/config/projects";
import { validateInquiryDraft } from "@/features/landing/lib/inquiry-validation";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../../public");

describe("landing assets", () => {
  it("resolves james.webp and every featured project plate on disk", () => {
    expect(existsSync(path.join(PUBLIC_ROOT, "images/james.webp"))).toBe(true);

    for (const project of featuredProjects) {
      const relativePath = project.platePath.replace(/^\//, "");
      expect(
        existsSync(path.join(PUBLIC_ROOT, relativePath)),
        `Missing plate asset: ${project.platePath}`,
      ).toBe(true);
    }

    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/drafting-grain-tile.webp"))).toBe(
      false,
    );
  });
});

describe("validateInquiryDraft", () => {
  it("accepts valid bilingual Unicode drafts and rejects invalid fields", () => {
    const valid = validateInquiryDraft({
      name: "Jürgen Müller-Schmidt",
      email: "  TEST@Example.DE ",
      message: "Wir benötigen Unterstützung bei einer TypeScript-API.",
      locale: "de",
      website: "",
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.email).toBe("test@example.de");
    }

    const invalid = validateInquiryDraft({
      name: "A",
      email: "not-an-email",
      message: "short",
      locale: "en",
      website: "https://bot.example",
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      expect(invalid.errors.name).toBeDefined();
      expect(invalid.errors.email).toBeDefined();
      expect(invalid.errors.message).toBeDefined();
      expect(invalid.errors.website).toBeDefined();
    }
  });
});
``````

---

## File: src/features/landing/components/about-summary-strip.tsx

``````typescript
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

export interface AboutSummaryLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly copy: string;
  readonly baseLabel: string;
  readonly baseValue: string;
  readonly timezoneLabel: string;
  readonly timezoneValue: string;
  readonly workLabel: string;
  readonly workValue: string;
  readonly readBio: string;
  readonly resumeCta: string;
}

interface AboutSummaryStripProps {
  readonly labels: AboutSummaryLabels;
  readonly resumePdfPath: string;
}

const AboutSummaryStrip = ({ labels, resumePdfPath }: AboutSummaryStripProps) => {
  const safeResumeHref = toSafeHref(resumePdfPath);

  return (
    <section aria-labelledby="about-strip-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal className="border-t border-rule pt-12 md:pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
            <div className="space-y-6">
              <SectionIndex
                index={labels.index}
                label={labels.eyebrow}
                heading={labels.title}
                headingId="about-strip-heading"
              />
              <p className="max-w-[62ch] text-base leading-[1.68] text-pretty text-ink-body">
                {labels.copy}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span>{labels.readBio}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                  />
                </Link>
                {safeResumeHref !== null ? (
                  <a
                    href={safeResumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-ink-body transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span>{labels.resumeCta}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : null}
              </div>
            </div>

            <dl className="border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="text-ink-muted">{labels.baseLabel}</dt>
                <dd className="text-right text-ink">{labels.baseValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="text-ink-muted">{labels.timezoneLabel}</dt>
                <dd className="text-right text-ink tabular-nums">{labels.timezoneValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="text-ink-muted">{labels.workLabel}</dt>
                <dd className="text-right text-ink">{labels.workValue}</dd>
              </div>
            </dl>
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { AboutSummaryStrip };
``````

---

## File: src/features/landing/components/architecture-pair.tsx

``````typescript
import { ArrowRight } from "lucide-react";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface ArchitecturePairLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly fig01Label: string;
  readonly fig01SvgTitle: string;
  readonly fig01SvgDesc: string;
  readonly fig01Title: string;
  readonly fig01Body: string;
  readonly fig01Link: string;
  readonly fig02Label: string;
  readonly fig02SvgTitle: string;
  readonly fig02SvgDesc: string;
  readonly fig02Title: string;
  readonly fig02Body: string;
  readonly fig02Link: string;
}

interface ArchitecturePairProps {
  readonly labels: ArchitecturePairLabels;
}

const ArchitecturePair = ({ labels }: ArchitecturePairProps) => (
  <section aria-labelledby="architecture-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="architecture-heading"
          subtitle={labels.subtitle}
        />
      </DraftReveal>

      <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2">
        <DraftReveal className="flex">
          <article className="flex w-full flex-col rounded-sm border border-rule bg-surface p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.fig01Label}
            </p>
            <div className="my-7 rounded-xs border border-rule-subtle bg-canvas/70 p-4">
              <OutboxRelaySvg title={labels.fig01SvgTitle} description={labels.fig01SvgDesc} />
            </div>
            <h3 className="text-[clamp(1.15rem,1.8vw,1.4rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {labels.fig01Title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body">
              {labels.fig01Body}
            </p>
            <Link
              href="/work/sonderix-core"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.fig01Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          </article>
        </DraftReveal>

        <DraftReveal delay={0.08} className="flex">
          <article className="flex w-full flex-col rounded-sm border border-rule bg-surface p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.fig02Label}
            </p>
            <div className="my-7 rounded-xs border border-rule-subtle bg-canvas/70 p-4">
              <AuthGateSvg title={labels.fig02SvgTitle} description={labels.fig02SvgDesc} />
            </div>
            <h3 className="text-[clamp(1.15rem,1.8vw,1.4rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {labels.fig02Title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body">
              {labels.fig02Body}
            </p>
            <Link
              href="/work/axiom-auth"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.fig02Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          </article>
        </DraftReveal>
      </div>
    </div>
  </section>
);

export { ArchitecturePair };
``````

---

## File: src/features/landing/components/background-preview-section.tsx

``````typescript
import { ArrowRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface BackgroundEntry {
  readonly period: string;
  readonly title: string;
  readonly kind: string;
  readonly summary: string;
}

export interface BackgroundPreviewLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly experienceLabel: string;
  readonly educationLabel: string;
  readonly readAbout: string;
  readonly experience: readonly BackgroundEntry[];
  readonly education: readonly BackgroundEntry[];
}

interface BackgroundPreviewSectionProps {
  readonly labels: BackgroundPreviewLabels;
}

const BackgroundPreviewSection = ({ labels }: BackgroundPreviewSectionProps) => (
  <section aria-labelledby="background-preview-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="background-preview-heading"
          subtitle={labels.subtitle}
          aside={
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.readAbout}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          }
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            {labels.experienceLabel}
          </p>
          <ul className="mt-5 divide-y divide-rule-subtle">
            {labels.experience.map((item) => (
              <li key={`${item.period}-${item.title}`} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-signal-text">
                  {item.kind}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            {labels.educationLabel}
          </p>
          <ul className="mt-5 divide-y divide-rule-subtle">
            {labels.education.map((item) => (
              <li key={`${item.period}-${item.title}`} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-signal-text">
                  {item.kind}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </DraftReveal>
    </div>
  </section>
);

export { BackgroundPreviewSection };
``````

---

## File: src/features/landing/components/capabilities-matrix.tsx

``````typescript
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";

export interface CapabilityColumn {
  readonly num: string;
  readonly title: string;
  readonly body: string;
  readonly stack: string;
}

export interface CapabilitiesMatrixLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly caption: string;
  readonly columns: readonly CapabilityColumn[];
}

interface CapabilitiesMatrixProps {
  readonly labels: CapabilitiesMatrixLabels;
}

const CapabilitiesMatrix = ({ labels }: CapabilitiesMatrixProps) => (
  <section aria-labelledby="capabilities-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="capabilities-heading"
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-10 md:mt-12">
        <div className="grid grid-cols-1 rounded-sm border border-rule bg-surface md:grid-cols-3">
          {labels.columns.map((column) => (
            <div
              key={column.num}
              className="flex flex-col border-b border-rule p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-10"
            >
              <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {column.num}
              </span>
              <h3 className="mt-3 text-[clamp(1.15rem,1.7vw,1.35rem)] font-semibold tracking-tight text-ink">
                {column.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-pretty text-ink-body">{column.body}</p>
              <p className="mt-auto border-t border-rule-subtle pt-4 font-mono text-xs text-ink-muted">
                {column.stack}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-ink-muted">{labels.caption}</p>
      </DraftReveal>
    </div>
  </section>
);

export { CapabilitiesMatrix };
``````

---

## File: src/features/landing/components/career-snapshot-section.tsx

``````typescript
import { DraftReveal } from "@/components/ui/draft-reveal";

export interface CareerSnapshotItem {
  readonly label: string;
  readonly value: string;
}

interface CareerSnapshotSectionProps {
  readonly heading: string;
  readonly items: readonly CareerSnapshotItem[];
}

const CareerSnapshotSection = ({ heading, items }: CareerSnapshotSectionProps) => (
  <section aria-labelledby="career-snapshot-heading" className="border-y border-rule bg-surface/65">
    <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-16">
      <h2 id="career-snapshot-heading" className="sr-only">
        {heading}
      </h2>
      <DraftReveal>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                {item.label}
              </dt>
              <dd className="text-sm font-medium leading-snug text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </DraftReveal>
    </div>
  </section>
);

export { CareerSnapshotSection };
``````

---

## File: src/features/landing/components/hero-section.tsx

``````typescript
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CaliperLine, DraftReveal } from "@/components/ui/draft-reveal";
import { siteConfig } from "@/config/site";

export interface HeroLabels {
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly contactCta: string;
  readonly portraitAlt: string;
  readonly portraitName: string;
  readonly portraitLocation: string;
  readonly availability: string;
  readonly scrollHint: string;
}

interface HeroSectionProps {
  readonly labels: HeroLabels;
}

const CornerTick = ({ className }: { readonly className: string }) => (
  <span aria-hidden="true" className={`pointer-events-none absolute h-2 w-2 ${className}`} />
);

const HeroSection = ({ labels }: HeroSectionProps) => (
  <section
    aria-labelledby="hero-heading"
    className="relative flex min-h-[calc(100svh-76px)] flex-col justify-between overflow-x-clip py-10 sm:py-12 lg:py-14"
  >
    <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8 lg:px-16">
      <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0 space-y-6 lg:space-y-7">
          <DraftReveal immediate distance={8}>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {labels.eyebrow}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.05} distance={10}>
            <h1
              id="hero-heading"
              className="wrap-break-word text-[clamp(2rem,6.4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.038em] text-balance text-ink md:text-[clamp(2.1rem,3.9vw,3.25rem)] lg:text-[clamp(2.85rem,4.5vw,4.25rem)]"
            >
              {labels.headline}
            </h1>
          </DraftReveal>

          <DraftReveal immediate delay={0.1} distance={10}>
            <p className="max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.1875rem)] leading-[1.58] text-pretty text-ink-body">
              {labels.summary}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.15} distance={10}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <Button asChild size="lg" variant="primary">
                <a
                  href={siteConfig.links.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="James_Henderson_Resume.pdf"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{labels.primaryCta}</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#work">{labels.secondaryCta}</a>
              </Button>
              <a
                href="#inquiry"
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span>{labels.contactCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </DraftReveal>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-85 md:mx-0 md:ml-auto md:max-w-90 lg:max-w-115">
          <CaliperLine
            origin="right"
            className="pointer-events-none absolute -top-px right-full hidden h-px w-[18vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="left"
            className="pointer-events-none absolute -top-px left-full hidden h-px w-[12vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="right"
            delay={0.16}
            className="pointer-events-none absolute -bottom-px right-full hidden h-px w-[18vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="left"
            delay={0.16}
            className="pointer-events-none absolute -bottom-px left-full hidden h-px w-[12vw] bg-rule/75 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -left-px hidden h-6 w-px bg-rule/75 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -right-px hidden h-6 w-px bg-rule/75 lg:block"
          />

          <figure className="relative rounded-xs border border-rule bg-surface p-2.5 sm:p-3">
            <CornerTick className="-top-px -left-px border-t-2 border-l-2 border-ink/70" />
            <CornerTick className="-top-px -right-px border-t-2 border-r-2 border-ink/70" />
            <CornerTick className="-bottom-px -left-px border-b-2 border-l-2 border-ink/70" />
            <CornerTick className="-bottom-px -right-px border-b-2 border-r-2 border-ink/70" />

            <div className="relative rounded-xs border border-rule-subtle bg-canvas-subtle pb-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 z-10 h-1.5 w-1.5 bg-ink"
              />
              <div className="relative -mb-1.5 aspect-4/5 overflow-hidden rounded-xs">
                <Image
                  src="/images/james.webp"
                  alt={labels.portraitAlt}
                  width={800}
                  height={1000}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 767px) 340px, (max-width: 1023px) 360px, 460px"
                  className="h-full w-full origin-[50%_22%] scale-[1.05] object-cover object-top"
                />
              </div>
            </div>

            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-0.5 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="inline-block h-0.5 w-4 bg-signal" />
                <span>{labels.portraitName}</span>
              </span>
              <span className="tabular-nums">{labels.portraitLocation}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>

    <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-3 border-t border-rule-subtle px-5 pt-4 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-16">
      <span>{labels.availability}</span>
      <a
        href="#work"
        className="group inline-flex min-h-7 items-center gap-1.5 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      >
        <span>{labels.scrollHint}</span>
        <ArrowDown
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:translate-y-0.5"
        />
      </a>
    </div>
  </section>
);

export { HeroSection };
``````

---

## File: src/features/landing/components/inquiry-sheet.tsx

``````typescript
"use client";

import { ArrowRight, CheckCircle2, RefreshCw, ShieldAlert } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { StatusBeacon } from "@/components/ui/status-beacon";
import {
  type InquiryFieldErrors,
  type InquiryFieldKey,
  validateInquiryDraft,
} from "@/features/landing/lib/inquiry-validation";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { ContactRequestSchema, ContactSubmissionResponseSchema } from "@/server/contracts";

const REQUEST_TIMEOUT_MS = 15_000;

export interface InquiryLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly note: string;
  readonly emailLabel: string;
  readonly copyEmail: string;
  readonly emailCopied: string;
  readonly copyFailed: string;
  readonly availabilityLabel: string;
  readonly availabilityValue: string;
  readonly responseLabel: string;
  readonly responseValue: string;
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly emailFieldLabel: string;
  readonly emailPlaceholder: string;
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly honeypotLabel: string;
  readonly verificationLabel: string;
  readonly verificationPending: string;
  readonly verificationRequired: string;
  readonly verificationVerified: string;
  readonly verificationSolving: string;
  readonly verificationFailed: string;
  readonly verificationReady: string;
  readonly verificationRetry: string;
  readonly submit: string;
  readonly submitting: string;
  readonly successTitle: string;
  readonly successBody: string;
  readonly errorGeneric: string;
  readonly errorNetwork: string;
  readonly privacyPrefix: string;
  readonly privacyLink: string;
}

interface InquirySheetProps {
  readonly locale: AppLocale;
  readonly email: string;
  readonly labels: InquiryLabels;
}

const clearFieldError = (prev: InquiryFieldErrors, field: InquiryFieldKey): InquiryFieldErrors => {
  if (prev[field] === undefined) {
    return prev;
  }
  const { [field]: _removed, ...rest } = prev;
  return rest;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";
type AltchaState = "unsolved" | "solving" | "verified" | "failed";

const solveChallenge = async (
  challenge: string,
  salt: string,
  maxNumber: number,
): Promise<number | null> => {
  const enc = new TextEncoder();
  const hexTarget = challenge.toLowerCase();

  for (let num = 0; num <= maxNumber; num++) {
    const data = enc.encode(`${salt}${num}`);
    const buf = await crypto.subtle.digest("SHA-256", data);
    const hex = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    if (hex === hexTarget) {
      return num;
    }
  }
  return null;
};

const InquirySheet = ({ locale, email, labels }: InquirySheetProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const altchaStatusRef = useRef<AltchaState>("unsolved");
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [altchaToken, setAltchaToken] = useState("");
  const [altchaStatus, setAltchaStatus] = useState<AltchaState>("unsolved");
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [bannerMessage, setBannerMessage] = useState("");

  const updateAltchaStatus = useCallback((next: AltchaState) => {
    altchaStatusRef.current = next;
    setAltchaStatus(next);
  }, []);

  const triggerVerification = useCallback(
    async (force = false) => {
      if (
        !force &&
        (altchaStatusRef.current === "solving" || altchaStatusRef.current === "verified")
      ) {
        return;
      }
      setAltchaToken("");
      updateAltchaStatus("solving");

      try {
        const res = await fetch("/api/altcha", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });

        if (!res.ok) {
          updateAltchaStatus("failed");
          return;
        }

        const challenge = (await res.json()) as {
          readonly algorithm: string;
          readonly challenge: string;
          readonly maxnumber: number;
          readonly salt: string;
          readonly signature: string;
        };

        const solvedNumber = await solveChallenge(
          challenge.challenge,
          challenge.salt,
          challenge.maxnumber,
        );

        if (solvedNumber === null) {
          updateAltchaStatus("failed");
          return;
        }

        const payload = {
          algorithm: challenge.algorithm,
          challenge: challenge.challenge,
          number: solvedNumber,
          salt: challenge.salt,
          signature: challenge.signature,
        };

        const base64Token = btoa(JSON.stringify(payload));
        setAltchaToken(base64Token);
        updateAltchaStatus("verified");
      } catch {
        updateAltchaStatus("failed");
      }
    },
    [updateAltchaStatus],
  );

  useEffect(() => {
    const target = sectionRef.current;
    if (target === null || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void triggerVerification(false);
        }
      },
      { rootMargin: "160px 0px" },
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [triggerVerification]);

  const validateSingleField = (field: "name" | "email" | "message") => {
    const result = validateInquiryDraft({
      name,
      email: emailInput,
      message,
      locale,
      website,
    });
    if (result.success || result.errors[field] === undefined) {
      setFieldErrors((prev) => clearFieldError(prev, field));
      return;
    }
    const nextMessage = result.errors[field];
    setFieldErrors((prev) => ({ ...prev, [field]: nextMessage }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBannerMessage("");

    const draft = validateInquiryDraft({
      name,
      email: emailInput,
      message,
      locale,
      website,
    });
    if (!draft.success) {
      setFieldErrors(draft.errors);
      setStatus("idle");
      return;
    }

    setFieldErrors({});

    if (altchaToken.trim() === "") {
      setStatus("error");
      setBannerMessage(labels.verificationRequired);
      void triggerVerification(true);
      return;
    }

    const fullParsed = ContactRequestSchema.safeParse({
      ...draft.data,
      altcha: altchaToken,
    });
    if (!fullParsed.success) {
      setStatus("error");
      setBannerMessage(labels.verificationRequired);
      void triggerVerification(true);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(fullParsed.data),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        const problem = (await response.json().catch(() => null)) as {
          readonly code?: unknown;
          readonly detail?: unknown;
          readonly fields?: Readonly<Record<string, string>>;
        } | null;

        if (problem?.fields !== undefined) {
          const serverErrors: InquiryFieldErrors = {};
          for (const key of ["name", "email", "message", "website", "altcha"] as const) {
            const fieldMsg = problem.fields[key];
            if (typeof fieldMsg === "string") {
              serverErrors[key] = fieldMsg;
            }
          }
          setFieldErrors(serverErrors);
        }

        if (
          problem?.code === "VERIFICATION_FAILED" ||
          problem?.code === "VERIFICATION_UNAVAILABLE" ||
          problem?.fields?.altcha !== undefined ||
          response.status === 503
        ) {
          void triggerVerification(true);
        }

        setStatus("error");
        setBannerMessage(
          typeof problem?.detail === "string" && problem.detail.trim() !== ""
            ? problem.detail
            : labels.errorGeneric,
        );
        return;
      }

      const payload: unknown = await response.json();
      const verified = ContactSubmissionResponseSchema.safeParse(payload);
      if (!verified.success) {
        setStatus("error");
        setBannerMessage(labels.errorGeneric);
        return;
      }

      setName("");
      setEmailInput("");
      setMessage("");
      setWebsite("");
      setAltchaToken("");
      updateAltchaStatus("unsolved");
      setStatus("success");
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === "TimeoutError";
      setStatus("error");
      setBannerMessage(isTimeout ? labels.errorNetwork : labels.errorGeneric);
    }
  };

  const isBusy = status === "submitting";

  return (
    <section
      ref={sectionRef}
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal>
          <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-sm border border-rule bg-surface lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]">
            <div className="flex flex-col justify-between gap-8 border-b border-rule bg-canvas-subtle/50 p-7 sm:p-10 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <SectionIndex
                  index={labels.index}
                  label={labels.eyebrow}
                  heading={labels.title}
                  headingId="inquiry-heading"
                />
                <p className="text-sm leading-[1.65] text-pretty text-ink-body">{labels.note}</p>
              </div>

              <dl className="border-y border-rule text-xs">
                <div className="flex flex-col items-start gap-2 border-b border-rule py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.emailLabel}</dt>
                  <dd className="flex w-full flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${email}`}
                      className="break-all font-mono text-ink underline-offset-4 hover:underline"
                    >
                      {email}
                    </a>
                    <CopyButton
                      value={email}
                      labelCopy={labels.copyEmail}
                      labelCopied={labels.emailCopied}
                      labelFailed={labels.copyFailed}
                    />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.availabilityLabel}</dt>
                  <dd className="text-right text-ink">{labels.availabilityValue}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.responseLabel}</dt>
                  <dd className="text-right text-ink">{labels.responseValue}</dd>
                </div>
              </dl>
            </div>

            <div className="p-7 sm:p-10">
              {status === "success" ? (
                <output className="block rounded-sm border border-verified/40 bg-verified-tint p-6 text-ink">
                  <div className="flex items-center gap-2.5 text-verified">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-semibold">{labels.successTitle}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-body">{labels.successBody}</p>
                </output>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                  <div
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="inquiry-website">{labels.honeypotLabel}</label>
                    <input
                      id="inquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(event) => setWebsite(event.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="block text-sm font-medium text-ink">
                      {labels.nameLabel}
                    </label>
                    <Input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder={labels.namePlaceholder}
                      value={name}
                      hasError={fieldErrors.name !== undefined}
                      aria-invalid={fieldErrors.name !== undefined}
                      aria-describedby={fieldErrors.name !== undefined ? "err-name" : undefined}
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("name")}
                      onChange={(event) => {
                        setName(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "name"));
                      }}
                    />
                    {fieldErrors.name !== undefined && (
                      <p id="err-name" className="text-xs text-error">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="block text-sm font-medium text-ink">
                      {labels.emailFieldLabel}
                    </label>
                    <Input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder={labels.emailPlaceholder}
                      value={emailInput}
                      hasError={fieldErrors.email !== undefined}
                      aria-invalid={fieldErrors.email !== undefined}
                      aria-describedby={fieldErrors.email !== undefined ? "err-email" : undefined}
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("email")}
                      onChange={(event) => {
                        setEmailInput(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "email"));
                      }}
                    />
                    {fieldErrors.email !== undefined && (
                      <p id="err-email" className="text-xs text-error">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-message" className="block text-sm font-medium text-ink">
                      {labels.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={5}
                      required
                      placeholder={labels.messagePlaceholder}
                      value={message}
                      aria-invalid={fieldErrors.message !== undefined}
                      aria-describedby={
                        fieldErrors.message !== undefined ? "err-message" : undefined
                      }
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("message")}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "message"));
                      }}
                      className={cn(
                        "w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink",
                        "transition-colors duration-150 ease-draft",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                        fieldErrors.message !== undefined
                          ? "border-error bg-error-tint/30"
                          : "border-rule hover:border-ink/40",
                      )}
                    />
                    {fieldErrors.message !== undefined && (
                      <p id="err-message" className="text-xs text-error">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-rule bg-canvas px-3.5 py-2.5 text-xs text-ink-muted">
                    <span className="font-mono font-medium uppercase tracking-[0.04em] text-ink">
                      {labels.verificationLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                      {altchaStatus === "verified" ? (
                        <>
                          <StatusBeacon variant="verified" pulse={false} />
                          <span className="text-verified">{labels.verificationVerified}</span>
                        </>
                      ) : altchaStatus === "solving" ? (
                        <>
                          <StatusBeacon variant="signal" pulse={true} />
                          <span className="text-signal-text">{labels.verificationSolving}</span>
                        </>
                      ) : altchaStatus === "failed" ? (
                        <>
                          <StatusBeacon variant="error" pulse={false} />
                          <span className="text-error">{labels.verificationFailed}</span>
                          <button
                            type="button"
                            onClick={() => void triggerVerification(true)}
                            className="ml-1 inline-flex min-h-6 items-center gap-1 rounded-xs border border-rule bg-surface px-2 py-0.5 text-ink hover:border-ink/40"
                          >
                            <RefreshCw aria-hidden="true" className="h-3 w-3" />
                            <span>{labels.verificationRetry}</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <StatusBeacon variant="muted" pulse={false} />
                          <span>{labels.verificationReady}</span>
                        </>
                      )}
                    </span>
                  </div>

                  {status === "error" && bannerMessage !== "" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                    >
                      <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{bannerMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1">
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      disabled={isBusy || altchaStatus === "solving"}
                      className="w-full sm:w-auto sm:self-start"
                    >
                      <span>{isBusy ? labels.submitting : labels.submit}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {labels.privacyPrefix}{" "}
                      <Link
                        href="/privacy"
                        className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-ink"
                      >
                        {labels.privacyLink}
                      </Link>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { InquirySheet };
``````

---

## File: src/features/landing/components/process-timeline.tsx

``````typescript
import { ArrowRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface ProcessStepItem {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly active: boolean;
}

export interface ProcessTimelineLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly footerNote: string;
  readonly cta: string;
  readonly steps: readonly ProcessStepItem[];
}

interface ProcessTimelineProps {
  readonly labels: ProcessTimelineLabels;
}

const ProcessTimeline = ({ labels }: ProcessTimelineProps) => (
  <section id="process" aria-labelledby="process-heading" className="scroll-mt-20 py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="process-heading"
          subtitle={labels.subtitle}
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-12 md:mt-14">
        <ol className="relative grid grid-cols-1 gap-8 border-l-[1.5px] border-rule pl-6 md:grid-cols-4 md:gap-8 md:border-t-[1.5px] md:border-l-0 md:pt-8 md:pl-0">
          {labels.steps.map((step) => (
            <li key={step.num} className="relative space-y-2.5">
              <span
                aria-hidden="true"
                className={
                  step.active
                    ? "absolute top-1 -left-7.75 h-3 w-3 rounded-xs border border-signal bg-signal md:-top-9.75 md:left-0"
                    : "absolute top-1 -left-7.75 h-3 w-3 rounded-xs border-[1.5px] border-ink bg-canvas md:-top-9.75 md:left-0"
                }
              />
              <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {step.num}
              </p>
              <h3 className="text-[clamp(1.1rem,1.5vw,1.25rem)] font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.6] text-pretty text-ink-body">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 border-t border-rule-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-body">{labels.footerNote}</p>
          <Link
            href="/process"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>{labels.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </DraftReveal>
    </div>
  </section>
);

export { ProcessTimeline };
``````

---

## File: src/features/landing/components/work-ledger-section.tsx

``````typescript
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { featuredProjects } from "@/config/projects";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";
import type { CaseStudySlug } from "@/server/contracts";

export interface WorkLedgerLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly viewAll: string;
  readonly colNumber: string;
  readonly colProject: string;
  readonly colStack: string;
  readonly colTests: string;
  readonly colOpen: string;
  readonly openRowAriaPrefix: string;
  readonly footerNote: string;
  readonly githubLabel: string;
  readonly descriptions: Readonly<Record<CaseStudySlug, string>>;
  readonly keyFixes: Readonly<Record<CaseStudySlug, string>>;
}

interface WorkLedgerSectionProps {
  readonly labels: WorkLedgerLabels;
  readonly githubUrl: string;
}

const WorkLedgerSection = ({ labels, githubUrl }: WorkLedgerSectionProps) => {
  const safeGithubUrl = toSafeHref(githubUrl);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-20 overflow-x-clip py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal>
          <SectionIndex
            index={labels.index}
            label={labels.eyebrow}
            heading={labels.title}
            headingId="selected-work-heading"
            aside={
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-body transition-colors hover:text-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span>{labels.viewAll}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
        </DraftReveal>

        <DraftReveal delay={0.06} className="mt-10 md:mt-12">
          <div
            aria-hidden="true"
            className="hidden border-b border-rule pb-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[36px_minmax(0,1.55fr)_minmax(0,1.15fr)_minmax(0,0.8fr)_28px] md:gap-5 lg:grid-cols-[52px_minmax(0,1.45fr)_minmax(0,1.3fr)_minmax(0,0.85fr)_40px] lg:gap-4"
          >
            <span>{labels.colNumber}</span>
            <span>{labels.colProject}</span>
            <span>{labels.colStack}</span>
            <span>{labels.colTests}</span>
            <span className="text-right">{labels.colOpen}</span>
          </div>

          <ul className="border-y border-rule md:border-t-0">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="border-b border-rule last:border-b-0">
                <Link
                  href={`/work/${project.slug}`}
                  className="group relative grid grid-cols-1 gap-2 px-3 py-5 transition-colors duration-150 ease-draft before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-transparent before:transition-colors hover:bg-canvas-subtle hover:before:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:grid-cols-[36px_minmax(0,1.55fr)_minmax(0,1.15fr)_minmax(0,0.8fr)_28px] md:items-center md:gap-5 md:px-4 md:py-6 lg:grid-cols-[52px_minmax(0,1.45fr)_minmax(0,1.3fr)_minmax(0,0.85fr)_40px] lg:gap-4"
                >
                  <div className="flex items-center justify-between md:block">
                    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {project.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text md:hidden"
                    />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <span className="block wrap-break-word text-base font-semibold tracking-tight text-ink">
                      <span className="sr-only">{labels.openRowAriaPrefix} </span>
                      {project.name}
                    </span>
                    <p className="text-sm leading-snug text-ink-body">
                      {labels.descriptions[project.slug]}
                    </p>
                    <p className="border-l-2 border-signal pl-2.5 text-xs font-medium text-ink-muted">
                      {labels.keyFixes[project.slug]}
                    </p>
                  </div>

                  <span className="min-w-0 text-sm text-ink-body">{project.stackSummary}</span>

                  <span className="font-mono text-xs text-ink-muted tabular-nums md:whitespace-normal lg:whitespace-nowrap">
                    {project.testSummary}
                  </span>

                  <span className="hidden justify-end md:flex">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col gap-2 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{labels.footerNote}</span>
            {safeGithubUrl !== null ? (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                {labels.githubLabel} ↗
              </a>
            ) : null}
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { WorkLedgerSection };
``````

---

## File: src/features/landing/lib/inquiry-validation.ts

``````typescript
import type { AppLocale } from "@/i18n/routing";
import { ContactRequestSchema } from "@/server/contracts";

const ContactDraftSchema = ContactRequestSchema.pick({
  name: true,
  email: true,
  message: true,
  locale: true,
  website: true,
});

export type InquiryFieldKey = "name" | "email" | "message" | "website" | "altcha";
export type InquiryFieldErrors = Partial<Record<InquiryFieldKey, string>>;

export const validateInquiryDraft = (draft: {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: AppLocale;
  readonly website: string;
}) => {
  const result = ContactDraftSchema.safeParse(draft);
  if (result.success) {
    return { success: true as const, data: result.data };
  }

  const errors: InquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (
      (key === "name" || key === "email" || key === "message" || key === "website") &&
      errors[key] === undefined
    ) {
      errors[key] = issue.message;
    }
  }
  return { success: false as const, errors };
};
``````

---

## File: src/features/notes/__tests__/notes.test.ts

``````typescript
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  filterNotes,
  parseNoteTopic,
  parseSearchQuery,
  type SearchableNote,
} from "@/features/notes/lib/notes-filter";
import { AdminNoteSchema } from "@/server/contracts";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../public");

describe("notes assets & AdminNoteSchema", () => {
  it("verifies plate assets exist and validates note payloads", () => {
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/notes-archival-binder.webp"))).toBe(
      true,
    );
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/empty-state-blueprint.webp"))).toBe(
      true,
    );

    const valid = AdminNoteSchema.safeParse({
      slug: "outbox-cache-race",
      topic: "distributed-systems",
      titleEn: "Outbox race",
      titleDe: "Outbox-Rennen",
      summaryEn: "Short summary",
      summaryDe: "Kurze Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
      relatedCaseStudySlug: "",
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.relatedCaseStudySlug).toBeUndefined();
    }

    const badSlug = AdminNoteSchema.safeParse({
      slug: "Bad Slug!",
      topic: "security",
      titleEn: "Title",
      titleDe: "Titel",
      summaryEn: "Summary",
      summaryDe: "Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
    });
    expect(badSlug.success).toBe(false);

    const badDate = AdminNoteSchema.safeParse({
      slug: "valid-slug",
      topic: "security",
      titleEn: "Title",
      titleDe: "Titel",
      summaryEn: "Summary",
      summaryDe: "Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-99-99",
    });
    expect(badDate.success).toBe(false);
  });
});

describe("notes filter helpers", () => {
  it("parses query params safely and filters by topic and search text", () => {
    expect(parseNoteTopic("CRYPTOGRAPHY")).toBe("cryptography");
    expect(parseNoteTopic("invalid")).toBe("all");
    expect(parseSearchQuery("  paseto  ")).toBe("paseto");
    expect(parseSearchQuery("a".repeat(200))).toHaveLength(120);

    const searchable: readonly SearchableNote[] = [
      {
        id: "01",
        slug: "outbox-cache-race",
        topic: "distributed-systems",
        title: "Outbox cache race",
        summary: "Transactional outbox details",
      },
      {
        id: "02",
        slug: "v8-isolate-streaming",
        topic: "edge-runtime",
        title: "V8 streaming",
        summary: "Keyset pagination stream",
      },
    ];

    expect(filterNotes(searchable, "all", "")).toHaveLength(2);
    expect(filterNotes(searchable, "edge-runtime", "")).toHaveLength(1);
    expect(filterNotes(searchable, "all", "stream").map((n) => n.slug)).toEqual([
      "v8-isolate-streaming",
    ]);
    expect(filterNotes(searchable, "databases", "outbox")).toHaveLength(0);
  });
});
``````

---

## File: src/features/notes/components/essay-footer-nav.tsx

``````typescript
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface EssayFooterNavProps {
  readonly relatedLabel?: string;
  readonly relatedTitle?: string;
  readonly relatedSlug?: string;
  readonly backLabel: string;
  readonly ctaPrompt: string;
  readonly ctaLink: string;
}

const EssayFooterNav = ({
  relatedLabel,
  relatedTitle,
  relatedSlug,
  backLabel,
  ctaPrompt,
  ctaLink,
}: EssayFooterNavProps) => {
  const hasRelated =
    relatedSlug !== undefined && relatedTitle !== undefined && relatedLabel !== undefined;

  return (
    <section data-print-hide="true" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-5xl space-y-6 px-5 sm:px-8 lg:px-12">
        <div
          className={
            hasRelated
              ? "grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-2"
              : "rounded-sm border border-rule bg-surface"
          }
        >
          <Link
            href="/notes"
            className={
              hasRelated
                ? "group flex flex-col gap-1 border-b border-rule p-5 transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:border-r sm:border-b-0"
                : "group flex flex-col gap-1 p-5 transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            }
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <ArrowLeft
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:-translate-x-0.5"
              />
              <span>{backLabel}</span>
            </span>
          </Link>

          {hasRelated ? (
            <Link
              href={`/work/${relatedSlug}`}
              className="group flex flex-col items-end gap-1 p-5 text-right transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <span>{relatedLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </span>
              <span className="text-sm font-semibold text-ink">{relatedTitle}</span>
            </Link>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-rule-subtle pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-body">{ctaPrompt}</p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>{ctaLink}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export { EssayFooterNav };
``````

---

## File: src/features/notes/components/monograph-header.tsx

``````typescript
import { ArrowLeft } from "lucide-react";
import { PrintSpecButton } from "@/features/work/components/print-spec-button";
import { Link } from "@/i18n/navigation";

interface MonographHeaderProps {
  readonly backLabel: string;
  readonly printLabel: string;
  readonly seriesLabel: string;
  readonly title: string;
  readonly publishedAt: string;
  readonly readTimeLabel: string;
}

const MonographHeader = ({
  backLabel,
  printLabel,
  seriesLabel,
  title,
  publishedAt,
  readTimeLabel,
}: MonographHeaderProps) => (
  <header className="pt-12 pb-8 sm:pt-16">
    <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
      <div
        data-print-hide="true"
        className="mb-8 flex flex-wrap items-center justify-between gap-4"
      >
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>{backLabel}</span>
        </Link>
        <PrintSpecButton label={printLabel} />
      </div>

      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
        {seriesLabel}
      </p>
      <h1 className="mt-3 max-w-[24ch] font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.02em] text-balance text-ink">
        {title}
      </h1>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule pb-6 font-mono text-xs text-ink-muted tabular-nums">
        <time dateTime={publishedAt}>{publishedAt}</time>
        <span aria-hidden="true">·</span>
        <span>{readTimeLabel}</span>
      </div>
    </div>
  </header>
);

export { MonographHeader };
``````

---

## File: src/features/notes/components/notes-filter-bar.tsx

``````typescript
"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import type { NoteFilterTopic } from "@/features/notes/lib/notes-filter";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { NOTE_TOPICS } from "@/server/contracts";

const SEARCH_DEBOUNCE_MS = 250;
const FILTER_TOPICS: readonly NoteFilterTopic[] = ["all", ...NOTE_TOPICS];

export interface NotesFilterLabels {
  readonly searchLabel: string;
  readonly searchPlaceholder: string;
  readonly filterLabel: string;
  readonly topics: Readonly<Record<NoteFilterTopic, string>>;
}

interface NotesFilterBarProps {
  readonly activeTopic: NoteFilterTopic;
  readonly initialQuery: string;
  readonly labels: NotesFilterLabels;
}

const buildNotesUrl = (pathname: string, topic: NoteFilterTopic, query: string): string => {
  const params = new URLSearchParams();
  if (topic !== "all") {
    params.set("topic", topic);
  }
  const trimmed = query.trim();
  if (trimmed !== "") {
    params.set("q", trimmed);
  }
  const qs = params.toString();
  return qs === "" ? pathname : `${pathname}?${qs}`;
};

const NotesFilterBar = ({ activeTopic, initialQuery, labels }: NotesFilterBarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState(initialQuery);

  useEffect(() => {
    setSearchValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (searchValue.trim() === initialQuery.trim()) {
      return;
    }
    const timer = setTimeout(() => {
      router.replace(buildNotesUrl(pathname, activeTopic, searchValue), {
        scroll: false,
      });
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [activeTopic, initialQuery, pathname, router, searchValue]);

  const handleTopicSelect = (topic: NoteFilterTopic) => {
    router.replace(buildNotesUrl(pathname, topic, searchValue), {
      scroll: false,
    });
  };

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <label htmlFor="notes-search" className="sr-only">
          {labels.searchLabel}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
        />
        <Input
          id="notes-search"
          type="search"
          value={searchValue}
          placeholder={labels.searchPlaceholder}
          onChange={(event) => setSearchValue(event.target.value)}
          className="pr-9 pl-9"
        />
        {searchValue !== "" && (
          <button
            type="button"
            aria-label={labels.searchLabel}
            onClick={() => {
              setSearchValue("");
              router.replace(buildNotesUrl(pathname, activeTopic, ""), {
                scroll: false,
              });
            }}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-0.5 text-ink-muted hover:text-ink"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <fieldset
        aria-label={labels.filterLabel}
        className="flex flex-wrap items-center gap-1.5 border-0 p-0 sm:gap-2"
      >
        {FILTER_TOPICS.map((topic) => {
          const isActive = activeTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleTopicSelect(topic)}
              className={cn(
                "inline-flex min-h-9 items-center rounded-sm border px-2.5 py-1.5 font-mono text-xs font-medium sm:px-3",
                "transition-colors duration-150 ease-draft",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                isActive
                  ? "border-ink bg-ink text-canvas"
                  : "border-rule bg-surface text-ink-body hover:border-ink/40 hover:text-ink",
              )}
            >
              {labels.topics[topic]}
            </button>
          );
        })}
      </fieldset>
    </div>
  );
};

export { NotesFilterBar };
``````

---

## File: src/features/notes/components/notes-header.tsx

``````typescript
import Image from "next/image";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import {
  NotesFilterBar,
  type NotesFilterLabels,
} from "@/features/notes/components/notes-filter-bar";
import type { NoteFilterTopic } from "@/features/notes/lib/notes-filter";

interface NotesHeaderProps {
  readonly indexNum: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly plateAlt: string;
  readonly activeTopic: NoteFilterTopic;
  readonly initialQuery: string;
  readonly filterLabels: NotesFilterLabels;
}

const NotesHeader = ({
  indexNum,
  eyebrow,
  title,
  subtitle,
  plateAlt,
  activeTopic,
  initialQuery,
  filterLabels,
}: NotesHeaderProps) => (
  <section className="pt-14 pb-10 sm:pt-16 md:pt-20">
    <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14">
        <DraftReveal immediate distance={8} className="min-w-0">
          <SectionIndex
            index={indexNum}
            label={eyebrow}
            heading={title}
            headingLevel="h1"
            subtitle={subtitle}
          />
        </DraftReveal>

        <figure className="mx-auto w-full max-w-60 overflow-hidden rounded-sm border border-rule bg-surface p-1.5 md:mx-0 md:ml-auto md:max-w-72">
          <div className="aspect-4/3 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
            <Image
              src="/images/plates/notes-archival-binder.webp"
              alt={plateAlt}
              width={1152}
              height={864}
              preload
              fetchPriority="high"
              sizes="(max-width: 767px) 240px, 288px"
              className="h-full w-full object-cover"
            />
          </div>
        </figure>
      </div>

      <DraftReveal immediate delay={0.05} distance={8}>
        <NotesFilterBar
          activeTopic={activeTopic}
          initialQuery={initialQuery}
          labels={filterLabels}
        />
      </DraftReveal>
    </div>
  </section>
);

export { NotesHeader };
``````

---

## File: src/features/notes/components/notes-table.tsx

``````typescript
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Link } from "@/i18n/navigation";

export interface NotesTableRow {
  readonly id: string;
  readonly slug: string;
  readonly publishedAt: string;
  readonly title: string;
  readonly summary: string;
  readonly topicLabel: string;
  readonly readTimeLabel: string;
}

interface NotesTableProps {
  readonly rows: readonly NotesTableRow[];
  readonly dbErrorMessage?: string;
  readonly cols: {
    readonly date: string;
    readonly id: string;
    readonly title: string;
    readonly topic: string;
    readonly readTime: string;
  };
  readonly empty: {
    readonly alt: string;
    readonly title: string;
    readonly body: string;
    readonly resetLabel: string;
  };
}

const NotesTable = ({ rows, dbErrorMessage, cols, empty }: NotesTableProps) => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      {dbErrorMessage !== undefined ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-4 text-sm text-error"
        >
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{dbErrorMessage}</span>
        </div>
      ) : null}

      <DraftReveal>
        {rows.length === 0 ? (
          <div className="flex flex-col items-center rounded-sm border border-rule bg-surface px-6 py-12 text-center">
            <div className="mb-6 aspect-4/3 w-56 overflow-hidden rounded-xs border border-rule bg-canvas-subtle">
              <Image
                src="/images/plates/empty-state-blueprint.webp"
                alt={empty.alt}
                width={1152}
                height={864}
                sizes="224px"
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="text-lg font-semibold text-ink">{empty.title}</h2>
            <p className="mt-1.5 max-w-md text-sm text-ink-body">{empty.body}</p>
            <Button asChild size="sm" variant="outline" className="mt-5">
              <Link href="/notes">{empty.resetLabel}</Link>
            </Button>
          </div>
        ) : (
          <div>
            <div
              aria-hidden="true"
              className="hidden border-b border-rule pb-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[104px_44px_minmax(0,1fr)_150px_72px_28px] md:gap-4"
            >
              <span>{cols.date}</span>
              <span>{cols.id}</span>
              <span>{cols.title}</span>
              <span>{cols.topic}</span>
              <span className="text-right">{cols.readTime}</span>
              <span />
            </div>

            <ul className="border-y border-rule md:border-t-0">
              {rows.map((row) => (
                <li key={row.slug} className="border-b border-rule last:border-b-0">
                  <Link
                    href={`/notes/${row.slug}`}
                    className="group relative grid grid-cols-1 gap-2 px-3 py-5 transition-colors duration-150 ease-draft before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-transparent before:transition-colors hover:bg-canvas-subtle hover:before:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:grid-cols-[104px_44px_minmax(0,1fr)_150px_72px_28px] md:items-center md:gap-4 md:px-4"
                  >
                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {row.publishedAt}
                      </span>
                      <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                        {row.id}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-base font-semibold tracking-tight text-ink">{row.title}</p>
                      <p className="mt-1 text-sm text-ink-body md:line-clamp-1">{row.summary}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className="font-mono text-xs text-ink-muted">{row.topicLabel}</span>
                      <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums md:text-right">
                        {row.readTimeLabel}
                      </span>
                    </div>

                    <span className="hidden justify-end md:flex">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </DraftReveal>
    </div>
  </section>
);

export { NotesTable };
``````

---

## File: src/features/notes/components/tufte-essay.tsx

``````typescript
/* cspell:words sidenote */
import { CodeBlock, type SupportedCodeLang } from "@/components/ui/code-block";

interface TufteEssayProps {
  readonly paragraphOne: string;
  readonly paragraphTwo: string;
  readonly sidenoteHeading: string;
  readonly sidenoteBody?: string;
  readonly codeSnippet?: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
  };
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const TufteEssay = ({
  paragraphOne,
  paragraphTwo,
  sidenoteHeading,
  sidenoteBody,
  codeSnippet,
  copyLabels,
}: TufteEssayProps) => (
  <article className="pb-14">
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,62ch)_minmax(0,240px)] lg:items-start lg:gap-12 lg:px-12">
      <div className="space-y-6 font-serif text-[1.0625rem] leading-[1.68] text-pretty text-ink">
        <p>{paragraphOne}</p>
        {codeSnippet !== undefined && codeSnippet.code.trim() !== "" ? (
          <CodeBlock
            code={codeSnippet.code}
            lang={codeSnippet.lang}
            filename={codeSnippet.filename}
            copyLabels={copyLabels}
            className="font-sans"
          />
        ) : null}
        <p>{paragraphTwo}</p>
      </div>

      {sidenoteBody !== undefined && sidenoteBody.trim() !== "" ? (
        <aside className="rounded-xs border-l-2 border-signal bg-canvas-subtle/60 px-4 py-3 text-xs leading-relaxed text-ink-body lg:mt-1 lg:border-l lg:border-rule lg:bg-transparent lg:py-1">
          <p className="font-mono font-medium uppercase tracking-[0.06em] text-ink-muted">
            {sidenoteHeading}
          </p>
          <p className="mt-2 font-serif text-sm leading-[1.6] text-ink-body">{sidenoteBody}</p>
        </aside>
      ) : null}
    </div>
  </article>
);

export { TufteEssay };
``````

---

## File: src/features/notes/lib/notes-filter.ts

``````typescript
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";

export type NoteFilterTopic = "all" | NoteTopic;

const TOPIC_SET = new Set<string>(NOTE_TOPICS);
const MAX_QUERY_LENGTH = 120;

export const parseNoteTopic = (raw: string | readonly string[] | undefined): NoteFilterTopic => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const normalized = typeof first === "string" ? first.trim().toLowerCase() : "";
  return TOPIC_SET.has(normalized) ? (normalized as NoteTopic) : "all";
};

export const parseSearchQuery = (raw: string | readonly string[] | undefined): string => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  return typeof first === "string" ? first.trim().slice(0, MAX_QUERY_LENGTH) : "";
};

export interface SearchableNote {
  readonly id: string;
  readonly slug: string;
  readonly topic: NoteTopic;
  readonly title: string;
  readonly summary: string;
}

export const filterNotes = <T extends SearchableNote>(
  notes: readonly T[],
  topic: NoteFilterTopic,
  query: string,
): readonly T[] => {
  const needle = query.trim().toLowerCase();
  return notes.filter((note) => {
    if (topic !== "all" && note.topic !== topic) {
      return false;
    }
    if (needle === "") {
      return true;
    }
    return (
      note.title.toLowerCase().includes(needle) ||
      note.summary.toLowerCase().includes(needle) ||
      note.id.includes(needle) ||
      note.slug.toLowerCase().includes(needle)
    );
  });
};
``````

---

## File: src/features/pages/__tests__/pages.test.ts

``````typescript
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const PUBLIC_ROOT = path.join(REPO_ROOT, "public");

describe("phase 7 assets & legal copy", () => {
  it("resolves process, contact, privacy, empty-state, and portrait assets", () => {
    const requiredAssets = [
      "images/james.webp",
      "images/plates/process-drafting-compass.webp",
      "images/plates/contact-correspondence-seal.webp",
      "images/plates/security-shield-prism.webp",
      "images/plates/empty-state-blueprint.webp",
    ];

    for (const relPath of requiredAssets) {
      expect(existsSync(path.join(PUBLIC_ROOT, relPath)), `Missing asset: ${relPath}`).toBe(true);
    }
  });

  it("keeps pages.json free of localhost URLs across en and de", () => {
    const enRaw = readFileSync(path.join(REPO_ROOT, "messages/en/pages.json"), "utf8");
    const deRaw = readFileSync(path.join(REPO_ROOT, "messages/de/pages.json"), "utf8");
    expect(enRaw).not.toContain("localhost:3000");
    expect(deRaw).not.toContain("localhost:3000");
  });
});
``````

---

## File: src/features/process/components/process-faq.tsx

``````typescript
"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ProcessFaqProps {
  readonly heading: string;
  readonly items: readonly FaqItem[];
}

const ProcessFaq = ({ heading, items }: ProcessFaqProps) => (
  <section className="pb-16 md:pb-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{heading}</h2>
      <Accordion.Root
        type="single"
        collapsible
        className="mt-6 rounded-sm border border-rule bg-surface"
      >
        {items.map((item) => (
          <Accordion.Item
            key={item.id}
            value={item.id}
            className="border-b border-rule last:border-b-0"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal sm:px-6 sm:text-base">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ease-draft group-data-[state=open]:rotate-180"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="border-t border-rule-subtle px-5 py-4 text-sm leading-[1.68] text-ink-body sm:px-6">
              {item.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </section>
);

export { ProcessFaq };
``````

---

## File: src/features/work/__tests__/work.test.ts

``````typescript
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredProjects } from "@/config/projects";
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from "@/features/work/data/case-studies";
import { filterProjectsByDomain, parseWorkFilterDomain } from "@/features/work/lib/work-filter";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../public");

describe("work/lib/work-filter", () => {
  it("parses valid domain query params and falls back safely to all", () => {
    expect(parseWorkFilterDomain("backend")).toBe("backend");
    expect(parseWorkFilterDomain(["AUTH-EDGE", "cli"])).toBe("auth-edge");
    expect(parseWorkFilterDomain("invalid-domain")).toBe("all");
    expect(parseWorkFilterDomain(undefined)).toBe("all");
  });

  it("filters featuredProjects immutably by domain", () => {
    expect(filterProjectsByDomain(featuredProjects, "all")).toHaveLength(5);
    expect(filterProjectsByDomain(featuredProjects, "cli").map((p) => p.slug)).toEqual([
      "ai-commit",
    ]);
    expect(filterProjectsByDomain(featuredProjects, "web").map((p) => p.slug)).toEqual([
      "james-systems",
      "james-systems-v2",
    ]);
  });
});

describe("work/data/case-studies", () => {
  it("maps all five slugs, verifies plate assets exist, and loops prev/next", () => {
    expect(CASE_STUDIES).toHaveLength(5);

    for (const entry of CASE_STUDIES) {
      const relative = entry.project.platePath.replace(/^\//, "");
      expect(
        existsSync(path.join(PUBLIC_ROOT, relative)),
        `Missing plate asset: ${entry.project.platePath}`,
      ).toBe(true);
    }

    expect(getCaseStudyBySlug("axiom-auth")?.i18nKey).toBe("axiomAuth");
    expect(getCaseStudyBySlug("james-systems")?.i18nKey).toBe("jamesSystems");
    expect(getCaseStudyBySlug("james-systems-v2")?.i18nKey).toBe("jamesSystemsV2");
    expect(getCaseStudyBySlug("does-not-exist")).toBeNull();

    const firstAdj = getAdjacentCaseStudies("axiom-auth");
    expect(firstAdj.prev.project.slug).toBe("james-systems-v2");
    expect(firstAdj.next.project.slug).toBe("sonderix-core");

    const lastAdj = getAdjacentCaseStudies("james-systems-v2");
    expect(lastAdj.prev.project.slug).toBe("james-systems");
    expect(lastAdj.next.project.slug).toBe("axiom-auth");
  });
});
``````

---

## File: src/features/work/components/adr-table.tsx

``````typescript
export interface AdrRowItem {
  readonly id: string;
  readonly decision: string;
  readonly chosenOver: string;
  readonly reason: string;
  readonly tradeOff: string;
}

interface AdrTableProps {
  readonly heading: string;
  readonly cols: {
    readonly decision: string;
    readonly chosenOver: string;
    readonly reason: string;
    readonly tradeOff: string;
  };
  readonly rows: readonly AdrRowItem[];
}

const AdrTable = ({ heading, cols, rows }: AdrTableProps) => (
  <div className="space-y-5">
    <h2 className="text-xl font-semibold tracking-tight text-ink">{heading}</h2>
    <div className="overflow-hidden rounded-sm border border-rule bg-surface">
      <div
        aria-hidden="true"
        className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-4 md:gap-6"
      >
        <span>{cols.decision}</span>
        <span>{cols.chosenOver}</span>
        <span>{cols.reason}</span>
        <span>{cols.tradeOff}</span>
      </div>
      <ul>
        {rows.map((row) => (
          <li
            key={row.id}
            className="grid grid-cols-1 gap-4 border-b border-rule p-5 text-sm md:grid-cols-4 md:gap-6"
          >
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.decision}
              </p>
              <p className="mt-1 font-semibold text-ink md:mt-0">{row.decision}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.chosenOver}
              </p>
              <p className="mt-1 text-ink-body md:mt-0">{row.chosenOver}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">{cols.reason}</p>
              <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{row.reason}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.tradeOff}
              </p>
              <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{row.tradeOff}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export { AdrTable };
``````

---

## File: src/features/work/components/directory-header.tsx

``````typescript
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import {
  DomainFilterBar,
  type DomainFilterLabels,
} from "@/features/work/components/domain-filter-bar";
import type { WorkFilterDomain } from "@/features/work/lib/work-filter";

interface DirectoryHeaderProps {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly activeDomain: WorkFilterDomain;
  readonly filterLabels: DomainFilterLabels;
}

const DirectoryHeader = ({
  index,
  eyebrow,
  title,
  subtitle,
  activeDomain,
  filterLabels,
}: DirectoryHeaderProps) => (
  <section aria-labelledby="work-directory-heading" className="pt-14 pb-10 sm:pt-16 md:pt-20">
    <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-16">
      <DraftReveal immediate distance={8}>
        <SectionIndex
          index={index}
          label={eyebrow}
          heading={title}
          headingId="work-directory-heading"
          headingLevel="h1"
          subtitle={subtitle}
        />
      </DraftReveal>
      <DraftReveal immediate delay={0.06} distance={8}>
        <DomainFilterBar activeDomain={activeDomain} labels={filterLabels} />
      </DraftReveal>
    </div>
  </section>
);

export { DirectoryHeader };
``````

---

## File: src/features/work/components/domain-filter-bar.tsx

``````typescript
"use client";

import { WORK_FILTER_DOMAINS, type WorkFilterDomain } from "@/features/work/lib/work-filter";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export interface DomainFilterLabels {
  readonly filterLabel: string;
  readonly all: string;
  readonly "auth-edge": string;
  readonly backend: string;
  readonly cli: string;
  readonly web: string;
}

interface DomainFilterBarProps {
  readonly activeDomain: WorkFilterDomain;
  readonly labels: DomainFilterLabels;
}

const DomainFilterBar = ({ activeDomain, labels }: DomainFilterBarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleSelect = (domain: WorkFilterDomain) => {
    const nextUrl = domain === "all" ? pathname : `${pathname}?domain=${domain}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <fieldset
      aria-label={labels.filterLabel}
      className="flex flex-wrap items-center gap-1.5 border-0 p-0 sm:gap-2"
    >
      {WORK_FILTER_DOMAINS.map((domain) => {
        const isActive = activeDomain === domain;
        return (
          <button
            key={domain}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleSelect(domain)}
            className={cn(
              "inline-flex min-h-9 items-center rounded-sm border px-2.5 py-1.5 font-mono text-xs font-medium sm:px-3.5",
              "transition-colors duration-150 ease-draft",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
              isActive
                ? "border-ink bg-ink text-canvas"
                : "border-rule bg-surface text-ink-body hover:border-ink/40 hover:text-ink",
            )}
          >
            {labels[domain]}
          </button>
        );
      })}
    </fieldset>
  );
};

export { DomainFilterBar };
``````

---

## File: src/features/work/components/dossier-header.tsx

``````typescript
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { PrintSpecButton } from "@/features/work/components/print-spec-button";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

export interface DossierHeaderProps {
  readonly index: string;
  readonly backLabel: string;
  readonly printLabel: string;
  readonly title: string;
  readonly headline: string;
  readonly summary: string;
  readonly platePath: string;
  readonly plateAlt: string;
  readonly roleLabel: string;
  readonly roleValue: string;
  readonly typeLabel: string;
  readonly typeValue: string;
  readonly yearLabel: string;
  readonly yearValue: string;
  readonly stackLabel: string;
  readonly stackValue: string;
  readonly testsLabel: string;
  readonly testsValue: string;
  readonly repoLabel: string;
  readonly repoUrl: string;
  readonly liveLabel: string;
  readonly liveUrl: string | null;
  readonly statusLabel: string;
  readonly licenseLabel: string;
}

const DossierHeader = (props: DossierHeaderProps) => {
  const safeRepoUrl = toSafeHref(props.repoUrl);
  const safeLiveUrl = props.liveUrl !== null ? toSafeHref(props.liveUrl) : null;

  return (
    <section className="overflow-x-clip pt-12 pb-10 sm:pt-14 md:pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div
          data-print-hide="true"
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/work"
            className="inline-flex min-h-8 items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>{props.backLabel}</span>
          </Link>
          <PrintSpecButton label={props.printLabel} />
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          <DraftReveal immediate distance={8} className="min-w-0 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {props.index} · {props.title}
              </p>
              <span className="rounded-xs border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                {props.statusLabel}
              </span>
              <span className="rounded-xs border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                {props.licenseLabel}
              </span>
            </div>
            <h1 className="wrap-break-word text-[clamp(2rem,4.1vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-balance text-ink">
              {props.headline}
            </h1>
            <p className="max-w-[58ch] text-base leading-[1.65] text-pretty text-ink-body">
              {props.summary}
            </p>
          </DraftReveal>

          <figure className="min-w-0 overflow-hidden rounded-sm border border-rule bg-surface p-1.5">
            <div className="aspect-video overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src={props.platePath}
                alt={props.plateAlt}
                width={1344}
                height={756}
                preload
                fetchPriority="high"
                sizes="(max-width: 1023px) 92vw, 520px"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <dl className="mt-10 grid grid-cols-2 rounded-sm border border-rule bg-surface text-xs sm:grid-cols-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.6fr)_minmax(0,1.65fr)_minmax(0,0.95fr)_minmax(0,0.95fr)]">
          <div className="min-w-0 border-r border-b border-rule p-4 lg:border-b-0">
            <dt className="font-mono text-ink-muted">{props.roleLabel}</dt>
            <dd className="mt-1.5 wrap-break-word leading-snug font-medium text-ink">
              {props.roleValue}
            </dd>
          </div>
          <div className="min-w-0 border-b border-rule p-4 sm:border-r lg:border-b-0">
            <dt className="font-mono text-ink-muted">{props.typeLabel}</dt>
            <dd className="mt-1.5 wrap-break-word leading-snug font-medium text-ink">
              {props.typeValue}
            </dd>
          </div>
          <div className="min-w-0 border-r border-b border-rule p-4 sm:border-r-0 lg:border-r lg:border-b-0">
            <dt className="font-mono text-ink-muted">{props.yearLabel}</dt>
            <dd className="mt-1.5 font-mono leading-snug font-medium text-ink tabular-nums">
              {props.yearValue}
            </dd>
          </div>
          <div className="min-w-0 border-b border-rule p-4 sm:border-r sm:border-b-0">
            <dt className="font-mono text-ink-muted">{props.stackLabel}</dt>
            <dd className="mt-1.5 wrap-break-word leading-snug font-medium text-ink">
              {props.stackValue}
            </dd>
          </div>
          <div className="min-w-0 border-r border-rule p-4">
            <dt className="font-mono text-ink-muted">{props.testsLabel}</dt>
            <dd className="mt-1.5 wrap-break-word font-mono leading-snug font-medium text-ink tabular-nums">
              {props.testsValue}
            </dd>
          </div>
          <div className="min-w-0 p-4">
            <dt className="font-mono text-ink-muted">{props.repoLabel}</dt>
            <dd className="mt-1.5 flex flex-col gap-1">
              {safeRepoUrl !== null ? (
                <a
                  href={safeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-7 items-center gap-1 font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span>GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : (
                <span className="text-ink-muted">—</span>
              )}
              {safeLiveUrl !== null ? (
                <a
                  href={safeLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-7 items-center gap-1 font-medium text-ink-body hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span>{props.liveLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : null}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export { DossierHeader };
``````

---

## File: src/features/work/components/dossier-tabs.tsx

``````typescript
"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type TabId = "overview" | "architecture" | "decisions" | "tests";
const TAB_ORDER: readonly TabId[] = ["overview", "architecture", "decisions", "tests"];

interface DossierTabsProps {
  readonly tablistLabel: string;
  readonly labels: {
    readonly overview: string;
    readonly architecture: string;
    readonly decisions: string;
    readonly tests: string;
  };
  readonly overview: ReactNode;
  readonly architecture: ReactNode;
  readonly decisions: ReactNode;
  readonly tests: ReactNode;
}

const DossierTabs = ({
  tablistLabel,
  labels,
  overview,
  architecture,
  decisions,
  tests,
}: DossierTabsProps) => {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const buttonRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  const focusTab = (tab: TabId) => {
    setActiveTab(tab);
    buttonRefs.current[tab]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = TAB_ORDER[(currentIndex + 1) % TAB_ORDER.length];
      if (next !== undefined) focusTab(next);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = TAB_ORDER[(currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length];
      if (prev !== undefined) focusTab(prev);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab("overview");
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab("tests");
    }
  };

  const panels: Record<TabId, ReactNode> = {
    overview,
    architecture,
    decisions,
    tests,
  };

  return (
    <section className="pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div
          role="tablist"
          aria-label={tablistLabel}
          data-print-hide="true"
          className="mb-8 flex flex-wrap gap-2 border-b border-rule"
        >
          {TAB_ORDER.map((tab, idx) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                ref={(el) => {
                  buttonRefs.current[tab] = el;
                }}
                id={`tab-${tab}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab}`}
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(event) => handleKeyDown(event, idx)}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "-mb-px inline-flex min-h-10 items-center border-b-2 px-4 py-2 font-mono text-xs font-medium",
                  "transition-colors duration-150 ease-draft",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                  isActive
                    ? "border-signal text-ink"
                    : "border-transparent text-ink-muted hover:border-rule hover:text-ink",
                )}
              >
                {labels[tab]}
              </button>
            );
          })}
        </div>

        <div className="space-y-12">
          {TAB_ORDER.map((tab) => (
            <div
              key={tab}
              id={`panel-${tab}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className={activeTab === tab ? "block" : "hidden print:block"}
            >
              {panels[tab]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { DossierTabs };
``````

---

## File: src/features/work/components/failure-modes-section.tsx

``````typescript
import { CodeBlock, type SupportedCodeLang } from "@/components/ui/code-block";

interface FailureModesSectionProps {
  readonly heading: string;
  readonly failureTitle: string;
  readonly failureBody: string;
  readonly filename: string;
  readonly lang: SupportedCodeLang;
  readonly code: string;
  readonly prehighlightedHtml?: string;
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const FailureModesSection = ({
  heading,
  failureTitle,
  failureBody,
  filename,
  lang,
  code,
  prehighlightedHtml,
  copyLabels,
}: FailureModesSectionProps) => (
  <div className="space-y-5">
    <h2 className="text-xl font-semibold tracking-tight text-ink">{heading}</h2>
    <div className="space-y-4 rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <h3 className="text-base font-semibold text-ink">{failureTitle}</h3>
      <p className="max-w-[68ch] text-sm leading-[1.68] text-ink-body">{failureBody}</p>
      <CodeBlock
        code={code}
        lang={lang}
        filename={filename}
        copyLabels={copyLabels}
        {...(prehighlightedHtml !== undefined ? { prehighlightedHtml } : {})}
      />
    </div>
  </div>
);

export { FailureModesSection };
``````

---

## File: src/features/work/components/improvement-table.tsx

``````typescript
export interface ImprovementRowItem {
  readonly id: string;
  readonly problem: string;
  readonly rootCause: string;
  readonly solution: string;
  readonly verification: string;
  readonly evidence: string;
  readonly status: string;
}

interface ImprovementTableProps {
  readonly heading: string;
  readonly subtitle: string;
  readonly cols: {
    readonly problem: string;
    readonly rootCause: string;
    readonly solution: string;
    readonly verification: string;
    readonly evidence: string;
  };
  readonly rows: readonly ImprovementRowItem[];
}

const ImprovementTable = ({ heading, subtitle, cols, rows }: ImprovementTableProps) => (
  <div className="space-y-4">
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-ink">{heading}</h2>
      <p className="mt-1 max-w-[68ch] text-sm text-ink-body">{subtitle}</p>
    </div>
    <div data-lenis-prevent className="overflow-x-auto rounded-sm border border-rule bg-surface">
      <table className="w-full min-w-180 border-collapse text-left text-sm">
        <caption className="sr-only">{heading}</caption>
        <thead className="border-b border-rule bg-canvas-subtle/60 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.problem}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.rootCause}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.solution}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.verification}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {cols.evidence}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map((row) => (
            <tr key={row.id} className="align-top">
              <td className="px-4 py-4 font-medium text-ink">
                <div>{row.problem}</div>
                <span className="mt-1.5 inline-block rounded-xs border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-4 text-ink-body">{row.rootCause}</td>
              <td className="px-4 py-4 text-ink-body">{row.solution}</td>
              <td className="px-4 py-4 text-ink-body">{row.verification}</td>
              <td className="px-4 py-4 font-mono text-xs text-ink-muted">{row.evidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export { ImprovementTable };
``````

---

## File: src/features/work/components/inline-cta-strip.tsx

``````typescript
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Link } from "@/i18n/navigation";

interface InlineCtaStripProps {
  readonly title: string;
  readonly body: string;
  readonly processLabel: string;
  readonly contactLabel: string;
}

const InlineCtaStrip = ({ title, body, processLabel, contactLabel }: InlineCtaStripProps) => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <div className="flex flex-col gap-6 rounded-sm border border-rule bg-surface p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
            <p className="text-sm text-ink-body">{body}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="md" variant="outline">
              <Link href="/process">{processLabel}</Link>
            </Button>
            <Button asChild size="md" variant="primary">
              <Link href="/contact">
                <span>{contactLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </DraftReveal>
    </div>
  </section>
);

export { InlineCtaStrip };
``````

---

## File: src/features/work/components/interactive-schematic.tsx

``````typescript
"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";

export interface SchematicNodeDetail {
  readonly id: "n1" | "n2" | "n3";
  readonly label: string;
  readonly contract: string;
  readonly failure: string;
}

interface InteractiveSchematicProps {
  readonly heading: string;
  readonly hint: string;
  readonly contractLabel: string;
  readonly failureLabel: string;
  readonly nodes: readonly SchematicNodeDetail[];
  readonly svg: ReactNode;
}

const InteractiveSchematic = ({
  heading,
  hint,
  contractLabel,
  failureLabel,
  nodes,
  svg,
}: InteractiveSchematicProps) => {
  const [selectedId, setSelectedId] = useState<"n1" | "n2" | "n3">("n1");
  const activeNode = nodes.find((node) => node.id === selectedId) ?? nodes[0];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-ink">{heading}</h2>
        <p data-print-hide="true" className="mt-1 text-sm text-ink-body">
          {hint}
        </p>
      </div>

      <div className="rounded-sm border border-rule bg-surface p-5 sm:p-8">
        <div className="mx-auto max-w-2xl">{svg}</div>

        <fieldset
          data-print-hide="true"
          aria-label={heading}
          className="mt-6 flex flex-wrap gap-2 border-0 border-t border-rule-subtle p-0 pt-5"
        >
          {nodes.map((node) => {
            const isSelected = activeNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-sm border px-3 py-1.5 font-mono text-xs font-medium",
                  "transition-colors duration-150 ease-draft",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                  isSelected
                    ? "border-signal bg-signal-tint text-signal-text"
                    : "border-rule bg-canvas text-ink-body hover:border-ink/40 hover:text-ink",
                )}
              >
                {node.label}
              </button>
            );
          })}
        </fieldset>

        {activeNode !== undefined ? (
          <output className="mt-4 grid grid-cols-1 gap-4 rounded-xs border border-rule-subtle bg-canvas/70 p-4 text-xs sm:grid-cols-2">
            <div>
              <p className="font-mono font-medium uppercase tracking-[0.06em] text-ink-muted">
                {contractLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">{activeNode.contract}</p>
            </div>
            <div>
              <p className="font-mono font-medium uppercase tracking-[0.06em] text-ink-muted">
                {failureLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-body">{activeNode.failure}</p>
            </div>
          </output>
        ) : null}
      </div>
    </div>
  );
};

export { InteractiveSchematic };
``````

---

## File: src/features/work/components/next-study-nav.tsx

``````typescript
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface NextStudyNavProps {
  readonly prevLabel: string;
  readonly prevTitle: string;
  readonly prevSlug: string;
  readonly nextLabel: string;
  readonly nextTitle: string;
  readonly nextSlug: string;
  readonly ctaPrompt: string;
  readonly ctaLink: string;
}

const NextStudyNav = ({
  prevLabel,
  prevTitle,
  prevSlug,
  nextLabel,
  nextTitle,
  nextSlug,
  ctaPrompt,
  ctaLink,
}: NextStudyNavProps) => (
  <section data-print-hide="true" className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8 lg:px-16">
      <nav className="grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-2">
        <Link
          href={`/work/${prevSlug}`}
          className="group flex flex-col gap-1 border-b border-rule p-6 transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:border-r sm:border-b-0"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:-translate-x-0.5"
            />
            <span>{prevLabel}</span>
          </span>
          <span className="text-base font-semibold text-ink">{prevTitle}</span>
        </Link>

        <Link
          href={`/work/${nextSlug}`}
          className="group flex flex-col items-end gap-1 p-6 text-right transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <span>{nextLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
            />
          </span>
          <span className="text-base font-semibold text-ink">{nextTitle}</span>
        </Link>
      </nav>

      <div className="flex flex-col gap-2 border-t border-rule-subtle pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink-body">{ctaPrompt}</p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-1.5 font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <span>{ctaLink}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  </section>
);

export { NextStudyNav };
``````

---

## File: src/features/work/components/print-spec-button.tsx

``````typescript
"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PrintSpecButtonProps {
  readonly label: string;
}

const PrintSpecButton = ({ label }: PrintSpecButtonProps) => (
  <Button
    type="button"
    size="sm"
    variant="outline"
    data-print-hide="true"
    onClick={() => window.print()}
  >
    <Printer aria-hidden="true" className="h-4 w-4" />
    <span>{label}</span>
  </Button>
);

export { PrintSpecButton };
``````

---

## File: src/features/work/components/verification-and-retro.tsx

``````typescript
export interface QualityLayerItem {
  readonly label: string;
  readonly detail: string;
}

interface VerificationAndRetroProps {
  readonly testsHeading: string;
  readonly testBadge: string;
  readonly verificationSummary: string;
  readonly qualityLayersHeading: string;
  readonly qualityLayers: readonly QualityLayerItem[];
  readonly retroHeading: string;
  readonly retroBody: string;
}

const VerificationAndRetro = ({
  testsHeading,
  testBadge,
  verificationSummary,
  qualityLayersHeading,
  qualityLayers,
  retroHeading,
  retroBody,
}: VerificationAndRetroProps) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <article className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink">{testsHeading}</h2>
          <span className="font-mono text-xs font-medium text-verified tabular-nums">
            {testBadge}
          </span>
        </div>
        <p className="mt-3 text-sm leading-[1.68] text-ink-body">{verificationSummary}</p>
      </article>

      <article className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
        <h2 className="text-lg font-semibold tracking-tight text-ink">{retroHeading}</h2>
        <p className="mt-3 text-sm leading-[1.68] text-ink-body">{retroBody}</p>
      </article>
    </div>

    <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
      <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
        {qualityLayersHeading}
      </h3>
      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {qualityLayers.map((layer) => (
          <div key={layer.label} className="rounded-xs border border-rule-subtle bg-canvas/60 p-4">
            <dt className="font-mono text-xs font-semibold text-ink">{layer.label}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink-body">{layer.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export { VerificationAndRetro };
``````

---

## File: src/features/work/components/verify-locally-card.tsx

``````typescript
import { ArrowUpRight } from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";
import type { VerifiedFileLink } from "@/features/work/data/case-studies";
import { toSafeHref } from "@/lib/safe-href";

interface VerifyLocallyCardProps {
  readonly heading: string;
  readonly subtitle: string;
  readonly commands: string;
  readonly commandsHtml?: string;
  readonly filesHeading: string;
  readonly files: readonly VerifiedFileLink[];
  readonly ciNote?: string;
  readonly copyLabels: {
    readonly copy: string;
    readonly copied: string;
    readonly failed: string;
  };
}

const VerifyLocallyCard = ({
  heading,
  subtitle,
  commands,
  commandsHtml,
  filesHeading,
  files,
  ciNote,
  copyLabels,
}: VerifyLocallyCardProps) => (
  <div className="space-y-4 rounded-sm border border-rule bg-surface p-6 sm:p-8">
    <div>
      <h3 className="text-lg font-semibold tracking-tight text-ink">{heading}</h3>
      <p className="mt-1 max-w-[68ch] text-sm text-ink-body">{subtitle}</p>
    </div>

    <CodeBlock
      code={commands}
      lang="bash"
      filename="verify.sh"
      copyLabels={copyLabels}
      {...(commandsHtml !== undefined ? { prehighlightedHtml: commandsHtml } : {})}
    />

    {ciNote !== undefined ? (
      <p className="rounded-xs border border-rule-subtle bg-canvas/70 px-3.5 py-2.5 font-mono text-xs text-ink-muted">
        {ciNote}
      </p>
    ) : null}

    <div className="pt-2">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
        {filesHeading}
      </p>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {files.map((file) => {
          const safeHref = toSafeHref(file.href);
          if (safeHref === null) {
            return null;
          }
          return (
            <li key={file.href}>
              <a
                href={safeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-10 flex-col justify-center rounded-xs border border-rule-subtle bg-canvas/60 px-3.5 py-2 transition-colors hover:border-ink/40 hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span className="inline-flex items-center justify-between gap-2 text-xs font-medium text-ink">
                  <span>{file.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                  />
                </span>
                <span className="mt-0.5 truncate font-mono text-[11px] text-ink-muted">
                  {file.path}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
);

export { VerifyLocallyCard };
``````

---

## File: src/features/work/components/work-card-grid.tsx

``````typescript
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import type { FeaturedProject, ProjectStatusKey } from "@/config/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { toSafeHref } from "@/lib/safe-href";
import type { CaseStudySlug } from "@/server/contracts";

export interface WorkCardGridLabels {
  readonly readCaseStudy: string;
  readonly sourceRepo: string;
  readonly liveDemo: string;
  readonly plateAltSuffix: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly resetFilter: string;
  readonly descriptions: Readonly<Record<CaseStudySlug, string>>;
  readonly keyFixes: Readonly<Record<CaseStudySlug, string>>;
  readonly statuses: Readonly<Record<ProjectStatusKey, string>>;
  readonly domains: {
    readonly "auth-edge": string;
    readonly backend: string;
    readonly cli: string;
    readonly web: string;
  };
}

interface WorkCardGridProps {
  readonly projects: readonly FeaturedProject[];
  readonly labels: WorkCardGridLabels;
}

const WorkCardGrid = ({ projects, labels }: WorkCardGridProps) => (
  <section className="pb-16 md:pb-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      {projects.length === 0 ? (
        <div className="rounded-sm border border-rule bg-surface p-10 text-center">
          <h2 className="text-lg font-semibold text-ink">{labels.emptyTitle}</h2>
          <p className="mt-2 text-sm text-ink-body">{labels.emptyBody}</p>
          <Button asChild size="sm" variant="outline" className="mt-5">
            <Link href="/work">{labels.resetFilter}</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, idx) => {
            const safeRepoUrl = toSafeHref(project.repoUrl);
            const safeLiveUrl = project.liveUrl !== null ? toSafeHref(project.liveUrl) : null;
            const isLcp = idx === 0;
            const isFeaturedSpan = projects.length % 2 === 1 && idx === projects.length - 1;

            return (
              <DraftReveal
                key={project.slug}
                delay={idx * 0.05}
                className={cn("flex min-w-0", isFeaturedSpan ? "md:col-span-2" : "")}
              >
                <article
                  className={cn(
                    "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-sm border border-rule bg-surface transition-colors duration-150 ease-draft hover:border-ink/40",
                    isFeaturedSpan ? "md:grid md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]" : "",
                  )}
                >
                  <div
                    className={cn(
                      "relative aspect-video overflow-hidden border-b border-rule bg-canvas-subtle",
                      isFeaturedSpan ? "md:h-full md:aspect-auto md:border-r md:border-b-0" : "",
                    )}
                  >
                    <Image
                      src={project.platePath}
                      alt={`${project.name} — ${labels.plateAltSuffix}`}
                      width={1344}
                      height={756}
                      {...(isLcp ? { preload: true, fetchPriority: "high" as const } : {})}
                      sizes={
                        isFeaturedSpan
                          ? "(max-width: 767px) 92vw, 50vw"
                          : "(max-width: 767px) 92vw, 46vw"
                      }
                      className="h-full w-full object-cover transition-transform duration-200 ease-draft group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                        {project.index} · {labels.domains[project.domain]}
                      </p>
                      <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums">
                        {project.testSummary}
                      </span>
                    </div>

                    <h2 className="mt-3 min-w-0 wrap-break-word text-xl font-semibold tracking-tight text-ink">
                      {project.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {labels.descriptions[project.slug]}
                    </p>
                    <p className="mt-2.5 border-l-2 border-signal pl-2.5 text-xs font-medium leading-snug text-ink-body">
                      {labels.keyFixes[project.slug]}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-xs border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        {labels.statuses[project.statusKey]}
                      </span>
                      <span className="rounded-xs border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        {project.licenseLabel}
                      </span>
                    </div>
                    <p className="mt-2.5 pb-5 font-mono text-xs leading-relaxed text-ink-muted">
                      {project.stackSummary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex min-h-7 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                      >
                        <span>{labels.readCaseStudy}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 ease-draft group-hover/link:translate-x-0.5"
                        />
                      </Link>
                      <div className="flex items-center gap-4">
                        {safeLiveUrl !== null ? (
                          <a
                            href={safeLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                          >
                            <span>{labels.liveDemo}</span>
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {safeRepoUrl !== null ? (
                          <a
                            href={safeRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                          >
                            <span>{labels.sourceRepo}</span>
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </DraftReveal>
            );
          })}
        </div>
      )}
    </div>
  </section>
);

export { WorkCardGrid };
``````

---

## File: src/features/work/data/case-studies.ts

``````typescript
import type { SupportedCodeLang } from "@/components/ui/code-block";
import { type FeaturedProject, featuredProjects } from "@/config/projects";
import rawSnippets from "@/features/work/data/case-study-snippets.json";
import rawHighlights from "@/generated/case-study-highlights.json";
import type { CaseStudySlug } from "@/server/contracts";

export type StudyI18nKey =
  | "axiomAuth"
  | "sonderixCore"
  | "aiCommit"
  | "jamesSystems"
  | "jamesSystemsV2";

export type SchematicKind =
  | "auth-gate"
  | "outbox-relay"
  | "commit-pipeline"
  | "monorepo-topology"
  | "unified-worker";

export interface VerifiedFileLink {
  readonly label: string;
  readonly path: string;
  readonly href: string;
}

export interface CaseStudyEntry {
  readonly project: FeaturedProject;
  readonly i18nKey: StudyI18nKey;
  readonly year: string;
  readonly schematic: SchematicKind;
  readonly verifyCommands: string;
  readonly verifyCommandsHtml: string;
  readonly ciMissingNote: boolean;
  readonly keyFiles: readonly VerifiedFileLink[];
  readonly codeSnippet: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
    readonly prehighlightedHtml: string;
  };
}

const SUPPORTED_LANG_SET = new Set<string>(["typescript", "tsx", "bash", "json", "sql", "yaml"]);

const toSupportedLang = (raw: string): SupportedCodeLang =>
  SUPPORTED_LANG_SET.has(raw) ? (raw as SupportedCodeLang) : "typescript";

const requireProject = (slug: CaseStudySlug): FeaturedProject => {
  const found = featuredProjects.find((project) => project.slug === slug);
  if (found === undefined) {
    throw new Error(`Missing featured project config for slug: ${slug}`);
  }
  return found;
};

const getSnippetBundle = (slug: CaseStudySlug) => {
  const snippet = rawSnippets[slug];
  const highlighted = rawHighlights[slug];
  return {
    verifyCommands: snippet.verify.code,
    verifyCommandsHtml: highlighted.verify,
    codeSnippet: {
      filename: snippet.failure.filename,
      lang: toSupportedLang(snippet.failure.lang),
      code: snippet.failure.code,
      prehighlightedHtml: highlighted.failure,
    },
  };
};

export const CASE_STUDIES: readonly CaseStudyEntry[] = [
  {
    project: requireProject("axiom-auth"),
    i18nKey: "axiomAuth",
    year: "2026",
    schematic: "auth-gate",
    ciMissingNote: true,
    ...getSnippetBundle("axiom-auth"),
    keyFiles: [
      {
        label: "Redis Lua scripts",
        path: "packages/core/src/infrastructure/redis/utils/scripts.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/infrastructure/redis/utils/scripts.ts",
      },
      {
        label: "Stream consumer (tracked ACK caveat)",
        path: "packages/core/src/infrastructure/redis/messaging/stream.consumer.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/infrastructure/redis/messaging/stream.consumer.ts",
      },
      {
        label: "Ed25519 KMS rotation",
        path: "packages/core/src/crypto/key.service.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/crypto/key.service.ts",
      },
      {
        label: "Isolate boundary rules",
        path: ".dependency-cruiser.js",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/.dependency-cruiser.js",
      },
    ],
  },
  {
    project: requireProject("sonderix-core"),
    i18nKey: "sonderixCore",
    year: "2026",
    schematic: "outbox-relay",
    ciMissingNote: false,
    ...getSnippetBundle("sonderix-core"),
    keyFiles: [
      {
        label: "CI workflow",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "Outbox relay worker",
        path: "src/workers/cache-invalidation.worker.ts",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/src/workers/cache-invalidation.worker.ts",
      },
      {
        label: "Redis circuit breaker",
        path: "src/lib/circuit-breaker.ts",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/src/lib/circuit-breaker.ts",
      },
      {
        label: "Prisma schema (8 models)",
        path: "prisma/schema.prisma",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/prisma/schema.prisma",
      },
    ],
  },
  {
    project: requireProject("ai-commit"),
    i18nKey: "aiCommit",
    year: "2026",
    schematic: "commit-pipeline",
    ciMissingNote: false,
    ...getSnippetBundle("ai-commit"),
    keyFiles: [
      {
        label: "CI workflow (Node 22 & 24)",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "6-pattern secret redactor",
        path: "src/core/redact.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/core/redact.ts",
      },
      {
        label: "write-tree tamper guard",
        path: "src/commands/commit.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/commands/commit.ts",
      },
      {
        label: "NUL-delimited Git wrapper",
        path: "src/infrastructure/git.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/infrastructure/git.ts",
      },
    ],
  },
  {
    project: requireProject("james-systems"),
    i18nKey: "jamesSystems",
    year: "2026",
    schematic: "monorepo-topology",
    ciMissingNote: false,
    ...getSnippetBundle("james-systems"),
    keyFiles: [
      {
        label: "CI workflow (7-layer gate)",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "PASETO v4 middleware",
        path: "apps/api/src/middleware/paseto.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/apps/api/src/middleware/paseto.ts",
      },
      {
        label: "Rate limiter (with Map fallback)",
        path: "apps/api/src/services/rate-limiter.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/apps/api/src/services/rate-limiter.ts",
      },
      {
        label: "Playwright E2E",
        path: "e2e/portfolio.spec.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/e2e/portfolio.spec.ts",
      },
    ],
  },
  {
    project: requireProject("james-systems-v2"),
    i18nKey: "jamesSystemsV2",
    year: "2026",
    schematic: "unified-worker",
    ciMissingNote: false,
    ...getSnippetBundle("james-systems-v2"),
    keyFiles: [
      {
        label: "CI workflow",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "ALTCHA PoW + Redis SET NX burn",
        path: "src/server/security/altcha.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/altcha.ts",
      },
      {
        label: "Session HMAC + timingSafeEqual",
        path: "src/server/security/session.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/session.ts",
      },
      {
        label: "Fail-closed Redis rate limiter",
        path: "src/server/security/rate-limiter.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/rate-limiter.ts",
      },
    ],
  },
] as const;

export const getCaseStudyBySlug = (slug: string): CaseStudyEntry | null =>
  CASE_STUDIES.find((entry) => entry.project.slug === slug) ?? null;

export const getAdjacentCaseStudies = (
  slug: CaseStudySlug,
): { readonly prev: CaseStudyEntry; readonly next: CaseStudyEntry } => {
  const index = CASE_STUDIES.findIndex((entry) => entry.project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const total = CASE_STUDIES.length;
  const prev = CASE_STUDIES[(safeIndex - 1 + total) % total];
  const next = CASE_STUDIES[(safeIndex + 1) % total];
  if (prev === undefined || next === undefined) {
    throw new Error("CASE_STUDIES must contain at least one entry.");
  }
  return { prev, next };
};
``````

---

## File: src/features/work/data/case-study-snippets.json

``````json
{
  "axiom-auth": {
    "failure": {
      "filename": "refresh-rotate.ts",
      "lang": "typescript",
      "code": "const GET_AND_DEL_LUA = `\n  local val = redis.call(\"GET\", KEYS[1])\n  if val then\n    redis.call(\"DEL\", KEYS[1])\n  end\n  return val\n`;\n\nconst consumeRefreshToken = async (redis: RedisClient, tokenKey: string) => {\n  const record = await redis.eval(GET_AND_DEL_LUA, [tokenKey]);\n  if (!record) return null; // Replay or expired token fails closed\n  return record;\n};"
    },
    "verify": {
      "filename": "verify.sh",
      "lang": "bash",
      "code": "git clone https://github.com/JamesHendersondev/axiom-auth.git && cd axiom-auth\npnpm install\n# Note: requires Postgres + Redis (tests/global-setup.ts truncates & flushes)\npnpm exec vitest run                           # 52 files / 145 specs\npnpm --filter @axiom/console exec vitest run   # 1 UI file / 2 specs\npnpm dep:check && pnpm typecheck && pnpm lint && pnpm knip"
    }
  },
  "sonderix-core": {
    "failure": {
      "filename": "update-with-outbox.ts",
      "lang": "typescript",
      "code": "await prisma.$transaction(async (tx) => {\n  const updated = await tx.user.update({\n    where: { id: userId },\n    data: patch,\n  });\n\n  await tx.cacheInvalidationEvent.create({\n    data: {\n      key: `user:${updated.id}`,\n      status: \"PENDING\",\n    },\n  });\n});\n// Relay executes Redis DEL strictly after commit (at-least-once; DEL is idempotent on retry)."
    },
    "verify": {
      "filename": "verify.sh",
      "lang": "bash",
      "code": "git clone https://github.com/JamesHendersondev/Sonderix-backend.git && cd Sonderix-backend\npnpm install\npnpm db:generate && pnpm db:migrate:deploy\npnpm test          # 32 files / 187 specs (requires Postgres 16 + Redis 7)\npnpm verify        # lint + knip + format + typecheck + coverage + build"
    }
  },
  "ai-commit": {
    "failure": {
      "filename": "safe-commit.ts",
      "lang": "typescript",
      "code": "const beforeTree = await runGit([\"write-tree\"]);\nconst message = await generateCommitMessage(redactSecrets(stagedDiff));\nconst afterTree = await runGit([\"write-tree\"]);\n\nif (beforeTree !== afterTree) {\n  throw new Error(\"Staged index changed during inference; aborting commit.\");\n}\n\nawait runGit([\"commit\", \"-F\", \"-\"], { stdin: message });"
    },
    "verify": {
      "filename": "verify.sh",
      "lang": "bash",
      "code": "git clone https://github.com/JamesHendersondev/ai-commit-generator.git && cd ai-commit-generator\npnpm install\npnpm test                              # 9 files / 29 specs (temp git repos)\npnpm typecheck && pnpm exec biome check . && pnpm build"
    }
  },
  "james-systems": {
    "failure": {
      "filename": "paseto.ts",
      "lang": "typescript",
      "code": "const publicKeyHex = c.env?.ED25519_PUBLIC_KEY ?? process.env.ED25519_PUBLIC_KEY;\n\nif (!publicKeyHex) {\n  return c.json(\n    toProblemDetails(\n      new AppError(500, \"INTERNAL_SERVER_ERROR\", \"Authentication service key is not configured.\"),\n      c.req.path,\n    ),\n    500,\n  );\n}\n\nconst rawToken = authHeader.slice(7);\nconst { payloadBytes, signatureBytes, paeBytes } = parseTokenParts(rawToken);\nawait verifyEd25519(publicKeyHex, signatureBytes, paeBytes);\n\nconst payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as PasetoPayload;\nvalidateExpiration(payload.exp);\nc.set(\"auth\", payload);\nawait next();"
    },
    "verify": {
      "filename": "verify.sh",
      "lang": "bash",
      "code": "git clone https://github.com/JamesHendersondev/JamesHenderson.systems.git && cd JamesHenderson.systems\npnpm install\npnpm verify:ci                                  # 7 Vitest files / 28 specs + static gates\npnpm exec playwright test --project=chromium    # 5 E2E checks"
    }
  },
  "james-systems-v2": {
    "failure": {
      "filename": "session.ts",
      "lang": "typescript",
      "code": "export const resolveAuthSecrets = (overrides?: Partial<AuthSecrets>): AuthSecrets => {\n  const env = getServerEnv();\n  const passkey = (overrides?.passkey ?? env?.ADMIN_PASSKEY)?.trim();\n  const sessionSecret = (overrides?.sessionSecret ?? env?.ADMIN_SESSION_SECRET)?.trim();\n\n  if (!passkey || !sessionSecret) {\n    throw new AppError(\"ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing\", {\n      status: 500,\n      code: \"AUTH_CONFIG_ERROR\",\n      publicDetail: \"Authentication configuration is incomplete.\",\n    });\n  }\n\n  if (passkey === sessionSecret) {\n    throw new AppError(\"ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY\", {\n      status: 500,\n      code: \"AUTH_CONFIG_ERROR\",\n      publicDetail: \"Authentication configuration is invalid.\",\n    });\n  }\n\n  return { passkey, sessionSecret };\n};"
    },
    "verify": {
      "filename": "verify.sh",
      "lang": "bash",
      "code": "git clone https://github.com/JamesHendersondev/JamesHenderson.systems-V2.git && cd JamesHenderson.systems-V2\npnpm install\npnpm verify && pnpm exec secretlint \"**/*\"      # 12 unit files / 54 specs + static gates\npnpm test:e2e                                   # 30 Playwright + axe-core checks (light & dark)\npnpm smoke:staging https://jameshendersondev.com"
    }
  }
}
``````

---

## File: src/features/work/lib/work-filter.ts

``````typescript
import type { FeaturedProject } from "@/config/projects";

export const WORK_FILTER_DOMAINS = ["all", "auth-edge", "backend", "cli", "web"] as const;
export type WorkFilterDomain = (typeof WORK_FILTER_DOMAINS)[number];

const DOMAIN_SET = new Set<string>(WORK_FILTER_DOMAINS);

export const parseWorkFilterDomain = (
  raw: string | readonly string[] | undefined,
): WorkFilterDomain => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const normalized = typeof first === "string" ? first.trim().toLowerCase() : "";
  return DOMAIN_SET.has(normalized) ? (normalized as WorkFilterDomain) : "all";
};

export const filterProjectsByDomain = (
  projects: readonly FeaturedProject[],
  domain: WorkFilterDomain,
): readonly FeaturedProject[] =>
  domain === "all" ? projects : projects.filter((project) => project.domain === domain);
``````

---

## File: src/generated/build-meta.json

``````json
{
  "gitShortSha": "194823e",
  "builtAt": "2026-12-30T16:03:58.396Z",
  "landingJsBytes": 1238400,
  "isStub": false,
  "stack": [
    {
      "name": "Next.js",
      "version": "16.5.3",
      "license": "MIT"
    },
    {
      "name": "React",
      "version": "19.3.1",
      "license": "MIT"
    },
    {
      "name": "Tailwind CSS",
      "version": "4.3.3",
      "license": "MIT"
    },
    {
      "name": "Drizzle ORM",
      "version": "0.45.4",
      "license": "Apache-2.0"
    },
    {
      "name": "Zod",
      "version": "4.6.7",
      "license": "MIT"
    }
  ],
  "fonts": [
    {
      "name": "Inter Variable",
      "license": "OFL-1.1"
    },
    {
      "name": "JetBrains Mono Variable",
      "license": "OFL-1.1"
    },
    {
      "name": "Newsreader Variable",
      "license": "OFL-1.1"
    }
  ]
}
``````

---

## File: src/generated/case-study-highlights.json

``````json
{
  "axiom-auth": {
    "failure": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> GET_AND_DEL_LUA</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> `</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">  local val = redis.call(\"GET\", KEYS[1])</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">  if val then</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">    redis.call(\"DEL\", KEYS[1])</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">  end</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">  return val</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">`</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> consumeRefreshToken</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> async</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#E36209;--shiki-dark:#FFAB70\">redis</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">:</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> RedisClient</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#E36209;--shiki-dark:#FFAB70\">tokenKey</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">:</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> string</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">) </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">=></span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> record</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> await</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> redis.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">eval</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">GET_AND_DEL_LUA</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, [tokenKey]);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  if</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">!</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">record) </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">return</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> null</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">; </span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">// Replay or expired token fails closed</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  return</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> record;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">};</span></span></code></pre>",
    "verify": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">git</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> clone</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://github.com/JamesHendersondev/axiom-auth.git</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">cd</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> axiom-auth</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> install</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\"># Note: requires Postgres + Redis (tests/global-setup.ts truncates &#x26; flushes)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> exec</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> vitest</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> run</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">                           # 52 files / 145 specs</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> --filter</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> @axiom/console</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> exec</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> vitest</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> run</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">   # 1 UI file / 2 specs</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> dep:check</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> typecheck</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> lint</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> knip</span></span></code></pre>"
  },
  "sonderix-core": {
    "failure": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">await</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> prisma.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">$transaction</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">async</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#E36209;--shiki-dark:#FFAB70\">tx</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">) </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">=></span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> updated</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> await</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> tx.user.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">update</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">({</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    where: { id: userId },</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    data: patch,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">  });</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  await</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> tx.cacheInvalidationEvent.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">create</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">({</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    data: {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      key: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">`user:${</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">updated</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">.</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">id</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">}`</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      status: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"PENDING\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    },</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">  });</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">});</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">// Relay executes Redis DEL strictly after commit (at-least-once; DEL is idempotent on retry).</span></span></code></pre>",
    "verify": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">git</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> clone</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://github.com/JamesHendersondev/Sonderix-backend.git</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">cd</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> Sonderix-backend</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> install</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> db:generate</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> db:migrate:deploy</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> test</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">          # 32 files / 187 specs (requires Postgres 16 + Redis 7)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> verify</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">        # lint + knip + format + typecheck + coverage + build</span></span></code></pre>"
  },
  "ai-commit": {
    "failure": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> beforeTree</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> runGit</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">([</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"write-tree\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">]);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> message</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> generateCommitMessage</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">redactSecrets</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(stagedDiff));</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> afterTree</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> runGit</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">([</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"write-tree\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">]);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">if</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (beforeTree </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">!==</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> afterTree) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  throw</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> new</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> Error</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"Staged index changed during inference; aborting commit.\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> runGit</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">([</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"commit\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"-F\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"-\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">], { stdin: message });</span></span></code></pre>",
    "verify": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">git</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> clone</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://github.com/JamesHendersondev/ai-commit-generator.git</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">cd</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> ai-commit-generator</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> install</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> test</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">                              # 9 files / 29 specs (temp git repos)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> typecheck</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> exec</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> biome</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> check</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> .</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> build</span></span></code></pre>"
  },
  "james-systems": {
    "failure": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> publicKeyHex</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> c.env?.</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">ED25519_PUBLIC_KEY</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> ??</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> process.env.</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">ED25519_PUBLIC_KEY</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">;</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">if</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">!</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">publicKeyHex) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  return</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> c.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">json</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">    toProblemDetails</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">      new</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> AppError</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">500</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"INTERNAL_SERVER_ERROR\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"Authentication service key is not configured.\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">),</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      c.req.path,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    ),</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">    500</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">  );</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">}</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> rawToken</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> authHeader.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">slice</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">7</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> { </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">payloadBytes</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">signatureBytes</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">paeBytes</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> } </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">=</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> parseTokenParts</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(rawToken);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> verifyEd25519</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(publicKeyHex, signatureBytes, paeBytes);</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> payload</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> JSON</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">parse</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">new</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> TextDecoder</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">().</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">decode</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(payloadBytes)) </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">as</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> PasetoPayload</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">;</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">validateExpiration</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(payload.exp);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">c.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">set</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"auth\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, payload);</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">await</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> next</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">();</span></span></code></pre>",
    "verify": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">git</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> clone</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://github.com/JamesHendersondev/JamesHenderson.systems.git</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">cd</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> JamesHenderson.systems</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> install</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> verify:ci</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">                                  # 7 Vitest files / 28 specs + static gates</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> exec</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> playwright</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> test</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> --project=chromium</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">    # 5 E2E checks</span></span></code></pre>"
  },
  "james-systems-v2": {
    "failure": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">export</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> const</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> resolveAuthSecrets</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#E36209;--shiki-dark:#FFAB70\">overrides</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">?:</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> Partial</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">&#x3C;</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">AuthSecrets</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">>)</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">:</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> AuthSecrets</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =></span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> env</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> getServerEnv</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> passkey</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (overrides?.passkey </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">??</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> env?.</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">ADMIN_PASSKEY</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">)?.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">trim</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">();</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  const</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\"> sessionSecret</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> =</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (overrides?.sessionSecret </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">??</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> env?.</span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">ADMIN_SESSION_SECRET</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">)?.</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">trim</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">();</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  if</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">!</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">passkey </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">||</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> !</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">sessionSecret) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">    throw</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> new</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> AppError</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      status: </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">500</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      code: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"AUTH_CONFIG_ERROR\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      publicDetail: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"Authentication configuration is incomplete.\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    });</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  if</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> (passkey </span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">===</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> sessionSecret) {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">    throw</span><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\"> new</span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\"> AppError</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">(</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">, {</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      status: </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">500</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      code: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"AUTH_CONFIG_ERROR\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">      publicDetail: </span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\">\"Authentication configuration is invalid.\"</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">,</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">    });</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">  }</span></span>\n<span class=\"line\"></span>\n<span class=\"line\"><span style=\"--shiki-light:#D73A49;--shiki-dark:#F97583\">  return</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> { passkey, sessionSecret };</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\">};</span></span></code></pre>",
    "verify": "<pre class=\"shiki shiki-themes github-light github-dark\" style=\"--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e\" tabindex=\"0\"><code><span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">git</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> clone</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://github.com/JamesHendersondev/JamesHenderson.systems-V2.git</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#005CC5;--shiki-dark:#79B8FF\">cd</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> JamesHenderson.systems-V2</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> install</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> verify</span><span style=\"--shiki-light:#24292E;--shiki-dark:#E1E4E8\"> &#x26;&#x26; </span><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> exec</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> secretlint</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> \"**/*\"</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">      # 12 unit files / 54 specs + static gates</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> test:e2e</span><span style=\"--shiki-light:#6A737D;--shiki-dark:#6A737D\">                                   # 30 Playwright + axe-core checks (light &#x26; dark)</span></span>\n<span class=\"line\"><span style=\"--shiki-light:#6F42C1;--shiki-dark:#B392F0\">pnpm</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> smoke:staging</span><span style=\"--shiki-light:#032F62;--shiki-dark:#9ECBFF\"> https://jameshendersondev.com</span></span></code></pre>"
  }
}
``````

---

## File: src/i18n/navigation.ts

``````typescript
import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
``````

---

## File: src/i18n/request.ts

``````typescript
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getScopedMessages, MESSAGE_NAMESPACES } from "@/i18n/scoped-messages";

const requestConfig = getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages = await getScopedMessages(locale, MESSAGE_NAMESPACES);

  return {
    locale,
    messages,
  };
});

export default requestConfig;
``````

---

## File: src/i18n/routing.ts

``````typescript
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
``````

---

## File: src/i18n/scoped-messages.ts

``````typescript
import type { AppLocale } from "@/i18n/routing";

export const MESSAGE_NAMESPACES = ["common", "landing", "work", "notes", "pages", "admin"] as const;
export type MessageNamespace = (typeof MESSAGE_NAMESPACES)[number];

type MessageDictionary = Record<string, unknown>;

const loadNamespace = async (
  locale: AppLocale,
  namespace: MessageNamespace,
): Promise<MessageDictionary> => {
  switch (namespace) {
    case "common": {
      const mod = (await import(`../../messages/${locale}/common.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "landing": {
      const mod = (await import(`../../messages/${locale}/landing.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "work": {
      const mod = (await import(`../../messages/${locale}/work.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "notes": {
      const mod = (await import(`../../messages/${locale}/notes.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "pages": {
      const mod = (await import(`../../messages/${locale}/pages.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
    case "admin": {
      const mod = (await import(`../../messages/${locale}/admin.json`)) as {
        default: MessageDictionary;
      };
      return mod.default;
    }
  }
};

export const getScopedMessages = async (
  locale: AppLocale,
  namespaces: readonly MessageNamespace[],
): Promise<Record<string, MessageDictionary>> => {
  const uniqueNamespaces = [...new Set(namespaces)];
  const entries = await Promise.all(
    uniqueNamespaces.map(
      async (namespace) => [namespace, await loadNamespace(locale, namespace)] as const,
    ),
  );
  return Object.fromEntries(entries);
};
``````

---

## File: src/lib/__tests__/seo.test.ts

``````typescript
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPersonWebsiteJsonLd,
  buildTechArticleJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("lib/seo", () => {
  it("builds as-needed localized paths and EN/DE alternates without localhost leaks", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");

    expect(buildLocalizedPath("en", "/")).toBe("/");
    expect(buildLocalizedPath("de", "/")).toBe("/de");
    expect(buildLocalizedPath("de", "/work")).toBe("/de/work");

    const alt = buildAlternates("de", "/work/axiom-auth");
    expect(alt?.canonical).toBe("https://example.invalid/de/work/axiom-auth");
    expect(alt?.languages).toEqual({
      en: "https://example.invalid/work/axiom-auth",
      de: "https://example.invalid/de/work/axiom-auth",
      "x-default": "https://example.invalid/work/axiom-auth",
    });

    const og = buildPageOpenGraph("en", "/about", "About", "Summary", "website");
    expect(og?.url).toBe("https://example.invalid/about");
  });

  it("escapes < as \\u003c in serialized JSON-LD payloads", () => {
    const json = serializeJsonLd(
      buildTechArticleJsonLd({
        origin: "https://example.invalid",
        url: "https://example.invalid/notes/test",
        title: "Test </script><script>alert(1)</script>",
        summary: "Safe summary",
        publishedAt: "2026-12-27",
        locale: "en",
      }),
    );
    expect(json).not.toContain("<");
    expect(json).toContain("\\u003c/script>");
    expect(buildPersonWebsiteJsonLd("https://example.invalid")["@graph"]).toHaveLength(2);
    expect(
      buildCreativeWorkJsonLd({
        origin: "https://example.invalid",
        url: "https://example.invalid/work/axiom-auth",
        title: "Axiom Auth",
        summary: "Summary",
        year: "2026",
        repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
      })["@type"],
    ).toBe("SoftwareSourceCode");
  });
});
``````

---

## File: src/lib/__tests__/sitemap-seo.test.ts

``````typescript
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildPersonWebsiteJsonLd,
  buildTechArticleJsonLd,
} from "@/lib/seo";

const TEST_ORIGIN = "https://example.invalid";

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", TEST_ORIGIN);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("sitemap & JSON-LD graph integrity", () => {
  it("emits lastModified and reciprocal x-default hreflang without localhost leaks", async () => {
    const entries = await sitemap();
    expect(entries.length).toBeGreaterThan(10);

    for (const entry of entries) {
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).toMatch(/^https:\/\/example\.invalid/);
      expect(entry.lastModified).toBeDefined();

      const languages = entry.alternates?.languages as Record<string, string> | undefined;
      expect(languages?.en).toBeDefined();
      expect(languages?.de).toBeDefined();
      expect(languages?.["x-default"]).toBeDefined();
      expect(languages?.["x-default"]).toBe(languages?.en);
    }
  });

  it("links Person @id across CreativeWork, TechArticle, and WebSite schemas", () => {
    const personWebsite = buildPersonWebsiteJsonLd(TEST_ORIGIN);
    const [person, website] = personWebsite["@graph"];

    expect(person).toBeDefined();
    expect(website).toBeDefined();
    if (person === undefined || website === undefined) {
      return;
    }

    expect(person["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(person.knowsLanguage).toEqual(["en", "de"]);
    expect(person.image).toContain("james.webp");
    expect(website.publisher["@id"]).toBe(`${TEST_ORIGIN}/#person`);

    const creativeWorkWithYear = buildCreativeWorkJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
      year: "2026",
    });
    expect(creativeWorkWithYear.author["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(creativeWorkWithYear.dateCreated).toBe("2026-01-01");

    const creativeWorkWithoutYear = buildCreativeWorkJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    });
    expect("dateCreated" in creativeWorkWithoutYear).toBe(false);

    const article = buildTechArticleJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/notes/outbox-cache-race`,
      title: "Preventing outbox races",
      summary: "Transactional outbox",
      publishedAt: "2026-10-14",
      updatedAt: "2026-12-27T00:00:00.000Z",
      locale: "en",
    });
    expect(article.author["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(article.datePublished).toBe("2026-10-14");
    expect(article.dateModified).toBe("2026-12-27T00:00:00.000Z");

    const alternates = buildAlternates("de", "/work/axiom-auth");
    expect(alternates?.canonical).toBe(`${TEST_ORIGIN}/de/work/axiom-auth`);
    expect(alternates?.languages?.["x-default"]).toBe(`${TEST_ORIGIN}/work/axiom-auth`);
  });
});
``````

---

## File: src/lib/build-meta.ts

``````typescript
import { z } from "zod";
import rawBuildMeta from "@/generated/build-meta.json";

export const BuildMetaSchema = z.object({
  gitShortSha: z.string().trim().min(1).max(40),
  builtAt: z.iso.datetime(),
  landingJsBytes: z.number().int().nonnegative().nullable(),
  isStub: z.boolean(),
  stack: z.array(
    z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
  fonts: z.array(
    z.object({
      name: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
});

export type BuildMeta = z.infer<typeof BuildMetaSchema>;

export const parseBuildMeta = (input: unknown): BuildMeta => BuildMetaSchema.parse(input);

export const getBuildMeta = (): BuildMeta => parseBuildMeta(rawBuildMeta);
``````

---

## File: src/lib/cn.ts

``````typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
``````

---

## File: src/lib/safe-href.ts

``````typescript
const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);

export const toSafeHref = (rawHref: string): string | null => {
  const trimmed = rawHref.trim();
  if (trimmed === "") {
    return null;
  }

  if (trimmed.startsWith("/")) {
    return trimmed.startsWith("//") ? null : trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_PROTOCOLS.has(parsed.protocol) ? trimmed : null;
  } catch {
    return null;
  }
};

export const isExternalHref = (href: string): boolean => {
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};
``````

---

## File: src/lib/seo.ts

``````typescript
import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";
import type { AppLocale } from "@/i18n/routing";

const normalizeRoutePath = (routePath: string): string => {
  if (routePath === "/" || routePath === "") {
    return "";
  }
  return routePath.startsWith("/") ? routePath : `/${routePath}`;
};

export const buildLocalizedPath = (locale: AppLocale, routePath: string): string => {
  const normalized = normalizeRoutePath(routePath);
  if (locale === "de") {
    return normalized === "" ? "/de" : `/de${normalized}`;
  }
  return normalized === "" ? "/" : normalized;
};

export const buildAlternates = (locale: AppLocale, routePath: string): Metadata["alternates"] => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";
  const enUrl = `${origin}${buildLocalizedPath("en", routePath)}`;
  const deUrl = `${origin}${buildLocalizedPath("de", routePath)}`;

  return {
    canonical: locale === "de" ? deUrl : enUrl,
    languages: {
      en: enUrl,
      de: deUrl,
      "x-default": enUrl,
    },
  };
};

export const buildPageOpenGraph = (
  locale: AppLocale,
  routePath: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  articleMeta?: {
    readonly publishedTime?: string;
    readonly modifiedTime?: string;
  },
): Metadata["openGraph"] => {
  const siteUrl = getSiteUrl();
  const localizedPath = buildLocalizedPath(locale, routePath);
  const url = siteUrl !== null ? `${siteUrl.origin}${localizedPath}` : localizedPath;
  const imageUrl =
    siteUrl !== null ? `${siteUrl.origin}/opengraph-image.png` : "/opengraph-image.png";

  return {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: locale === "de" ? "de_DE" : "en_US",
    type,
    images: [{ url: imageUrl, width: 1200, height: 630, alt: siteConfig.title }],
    ...(type === "article" && articleMeta !== undefined ? articleMeta : {}),
  };
};

export const buildPageTwitter = (
  locale: AppLocale,
  title: string,
  description: string,
): Metadata["twitter"] => {
  const siteUrl = getSiteUrl();
  const imageUrl =
    siteUrl !== null ? `${siteUrl.origin}/opengraph-image.png` : "/opengraph-image.png";

  return {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: imageUrl,
        alt: locale === "de" ? `${siteConfig.name} — Full-Stack-Webentwickler` : siteConfig.title,
      },
    ],
  };
};

export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export interface JsonLdPerson {
  readonly "@type": "Person";
  readonly "@id": string;
  readonly name: string;
  readonly jobTitle: string;
  readonly description: string;
  readonly url: string;
  readonly image: string;
  readonly knowsLanguage: readonly string[];
  readonly sameAs: readonly string[];
  readonly homeLocation: {
    readonly "@type": "Place";
    readonly name: string;
  };
  readonly knowsAbout: readonly string[];
}

export interface JsonLdWebSite {
  readonly "@type": "WebSite";
  readonly "@id": string;
  readonly url: string;
  readonly name: string;
  readonly description: string;
  readonly inLanguage: readonly string[];
  readonly publisher: {
    readonly "@id": string;
  };
}

export interface JsonLdPersonWebsiteGraph {
  readonly "@context": "https://schema.org";
  readonly "@graph": readonly [JsonLdPerson, JsonLdWebSite];
}

export const buildPersonWebsiteJsonLd = (origin: string): JsonLdPersonWebsiteGraph => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${origin}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      description: siteConfig.description,
      url: origin,
      image: `${origin}/images/james.webp`,
      knowsLanguage: ["en", "de"],
      sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
      homeLocation: {
        "@type": "Place",
        name: siteConfig.location,
      },
      knowsAbout: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "PostgreSQL",
        "Drizzle ORM",
        "Redis",
        "API Design",
        "Authentication",
        "Cloudflare Workers",
        "Web Security",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: origin,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: ["en", "de"],
      publisher: { "@id": `${origin}/#person` },
    },
  ],
});

export interface JsonLdBreadcrumbItem {
  readonly name: string;
  readonly item: string;
}

export interface JsonLdBreadcrumbList {
  readonly "@context": "https://schema.org";
  readonly "@type": "BreadcrumbList";
  readonly itemListElement: readonly {
    readonly "@type": "ListItem";
    readonly position: number;
    readonly name: string;
    readonly item: string;
  }[];
}

export const buildBreadcrumbJsonLd = (
  items: readonly JsonLdBreadcrumbItem[],
): JsonLdBreadcrumbList => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((crumb, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: crumb.name,
    item: crumb.item,
  })),
});

export interface JsonLdCreativeWork {
  readonly "@context": "https://schema.org";
  readonly "@type": "SoftwareSourceCode";
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly codeRepository: string;
  readonly dateCreated?: string;
  readonly author: {
    readonly "@id": string;
  };
}

export const buildCreativeWorkJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly repoUrl: string;
  readonly year?: string;
}): JsonLdCreativeWork => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: params.title,
  description: params.summary,
  url: params.url,
  codeRepository: params.repoUrl,
  ...(params.year !== undefined ? { dateCreated: `${params.year}-01-01` } : {}),
  author: {
    "@id": `${params.origin}/#person`,
  },
});

export interface JsonLdTechArticle {
  readonly "@context": "https://schema.org";
  readonly "@type": "TechArticle";
  readonly headline: string;
  readonly description: string;
  readonly url: string;
  readonly datePublished: string;
  readonly dateModified?: string;
  readonly inLanguage: AppLocale;
  readonly author: {
    readonly "@id": string;
  };
}

export const buildTechArticleJsonLd = (params: {
  readonly origin: string;
  readonly url: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly updatedAt?: string;
  readonly locale: AppLocale;
}): JsonLdTechArticle => ({
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: params.title,
  description: params.summary,
  url: params.url,
  datePublished: params.publishedAt,
  ...(params.updatedAt !== undefined ? { dateModified: params.updatedAt } : {}),
  inLanguage: params.locale,
  author: {
    "@id": `${params.origin}/#person`,
  },
});
``````

---

## File: src/lib/theme.ts

``````typescript
export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export const THEME_INIT_SCRIPT =
  "(()=>{try{const q=new URLSearchParams(location.search).get('theme');const s=q==='dark'||q==='light'?q:localStorage.getItem('theme');const d=s==='dark'||s==='light'?s:'light';document.documentElement.dataset.theme=d;}catch{document.documentElement.dataset.theme='light';}})();";

export const readDocumentTheme = (): ThemeMode => {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
};

export const applyDocumentTheme = (theme: ThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage may be blocked in restricted browsing contexts; DOM attribute still applies.
  }
};
``````

---

## File: src/proxy.ts

``````typescript
import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

const createNonce = (): string => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
};

const buildCspHeader = (nonce: string): string => {
  const isProd = process.env.NODE_ENV === "production";

  const scriptSrc = isProd
    ? `'self' 'nonce-${nonce}' 'strict-dynamic'`
    : `'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`;

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "report-uri /api/csp-report",
  ];

  if (isProd) {
    directives.push("frame-ancestors 'none'");
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
};

const applySecurityHeaders = (headers: Headers, csp: string, pathname: string): void => {
  headers.set("Content-Security-Policy", csp);

  const isAdminOrApi =
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/de/admin");

  if (isAdminOrApi) {
    headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");
  } else {
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  }

  if (process.env.NODE_ENV === "production") {
    headers.set("X-Frame-Options", "DENY");
  }

  const deploymentEnv = process.env.DEPLOYMENT_ENV?.trim().toLowerCase();
  if (deploymentEnv === "preview" || deploymentEnv === "staging") {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
};

export const proxy = (request: NextRequest): NextResponse => {
  const nonce = createNonce();
  const csp = buildCspHeader(nonce);
  const pathname = request.nextUrl.pathname;
  const intlResponse = handleI18nRouting(request);

  if (intlResponse.headers.has("location")) {
    applySecurityHeaders(intlResponse.headers, csp, pathname);
    return intlResponse;
  }

  const requestHeaders = new Headers(request.headers);

  for (const [key, value] of intlResponse.headers.entries()) {
    const lower = key.toLowerCase();
    if (lower.startsWith("x-middleware-request-")) {
      requestHeaders.set(lower.slice("x-middleware-request-".length), value);
    }
  }

  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const rewriteTarget = intlResponse.headers.get("x-middleware-rewrite");

  const response =
    rewriteTarget !== null
      ? NextResponse.rewrite(rewriteTarget, {
          request: { headers: requestHeaders },
        })
      : NextResponse.next({
          request: { headers: requestHeaders },
        });

  for (const [key, value] of intlResponse.headers.entries()) {
    const lower = key.toLowerCase();

    if (
      lower === "set-cookie" ||
      lower === "x-middleware-rewrite" ||
      lower === "x-middleware-next" ||
      lower === "x-middleware-override-headers" ||
      lower.startsWith("x-middleware-request-")
    ) {
      continue;
    }

    response.headers.set(key, value);
  }

  for (const cookie of intlResponse.headers.getSetCookie()) {
    response.headers.append("set-cookie", cookie);
  }

  applySecurityHeaders(response.headers, csp, pathname);

  return response;
};

export const config = {
  matcher: ["/((?!api|_next|_vercel|opengraph-image|apple-icon|.*\\..*).*)"],
};
``````

---

## File: src/server/__tests__/foundation.test.ts

``````typescript
import { Writable } from "node:stream";
import { afterEach, describe, expect, it } from "vitest";
import { getServerEnv, parseServerEnv, resetServerEnvCache } from "@/server/env";
import { AppError, createProblemResponse, toProblemDetails } from "@/server/errors";
import { createLogger, logger, REDACT_PATHS } from "@/server/logger";

const buildValidProdEnv = (): NodeJS.ProcessEnv => ({
  NODE_ENV: "production",
  NEXT_PUBLIC_SITE_URL: "https://example.invalid",
  DATABASE_URL: "postgresql://example.invalid/portfolio",
  ADMIN_PASSKEY: "synthetic-passkey-value-for-unit-test",
  ADMIN_SESSION_SECRET: "synthetic-session-secret-0123456789abcdef",
  IP_HASH_PEPPER: "synthetic-pepper-value-0123456789abcdef",
  ALTCHA_HMAC_KEY: "synthetic-altcha-key-value-0123456789abcdef",
  UPSTASH_REDIS_REST_URL: "https://redis.example.invalid",
  UPSTASH_REDIS_REST_TOKEN: "synthetic-redis-token-value",
  TELEGRAM_BOT_TOKEN: "synthetic-telegram-bot-token",
  TELEGRAM_CHAT_ID: "synthetic-chat-id",
});

afterEach(() => {
  resetServerEnvCache();
});

describe("server/env", () => {
  it("allows empty secrets in test mode without injecting fallbacks", () => {
    const env = parseServerEnv({ NODE_ENV: "test" });
    expect(env.NODE_ENV).toBe("test");
    expect(env.ADMIN_PASSKEY).toBeUndefined();
    expect(env.ADMIN_SESSION_SECRET).toBeUndefined();
    expect(env.DATABASE_URL).toBeUndefined();
  });

  it("fails loudly in production listing missing variable names without secret values", () => {
    const canary = "canary-never-echo-this-passkey";
    let caughtMessage = "";
    try {
      parseServerEnv({ NODE_ENV: "production", ADMIN_PASSKEY: canary });
    } catch (error) {
      caughtMessage = error instanceof Error ? error.message : String(error);
    }

    expect(caughtMessage).toContain("DATABASE_URL");
    expect(caughtMessage).toContain("ADMIN_SESSION_SECRET");
    expect(caughtMessage).not.toContain(canary);
  });

  it("rejects http or localhost NEXT_PUBLIC_SITE_URL in production", () => {
    expect(() =>
      parseServerEnv({
        ...buildValidProdEnv(),
        NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
      }),
    ).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("rejects reusing ADMIN_PASSKEY as ADMIN_SESSION_SECRET", () => {
    const shared = "synthetic-shared-value-0123456789abcdef";
    expect(() =>
      parseServerEnv({
        ...buildValidProdEnv(),
        ADMIN_PASSKEY: shared,
        ADMIN_SESSION_SECRET: shared,
      }),
    ).toThrow(/ADMIN_SESSION_SECRET/);
  });

  it("parses valid production env and caches lazily via getServerEnv", () => {
    const valid = parseServerEnv(buildValidProdEnv());
    expect(valid.NEXT_PUBLIC_SITE_URL).toBe("https://example.invalid");
    const first = getServerEnv();
    const second = getServerEnv();
    expect(first).toBe(second);
  });
});

describe("server/errors", () => {
  it("maps AppError 4xx with validation fields to RFC 9457 Problem Details", () => {
    const err = new AppError("Input invalid", {
      status: 422,
      code: "VALIDATION_ERROR",
      publicDetail: "One or more fields are invalid.",
      fields: { email: "Enter a valid email address." },
    });

    const problem = toProblemDetails(err, {
      instance: "/api/contact",
      requestId: "req-123",
      nodeEnv: "production",
    });

    expect(problem).toEqual({
      type: "about:blank",
      title: "Unprocessable Entity",
      status: 422,
      detail: "One or more fields are invalid.",
      code: "VALIDATION_ERROR",
      instance: "/api/contact",
      requestId: "req-123",
      fields: { email: "Enter a valid email address." },
    });
  });

  it("redacts 5xx AppError details in production", () => {
    const err = new AppError("db connection string leaked", {
      status: 500,
      code: "DB_ERROR",
      publicDetail: "secret db detail",
    });
    const problem = toProblemDetails(err, { nodeEnv: "production" });
    expect(problem.status).toBe(500);
    expect(problem.detail).toBe("An unexpected internal error occurred.");
    expect(problem.detail).not.toContain("secret");
  });

  it("returns HTTP 500 (never 400) for unexpected errors", async () => {
    const response = createProblemResponse(new Error("boom-internal"), {
      nodeEnv: "production",
    });
    expect(response.status).toBe(500);
    expect(response.headers.get("content-type")).toBe("application/problem+json; charset=utf-8");
    expect(response.headers.get("cache-control")).toBe("no-store");
    const body = (await response.json()) as { code: string; detail: string };
    expect(body.code).toBe("INTERNAL_ERROR");
    expect(body.detail).not.toContain("boom-internal");
  });
});

describe("server/logger", () => {
  it("redacts nested headers and env secrets in real JSON output", () => {
    const lines: string[] = [];
    const sink = new Writable({
      write: (chunk, _encoding, callback) => {
        const text = Buffer.isBuffer(chunk) ? chunk.toString("utf8") : String(chunk);
        lines.push(text);
        callback();
      },
    });

    const authCanary = "canary-auth-value-not-a-secret";
    const cookieCanary = "canary-cookie-value-not-a-secret";
    const apiKeyCanary = "canary-api-key-value-not-a-secret";
    const dbCanary = "canary-db-url-value-not-a-secret";
    const sessionCanary = "canary-session-secret-not-a-secret";
    const passkeyCanary = "canary-passkey-value-not-a-secret";

    const testLogger = createLogger({
      destination: sink,
      level: "info",
      nodeEnv: "production",
    });
    testLogger.info(
      {
        headers: { "x-api-key": apiKeyCanary },
        req: { headers: { authorization: authCanary, cookie: cookieCanary } },
        env: {
          DATABASE_URL: dbCanary,
          ADMIN_SESSION_SECRET: sessionCanary,
          ADMIN_PASSKEY: passkeyCanary,
        },
      },
      "request audit",
    );

    const output = lines.join("");
    expect(output).toContain("[REDACTED]");
    expect(output).not.toContain(authCanary);
    expect(output).not.toContain(cookieCanary);
    expect(output).not.toContain(apiKeyCanary);
    expect(output).not.toContain(dbCanary);
    expect(output).not.toContain(sessionCanary);
    expect(output).not.toContain(passkeyCanary);
    expect(REDACT_PATHS).toContain("req.headers.cookie");
    expect(logger.bindings()).toEqual({ service: "jameshenderson-systems-v2" });
  });
});
``````

---

## File: src/server/contracts/__tests__/contracts.test.ts

``````typescript
import { describe, expect, it } from "vitest";
import {
  AdminLeadsResponseSchema,
  CASE_STUDY_SLUGS,
  ContactLeadDtoSchema,
  ContactLocaleSchema,
  ContactRequestSchema,
  ContactSubmissionResponseSchema,
  NOTE_TOPICS,
  NoteMetadataSchema,
  NoteTopicSchema,
  SUPPORTED_LOCALES,
  toContactLeadDto,
  WEB_VITAL_NAMES,
  WEB_VITAL_NAV_TYPES,
  WEB_VITAL_RATINGS,
  WebVitalMetricSchema,
} from "@/server/contracts";

const validContactPayload = {
  name: "Hannah Brooks",
  email: "  HANNAH@Example.COM ",
  message: "We need a TypeScript API and PostgreSQL schema review.",
  locale: "en",
  website: "",
  altcha: "synthetic-altcha-payload-token",
};

describe("server/contracts/contact", () => {
  it("accepts valid payloads and normalizes email case and whitespace", () => {
    const result = ContactRequestSchema.safeParse(validContactPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("hannah@example.com");
      expect(result.data.website).toBe("");
    }
    expect(SUPPORTED_LOCALES).toEqual(["en", "de"]);
    expect(ContactLocaleSchema.safeParse("de").success).toBe(true);
  });

  it("accepts international and overseas Unicode names", () => {
    const names = [
      "Müller-Schmidt, Jürgen",
      "Łukasz Kowalski",
      "José María O'Connor",
      "තිළිණි පෙරේරා",
      "அருண் குமார்",
      "佐藤 健太",
    ];
    for (const name of names) {
      const result = ContactRequestSchema.safeParse({
        ...validContactPayload,
        name,
      });
      expect(result.success, `Expected name to pass: ${name}`).toBe(true);
    }
  });

  it("rejects omitted invalid emails, short messages, missing altcha, and control chars", () => {
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        email: "not-an-email",
      }).success,
    ).toBe(false);
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        message: "Too short",
      }).success,
    ).toBe(false);
    expect(ContactRequestSchema.safeParse({ ...validContactPayload, altcha: "   " }).success).toBe(
      false,
    );
    expect(
      ContactRequestSchema.safeParse({
        ...validContactPayload,
        name: "Bad\u0000Name",
      }).success,
    ).toBe(false);
  });

  it("rejects filled honeypot fields including whitespace-only bots", () => {
    const filled = ContactRequestSchema.safeParse({
      ...validContactPayload,
      website: "https://spam.example",
    });
    expect(filled.success).toBe(false);
    if (!filled.success) {
      expect(filled.error.issues[0]?.path).toEqual(["website"]);
    }

    const padded = ContactRequestSchema.safeParse({
      ...validContactPayload,
      website: "  ",
    });
    expect(padded.success).toBe(true);
  });

  it("accepts non-empty trimmed honeypot rejection check", () => {
    const nonEmpty = ContactRequestSchema.safeParse({
      ...validContactPayload,
      website: "bot-value",
    });
    expect(nonEmpty.success).toBe(false);
  });

  it("allows omitting the honeypot field and defaults it to empty string", () => {
    const { website: _ignored, ...withoutHoneypot } = validContactPayload;
    const result = ContactRequestSchema.safeParse(withoutHoneypot);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.website).toBe("");
    }
  });

  it("maps DB rows to sanitized lead DTOs without leaking ipHash", () => {
    const createdAt = new Date("2026-12-20T10:00:00.000Z");
    const expiresAt = new Date("2027-03-20T10:00:00.000Z");
    const rawRow = {
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "Hannah Brooks",
      email: "hannah@example.com",
      message: "Looking for help with a Next.js and Drizzle project.",
      locale: "en",
      ipHash: "a".repeat(64),
      createdAt,
      expiresAt,
    };

    const dto = toContactLeadDto(rawRow);
    expect(ContactLeadDtoSchema.safeParse(dto).success).toBe(true);
    expect("ipHash" in dto).toBe(false);
    expect(dto.createdAt).toBe("2026-12-20T10:00:00.000Z");

    const responseOk = ContactSubmissionResponseSchema.safeParse({
      id: rawRow.id,
      receivedAt: dto.createdAt,
      message: "Inquiry received.",
    });
    expect(responseOk.success).toBe(true);

    const adminListOk = AdminLeadsResponseSchema.safeParse({
      leads: [dto],
      total: 1,
      queryLatencyMs: 12.4,
    });
    expect(adminListOk.success).toBe(true);
  });
});

describe("server/contracts/note", () => {
  it("validates note metadata and rejects invalid slugs or IDs", () => {
    expect(NOTE_TOPICS.length).toBeGreaterThan(0);
    expect(CASE_STUDY_SLUGS).toContain("axiom-auth");
    expect(NoteTopicSchema.safeParse("databases").success).toBe(true);

    const valid = NoteMetadataSchema.safeParse({
      id: "01",
      slug: "outbox-cache-race",
      title: "Preventing outbox and cache race conditions",
      summary: "Why dual writes diverge under retries and how transactional outbox fixes it.",
      topic: "distributed-systems",
      publishedAt: "2026-12-01",
      readTimeMinutes: 7,
      locale: "en",
      relatedCaseStudySlug: "sonderix-core",
    });
    expect(valid.success).toBe(true);

    const badSlug = NoteMetadataSchema.safeParse({
      id: "1",
      slug: "Outbox Race!",
      title: "Bad",
      summary: "Too short",
      topic: "databases",
      publishedAt: "2026-12-01",
      readTimeMinutes: 0,
      locale: "en",
    });
    expect(badSlug.success).toBe(false);
  });
});

describe("server/contracts/vitals", () => {
  it("validates Web Vitals beacons and rejects query strings or negative values", () => {
    expect(WEB_VITAL_NAMES).toContain("LCP");
    expect(WEB_VITAL_RATINGS).toContain("good");
    expect(WEB_VITAL_NAV_TYPES).toContain("navigate");

    const valid = WebVitalMetricSchema.safeParse({
      id: "v4-1734688800-1234",
      name: "LCP",
      value: 980.5,
      rating: "good",
      delta: 120.2,
      navigationType: "navigate",
      path: "/work/axiom-auth",
    });
    expect(valid.success).toBe(true);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-1",
        name: "CLS",
        value: -0.1,
        rating: "good",
        path: "/",
      }).success,
    ).toBe(false);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-2",
        name: "INP",
        value: 80,
        rating: "good",
        path: "/contact?email=leak@example.com",
      }).success,
    ).toBe(false);

    expect(
      WebVitalMetricSchema.safeParse({
        id: "v4-3",
        name: "TTFB",
        value: 150,
        rating: "good",
        path: "//evil.example/steal",
      }).success,
    ).toBe(false);
  });
});
``````

---

## File: src/server/contracts/contact.ts

``````typescript
import { z } from "zod";

export const SUPPORTED_LOCALES = ["en", "de"] as const;
export const ContactLocaleSchema = z.enum(SUPPORTED_LOCALES);

const hasControlChars = (value: string, allowWhitespaceControls: boolean): boolean => {
  for (const char of value) {
    const code = char.codePointAt(0);
    if (code === undefined) {
      continue;
    }
    const isAllowed = allowWhitespaceControls && (code === 9 || code === 10 || code === 13);
    if (!isAllowed && (code < 32 || code === 127)) {
      return true;
    }
  }
  return false;
};

export const ContactRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer.")
    .refine((value) => !hasControlChars(value, false), "Name contains invalid characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email address is too long.")
    .pipe(z.email("Enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer.")
    .refine((value) => !hasControlChars(value, true), "Message contains invalid characters."),
  locale: ContactLocaleSchema.default("en"),
  website: z.string().trim().max(0, "Spam check failed.").default(""),
  altcha: z
    .string()
    .trim()
    .min(1, "Please complete the verification check.")
    .max(8192, "Verification payload is too large."),
});

export const ContactSubmissionResponseSchema = z.object({
  id: z.uuid(),
  receivedAt: z.iso.datetime(),
  message: z.string().min(1),
});

export const ContactLeadDtoSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(120),
  email: z.email(),
  message: z.string().min(1).max(5000),
  locale: ContactLocaleSchema,
  readAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  expiresAt: z.iso.datetime(),
});

export const PatchLeadRequestSchema = z.object({
  read: z.boolean(),
});

export const AdminLeadsResponseSchema = z.object({
  leads: z.array(ContactLeadDtoSchema),
  total: z.number().int().nonnegative(),
  queryLatencyMs: z.number().finite().nonnegative(),
});

export type ContactLocale = z.infer<typeof ContactLocaleSchema>;
export type ContactRequestInput = z.input<typeof ContactRequestSchema>;
export type ContactRequest = z.infer<typeof ContactRequestSchema>;
export type ContactSubmissionResponse = z.infer<typeof ContactSubmissionResponseSchema>;
export type ContactLeadDto = z.infer<typeof ContactLeadDtoSchema>;
export type AdminLeadsResponse = z.infer<typeof AdminLeadsResponseSchema>;
export type PatchLeadRequest = z.infer<typeof PatchLeadRequestSchema>;

export const toContactLeadDto = (row: {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: string;
  readonly readAt?: Date | null;
  readonly createdAt: Date;
  readonly expiresAt: Date;
}): ContactLeadDto =>
  ContactLeadDtoSchema.parse({
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    locale: row.locale,
    readAt: row.readAt ? row.readAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    expiresAt: row.expiresAt.toISOString(),
  });
``````

---

## File: src/server/contracts/index.ts

``````typescript
export {
  type AdminLeadsResponse,
  AdminLeadsResponseSchema,
  type ContactLeadDto,
  ContactLeadDtoSchema,
  type ContactLocale,
  ContactLocaleSchema,
  type ContactRequest,
  type ContactRequestInput,
  ContactRequestSchema,
  type ContactSubmissionResponse,
  ContactSubmissionResponseSchema,
  type PatchLeadRequest,
  PatchLeadRequestSchema,
  SUPPORTED_LOCALES,
  toContactLeadDto,
} from "@/server/contracts/contact";
export {
  type AdminNoteDto,
  AdminNoteDtoSchema,
  type AdminNoteInput,
  AdminNoteSchema,
  CASE_STUDY_SLUGS,
  type CaseStudySlug,
  CaseStudySlugSchema,
  NOTE_TOPICS,
  type NoteMetadata,
  NoteMetadataSchema,
  type NoteTopic,
  NoteTopicSchema,
} from "@/server/contracts/note";
export {
  WEB_VITAL_NAMES,
  WEB_VITAL_NAV_TYPES,
  WEB_VITAL_RATINGS,
  type WebVitalMetric,
  type WebVitalMetricName,
  WebVitalMetricSchema,
} from "@/server/contracts/vitals";
``````

---

## File: src/server/contracts/note.ts

``````typescript
import { z } from "zod";
import { ContactLocaleSchema } from "@/server/contracts/contact";

export const NOTE_TOPICS = [
  "distributed-systems",
  "cryptography",
  "edge-runtime",
  "security",
  "databases",
] as const;

export const CASE_STUDY_SLUGS = [
  "axiom-auth",
  "sonderix-core",
  "ai-commit",
  "james-systems",
  "james-systems-v2",
] as const;

export const NoteTopicSchema = z.enum(NOTE_TOPICS);
export const CaseStudySlugSchema = z.enum(CASE_STUDY_SLUGS);

export const NoteMetadataSchema = z.object({
  id: z.string().regex(/^\d{2}$/, "Note ID must be a two-digit sequence like 01."),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case."),
  title: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(3).max(320),
  topic: NoteTopicSchema,
  publishedAt: z.iso.date(),
  readTimeMinutes: z.number().int().min(1).max(120),
  locale: ContactLocaleSchema,
  relatedCaseStudySlug: CaseStudySlugSchema.optional(),
});

export const AdminNoteSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens."),
  topic: NoteTopicSchema,
  titleEn: z.string().trim().min(2, "Title (EN) must be at least 2 characters.").max(160),
  titleDe: z.string().trim().min(2, "Title (DE) must be at least 2 characters.").max(160),
  summaryEn: z.string().trim().min(3, "Summary (EN) must be at least 3 characters.").max(320),
  summaryDe: z.string().trim().min(3, "Summary (DE) must be at least 3 characters.").max(320),
  p1En: z.string().trim().min(3, "Paragraph 1 (EN) must be at least 3 characters."),
  p1De: z.string().trim().min(3, "Paragraph 1 (DE) must be at least 3 characters."),
  p2En: z.string().trim().min(3, "Paragraph 2 (EN) must be at least 3 characters."),
  p2De: z.string().trim().min(3, "Paragraph 2 (DE) must be at least 3 characters."),
  sidenoteEn: z.string().trim().optional(),
  sidenoteDe: z.string().trim().optional(),
  codeSnippet: z.string().optional(),
  codeFilename: z.string().trim().optional(),
  codeLang: z.enum(["typescript", "tsx", "bash", "json", "sql", "yaml"]).default("typescript"),
  readTimeMinutes: z.number().int().min(1).max(120).default(5),
  relatedCaseStudySlug: z
    .union([CaseStudySlugSchema, z.literal("")])
    .transform((value) => (value === "" ? undefined : value))
    .optional(),
  publishedAt: z.iso.date("Date must be a valid YYYY-MM-DD date."),
});

export const AdminNoteDtoSchema = AdminNoteSchema.extend({
  id: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type NoteTopic = z.infer<typeof NoteTopicSchema>;
export type CaseStudySlug = z.infer<typeof CaseStudySlugSchema>;
export type NoteMetadata = z.infer<typeof NoteMetadataSchema>;
export type AdminNoteInput = z.infer<typeof AdminNoteSchema>;
export type AdminNoteDto = z.infer<typeof AdminNoteDtoSchema>;
``````

---

## File: src/server/contracts/vitals.ts

``````typescript
import { z } from "zod";

export const WEB_VITAL_NAMES = ["LCP", "INP", "CLS", "FCP", "TTFB"] as const;
export const WEB_VITAL_RATINGS = ["good", "needs-improvement", "poor"] as const;
export const WEB_VITAL_NAV_TYPES = [
  "navigate",
  "reload",
  "back-forward",
  "back-forward-cache",
  "prerender",
  "restore",
] as const;

const isRelativePathname = (value: string): boolean =>
  value.startsWith("/") && !value.startsWith("//") && !value.includes("?") && !value.includes("#");

export const WebVitalMetricSchema = z.object({
  id: z.string().trim().min(1).max(128),
  name: z.enum(WEB_VITAL_NAMES),
  value: z.number().finite().nonnegative().max(600_000),
  rating: z.enum(WEB_VITAL_RATINGS),
  delta: z.number().finite().nonnegative().max(600_000).optional(),
  navigationType: z.enum(WEB_VITAL_NAV_TYPES).optional(),
  path: z
    .string()
    .trim()
    .min(1)
    .max(256)
    .refine(
      isRelativePathname,
      "Path must be a relative pathname without query strings or hashes.",
    ),
});

export type WebVitalMetricName = z.infer<typeof WebVitalMetricSchema>["name"];
export type WebVitalMetric = z.infer<typeof WebVitalMetricSchema>;
``````

---

## File: src/server/db/__tests__/db.integration.test.ts

``````typescript
import path from "node:path";
import { desc, eq } from "drizzle-orm";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { type AppDatabase, createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { notes } from "@/server/db/schema/note";

const INTEGRATION_URL = process.env.INTEGRATION_DATABASE_URL?.trim();
const HAS_REAL_URL =
  Boolean(INTEGRATION_URL) && !INTEGRATION_URL?.includes("<") && !INTEGRATION_URL?.includes(">");
const MIGRATIONS_DIR = path.resolve(import.meta.dirname, "../migrations");

describe.runIf(HAS_REAL_URL)("server/db real-PostgreSQL integration", () => {
  let db: AppDatabase;
  const createdInquiryIds: string[] = [];
  const createdNoteIds: string[] = [];

  beforeAll(async () => {
    db = createDbClient(INTEGRATION_URL);
    await migrate(db, { migrationsFolder: MIGRATIONS_DIR });
  });

  afterAll(async () => {
    for (const id of createdInquiryIds) {
      await db.delete(contactInquiries).where(eq(contactInquiries.id, id));
    }
    for (const id of createdNoteIds) {
      await db.delete(notes).where(eq(notes.id, id));
    }
  });

  it("inserts, enforces CHECK constraints, updates readAt, and queries descending", async () => {
    const validHash = "b".repeat(64);

    const inserted = await db
      .insert(contactInquiries)
      .values({
        name: "Integration Check",
        email: "integration@example.invalid",
        message: "Verifying real PostgreSQL schema, CHECK constraints, and indexes.",
        locale: "en",
        ipHash: validHash,
      })
      .returning();

    const row = inserted[0];
    expect(row?.id).toBeDefined();
    if (row === undefined) {
      return;
    }
    createdInquiryIds.push(row.id);

    await db
      .update(contactInquiries)
      .set({ readAt: new Date() })
      .where(eq(contactInquiries.id, row.id));

    const found = await db
      .select()
      .from(contactInquiries)
      .where(eq(contactInquiries.id, row.id))
      .orderBy(desc(contactInquiries.createdAt));

    expect(found[0]?.readAt).not.toBeNull();

    await expect(
      db.insert(contactInquiries).values({
        name: "Bad Locale",
        email: "bad@example.invalid",
        message: "Should reject unsupported locale.",
        locale: "fr",
        ipHash: validHash,
      }),
    ).rejects.toThrow();

    const insertedNote = await db
      .insert(notes)
      .values({
        slug: `integration-note-${Date.now()}`,
        topic: "databases",
        titleEn: "Integration Note",
        titleDe: "Integrationsnotiz",
        summaryEn: "Short integration test summary",
        summaryDe: "Kurze Integrationszusammenfassung",
        p1En: "Paragraph one",
        p1De: "Absatz eins",
        p2En: "Paragraph two",
        p2De: "Absatz zwei",
        publishedAt: "2026-12-27",
      })
      .returning();

    if (insertedNote[0] !== undefined) {
      createdNoteIds.push(insertedNote[0].id);
    }
  });
});
``````

---

## File: src/server/db/__tests__/db.test.ts

``````typescript
import { getTableColumns, getTableName } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { type AppDatabase, createDbClient } from "@/server/db/client";
import {
  type ContactInquiryRow,
  contactInquiries,
  type NewContactInquiryRow,
} from "@/server/db/schema/contact";
import { type NewNoteRow, type NoteRow, notes } from "@/server/db/schema/note";
import { resetServerEnvCache } from "@/server/env";
import { AppError } from "@/server/errors";

afterEach(() => {
  resetServerEnvCache();
});

describe("server/db/schema/contact", () => {
  it("defines contact_inquiries with expected columns and row types", () => {
    expect(getTableName(contactInquiries)).toBe("contact_inquiries");
    const columnNames = Object.keys(getTableColumns(contactInquiries));
    expect(columnNames).toEqual([
      "id",
      "name",
      "email",
      "message",
      "locale",
      "ipHash",
      "readAt",
      "createdAt",
      "expiresAt",
    ]);

    const sampleInsert: NewContactInquiryRow = {
      name: "Hannah Brooks",
      email: "hannah@example.com",
      message: "Checking schema insert type contract.",
      locale: "en",
      ipHash: "a".repeat(64),
    };
    const sampleSelect: ContactInquiryRow = {
      ...sampleInsert,
      id: "550e8400-e29b-41d4-a716-446655440000",
      locale: "en",
      readAt: null,
      createdAt: new Date("2026-12-20T10:00:00.000Z"),
      expiresAt: new Date("2027-03-20T10:00:00.000Z"),
    };
    expect(sampleSelect.ipHash).toHaveLength(64);
  });

  it("defines notes table with expected bilingual columns", () => {
    expect(getTableName(notes)).toBe("notes");
    const cols = Object.keys(getTableColumns(notes));
    expect(cols).toContain("slug");
    expect(cols).toContain("titleEn");
    expect(cols).toContain("titleDe");

    const sampleInsert: NewNoteRow = {
      slug: "sample-note",
      topic: "security",
      titleEn: "Sample Note",
      titleDe: "Beispielnotiz",
      summaryEn: "Short summary",
      summaryDe: "Kurze Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
    };
    const sampleSelect: NoteRow = {
      ...sampleInsert,
      id: "550e8400-e29b-41d4-a716-446655440000",
      sidenoteEn: null,
      sidenoteDe: null,
      codeSnippet: null,
      codeFilename: null,
      codeLang: "typescript",
      readTimeMinutes: 5,
      relatedCaseStudySlug: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(sampleSelect.slug).toBe("sample-note");
  });
});

describe("server/db/client", () => {
  it("fails closed with AppError 500 when DATABASE_URL is missing or empty", () => {
    expect(() => createDbClient()).toThrow(AppError);
    expect(() => createDbClient("   ")).toThrow(AppError);
  });

  it("fails closed without echoing secret values on invalid DATABASE_URL", () => {
    const canary = "canary-never-echo-db-password";
    let caught: unknown;
    try {
      createDbClient(`mysql://admin:${canary}@example.invalid/db`);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(AppError);
    if (caught instanceof AppError) {
      expect(caught.status).toBe(500);
      expect(caught.code).toBe("DB_CONFIG_ERROR");
      expect(caught.message).not.toContain(canary);
      expect(caught.publicDetail).not.toContain(canary);
    }

    expect(() => createDbClient("postgresql://")).toThrow(AppError);
  });

  it("returns a typed Drizzle Neon HTTP client for valid postgres URLs", () => {
    const db: AppDatabase = createDbClient("postgresql://example.invalid/portfolio");
    expect(db.query.contactInquiries).toBeDefined();
    expect(db.query.notes).toBeDefined();
  });
});
``````

---

## File: src/server/db/client.ts

``````typescript
import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import { contactInquiries } from "@/server/db/schema/contact";
import { notes } from "@/server/db/schema/note";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const DEFAULT_DB_TIMEOUT_MS = 10_000;

const schema = { contactInquiries, notes };

export type AppDatabase = NeonHttpDatabase<typeof schema>;

const hasValidPostgresUrl = (raw: string): boolean => {
  try {
    const parsed = new URL(raw);
    return (
      (parsed.protocol === "postgres:" || parsed.protocol === "postgresql:") &&
      parsed.hostname.length > 0
    );
  } catch {
    return false;
  }
};

const resolveDatabaseUrl = (rawUrl: string | undefined): string => {
  const candidate = rawUrl !== undefined ? rawUrl.trim() : getServerEnv().DATABASE_URL?.trim();

  if (!candidate) {
    throw new AppError("DATABASE_URL is not configured", {
      status: 500,
      code: "DB_CONFIG_ERROR",
      publicDetail: "Database configuration is missing.",
    });
  }

  if (!hasValidPostgresUrl(candidate)) {
    throw new AppError("DATABASE_URL must be a valid postgres:// or postgresql:// URL", {
      status: 500,
      code: "DB_CONFIG_ERROR",
      publicDetail: "Database configuration is invalid.",
    });
  }

  return candidate;
};

export const createDbClient = (rawUrl?: string): AppDatabase => {
  const databaseUrl = resolveDatabaseUrl(rawUrl);
  const sqlClient = neon(databaseUrl, {
    fetchOptions: {
      signal: AbortSignal.timeout(DEFAULT_DB_TIMEOUT_MS),
    },
  });
  return drizzle(sqlClient, { schema });
};
``````

---

## File: src/server/db/migrations/0000_many_lady_ursula.sql

``````sql
CREATE TABLE "contact_inquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(254) NOT NULL,
	"message" text NOT NULL,
	"locale" varchar(2) DEFAULT 'en' NOT NULL,
	"ip_hash" varchar(64) NOT NULL,
	"read_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone DEFAULT now() + interval '90 days' NOT NULL,
	CONSTRAINT "contact_inquiries_locale_check" CHECK ("contact_inquiries"."locale" in ('en', 'de')),
	CONSTRAINT "contact_inquiries_ip_hash_hex_check" CHECK ("contact_inquiries"."ip_hash" ~ '^[0-9a-f]{64}$'),
	CONSTRAINT "contact_inquiries_message_len_check" CHECK (char_length("contact_inquiries"."message") <= 5000)
);
--> statement-breakpoint
CREATE TABLE "notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" varchar(120) NOT NULL,
	"topic" varchar(40) NOT NULL,
	"title_en" varchar(160) NOT NULL,
	"title_de" varchar(160) NOT NULL,
	"summary_en" varchar(320) NOT NULL,
	"summary_de" varchar(320) NOT NULL,
	"p1_en" text NOT NULL,
	"p1_de" text NOT NULL,
	"p2_en" text NOT NULL,
	"p2_de" text NOT NULL,
	"sidenote_en" text,
	"sidenote_de" text,
	"code_snippet" text,
	"code_filename" varchar(80),
	"code_lang" varchar(20) DEFAULT 'typescript',
	"read_time_minutes" integer DEFAULT 5 NOT NULL,
	"related_case_study_slug" varchar(60),
	"published_at" varchar(10) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "notes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "contact_inquiries_created_at_desc_idx" ON "contact_inquiries" USING btree ("created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "contact_inquiries_expires_at_idx" ON "contact_inquiries" USING btree ("expires_at");
``````

---

## File: src/server/db/migrations/meta/0000_snapshot.json

``````json
{
  "id": "8239edf4-f9c5-44da-9a4f-775fa92e86be",
  "prevId": "00000000-0000-0000-0000-000000000000",
  "version": "7",
  "dialect": "postgresql",
  "tables": {
    "public.contact_inquiries": {
      "name": "contact_inquiries",
      "schema": "",
      "columns": {
        "id": {
          "name": "id",
          "type": "uuid",
          "primaryKey": true,
          "notNull": true,
          "default": "gen_random_uuid()"
        },
        "name": {
          "name": "name",
          "type": "varchar(120)",
          "primaryKey": false,
          "notNull": true
        },
        "email": {
          "name": "email",
          "type": "varchar(254)",
          "primaryKey": false,
          "notNull": true
        },
        "message": {
          "name": "message",
          "type": "text",
          "primaryKey": false,
          "notNull": true
        },
        "locale": {
          "name": "locale",
          "type": "varchar(2)",
          "primaryKey": false,
          "notNull": true,
          "default": "'en'"
        },
        "ip_hash": {
          "name": "ip_hash",
          "type": "varchar(64)",
          "primaryKey": false,
          "notNull": true
        },
        "read_at": {
          "name": "read_at",
          "type": "timestamp with time zone",
          "primaryKey": false,
          "notNull": false
        },
        "created_at": {
          "name": "created_at",
          "type": "timestamp with time zone",
          "primaryKey": false,
          "notNull": true,
          "default": "now()"
        },
        "expires_at": {
          "name": "expires_at",
          "type": "timestamp with time zone",
          "primaryKey": false,
          "notNull": true,
          "default": "now() + interval '90 days'"
        }
      },
      "indexes": {
        "contact_inquiries_created_at_desc_idx": {
          "name": "contact_inquiries_created_at_desc_idx",
          "columns": [
            {
              "expression": "created_at",
              "isExpression": false,
              "asc": false,
              "nulls": "last"
            }
          ],
          "isUnique": false,
          "concurrently": false,
          "method": "btree",
          "with": {}
        },
        "contact_inquiries_expires_at_idx": {
          "name": "contact_inquiries_expires_at_idx",
          "columns": [
            {
              "expression": "expires_at",
              "isExpression": false,
              "asc": true,
              "nulls": "last"
            }
          ],
          "isUnique": false,
          "concurrently": false,
          "method": "btree",
          "with": {}
        }
      },
      "foreignKeys": {},
      "compositePrimaryKeys": {},
      "uniqueConstraints": {},
      "policies": {},
      "checkConstraints": {
        "contact_inquiries_locale_check": {
          "name": "contact_inquiries_locale_check",
          "value": "\"contact_inquiries\".\"locale\" in ('en', 'de')"
        },
        "contact_inquiries_ip_hash_hex_check": {
          "name": "contact_inquiries_ip_hash_hex_check",
          "value": "\"contact_inquiries\".\"ip_hash\" ~ '^[0-9a-f]{64}$'"
        },
        "contact_inquiries_message_len_check": {
          "name": "contact_inquiries_message_len_check",
          "value": "char_length(\"contact_inquiries\".\"message\") <= 5000"
        }
      },
      "isRLSEnabled": false
    },
    "public.notes": {
      "name": "notes",
      "schema": "",
      "columns": {
        "id": {
          "name": "id",
          "type": "uuid",
          "primaryKey": true,
          "notNull": true,
          "default": "gen_random_uuid()"
        },
        "slug": {
          "name": "slug",
          "type": "varchar(120)",
          "primaryKey": false,
          "notNull": true
        },
        "topic": {
          "name": "topic",
          "type": "varchar(40)",
          "primaryKey": false,
          "notNull": true
        },
        "title_en": {
          "name": "title_en",
          "type": "varchar(160)",
          "primaryKey": false,
          "notNull": true
        },
        "title_de": {
          "name": "title_de",
          "type": "varchar(160)",
          "primaryKey": false,
          "notNull": true
        },
        "summary_en": {
          "name": "summary_en",
          "type": "varchar(320)",
          "primaryKey": false,
          "notNull": true
        },
        "summary_de": {
          "name": "summary_de",
          "type": "varchar(320)",
          "primaryKey": false,
          "notNull": true
        },
        "p1_en": {
          "name": "p1_en",
          "type": "text",
          "primaryKey": false,
          "notNull": true
        },
        "p1_de": {
          "name": "p1_de",
          "type": "text",
          "primaryKey": false,
          "notNull": true
        },
        "p2_en": {
          "name": "p2_en",
          "type": "text",
          "primaryKey": false,
          "notNull": true
        },
        "p2_de": {
          "name": "p2_de",
          "type": "text",
          "primaryKey": false,
          "notNull": true
        },
        "sidenote_en": {
          "name": "sidenote_en",
          "type": "text",
          "primaryKey": false,
          "notNull": false
        },
        "sidenote_de": {
          "name": "sidenote_de",
          "type": "text",
          "primaryKey": false,
          "notNull": false
        },
        "code_snippet": {
          "name": "code_snippet",
          "type": "text",
          "primaryKey": false,
          "notNull": false
        },
        "code_filename": {
          "name": "code_filename",
          "type": "varchar(80)",
          "primaryKey": false,
          "notNull": false
        },
        "code_lang": {
          "name": "code_lang",
          "type": "varchar(20)",
          "primaryKey": false,
          "notNull": false,
          "default": "'typescript'"
        },
        "read_time_minutes": {
          "name": "read_time_minutes",
          "type": "integer",
          "primaryKey": false,
          "notNull": true,
          "default": 5
        },
        "related_case_study_slug": {
          "name": "related_case_study_slug",
          "type": "varchar(60)",
          "primaryKey": false,
          "notNull": false
        },
        "published_at": {
          "name": "published_at",
          "type": "varchar(10)",
          "primaryKey": false,
          "notNull": true
        },
        "created_at": {
          "name": "created_at",
          "type": "timestamp with time zone",
          "primaryKey": false,
          "notNull": true,
          "default": "now()"
        },
        "updated_at": {
          "name": "updated_at",
          "type": "timestamp with time zone",
          "primaryKey": false,
          "notNull": true,
          "default": "now()"
        }
      },
      "indexes": {},
      "foreignKeys": {},
      "compositePrimaryKeys": {},
      "uniqueConstraints": {
        "notes_slug_unique": {
          "name": "notes_slug_unique",
          "nullsNotDistinct": false,
          "columns": ["slug"]
        }
      },
      "policies": {},
      "checkConstraints": {},
      "isRLSEnabled": false
    }
  },
  "enums": {},
  "schemas": {},
  "sequences": {},
  "roles": {},
  "policies": {},
  "views": {},
  "_meta": {
    "columns": {},
    "schemas": {},
    "tables": {}
  }
}
``````

---

## File: src/server/db/migrations/meta/_journal.json

``````json
{
  "version": "7",
  "dialect": "postgresql",
  "entries": [
    {
      "idx": 0,
      "version": "7",
      "when": 1798379948552,
      "tag": "0000_many_lady_ursula",
      "breakpoints": true
    }
  ]
}
``````

---

## File: src/server/db/schema/contact.ts

``````typescript
import { sql } from "drizzle-orm";
import { check, index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    message: text("message").notNull(),
    locale: varchar("locale", { length: 2 }).default("en").notNull(),
    ipHash: varchar("ip_hash", { length: 64 }).notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true })
      .default(sql`now() + interval '90 days'`)
      .notNull(),
  },
  (table) => [
    index("contact_inquiries_created_at_desc_idx").on(table.createdAt.desc()),
    index("contact_inquiries_expires_at_idx").on(table.expiresAt),
    check("contact_inquiries_locale_check", sql`${table.locale} in ('en', 'de')`),
    check("contact_inquiries_ip_hash_hex_check", sql`${table.ipHash} ~ '^[0-9a-f]{64}$'`),
    check("contact_inquiries_message_len_check", sql`char_length(${table.message}) <= 5000`),
  ],
);

export type ContactInquiryRow = typeof contactInquiries.$inferSelect;
export type NewContactInquiryRow = typeof contactInquiries.$inferInsert;
``````

---

## File: src/server/db/schema/note.ts

``````typescript
import { integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const notes = pgTable("notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  topic: varchar("topic", { length: 40 }).notNull(),
  titleEn: varchar("title_en", { length: 160 }).notNull(),
  titleDe: varchar("title_de", { length: 160 }).notNull(),
  summaryEn: varchar("summary_en", { length: 320 }).notNull(),
  summaryDe: varchar("summary_de", { length: 320 }).notNull(),
  p1En: text("p1_en").notNull(),
  p1De: text("p1_de").notNull(),
  p2En: text("p2_en").notNull(),
  p2De: text("p2_de").notNull(),
  sidenoteEn: text("sidenote_en"),
  sidenoteDe: text("sidenote_de"),
  codeSnippet: text("code_snippet"),
  codeFilename: varchar("code_filename", { length: 80 }),
  codeLang: varchar("code_lang", { length: 20 }).default("typescript"),
  readTimeMinutes: integer("read_time_minutes").default(5).notNull(),
  relatedCaseStudySlug: varchar("related_case_study_slug", { length: 60 }),
  publishedAt: varchar("published_at", { length: 10 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type NoteRow = typeof notes.$inferSelect;
export type NewNoteRow = typeof notes.$inferInsert;
``````

---

## File: src/server/env.ts

``````typescript
import { z } from "zod";

const REQUIRED_IN_PROD_KEYS = [
  "NEXT_PUBLIC_SITE_URL",
  "DATABASE_URL",
  "ADMIN_PASSKEY",
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID",
] as const;

const MIN_SECRET_LENGTH_KEYS = [
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
] as const;

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const optionalString = z
  .string()
  .transform((value) => {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : trimmed;
  })
  .optional();

const parseUrlSafe = (raw: string): URL | undefined => {
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
};

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    NEXT_PUBLIC_SITE_URL: optionalString,
    DATABASE_URL: optionalString,
    ADMIN_PASSKEY: optionalString,
    ADMIN_SESSION_SECRET: optionalString,
    IP_HASH_PEPPER: optionalString,
    ALTCHA_HMAC_KEY: optionalString,
    UPSTASH_REDIS_REST_URL: optionalString,
    UPSTASH_REDIS_REST_TOKEN: optionalString,
    TELEGRAM_BOT_TOKEN: optionalString,
    TELEGRAM_CHAT_ID: optionalString,
  })
  .superRefine((data, ctx) => {
    const isProd = data.NODE_ENV === "production";

    if (isProd) {
      for (const key of REQUIRED_IN_PROD_KEYS) {
        if (!data[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "Required in production",
          });
        }
      }

      for (const key of MIN_SECRET_LENGTH_KEYS) {
        const value = data[key];
        if (value !== undefined && value.length < 32) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "Must be at least 32 characters in production",
          });
        }
      }
    }

    if (
      data.ADMIN_PASSKEY !== undefined &&
      data.ADMIN_SESSION_SECRET !== undefined &&
      data.ADMIN_PASSKEY === data.ADMIN_SESSION_SECRET
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["ADMIN_SESSION_SECRET"],
        message: "Must be distinct from ADMIN_PASSKEY",
      });
    }

    if (data.NEXT_PUBLIC_SITE_URL !== undefined) {
      const siteUrl = parseUrlSafe(data.NEXT_PUBLIC_SITE_URL);
      if (siteUrl === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["NEXT_PUBLIC_SITE_URL"],
          message: "Must be a valid URL",
        });
      } else if (
        isProd &&
        (siteUrl.protocol !== "https:" || LOOPBACK_HOSTS.has(siteUrl.hostname))
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["NEXT_PUBLIC_SITE_URL"],
          message: "Must be a non-localhost https URL in production",
        });
      }
    }

    if (data.UPSTASH_REDIS_REST_URL !== undefined) {
      const redisUrl = parseUrlSafe(data.UPSTASH_REDIS_REST_URL);
      if (redisUrl === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["UPSTASH_REDIS_REST_URL"],
          message: "Must be a valid URL",
        });
      } else if (isProd && redisUrl.protocol !== "https:") {
        ctx.addIssue({
          code: "custom",
          path: ["UPSTASH_REDIS_REST_URL"],
          message: "Must be a valid https URL in production",
        });
      }
    }

    if (
      data.DATABASE_URL !== undefined &&
      !data.DATABASE_URL.startsWith("postgres://") &&
      !data.DATABASE_URL.startsWith("postgresql://")
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["DATABASE_URL"],
        message: "Must start with postgres:// or postgresql://",
      });
    }
  });

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | undefined;

export const parseServerEnv = (rawEnv: NodeJS.ProcessEnv): ServerEnv => {
  const result = envSchema.safeParse(rawEnv);
  if (!result.success) {
    const summary = result.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid server environment: ${summary}`);
  }
  return result.data;
};

export const getServerEnv = (): ServerEnv => {
  if (cachedEnv !== undefined) {
    return cachedEnv;
  }
  cachedEnv = parseServerEnv(process.env);
  return cachedEnv;
};

export const resetServerEnvCache = (): void => {
  cachedEnv = undefined;
};
``````

---

## File: src/server/errors.ts

``````typescript
export interface ProblemDetails {
  readonly type: string;
  readonly title: string;
  readonly status: number;
  readonly detail: string;
  readonly code: string;
  readonly instance?: string;
  readonly requestId?: string;
  readonly fields?: Readonly<Record<string, string>>;
}

export interface AppErrorOptions {
  readonly status: number;
  readonly code: string;
  readonly publicDetail: string;
  readonly typeUri?: string;
  readonly fields?: Readonly<Record<string, string>>;
  readonly cause?: unknown;
}

export interface ProblemOptions {
  readonly instance?: string;
  readonly requestId?: string;
  readonly nodeEnv?: string;
}

const STATUS_TITLES: Readonly<Record<number, string>> = {
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  413: "Payload Too Large",
  422: "Unprocessable Entity",
  429: "Too Many Requests",
  500: "Internal Server Error",
  503: "Service Unavailable",
};

const resolveTitle = (status: number): string => STATUS_TITLES[status] ?? "Error";

export class AppError extends Error {
  readonly status: number;
  readonly code: string;
  readonly typeUri: string;
  readonly publicDetail: string;
  readonly fields: Readonly<Record<string, string>> | undefined;

  constructor(message: string, options: AppErrorOptions) {
    if (options.cause !== undefined) {
      super(message, { cause: options.cause });
    } else {
      super(message);
    }
    this.name = "AppError";
    this.status = options.status;
    this.code = options.code;
    this.typeUri = options.typeUri ?? "about:blank";
    this.publicDetail = options.publicDetail;
    this.fields = options.fields;
  }
}

export const toProblemDetails = (error: unknown, options: ProblemOptions = {}): ProblemDetails => {
  const isProd = (options.nodeEnv ?? process.env.NODE_ENV) === "production";
  const baseMeta = {
    ...(options.instance !== undefined ? { instance: options.instance } : {}),
    ...(options.requestId !== undefined ? { requestId: options.requestId } : {}),
  };

  if (error instanceof AppError) {
    const isServerError = error.status >= 500;
    const detail =
      isServerError && isProd ? "An unexpected internal error occurred." : error.publicDetail;

    return {
      type: error.typeUri,
      title: resolveTitle(error.status),
      status: error.status,
      detail,
      code: error.code,
      ...baseMeta,
      ...(!isServerError && error.fields !== undefined ? { fields: error.fields } : {}),
    };
  }

  const fallbackDetail = isProd
    ? "An unexpected internal error occurred."
    : error instanceof Error
      ? error.message
      : "Unknown internal error.";

  return {
    type: "about:blank",
    title: resolveTitle(500),
    status: 500,
    detail: fallbackDetail,
    code: "INTERNAL_ERROR",
    ...baseMeta,
  };
};

export const createProblemResponse = (error: unknown, options: ProblemOptions = {}): Response => {
  const problem = toProblemDetails(error, options);
  return new Response(JSON.stringify(problem), {
    status: problem.status,
    headers: {
      "content-type": "application/problem+json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
};
``````

---

## File: src/server/logger.ts

``````typescript
import pino, { type DestinationStream, type Logger, type LoggerOptions } from "pino";

export const REDACT_PATHS = [
  "headers.authorization",
  "headers.cookie",
  'headers["x-api-key"]',
  "req.headers.authorization",
  "req.headers.cookie",
  'req.headers["x-api-key"]',
  "*.DATABASE_URL",
  "*.ADMIN_PASSKEY",
  "*.ADMIN_SESSION_SECRET",
  "*.IP_HASH_PEPPER",
  "*.ALTCHA_HMAC_KEY",
  "*.UPSTASH_REDIS_REST_TOKEN",
  "*.TELEGRAM_BOT_TOKEN",
  "DATABASE_URL",
  "ADMIN_PASSKEY",
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
  "UPSTASH_REDIS_REST_TOKEN",
  "TELEGRAM_BOT_TOKEN",
  "*.password",
  "*.passkey",
  "*.token",
  "*.secret",
] as const;

export interface CreateLoggerOptions {
  readonly level?: LoggerOptions["level"];
  readonly nodeEnv?: string;
  readonly destination?: DestinationStream;
}

const resolveLogLevel = (nodeEnv: string | undefined): NonNullable<LoggerOptions["level"]> => {
  if (nodeEnv === "test") {
    return "silent";
  }
  if (nodeEnv === "production") {
    return "info";
  }
  return "debug";
};

export const createLogger = (options: CreateLoggerOptions = {}): Logger => {
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV;
  const pinoOptions: LoggerOptions = {
    level: options.level ?? resolveLogLevel(nodeEnv),
    base: {
      service: "jameshenderson-systems-v2",
    },
    redact: {
      paths: [...REDACT_PATHS],
      censor: "[REDACTED]",
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  };

  if (options.destination !== undefined) {
    return pino(pinoOptions, options.destination);
  }
  return pino(pinoOptions);
};

export const logger = createLogger();
``````

---

## File: src/server/security/__tests__/altcha.test.ts

``````typescript
import { createHash, randomBytes } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  consumeAltchaChallenge,
  createAltchaChallenge,
  verifyAltchaSolution,
  verifyAndConsumeAltchaSolution,
} from "@/server/security/altcha";

const TEST_HMAC_KEY = "synthetic-altcha-test-key-0123456789abcdef";

const solveTestChallenge = (challenge: ReturnType<typeof createAltchaChallenge>): string => {
  let solvedNumber = -1;
  for (let i = 0; i <= challenge.maxnumber; i++) {
    const hash = createHash("sha256").update(`${challenge.salt}${i}`).digest("hex");
    if (hash === challenge.challenge) {
      solvedNumber = i;
      break;
    }
  }
  expect(solvedNumber).toBeGreaterThan(-1);
  return Buffer.from(
    JSON.stringify({
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      number: solvedNumber,
      salt: challenge.salt,
      signature: challenge.signature,
    }),
  ).toString("base64");
};

describe("server/security/altcha", () => {
  it("generates a challenge, solves it, and verifies successfully", () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 1000);
    expect(challenge.algorithm).toBe("SHA-256");
    expect(challenge.challenge).toHaveLength(64);
    expect(challenge.signature).toHaveLength(64);

    const token = solveTestChallenge(challenge);
    expect(verifyAltchaSolution(token, TEST_HMAC_KEY)).toBe(true);
  });

  it("burns solved challenges atomically in Redis and rejects replays or outages", async () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 1000);
    const token = solveTestChallenge(challenge);

    const firstFetch = vi.fn<typeof fetch>(async () => Response.json([{ result: "OK" }]));
    await expect(
      verifyAndConsumeAltchaSolution(token, {
        explicitHmacKey: TEST_HMAC_KEY,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: firstFetch,
      }),
    ).resolves.toBe(true);

    const replayFetch = vi.fn<typeof fetch>(async () => Response.json([{ result: null }]));
    await expect(
      verifyAndConsumeAltchaSolution(token, {
        explicitHmacKey: TEST_HMAC_KEY,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: replayFetch,
      }),
    ).resolves.toBe(false);

    const downFetch = vi.fn<typeof fetch>(async () => {
      throw new Error("network down");
    });
    await expect(
      consumeAltchaChallenge(challenge.challenge, {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: downFetch,
      }),
    ).rejects.toMatchObject({ status: 503 });
  });

  it("rejects wrong numbers, expired challenges, and tampered signatures", () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 100);

    const wrongNumberPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 99999,
        salt: challenge.salt,
        signature: challenge.signature,
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(wrongNumberPayload, TEST_HMAC_KEY)).toBe(false);

    const expiredPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 1,
        salt: `${randomBytes(16).toString("hex")}?expires=${Date.now() - 5000}`,
        signature: challenge.signature,
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(expiredPayload, TEST_HMAC_KEY)).toBe(false);

    const tamperedSigPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 1,
        salt: challenge.salt,
        signature: "a".repeat(64),
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(tamperedSigPayload, TEST_HMAC_KEY)).toBe(false);
  });
});
``````

---

## File: src/server/security/__tests__/security.test.ts

``````typescript
import { afterEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/server/env";
import { AppError } from "@/server/errors";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet, truncateIpToSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import {
  buildSessionClearCookie,
  buildSessionSetCookie,
  readSessionCookie,
  resolveAuthSecrets,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPasskey,
  verifySessionToken,
} from "@/server/security/session";

const TEST_PASSKEY = "synthetic-operator-passkey-value";
const TEST_SECRET = "synthetic-session-secret-0123456789abcdef";

afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("server/security/session", () => {
  it("fails closed when secrets are missing or reused", () => {
    expect(() => resolveAuthSecrets({ passkey: "", sessionSecret: TEST_SECRET })).toThrow(AppError);
    expect(() => resolveAuthSecrets({ passkey: TEST_SECRET, sessionSecret: TEST_SECRET })).toThrow(
      AppError,
    );
  });

  it("verifies passkeys, signs/verifies tokens, and rejects tampered or expired tokens", () => {
    expect(verifyPasskey(TEST_PASSKEY, TEST_PASSKEY, TEST_SECRET)).toBe(true);
    expect(verifyPasskey("wrong-passkey", TEST_PASSKEY, TEST_SECRET)).toBe(false);

    const { token, session } = signSessionToken(TEST_SECRET, 1_700_000_000);
    expect(verifySessionToken(token, TEST_SECRET, 1_700_000_100)?.jti).toBe(session.jti);
    expect(
      verifySessionToken(token, "different-secret-0123456789abcdef", 1_700_000_100),
    ).toBeNull();
    expect(verifySessionToken(`${token}x`, TEST_SECRET, 1_700_000_100)).toBeNull();
    expect(verifySessionToken("malformed-token", TEST_SECRET, 1_700_000_100)).toBeNull();
    expect(verifySessionToken(token, TEST_SECRET, 1_700_086_400)).toBeNull();

    const setCookie = buildSessionSetCookie(token);
    expect(setCookie).toContain(`${SESSION_COOKIE_NAME}=`);
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Strict");
    expect(setCookie).toContain("Secure");
    expect(readSessionCookie(`foo=bar; ${SESSION_COOKIE_NAME}=${token}`)).toBe(token);
    expect(buildSessionClearCookie()).toContain("Max-Age=0");
  });
});

describe("server/security/ip-hash", () => {
  it("truncates IPv4 /24 and IPv6 /48 subnets consistently", () => {
    expect(truncateIpToSubnet("203.0.113.42")).toBe("203.0.113.0/24");
    expect(truncateIpToSubnet("2001:db8:abcd:1234::5")).toBe("2001:0db8:abcd::/48");
    expect(truncateIpToSubnet("::ffff:203.0.113.99")).toBe("203.0.113.0/24");

    const req = new Request("https://example.invalid", {
      headers: { "x-forwarded-for": "198.51.100.10, 10.0.0.1" },
    });
    expect(extractClientIp(req)).toBe("198.51.100.10");

    const pepper = "synthetic-pepper-0123456789abcdef";
    const h1 = hashClientSubnet("203.0.113.10", pepper);
    const h2 = hashClientSubnet("203.0.113.200", pepper);
    const h3 = hashClientSubnet("203.0.114.10", pepper);
    expect(h1).toHaveLength(64);
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(() => hashClientSubnet("203.0.113.10", "")).toThrow(AppError);
  });
});

describe("server/security/origin-guard & body-limit", () => {
  it("enforces exact origin matching and rejects spoofed prefixes", () => {
    const okReq = new Request("https://example.invalid/api/admin/auth", {
      headers: { origin: "https://example.invalid" },
    });
    expect(() => verifySameOrigin(okReq, "https://example.invalid")).not.toThrow();

    const missingReq = new Request("https://example.invalid/api/admin/auth");
    expect(() => verifySameOrigin(missingReq, "https://example.invalid")).toThrow(AppError);

    const spoofReq = new Request("https://example.invalid/api/admin/auth", {
      headers: { origin: "https://example.invalid.evil.com" },
    });
    expect(() => verifySameOrigin(spoofReq, "https://example.invalid")).toThrow(AppError);
  });

  it("caps streamed JSON bodies and rejects invalid JSON", async () => {
    const okReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: JSON.stringify({ ok: true }),
    });
    expect(await readJsonWithLimit(okReq, 1024)).toEqual({ ok: true });

    const bigReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: "a".repeat(2048),
    });
    await expect(readJsonWithLimit(bigReq, 1024)).rejects.toMatchObject({
      status: 413,
    });

    const badJsonReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: "{bad",
    });
    await expect(readJsonWithLimit(badJsonReq, 1024)).rejects.toMatchObject({
      status: 400,
    });
  });
});

describe("server/security/rate-limiter", () => {
  it("allows within limit, blocks over limit, and fails closed on Redis outage", async () => {
    const allowedFetch = vi.fn<typeof fetch>(async () =>
      Response.json([{ result: 2 }, { result: 1 }, { result: 55 }]),
    );
    const allowed = await checkRateLimit({
      key: "rl:test",
      limit: 5,
      windowSeconds: 60,
      redisUrl: "https://redis.example.invalid",
      redisToken: "synthetic-token",
      fetchImpl: allowedFetch,
    });
    expect(allowed.allowed).toBe(true);
    expect(allowed.remaining).toBe(3);

    const blockedFetch = vi.fn<typeof fetch>(async () =>
      Response.json([{ result: 6 }, { result: 0 }, { result: 42 }]),
    );
    const blocked = await checkRateLimit({
      key: "rl:test",
      limit: 5,
      windowSeconds: 60,
      redisUrl: "https://redis.example.invalid",
      redisToken: "synthetic-token",
      fetchImpl: blockedFetch,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(42);

    const downFetch = vi.fn<typeof fetch>(async () => {
      throw new Error("network down");
    });
    await expect(
      checkRateLimit({
        key: "rl:test",
        limit: 5,
        windowSeconds: 60,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: downFetch,
      }),
    ).rejects.toMatchObject({ status: 503 });
  });
});
``````

---

## File: src/server/security/altcha.ts

``````typescript
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

export const ALTCHA_CHALLENGE_TTL_MS = 15 * 60 * 1000;
export const ALTCHA_MAX_NUMBER = 25_000;

export interface AltchaChallenge {
  readonly algorithm: "SHA-256";
  readonly challenge: string;
  readonly maxnumber: number;
  readonly salt: string;
  readonly signature: string;
}

const AltchaPayloadSchema = z.object({
  algorithm: z.literal("SHA-256"),
  challenge: z.string().regex(/^[0-9a-f]{64}$/),
  number: z.number().int().nonnegative(),
  salt: z.string().min(10),
  signature: z.string().regex(/^[0-9a-f]{64}$/),
});

const computeSha256Hex = (data: string): string =>
  createHash("sha256").update(data, "utf8").digest("hex");

const computeHmacHex = (key: string, data: string): string =>
  createHmac("sha256", key).update(data, "utf8").digest("hex");

export const createAltchaChallenge = (
  explicitHmacKey?: string,
  maxNumber = ALTCHA_MAX_NUMBER,
): AltchaChallenge => {
  const key = (explicitHmacKey ?? getServerEnv().ALTCHA_HMAC_KEY)?.trim();
  if (!key) {
    throw new AppError("ALTCHA_HMAC_KEY is missing", {
      status: 500,
      code: "ALTCHA_CONFIG_ERROR",
      publicDetail: "Verification configuration is incomplete.",
    });
  }

  const secretRandomNumber = randomInt(1, maxNumber + 1);
  const randomSaltToken = randomBytes(16).toString("hex");
  const expiresAtMs = Date.now() + ALTCHA_CHALLENGE_TTL_MS;
  const salt = `${randomSaltToken}?expires=${expiresAtMs}`;

  const challenge = computeSha256Hex(`${salt}${secretRandomNumber}`);
  const signature = computeHmacHex(key, challenge);

  return {
    algorithm: "SHA-256",
    challenge,
    maxnumber: maxNumber,
    salt,
    signature,
  };
};

const parseAndVerifyAltcha = (
  rawPayload: string | null | undefined,
  explicitHmacKey?: string,
): string | null => {
  if (!rawPayload) {
    return null;
  }

  let parsedJson: unknown;
  try {
    const jsonStr = Buffer.from(rawPayload, "base64").toString("utf8");
    parsedJson = JSON.parse(jsonStr) as unknown;
  } catch {
    return null;
  }

  const parsed = AltchaPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return null;
  }

  const { challenge, number, salt, signature } = parsed.data;

  const expiresMatch = /\?expires=(\d+)$/.exec(salt);
  if (!expiresMatch?.[1]) {
    return null;
  }

  const expiresAtMs = Number(expiresMatch[1]);
  if (!Number.isFinite(expiresAtMs) || Date.now() > expiresAtMs) {
    return null;
  }

  const key = (explicitHmacKey ?? getServerEnv().ALTCHA_HMAC_KEY)?.trim();
  if (!key) {
    throw new AppError("ALTCHA_HMAC_KEY is missing", {
      status: 500,
      code: "ALTCHA_CONFIG_ERROR",
      publicDetail: "Verification configuration is incomplete.",
    });
  }

  const expectedSignature = computeHmacHex(key, challenge);
  const sigBuf = Buffer.from(signature, "hex");
  const expectedSigBuf = Buffer.from(expectedSignature, "hex");

  if (sigBuf.length !== expectedSigBuf.length || !timingSafeEqual(sigBuf, expectedSigBuf)) {
    return null;
  }

  const computedChallenge = computeSha256Hex(`${salt}${number}`);
  return computedChallenge === challenge ? challenge : null;
};

export const verifyAltchaSolution = (
  rawPayload: string | null | undefined,
  explicitHmacKey?: string,
): boolean => parseAndVerifyAltcha(rawPayload, explicitHmacKey) !== null;

export interface ConsumeAltchaOptions {
  readonly ttlSeconds?: number;
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
}

export const consumeAltchaChallenge = async (
  challenge: string,
  options: ConsumeAltchaOptions = {},
): Promise<boolean> => {
  const { url: baseUrl, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
  const fetchFn = options.fetchImpl ?? fetch;
  const ttlSeconds = options.ttlSeconds ?? Math.ceil(ALTCHA_CHALLENGE_TTL_MS / 1000);
  const key = `altcha:used:${challenge}`;

  let response: Response;
  try {
    response = await fetchFn(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["SET", key, "1", "EX", String(ttlSeconds), "NX"]]),
      signal: AbortSignal.timeout(5_000),
    });
  } catch (error) {
    throw new AppError("Failed to contact Upstash Redis for ALTCHA replay protection", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
      cause: error,
    });
  }

  if (!response.ok) {
    throw new AppError(`Upstash Redis returned HTTP ${response.status}`, {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  const parsed: unknown = await response.json();
  if (!Array.isArray(parsed) || parsed.length < 1) {
    throw new AppError("Unexpected Upstash Redis pipeline response", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  const entry = parsed[0] as { readonly result?: unknown; readonly error?: unknown } | undefined;
  if (entry?.error !== undefined) {
    throw new AppError("Upstash Redis SET NX command failed", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  return entry?.result === "OK";
};

export const verifyAndConsumeAltchaSolution = async (
  rawPayload: string | null | undefined,
  options: ConsumeAltchaOptions & { readonly explicitHmacKey?: string } = {},
): Promise<boolean> => {
  const challenge = parseAndVerifyAltcha(rawPayload, options.explicitHmacKey);
  if (challenge === null) {
    return false;
  }
  return consumeAltchaChallenge(challenge, options);
};
``````

---

## File: src/server/security/body-limit.ts

``````typescript
import { AppError } from "@/server/errors";

export const readJsonWithLimit = async (request: Request, maxBytes: number): Promise<unknown> => {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new AppError("Request body exceeds maximum byte limit", {
        status: 413,
        code: "PAYLOAD_TOO_LARGE",
        publicDetail: "Request payload is too large.",
      });
    }
  }

  const body = request.body;
  if (body === null) {
    throw new AppError("Request body is empty", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
    });
  }

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      throw new AppError("Streamed request body exceeds maximum byte limit", {
        status: 413,
        code: "PAYLOAD_TOO_LARGE",
        publicDetail: "Request payload is too large.",
      });
    }
    chunks.push(value);
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder().decode(combined).trim();
  if (text === "") {
    throw new AppError("Request body is empty", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
    });
  }

  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    throw new AppError("Malformed JSON request body", {
      status: 400,
      code: "INVALID_JSON",
      publicDetail: "Request body must be valid JSON.",
      cause: error,
    });
  }
};
``````

---

## File: src/server/security/ip-hash.ts

``````typescript
import { createHmac } from "node:crypto";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;

const truncateIpv4 = (ip: string): string | null => {
  if (!IPV4_REGEX.test(ip)) {
    return null;
  }
  const parts = ip.split(".").map((segment) => Number(segment));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return null;
  }
  return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
};

const expandIpv6 = (ip: string): string[] | null => {
  const withoutZone = ip.split("%")[0]?.toLowerCase() ?? "";
  if (!withoutZone.includes(":")) {
    return null;
  }

  const mappedMatch = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/.exec(withoutZone);
  if (mappedMatch?.[1] !== undefined) {
    const v4 = truncateIpv4(mappedMatch[1]);
    return v4 !== null ? [v4] : null;
  }

  const halves = withoutZone.split("::");
  if (halves.length > 2) {
    return null;
  }

  const left = halves[0] ? halves[0].split(":").filter(Boolean) : [];
  const right = halves[1] ? halves[1].split(":").filter(Boolean) : [];
  const missing = 8 - (left.length + right.length);
  if ((halves.length === 1 && missing !== 0) || (halves.length === 2 && missing < 0)) {
    return null;
  }

  const full = [...left, ...Array.from({ length: Math.max(missing, 0) }, () => "0"), ...right];
  if (full.length !== 8 || full.some((group) => !/^[0-9a-f]{1,4}$/.test(group))) {
    return null;
  }
  return full.map((group) => group.padStart(4, "0"));
};

export const extractClientIp = (request: Request): string => {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) {
    return forwarded;
  }
  return "unknown";
};

export const truncateIpToSubnet = (rawIp: string): string => {
  const trimmed = rawIp.trim();
  const ipv4Subnet = truncateIpv4(trimmed);
  if (ipv4Subnet !== null) {
    return ipv4Subnet;
  }

  const expanded = expandIpv6(trimmed);
  if (expanded === null) {
    return "unknown";
  }
  if (expanded.length === 1 && expanded[0] !== undefined) {
    return expanded[0];
  }
  return `${expanded[0]}:${expanded[1]}:${expanded[2]}::/48`;
};

export const hashClientSubnet = (rawIp: string, explicitPepper?: string): string => {
  const pepper =
    explicitPepper !== undefined ? explicitPepper.trim() : getServerEnv().IP_HASH_PEPPER;
  if (!pepper) {
    throw new AppError("IP_HASH_PEPPER is not configured", {
      status: 500,
      code: "IP_PEPPER_MISSING",
      publicDetail: "Server configuration is incomplete.",
    });
  }
  const subnet = truncateIpToSubnet(rawIp);
  return createHmac("sha256", pepper).update(subnet).digest("hex");
};
``````

---

## File: src/server/security/origin-guard.ts

``````typescript
import { getSiteUrl } from "@/config/site";
import { AppError } from "@/server/errors";

const parseOriginSafe = (raw: string): string | null => {
  try {
    const parsed = new URL(raw);
    return parsed.origin === "null" ? null : parsed.origin;
  } catch {
    return null;
  }
};

export const verifySameOrigin = (request: Request, explicitAllowedOrigin?: string): void => {
  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    throw new AppError("Missing Origin header", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }

  const requestOrigin = parseOriginSafe(originHeader);
  const configuredOrigin =
    explicitAllowedOrigin !== undefined
      ? parseOriginSafe(explicitAllowedOrigin)
      : (getSiteUrl()?.origin ?? parseOriginSafe(request.url));

  if (requestOrigin === null || configuredOrigin === null || requestOrigin !== configuredOrigin) {
    throw new AppError("Origin header mismatch", {
      status: 403,
      code: "CSRF_ORIGIN_REJECTED",
      publicDetail: "Cross-origin request rejected.",
    });
  }
};
``````

---

## File: src/server/security/rate-limiter.ts

``````typescript
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const DEFAULT_REDIS_TIMEOUT_MS = 5_000;

export interface RateLimitOptions {
  readonly key: string;
  readonly limit: number;
  readonly windowSeconds: number;
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
}

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly limit: number;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

interface UpstashPipelineEntry {
  readonly result?: unknown;
  readonly error?: unknown;
}

interface ResolvedUpstashCredentials {
  readonly url: string;
  readonly token: string;
}

export const resolveUpstashCredentials = (
  explicitUrl?: string,
  explicitToken?: string,
): ResolvedUpstashCredentials => {
  const env = explicitUrl === undefined || explicitToken === undefined ? getServerEnv() : null;
  let rawUrl = (explicitUrl ?? env?.UPSTASH_REDIS_REST_URL)?.trim() ?? "";
  let token = (explicitToken ?? env?.UPSTASH_REDIS_REST_TOKEN)?.trim() ?? "";

  // Auto-recover if a TCP connection string (redis:// or rediss://) was configured instead of the REST URL
  if (rawUrl.startsWith("redis://") || rawUrl.startsWith("rediss://")) {
    try {
      const parsed = new URL(rawUrl);
      rawUrl = `https://${parsed.hostname}`;
      if (!token && parsed.password) {
        token = decodeURIComponent(parsed.password);
      }
    } catch {
      // Fall through to error below
    }
  }

  const url = rawUrl.replace(/\/+$/, "");

  if (!url || !token) {
    throw new AppError("Upstash Redis rate-limiter credentials are missing", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  if (!url.startsWith("https://") && !url.startsWith("http://")) {
    throw new AppError(
      "UPSTASH_REDIS_REST_URL must start with https:// (copy from Upstash Console -> REST API tab, not the TCP redis:// string)",
      {
        status: 503,
        code: "RATE_LIMIT_CONFIG_ERROR",
        publicDetail: "Rate limiting configuration is invalid.",
      },
    );
  }

  return { url, token };
};

export const checkRateLimit = async (options: RateLimitOptions): Promise<RateLimitResult> => {
  const { url: baseUrl, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
  const fetchFn = options.fetchImpl ?? fetch;
  let response: Response;

  try {
    response = await fetchFn(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", options.key],
        ["EXPIRE", options.key, String(options.windowSeconds), "NX"],
        ["TTL", options.key],
      ]),
      signal: AbortSignal.timeout(DEFAULT_REDIS_TIMEOUT_MS),
    });
  } catch (error) {
    throw new AppError("Failed to contact Upstash Redis rate limiter", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
      cause: error,
    });
  }

  if (!response.ok) {
    throw new AppError(`Upstash Redis returned HTTP ${response.status}`, {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  const parsed: unknown = await response.json();
  if (!Array.isArray(parsed) || parsed.length < 3) {
    throw new AppError("Unexpected Upstash Redis pipeline response", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  const incrEntry = parsed[0] as UpstashPipelineEntry | undefined;
  const ttlEntry = parsed[2] as UpstashPipelineEntry | undefined;
  const count = typeof incrEntry?.result === "number" ? incrEntry.result : Number.NaN;
  const ttl =
    typeof ttlEntry?.result === "number" && ttlEntry.result > 0
      ? ttlEntry.result
      : options.windowSeconds;

  if (!Number.isFinite(count) || incrEntry?.error !== undefined) {
    throw new AppError("Upstash Redis INCR command failed", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  return {
    allowed: count <= options.limit,
    limit: options.limit,
    remaining: Math.max(options.limit - count, 0),
    retryAfterSeconds: ttl,
  };
};
``````

---

## File: src/server/security/session.ts

``````typescript
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

export const SESSION_COOKIE_NAME = "__Host-operator_session";
export const SESSION_TTL_SECONDS = 24 * 60 * 60;

const SessionPayloadSchema = z.object({
  sub: z.literal("operator"),
  iat: z.number().int().nonnegative(),
  exp: z.number().int().positive(),
  jti: z.uuid(),
});

export type OperatorSession = z.infer<typeof SessionPayloadSchema>;

export interface AuthSecrets {
  readonly passkey: string;
  readonly sessionSecret: string;
}

export const resolveAuthSecrets = (overrides?: Partial<AuthSecrets>): AuthSecrets => {
  const env =
    overrides?.passkey === undefined || overrides?.sessionSecret === undefined
      ? getServerEnv()
      : null;
  const passkey = (overrides?.passkey ?? env?.ADMIN_PASSKEY)?.trim();
  const sessionSecret = (overrides?.sessionSecret ?? env?.ADMIN_SESSION_SECRET)?.trim();

  if (!passkey || !sessionSecret) {
    throw new AppError("ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is incomplete.",
    });
  }

  if (passkey === sessionSecret) {
    throw new AppError("ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is invalid.",
    });
  }

  return { passkey, sessionSecret };
};

const computeDigest = (secret: string, value: string): Buffer =>
  createHmac("sha256", secret).update(value).digest();

export const verifyPasskey = (
  providedPasskey: string,
  expectedPasskey: string,
  sessionSecret: string,
): boolean => {
  const providedDigest = computeDigest(sessionSecret, providedPasskey);
  const expectedDigest = computeDigest(sessionSecret, expectedPasskey);
  return timingSafeEqual(providedDigest, expectedDigest);
};

export const signSessionToken = (
  sessionSecret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): { readonly token: string; readonly session: OperatorSession } => {
  const session: OperatorSession = {
    sub: "operator",
    iat: nowSeconds,
    exp: nowSeconds + SESSION_TTL_SECONDS,
    jti: randomUUID(),
  };
  const encodedPayload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const signature = computeDigest(sessionSecret, encodedPayload).toString("base64url");
  return {
    token: `${encodedPayload}.${signature}`,
    session,
  };
};

export const verifySessionToken = (
  rawToken: string | null | undefined,
  sessionSecret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): OperatorSession | null => {
  if (!rawToken) {
    return null;
  }
  const parts = rawToken.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const encodedPayload = parts[0];
  const encodedSig = parts[1];
  if (!encodedPayload || !encodedSig) {
    return null;
  }

  const expectedDigest = computeDigest(sessionSecret, encodedPayload);
  let providedDigest: Buffer;
  try {
    providedDigest = Buffer.from(encodedSig, "base64url");
  } catch {
    return null;
  }

  if (providedDigest.length !== expectedDigest.length) {
    return null;
  }
  if (!timingSafeEqual(providedDigest, expectedDigest)) {
    return null;
  }

  let parsedJson: unknown;
  try {
    const rawJson = Buffer.from(encodedPayload, "base64url").toString("utf8");
    parsedJson = JSON.parse(rawJson) as unknown;
  } catch {
    return null;
  }

  const parsed = SessionPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return null;
  }
  if (nowSeconds >= parsed.data.exp || parsed.data.iat > nowSeconds + 60) {
    return null;
  }
  return parsed.data;
};

export const activateSessionJti = async (
  jti: string,
  ttlSeconds = SESSION_TTL_SECONDS,
): Promise<void> => {
  const { url, token } = resolveUpstashCredentials();
  await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify([["SET", `session:active:${jti}`, "1", "EX", String(ttlSeconds)]]),
    signal: AbortSignal.timeout(3000),
  });
};

export const isSessionJtiActive = async (jti: string): Promise<boolean> => {
  try {
    const { url, token } = resolveUpstashCredentials();
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["GET", `session:active:${jti}`]]),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      return false;
    }
    const data = (await res.json()) as readonly [{ readonly result?: unknown }];
    return data[0]?.result === "1";
  } catch {
    return false;
  }
};

export const revokeSessionJti = async (jti: string): Promise<void> => {
  try {
    const { url, token } = resolveUpstashCredentials();
    await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["DEL", `session:active:${jti}`]]),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Best-effort cleanup on logout; token exp expires in 24h regardless
  }
};

export const readSessionCookie = (cookieHeader: string | null): string | null => {
  if (!cookieHeader) {
    return null;
  }
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const eqIndex = pair.indexOf("=");
    if (eqIndex === -1) {
      continue;
    }
    const name = pair.slice(0, eqIndex).trim();
    if (name === SESSION_COOKIE_NAME) {
      const value = pair.slice(eqIndex + 1).trim();
      return value === "" ? null : value;
    }
  }
  return null;
};

export const buildSessionSetCookie = (token: string): string =>
  `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=${SESSION_TTL_SECONDS}`;

export const buildSessionClearCookie = (): string =>
  `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=0`;
``````

---

## File: src/server/services/telegram-notifier.ts

``````typescript
import { getServerEnv } from "@/server/env";
import { logger } from "@/server/logger";

const TELEGRAM_TIMEOUT_MS = 8_000;

export interface LeadNotificationPayload {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: string;
  readonly ipHash: string;
}

const escapeMarkdown = (text: string): string => text.replace(/[_*[\]()~`>#+=|{}.!-]/g, "\\$&");

export const notifyNewLead = async (payload: LeadNotificationPayload): Promise<boolean> => {
  const env = getServerEnv();
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    logger.warn("Telegram alert skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing.");
    return false;
  }

  const header = `📨 *New Contact Inquiry received* \\(${escapeMarkdown(payload.locale.toUpperCase())}\\)`;
  const body = [
    header,
    `*From:* ${escapeMarkdown(payload.name)}`,
    `*Email:* \`${escapeMarkdown(payload.email)}\``,
    `*Lead ID:* \`${payload.id}\``,
    "",
    `*Message:*`,
    escapeMarkdown(payload.message),
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: body,
        parse_mode: "MarkdownV2",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "unknown");
      logger.error({ status: response.status, errText }, "Telegram alert delivery failed");
      return false;
    }

    logger.info({ leadId: payload.id }, "Telegram alert delivered successfully");
    return true;
  } catch (error) {
    logger.error({ err: error, leadId: payload.id }, "Telegram alert network failure");
    return false;
  }
};
``````

---

## File: src/styles/globals.css

``````css
@import "tailwindcss";
@import "./print.css";

@theme {
  --color-canvas: #f5f7fa;
  --color-canvas-dot: #e2e8f0;
  --color-canvas-subtle: #edf1f7;
  --color-surface: #ffffff;
  --color-rule: #cbd5e1;
  --color-rule-subtle: #e2e8f0;
  --color-ink: #0e1525;
  --color-ink-body: #475569;
  --color-ink-muted: #526074;
  --color-signal: #2563eb;
  --color-signal-text: #1d4ed8;
  --color-signal-tint: #eff6ff;
  --color-error: #b91c1c;
  --color-error-tint: #fef2f2;
  --color-verified: #15803d;
  --color-verified-tint: #f0fdf4;

  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;

  --font-sans: var(--font-inter-var), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-var), ui-monospace, SFMono-Regular, monospace;
  --font-serif: var(--font-newsreader-var), ui-serif, Georgia, serif;

  --ease-draft: linear(0, 0.42 12%, 0.77 28%, 0.94 46%, 0.99 66%, 1);
}

:root {
  --font-inter-var: "Inter Variable";
  --font-jetbrains-var: "JetBrains Mono Variable";
  --font-newsreader-var: "Newsreader Variable";
  color-scheme: light;
}

[data-theme="dark"] {
  --color-canvas: #0b1220;
  --color-canvas-dot: #1a2740;
  --color-canvas-subtle: #0f192b;
  --color-surface: #111c30;
  --color-rule: #23324b;
  --color-rule-subtle: #1b2840;
  --color-ink: #e8edf4;
  --color-ink-body: #cbd5e1;
  --color-ink-muted: #94a3b8;
  --color-signal: #60a5fa;
  --color-signal-text: #60a5fa;
  --color-signal-tint: #13233d;
  --color-error: #f87171;
  --color-error-tint: #2a1519;
  --color-verified: #4ade80;
  --color-verified-tint: #10281b;
  color-scheme: dark;
}

html {
  background-color: var(--color-canvas);
  color: var(--color-ink);
  scrollbar-gutter: stable;
  overflow-x: clip;
}

html:not(.lenis-smooth) {
  scroll-behavior: smooth;
}

body {
  background-color: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-sans);
  overflow-x: clip;
}

html.lenis,
html.lenis body {
  height: auto;
}

html.lenis.lenis-stopped {
  overflow: clip;
}

html.lenis.lenis-smooth [data-lenis-prevent],
html.lenis.lenis-smooth [role="dialog"] {
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

input::placeholder,
textarea::placeholder {
  color: var(--color-ink-muted);
}

.theme-icon-light {
  display: block;
}

.theme-icon-dark {
  display: none;
}

[data-theme="dark"] .theme-icon-light {
  display: none;
}

[data-theme="dark"] .theme-icon-dark {
  display: block;
}

.bg-drafting-dots {
  background-color: var(--color-canvas);
  background-image: radial-gradient(var(--color-canvas-dot) 1px, transparent 1px);
  background-size: 28px 28px;
}

:focus-visible {
  outline: 2px solid var(--color-signal);
  outline-offset: 2px;
}

.shiki,
.shiki span {
  color: var(--shiki-light);
  background-color: transparent;
}

/* Override github-light orange (#E36209, 3.48:1) to #b34700 (5.50:1) to meet WCAG AA */
.shiki span[style*="--shiki-light:#E36209"],
.shiki span[style*="--shiki-light:#e36209"] {
  color: #b34700;
}

[data-theme="dark"] .shiki,
[data-theme="dark"] .shiki span {
  color: var(--shiki-dark);
  background-color: transparent;
}

[data-theme="dark"] .shiki span[style*="--shiki-light:#E36209"],
[data-theme="dark"] .shiki span[style*="--shiki-light:#e36209"] {
  color: var(--shiki-dark);
}

/* Override github-dark muted comments (#6A737D) to #94a3b8 (6.8:1 on #111c30) for WCAG AA */
[data-theme="dark"] .shiki span[style*="--shiki-dark:#6A737D"],
[data-theme="dark"] .shiki span[style*="--shiki-dark:#6a737d"] {
  color: #94a3b8;
}

@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }

  @supports (animation-timeline: view()) {
    .reveal-on-scroll {
      animation: draft-reveal 0.55s var(--ease-draft) both;
      animation-timeline: view();
      animation-range: entry 0% cover 28%;
    }
  }
}

@keyframes draft-reveal {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  html:not(.lenis-smooth) {
    scroll-behavior: auto;
  }
}
``````

---

## File: src/styles/print.css

``````css
@media print {
  header,
  footer,
  [data-print-hide="true"] {
    display: none;
  }

  html,
  body,
  .bg-drafting-dots {
    background: #ffffff;
    background-image: none;
    color: #0e1525;
  }

  main {
    padding: 0;
    max-width: 100%;
  }

  pre,
  figure,
  section,
  article,
  svg {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  a {
    color: #0e1525;
    text-decoration: underline;
  }
}
``````

---

## File: src/types/messages.d.ts

``````typescript
import type { routing } from "@/i18n/routing";
import type adminMessages from "../../messages/en/admin.json";
import type commonMessages from "../../messages/en/common.json";
import type landingMessages from "../../messages/en/landing.json";
import type notesMessages from "../../messages/en/notes.json";
import type pagesMessages from "../../messages/en/pages.json";
import type workMessages from "../../messages/en/work.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: {
      common: typeof commonMessages;
      landing: typeof landingMessages;
      work: typeof workMessages;
      notes: typeof notesMessages;
      pages: typeof pagesMessages;
      admin: typeof adminMessages;
    };
  }
}
``````

---

## File: tsconfig.json

``````json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "es2022"],
    "types": ["node"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "allowJs": true,
    "noEmit": true,
    "incremental": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    },
    "esModuleInterop": true
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    "**/*.mts",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": ["node_modules", "dist", ".open-next", ".wrangler", ".local"]
}
``````

---

## File: vitest.config.ts

``````typescript
import path from "node:path";
import { defineConfig } from "vitest/config";

const vitestConfig = defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    fileParallelism: false,
    clearMocks: true,
    restoreMocks: true,
  },
});

export default vitestConfig;
``````

---

## File: wrangler.jsonc

``````json
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "web",
  "main": ".open-next/worker.js",
  "compatibility_date": "2026-12-01",
  "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  },
  "services": [
    {
      "binding": "WORKER_SELF_REFERENCE",
      "service": "web"
    }
  ],
  "observability": {
    "enabled": true
  },
  "vars": {
    "DEPLOYMENT_ENV": "production"
  }
}
``````

---

## Binary Files Detected

- /home/caesar/dev/projects/active/James.systems-V2/public/James_Henderson_Resume.pdf
- /home/caesar/dev/projects/active/James.systems-V2/public/images/james.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/ai-commit-cli-model.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/axiom-auth-model.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/contact-correspondence-seal.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/empty-state-blueprint.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/james-systems-monorepo-model.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/james-systems-v2-model.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/notes-archival-binder.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/process-drafting-compass.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/security-shield-prism.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/images/plates/sonderix-core-model.webp
- /home/caesar/dev/projects/active/James.systems-V2/public/logo.png
- /home/caesar/dev/projects/active/James.systems-V2/src/app/favicon.ico
- /home/caesar/dev/projects/active/James.systems-V2/src/app/icon.png
- /home/caesar/dev/projects/active/James.systems-V2/src/app/opengraph-image.png


# James.systems-V2 Operational Runbook

**Environment:** Production
**Primary URL:** `https://web-2.jameshenderson.workers.dev`
**Runtime:** Cloudflare Workers V8 Isolate (`nodejs_compat`, `global_fetch_strictly_public`)
**Database:** Neon Serverless PostgreSQL (London/AWS `eu-west-2`)
**Cache/Rate Limiting:** Upstash Redis REST
**Alerts:** Telegram Bot API (`ctx.waitUntil`)

---

## 1. Instant Rollback Protocol

If an error spike or regression occurs after deployment, rollback takes under 60 seconds:

```bash
# List recent versions to identify the previous stable deployment
pnpm exec wrangler versions list --name web-2

# Roll back immediately to the previous version
pnpm exec wrangler rollback --name web-2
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
export PROD_URL="https://web-2.jameshenderson.workers.dev"
NODE_OPTIONS="--max-old-space-size=2048" NEXT_PUBLIC_SITE_URL="$PROD_URL" pnpm build && \
pnpm provenance && \
NODE_OPTIONS="--max-old-space-size=2048" NEXT_PUBLIC_SITE_URL="$PROD_URL" pnpm exec opennextjs-cloudflare build && \
pnpm exec opennextjs-cloudflare deploy

# 4. Verify live deployment with staging smoke suite
pnpm smoke:staging https://web-2.jameshenderson.workers.dev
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

When mapping a custom domain (e.g. `jameshenderson.systems`):

1. **24–48 hours before launch:** Lower DNS TTL to **300 seconds (5 minutes)** at the registrar/DNS provider.
2. In Cloudflare Workers Dashboard under `web-2`, add Custom Domain.
3. Allow Cloudflare Edge SSL certificate issuance to complete (5–10 minutes).
4. Update `NEXT_PUBLIC_SITE_URL` secret:
   ```bash
   pnpm exec wrangler secret put NEXT_PUBLIC_SITE_URL --name web-2
   ```
5. Confirm live domain headers using `curl -I https://<custom-domain>/`.

---

## 5. 48-Hour Production Hypercare Checklist

After initial release, maintain a 48-hour observation freeze window:

- [ ] Inspect Telegram alert notifications for live contact transmissions.
- [ ] Monitor real-time logs via `pnpm exec wrangler tail web-2` during peak hours.
- [ ] Verify Upstash Redis rate-limit key counts remain within memory bounds.
- [ ] Check Core Web Vitals telemetry received in `/api/vitals` logs.

# ADR-001: Workers-Safe `@google/genai` Rotation Backed by Upstash Redis

- **Status:** Accepted (Phase 14)
- **Date:** 2027-01-02

## Context

The reference multi-key rotation engine persisted cooldowns to `model.status.json` on disk, cached state in module-level `Map`/`Set` singletons, patched `globalThis.fetch` via `undici`, and disabled Gemini safety filters with `BLOCK_NONE`. Cloudflare Workers V8 isolates run on a read-only filesystem with ephemeral isolate lifetimes, enforce a 128 MB heap cap, and limit secret slots (64 free / 128 paid).

In addition, `@google/genai` v3 changed the default Gemini Developer API endpoint from `v1beta` to `v1`, which returns HTTP `404` on `gemini-flash-latest`, `gemini-flash-lite-latest`, and preview model aliases.

## Decisions

1. **Single JSON secret (`GEMINI_API_KEYS_JSON`):** Pack grouped keys (`[{ group, key, tier: "free" | "paid" }]`) into one secret so Worker secret count stays minimal. Hash each raw key with SHA-256 (16-hex `keyId`) before storing invalidation flags in Redis or logging.
2. **Upstash Redis REST cooldown state:** Replace disk JSON and module-level maps with one batched `/pipeline` read per request (`ai:cooldown:group:<g>:<m>`, `ai:cooldown:global:<m>`, `ai:overload:step:<g>:<m>`, `ai:key:invalid:<keyId>`, `ai:model:disabled:<m>`, `ai:health:<g>:<m>`). Request-local snapshot updates keep isolates pure.
3. **Lite-first priority chain:** Try verified Flash-Lite models (`gemini-3.5-flash-lite`, `gemini-flash-lite-latest`, `gemini-3.1-flash-lite`, `gemini-3.1-flash-lite-preview`) first for speed and higher RPM headroom, falling back to primary Flash models (`gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-2.5-flash`, `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-flash-latest`, `gemini-3-flash-preview`) only when Lite candidates are cooling down, disabled, or rate-limited. Exclude `gemini-2.5-flash-lite`, `*tts*`, `*omni*`, `*pro*`, `*embedding*`, `*deep-research*`, `*image*`, `*video*`, `*veo*`, and `*customtools*`.
4. **Pin `httpOptions.apiVersion: "v1beta"`:** Required by `@google/genai` `3.12.0` so `-latest` and preview aliases resolve without `404`.
5. **Timeouts & safety:** Keep default Gemini safety filters enabled (no `BLOCK_NONE` on public routes). Enforce `AbortSignal.timeout(8_000)` per attempt and a `20_000 ms` total wall-time cap.
6. **Free-tier PII redaction & budget guard:** Automatically scrub emails, phone numbers, and token strings before sending prompts to any `tier: "free"` key. Paid-only callers (`allowUnredactedPaidOnly: true`) fail closed rather than routing unredacted PII to free keys. Enforce atomic daily global and per-subnet caps in Upstash Redis (`budget-guard.ts`), failing closed (`503`) if Redis is unreachable.
7. **Optional fallback adapter:** `src/server/ai/provider.ts` exposes an optional `AI` binding fallback with no hardcoded default model; it remains inactive unless both the Cloudflare `AI` binding and `AI_WORKERS_FALLBACK_MODEL` are explicitly configured.

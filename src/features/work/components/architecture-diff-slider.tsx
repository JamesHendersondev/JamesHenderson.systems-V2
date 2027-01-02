"use client";

import { ArrowRight, Check, Split } from "lucide-react";
import { useState } from "react";

export interface ArchitectureDiffSliderProps {
  readonly locale?: "en" | "de" | string;
}

const COMPARISON_ROWS = [
  {
    category: "Deployment Topology",
    v1: "2 Cloudflare Workers (apps/web + apps/api)",
    v2: "1 Unified Next.js 16 Worker (@opennextjs/cloudflare)",
  },
  {
    category: "Routing & CORS",
    v1: "Cross-worker CORS preflights & URL rewrites",
    v2: "Zero-latency same-origin /api/* Route Handlers",
  },
  {
    category: "Rate Limiting",
    v1: "Isolate-local Map fallback (reset on recycle)",
    v2: "Fail-closed Upstash Redis REST (503 on outage)",
  },
  {
    category: "Spam Defense",
    v1: "None (open public form endpoint)",
    v2: "Self-hosted ALTCHA PoW burned in Redis (SET NX)",
  },
  {
    category: "Session Security",
    v1: "HMAC cookie without revocation support",
    v2: "HMAC timingSafeEqual + Redis jti active revocation",
  },
  {
    category: "Content Pipeline",
    v1: "Static TypeScript file arrays (redeploy to edit)",
    v2: "Live PostgreSQL CMS (/admin/notes over HTTPS)",
  },
  {
    category: "Test Suite Depth",
    v1: "28 Vitest specs · 5 Playwright tests",
    v2: "56 Vitest specs · 30 E2E / WCAG 2.2 AA tests",
  },
] as const;

const ArchitectureDiffSlider = ({ locale: _locale }: ArchitectureDiffSliderProps = {}) => {
  const [activeArch, setActiveArch] = useState<"v1" | "v2">("v2");

  return (
    <div className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <div className="flex items-center gap-2">
          <Split className="h-4 w-4 text-signal-text" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
            Architecture Evolution: V1 vs. V2
          </h3>
        </div>
        <div className="inline-flex rounded-full border border-rule bg-canvas p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setActiveArch("v1")}
            className={`pressable rounded-full px-3 py-1 font-medium transition-colors ${
              activeArch === "v1" ? "bg-ink text-canvas" : "text-ink-body hover:text-ink"
            }`}
          >
            V1 Monorepo
          </button>
          <button
            type="button"
            onClick={() => setActiveArch("v2")}
            className={`pressable rounded-full px-3 py-1 font-medium transition-colors ${
              activeArch === "v2" ? "bg-signal text-canvas" : "text-ink-body hover:text-ink"
            }`}
          >
            V2 Unified
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-rule bg-canvas">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead className="border-b border-rule bg-canvas-subtle/60 font-mono text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Dimension</th>
              <th className="px-4 py-3 font-medium">
                {activeArch === "v1"
                  ? "V1 Architecture (Historical)"
                  : "V2 Architecture (Current Live)"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule font-sans">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.category} className="transition-colors hover:bg-canvas-subtle/40">
                <td className="px-4 py-3.5 font-mono text-xs font-medium text-ink-muted">
                  {row.category}
                </td>
                <td className="px-4 py-3.5 font-medium text-ink">
                  <div className="flex items-center gap-2">
                    {activeArch === "v2" ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-verified" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                    )}
                    <span>{activeArch === "v1" ? row.v1 : row.v2}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3.5 border-t border-rule-subtle pt-2.5 font-mono text-[10.5px] text-ink-muted">
        Audited comparison verified across git history, package catalogs, and
        docs/release-gate-v1.md.
      </p>
    </div>
  );
};

export { ArchitectureDiffSlider };

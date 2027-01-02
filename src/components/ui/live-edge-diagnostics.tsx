"use client";

import { RefreshCw, Wifi } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { StatusBeacon } from "@/components/ui/status-beacon";

interface DiagnosticState {
  readonly status: "probing" | "ready" | "degraded";
  readonly rttMs: number | null;
  readonly pop: string | null;
  readonly timestamp: string;
}

const extractPopFromCfRay = (cfRay: string | null): string | null => {
  if (!cfRay) return null;
  const parts = cfRay.split("-");
  return parts.length > 1 ? (parts[1]?.toUpperCase() ?? null) : null;
};

const LiveEdgeDiagnostics = () => {
  const [data, setData] = useState<DiagnosticState>({
    status: "probing",
    rttMs: null,
    pop: null,
    timestamp: "",
  });

  const runProbe = useCallback(async () => {
    setData((prev) => ({ ...prev, status: "probing" }));
    const start = performance.now();
    try {
      const res = await fetch("/api/health?probe=live", {
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      });
      const rttMs = Math.round(performance.now() - start);
      const pop = extractPopFromCfRay(res.headers.get("cf-ray"));
      setData({
        status: res.ok ? "ready" : "degraded",
        rttMs,
        pop,
        timestamp: new Date().toLocaleTimeString(),
      });
    } catch {
      setData({
        status: "degraded",
        rttMs: null,
        pop: null,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  }, []);

  useEffect(() => {
    void runProbe();
  }, [runProbe]);

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3.5">
        <div className="flex items-center gap-2">
          <StatusBeacon
            variant={
              data.status === "ready" ? "verified" : data.status === "probing" ? "signal" : "error"
            }
            pulse={data.status === "probing"}
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
            Live Edge Diagnostics
          </span>
        </div>
        <button
          type="button"
          onClick={() => void runProbe()}
          disabled={data.status === "probing"}
          className="pressable inline-flex items-center gap-1.5 rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-muted hover:text-ink disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${data.status === "probing" ? "animate-spin" : ""}`} />
          <span>Probe</span>
        </button>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 font-mono text-xs sm:grid-cols-4">
        <div>
          <dt className="text-ink-muted">STATUS</dt>
          <dd className="mt-1 font-semibold text-ink">
            {data.status === "ready"
              ? "200 READY"
              : data.status === "probing"
                ? "PINGING..."
                : "DEGRADED"}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">EDGE POP</dt>
          <dd className="mt-1 font-semibold text-ink">
            {data.pop ? `${data.pop} (Cloudflare)` : "Direct / Local"}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">CLIENT RTT</dt>
          <dd className="mt-1 font-semibold text-signal-text tabular-nums">
            {data.rttMs !== null ? `${data.rttMs} ms` : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">LAST PROBE</dt>
          <dd className="mt-1 text-ink tabular-nums">{data.timestamp || "—"}</dd>
        </div>
      </dl>

      <p className="mt-3.5 flex items-center gap-1.5 border-t border-rule-subtle pt-2.5 font-mono text-[10.5px] text-ink-muted">
        <Wifi className="h-3 w-3 shrink-0" />
        <span>Live-measured client-side probe to /api/health over HTTPS (never fabricated).</span>
      </p>
    </div>
  );
};

export { LiveEdgeDiagnostics };

"use client";

import { CheckCircle2, Play, Shield } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const DIFFICULTY_LEVELS = [
  { label: "Light (5k)", max: 5_000 },
  { label: "Standard (15k)", max: 15_000 },
  { label: "Heavy (30k)", max: 30_000 },
] as const;

const PowSandbox = () => {
  const [difficulty, setDifficulty] = useState<number>(15_000);
  const [challengeStr, setChallengeStr] = useState("axiom-proof-of-work-demo");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{
    readonly solvedNonce: number;
    readonly hash: string;
    readonly elapsedMs: number;
    readonly totalAttempts: number;
  } | null>(null);

  const runProofOfWork = async () => {
    setRunning(true);
    setResult(null);

    const encoder = new TextEncoder();
    const targetPrefix = "00";
    const start = performance.now();
    let nonce = 0;
    let foundHash = "";

    while (nonce < difficulty) {
      nonce += 1;
      const data = encoder.encode(`${challengeStr}:${nonce}`);
      const buf = await crypto.subtle.digest("SHA-256", data);
      const hash = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      if (hash.startsWith(targetPrefix)) {
        foundHash = hash;
        break;
      }
    }

    const elapsedMs = Math.round(performance.now() - start);
    setResult({
      solvedNonce: nonce,
      hash: foundHash || "Target prefix not found within bound.",
      elapsedMs,
      totalAttempts: nonce,
    });
    setRunning(false);
  };

  return (
    <div className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-signal-text" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink">
            Interactive Web Crypto PoW Sandbox
          </h3>
        </div>
        <span className="rounded-full border border-rule bg-canvas-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
          client-side Web Crypto API
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-body">
        Test how the portfolio's anti-spam challenge functions in real time. The solver iterates
        SHA-256 hashes using your browser's native hardware-accelerated Web Crypto engine until it
        satisfies the target condition.
      </p>

      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="pow-challenge-input" className="font-mono text-xs text-ink-muted">
              CHALLENGE STRING
            </label>
            <input
              id="pow-challenge-input"
              type="text"
              value={challengeStr}
              onChange={(e) => setChallengeStr(e.target.value)}
              className="w-full rounded-lg border border-rule bg-canvas px-3 py-2 font-mono text-xs text-ink focus-visible:outline-2 focus-visible:outline-signal"
            />
          </div>

          <div className="space-y-1.5">
            <span className="font-mono text-xs text-ink-muted">SEARCH CEILING</span>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTY_LEVELS.map((lvl) => (
                <button
                  key={lvl.max}
                  type="button"
                  onClick={() => setDifficulty(lvl.max)}
                  className={`pressable rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                    difficulty === lvl.max
                      ? "border-signal bg-signal-tint text-signal-text"
                      : "border-rule bg-canvas text-ink-body hover:text-ink"
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button
          type="button"
          size="md"
          variant="primary"
          onClick={() => void runProofOfWork()}
          disabled={running}
          className="w-full sm:w-auto"
        >
          <Play className={`h-4 w-4 ${running ? "animate-spin" : ""}`} />
          <span>{running ? "Computing Hashes..." : "Execute Proof-of-Work"}</span>
        </Button>

        {result !== null && (
          <div className="mt-4 space-y-2 rounded-xl border border-rule bg-canvas p-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-verified font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Solved in {result.elapsedMs} ms ({result.totalAttempts.toLocaleString()} iterations)
              </span>
            </div>
            <p className="truncate text-ink-body">
              <span className="text-ink-muted">WINNING NONCE:</span> {result.solvedNonce}
            </p>
            <p className="break-all text-[11px] text-ink-muted">
              <span className="text-ink">SHA-256 HASH:</span> {result.hash}
            </p>
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-rule-subtle pt-3 font-mono text-[10.5px] text-ink-muted">
        Live-calculated in your browser via window.crypto.subtle. Zero external requests.
      </p>
    </div>
  );
};

export { PowSandbox };

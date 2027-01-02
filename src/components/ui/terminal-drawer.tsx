"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Terminal, X } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { featuredProjects } from "@/config/projects";
import { useRouter } from "@/i18n/navigation";
import { applyDocumentTheme } from "@/lib/theme";

interface TerminalLine {
  readonly id: string;
  readonly type: "input" | "output" | "error";
  readonly text: string;
}

const INITIAL_LINES: readonly TerminalLine[] = [
  { id: "1", type: "output", text: "James Henderson [V2 System Console]" },
  {
    id: "2",
    type: "output",
    text: "Type 'help' for available commands or 'exit' to close.",
  },
];

const TerminalDrawer = () => {
  const { terminalOpen, setTerminalOpen } = useShellOverlays();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [lines, setLines] = useState<readonly TerminalLine[]>(INITIAL_LINES);
  const [cmd, setCmd] = useState("");

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (lines.length >= 0 && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const inputLine: TerminalLine = {
      id: String(Date.now()),
      type: "input",
      text: `$ ${trimmed}`,
    };
    const parts = trimmed.split(" ").filter(Boolean);
    const command = parts[0]?.toLowerCase();
    const arg = parts[1]?.toLowerCase();

    let outputLine: TerminalLine;

    switch (command) {
      case "help":
        outputLine = {
          id: String(Date.now() + 1),
          type: "output",
          text: "Available commands:\n  ping              Probe live edge latency (/api/health)\n  inspect <slug>    View facts for: axiom-auth, sonderix-core, ai-commit, james-systems\n  open <route>      Navigate to: work, notes, about, contact, process\n  theme <dark|light>Toggle site theme\n  clear             Clear terminal screen\n  exit              Close this drawer",
        };
        break;
      case "clear":
        setLines([]);
        setCmd("");
        return;
      case "exit":
        setTerminalOpen(false);
        setCmd("");
        return;
      case "ping": {
        const start = performance.now();
        try {
          const res = await fetch("/api/health?probe=live", {
            cache: "no-store",
          });
          const rtt = Math.round(performance.now() - start);
          outputLine = {
            id: String(Date.now() + 1),
            type: "output",
            text: `PONG: ${res.status} ${res.statusText} (${rtt} ms) · Protocol: ${res.type}`,
          };
        } catch (err) {
          outputLine = {
            id: String(Date.now() + 1),
            type: "error",
            text: `Probe failed: ${err instanceof Error ? err.message : String(err)}`,
          };
        }
        break;
      }
      case "inspect": {
        const found = featuredProjects.find((p) => p.slug === arg);
        if (found) {
          outputLine = {
            id: String(Date.now() + 1),
            type: "output",
            text: `[${found.name}]\nStack: ${found.stackSummary}\nTests: ${found.testSummary}\nRepo:  ${found.repoUrl}`,
          };
        } else {
          outputLine = {
            id: String(Date.now() + 1),
            type: "error",
            text: `Unknown project '${arg}'. Try: inspect axiom-auth | sonderix-core | ai-commit`,
          };
        }
        break;
      }
      case "open": {
        const validRoutes = ["work", "notes", "about", "contact", "process"];
        if (arg && validRoutes.includes(arg)) {
          router.push(`/${arg}`);
          setTerminalOpen(false);
          return;
        }
        outputLine = {
          id: String(Date.now() + 1),
          type: "error",
          text: `Usage: open [${validRoutes.join(" | ")}]`,
        };
        break;
      }
      case "theme": {
        if (arg === "dark" || arg === "light") {
          applyDocumentTheme(arg);
          outputLine = {
            id: String(Date.now() + 1),
            type: "output",
            text: `Theme set to '${arg}'.`,
          };
        } else {
          outputLine = {
            id: String(Date.now() + 1),
            type: "error",
            text: "Usage: theme dark | theme light",
          };
        }
        break;
      }
      default:
        outputLine = {
          id: String(Date.now() + 1),
          type: "error",
          text: `Command not found: '${command}'. Type 'help' for instructions.`,
        };
    }

    setLines((prev) => [...prev, inputLine, outputLine]);
    setCmd("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void handleCommand(cmd);
  };

  return (
    <Dialog.Root open={terminalOpen} onOpenChange={setTerminalOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px]" />
        <Dialog.Content
          data-lenis-prevent
          className="drawer-content fixed top-1/2 left-1/2 z-50 flex h-[min(85vh,520px)] w-[min(94vw,700px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl border border-white/10 bg-band-dark p-5 font-mono text-xs text-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-ink-muted">
              <Terminal className="h-4 w-4 text-signal-text" />
              <Dialog.Title className="font-semibold text-white">Interactive Console</Dialog.Title>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-ink-muted">Press ` to close</span>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close terminal"
                  className="pressable rounded-full p-1 text-ink-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto py-3 space-y-2 select-text">
            {lines.map((l) => (
              <div
                key={l.id}
                className={`whitespace-pre-wrap leading-relaxed ${
                  l.type === "input"
                    ? "font-semibold text-signal-text"
                    : l.type === "error"
                      ? "text-error"
                      : "text-white/90"
                }`}
              >
                {l.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-white/10 pt-3"
          >
            <span className="font-semibold text-signal-text">$</span>
            <input
              ref={inputRef}
              type="text"
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="type command (e.g. ping, help)..."
              className="flex-1 bg-transparent text-white outline-none"
              spellCheck={false}
              autoComplete="off"
            />
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { TerminalDrawer };

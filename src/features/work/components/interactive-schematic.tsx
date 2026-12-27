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

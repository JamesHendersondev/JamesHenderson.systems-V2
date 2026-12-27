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

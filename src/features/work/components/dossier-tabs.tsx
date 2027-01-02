"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type TabId = "overview" | "architecture" | "decisions" | "tests";
const TAB_ORDER: readonly TabId[] = ["overview", "architecture", "decisions", "tests"];
const TAB_SET = new Set<string>(TAB_ORDER);

const ANCHOR_TAB_MAP: Readonly<Record<string, TabId>> = {
  overview: "overview",
  problem: "overview",
  contribution: "overview",
  impact: "overview",
  schematic: "architecture",
  architecture: "architecture",
  decisions: "decisions",
  adr: "decisions",
  improvements: "decisions",
  tests: "tests",
  verify: "tests",
};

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

const syncUrlTab = (tab: TabId): void => {
  if (typeof window === "undefined") {
    return;
  }
  const url = new URL(window.location.href);
  if (tab === "overview") {
    url.searchParams.delete("tab");
  } else {
    url.searchParams.set("tab", tab);
  }
  window.history.replaceState(null, "", url.toString());
};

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

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("tab");
    if (param !== null && TAB_SET.has(param)) {
      setActiveTab(param as TabId);
      return;
    }
    const hash = window.location.hash.replace(/^#/, "");
    const mapped = ANCHOR_TAB_MAP[hash];
    if (mapped !== undefined) {
      setActiveTab(mapped);
    }
  }, []);

  const selectTab = (tab: TabId, shouldFocus = false) => {
    setActiveTab(tab);
    syncUrlTab(tab);
    if (shouldFocus) {
      buttonRefs.current[tab]?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = TAB_ORDER[(currentIndex + 1) % TAB_ORDER.length];
      if (next !== undefined) selectTab(next, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = TAB_ORDER[(currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length];
      if (prev !== undefined) selectTab(prev, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab("overview", true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab("tests", true);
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
      <div
        data-print-hide="true"
        className="sticky top-14 z-30 border-b border-rule bg-canvas/88 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div
            role="tablist"
            aria-label={tablistLabel}
            className="flex flex-wrap gap-2 overflow-x-auto"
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
                  onClick={() => selectTab(tab)}
                  className={cn(
                    "relative inline-flex min-h-11 items-center px-4 py-2 font-mono text-xs font-medium whitespace-nowrap",
                    "transition-colors duration-150 ease-out-expo",
                    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal",
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                  )}
                >
                  <span>{labels[tab]}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal transition-transform duration-200 ease-out-expo",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl space-y-12 px-5 sm:px-8 lg:px-12">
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
    </section>
  );
};

export { DossierTabs };

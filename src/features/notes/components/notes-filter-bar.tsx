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

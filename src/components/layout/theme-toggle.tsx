"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

interface ThemeToggleProps {
  readonly className?: string;
}

const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const t = useTranslations("common");
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    setTheme(readDocumentTheme());
    const observer = new MutationObserver(() => {
      setTheme(readDocumentTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  const handleToggle = () => {
    const next: ThemeMode = readDocumentTheme() === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
    setTheme(next);
  };

  const label = theme === "dark" ? t("command.toggleThemeLight") : t("command.toggleThemeDark");

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-rule bg-surface text-ink-body",
        "transition-colors duration-150 ease-draft hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        className,
      )}
    >
      <Moon aria-hidden="true" className="theme-icon-light h-4 w-4" />
      <Sun aria-hidden="true" className="theme-icon-dark h-4 w-4" />
    </button>
  );
};

export { ThemeToggle };

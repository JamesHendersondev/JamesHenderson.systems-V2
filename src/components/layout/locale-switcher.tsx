"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

interface LocaleSwitcherProps {
  readonly ariaLabel: string;
  readonly className?: string;
}

const LocaleSwitcher = ({ ariaLabel, className }: LocaleSwitcherProps) => {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: AppLocale = locale === "en" ? "de" : "en";

  const handleSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      className={cn(
        "inline-flex min-h-9 items-center gap-1 rounded-sm border border-rule bg-surface px-2.5 py-1",
        "font-mono text-xs font-medium text-ink-body transition-colors hover:border-ink/40 hover:text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        className,
      )}
    >
      <span className={locale === "en" ? "text-ink font-semibold" : "text-ink-muted"}>EN</span>
      <span aria-hidden="true" className="text-rule">
        /
      </span>
      <span className={locale === "de" ? "text-ink font-semibold" : "text-ink-muted"}>DE</span>
      <span className="sr-only">{`, ${ariaLabel} (${nextLocale.toUpperCase()})`}</span>
    </button>
  );
};

export { LocaleSwitcher };

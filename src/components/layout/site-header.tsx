"use client";

import { Menu, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { StaggeredMenu } from "@/components/layout/staggered-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";
import { RubberSegment } from "@/components/ui/rubber-segment";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { markIntroSeenInSpa } from "@/lib/intro-state";

export const SiteHeader = () => {
  const t = useTranslations("common");
  const pathname = usePathname();
  const router = useRouter();
  const { setCommandOpen } = useShellOverlays();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+K");

  useEffect(() => {
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    if (isApple) {
      setShortcutLabel("⌘K");
    }
  }, []);

  useEffect(() => {
    let raf = 0;

    const inspectSurface = () => {
      raf = 0;
      setScrolled(window.scrollY > 20);
      if (document.documentElement.dataset.theme === "dark") {
        setOverDark(true);
        return;
      }
      const stack = document.elementsFromPoint(window.innerWidth / 2, 34);
      const hitsDarkBand = stack.some(
        (el) => el.closest(".surface-dark") !== null && el.closest("header") === null,
      );
      setOverDark(hitsDarkBand);
    };

    const schedule = () => {
      if (raf === 0) {
        raf = window.requestAnimationFrame(inspectSurface);
      }
    };

    inspectSurface();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      markIntroSeenInSpa();
    }
    if (pathname.length >= 0) {
      window.dispatchEvent(new Event("scroll"));
    }
  }, [pathname]);

  const navItems = [
    { value: "/work", label: t("nav.work") },
    { value: "/notes", label: t("nav.notes") },
    { value: "/about", label: t("nav.about") },
  ] as const;

  const activeNavValue =
    navItems.find((item) => pathname === item.value || pathname.startsWith(`${item.value}/`))
      ?.value ?? "";

  const handleOpenCommand = () => {
    setMobileMenuOpen(false);
    setCommandOpen(true);
  };

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-40 px-3 pt-2.5 sm:px-6 lg:px-10">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 rounded-full border px-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow,max-width,color] duration-300 ease-out-expo sm:px-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
            overDark
              ? "surface-dark border-white/14 bg-[#0b1220]/78 text-ink shadow-[0_10px_30px_-14px_rgba(0,0,0,0.65)]"
              : scrolled
                ? "surface-elevated border-rule bg-canvas/88 text-ink"
                : "border-rule-subtle bg-canvas/72 text-ink",
            scrolled ? "max-w-5xl" : "",
          )}
        >
          <Link
            href="/"
            aria-label={t("brand.homeAria")}
            className="inline-flex min-h-8 shrink-0 items-center pl-1 transition-opacity hover:opacity-80 lg:justify-self-start"
          >
            <BrandMark />
          </Link>

          <nav
            aria-label={t("nav.label")}
            className="hidden items-center md:flex lg:justify-self-center"
          >
            <RubberSegment
              items={navItems}
              value={activeNavValue}
              onChange={(selectedRoute) => {
                router.push(selectedRoute);
              }}
              aria-label={t("nav.label")}
              equalSlots={false}
              stretch={90}
              squash={2}
              draggable={false}
            />
          </nav>

          <div className="hidden items-center gap-1.5 md:flex lg:justify-self-end">
            <button
              type="button"
              onClick={handleOpenCommand}
              aria-keyshortcuts="Control+K Meta+K"
              title={`${t("nav.openCommandPalette")} (${shortcutLabel})`}
              className="pressable inline-flex h-8 items-center gap-1.5 rounded-full border border-rule bg-surface px-2.5 font-mono text-xs text-ink-muted hover:border-ink/35 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sr-only">{t("nav.openCommandPalette")} </span>
              <kbd className="hidden font-mono text-[11px] lg:inline">{shortcutLabel}</kbd>
            </button>
            <LocaleSwitcher ariaLabel={t("nav.switchLocale")} className="h-8 rounded-full px-2.5" />
            <ThemeToggle className="h-8 w-8 rounded-full" />
            <Button
              asChild
              size="sm"
              variant="primary"
              className="min-h-8 px-3.5 text-[13px] lg:px-4"
            >
              <Link href="/contact">{t("nav.contact")}</Link>
            </Button>
          </div>

          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={handleOpenCommand}
              aria-label="Open command palette"
              className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-surface text-ink-muted hover:text-ink"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <ThemeToggle className="h-8 w-8 rounded-full" />
            <LocaleSwitcher ariaLabel={t("nav.switchLocale")} className="h-8 rounded-full px-2.5" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t("nav.openMenu")}
              className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-surface text-ink hover:border-ink/40"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <StaggeredMenu open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
    </>
  );
};

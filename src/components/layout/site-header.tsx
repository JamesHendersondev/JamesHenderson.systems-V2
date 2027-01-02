"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Download, Menu, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const SiteHeader = () => {
  const t = useTranslations("common");
  const pathname = usePathname();
  const { setCommandOpen } = useShellOverlays();
  const [mobileOpen, setMobileOpen] = useState(false);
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
    if (pathname.length >= 0) {
      window.dispatchEvent(new Event("scroll"));
    }
  }, [pathname]);

  const navItems = [
    { href: "/work", label: t("nav.work") },
    { href: "/notes", label: t("nav.notes") },
    { href: "/about", label: t("nav.about") },
  ] as const;

  const isActive = (href: string): boolean => pathname === href || pathname.startsWith(`${href}/`);

  const handleOpenCommand = () => {
    setMobileOpen(false);
    setCommandOpen(true);
  };

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-2.5 sm:px-6 lg:px-10">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 rounded-full border px-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow,max-width,color] duration-300 ease-out-expo sm:px-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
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
          className="inline-flex min-h-8 shrink-0 items-center pl-1 transition-opacity hover:opacity-80 md:justify-self-start"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label={t("nav.label")}
          className={cn(
            "hidden items-center gap-1 rounded-full p-1 transition-colors md:flex md:justify-self-center",
            overDark ? "bg-white/6" : "bg-canvas-subtle/75",
          )}
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "pressable inline-flex min-h-7.5 items-center rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap",
                  active
                    ? overDark
                      ? "bg-white/14 text-white"
                      : "bg-surface text-ink shadow-[0_1px_2px_rgba(11,16,27,0.08)]"
                    : "text-ink-body hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex md:justify-self-end">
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
          <Button asChild size="sm" variant="primary" className="min-h-8 px-4 text-[13px]">
            <Link href="/contact">{t("nav.contact")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <ThemeToggle className="h-8 w-8 rounded-full" />
          <LocaleSwitcher ariaLabel={t("nav.switchLocale")} className="h-8 rounded-full px-2.5" />
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <Button
                size="icon"
                variant="outline"
                aria-label={t("nav.openMenu")}
                className="h-8 w-8"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[2px]" />
              <Dialog.Content
                data-lenis-prevent
                className="drawer-content fixed inset-y-0 right-0 z-50 flex w-[min(86vw,340px)] flex-col overflow-y-auto overscroll-y-contain border-l border-rule bg-canvas p-6"
              >
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <Dialog.Title className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                    {t("nav.mobileTitle")}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <Button size="icon" variant="ghost" aria-label={t("nav.closeMenu")}>
                      <X className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">
                  {t("nav.mobileDescription")}
                </Dialog.Description>
                <nav aria-label={t("nav.label")} className="mt-6 flex flex-col">
                  {[
                    { href: "/work", label: t("nav.work") },
                    { href: "/process", label: t("nav.process") },
                    { href: "/notes", label: t("nav.notes") },
                    { href: "/about", label: t("nav.about") },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className="border-b border-rule-subtle py-3.5 text-base font-medium text-ink transition-colors hover:text-signal-text"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <a
                    href={siteConfig.links.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="James_Henderson_Resume.pdf"
                    className="inline-flex items-center gap-2 py-3.5 text-base font-medium text-ink transition-colors hover:text-signal-text"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t("nav.resume")}</span>
                  </a>
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <Button variant="outline" onClick={handleOpenCommand}>
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>{t("footer.commandIndex")}</span>
                  </Button>
                  <Button asChild variant="primary">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      {t("nav.contact")}
                    </Link>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
};

export { SiteHeader };

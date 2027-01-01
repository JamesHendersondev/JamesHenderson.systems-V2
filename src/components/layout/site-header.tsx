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
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+K");

  useEffect(() => {
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    if (isApple) {
      setShortcutLabel("⌘K");
    }
  }, []);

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
    <header className="sticky top-0 z-40 h-14 overflow-x-clip border-b border-rule bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-12">
        <Link
          href="/"
          aria-label={t("brand.homeAria")}
          className="inline-flex min-h-9 shrink-0 items-center transition-opacity hover:opacity-80 md:justify-self-start"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label={t("nav.label")}
          className="hidden items-center gap-6 md:flex md:justify-self-center"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative inline-flex min-h-9 items-center text-[13.5px] font-medium whitespace-nowrap transition-colors",
                isActive(item.href) ? "text-ink" : "text-ink-body hover:text-ink",
              )}
            >
              {item.label}
              {isActive(item.href) ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex md:justify-self-end">
          <button
            type="button"
            onClick={handleOpenCommand}
            aria-keyshortcuts="Control+K Meta+K"
            title={`${t("nav.openCommandPalette")} (${shortcutLabel})`}
            className="pressable inline-flex h-8.5 items-center gap-1.5 rounded-full border border-rule bg-surface px-2.5 font-mono text-xs text-ink-muted hover:border-ink/35 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sr-only">{t("nav.openCommandPalette")} </span>
            <kbd className="hidden font-mono text-[11px] lg:inline">{shortcutLabel}</kbd>
          </button>
          <LocaleSwitcher ariaLabel={t("nav.switchLocale")} className="h-8.5 rounded-full px-3" />
          <ThemeToggle className="h-8.5 w-8.5 rounded-full" />
          <Button asChild size="sm" variant="primary">
            <Link href="/contact">{t("nav.contact")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <ThemeToggle className="h-8.5 w-8.5 rounded-full" />
          <LocaleSwitcher ariaLabel={t("nav.switchLocale")} className="h-8.5 rounded-full px-2.5" />
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <Button
                size="icon"
                variant="outline"
                aria-label={t("nav.openMenu")}
                className="h-8.5 w-8.5"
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

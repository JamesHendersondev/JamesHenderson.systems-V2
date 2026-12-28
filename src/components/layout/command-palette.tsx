"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, Copy, Languages, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useShellOverlays } from "@/components/providers/shell-overlays-provider";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { applyDocumentTheme, readDocumentTheme, type ThemeMode } from "@/lib/theme";

const CommandPalette = () => {
  const t = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useShellOverlays();
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (commandOpen) {
      setTheme(readDocumentTheme());
      setCopyStatus("idle");
    }
  }, [commandOpen]);

  const navigate = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyDocumentTheme(next);
    setTheme(next);
    setCommandOpen(false);
  };

  const handleSwitchLocale = () => {
    const nextLocale: AppLocale = locale === "en" ? "de" : "en";
    setCommandOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const itemClass =
    "flex cursor-pointer items-center justify-between gap-3 rounded-[4px] px-3 py-2 text-sm text-ink data-[selected=true]:bg-canvas-subtle data-[selected=true]:text-signal-text";

  return (
    <Dialog.Root open={commandOpen} onOpenChange={setCommandOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-[14vh] z-50 w-[min(92vw,560px)] -translate-x-1/2 overflow-hidden rounded-md border border-rule bg-surface shadow-sm">
          <Dialog.Title className="sr-only">{t("command.title")}</Dialog.Title>
          <Dialog.Description className="sr-only">{t("command.description")}</Dialog.Description>
          <Command label={t("command.title")} className="flex flex-col">
            <Command.Input
              placeholder={t("command.placeholder")}
              className="w-full border-b border-rule bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            />
            <Command.List
              data-lenis-prevent
              className="max-h-90 overflow-y-auto overscroll-y-contain p-2"
            >
              <Command.Empty className="px-3 py-6 text-center text-sm text-ink-muted">
                {t("command.empty")}
              </Command.Empty>

              <Command.Group
                heading={t("command.groupPages")}
                className="px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {[
                  { href: "/", label: t("command.home") },
                  { href: "/work", label: t("command.work") },
                  { href: "/process", label: t("command.process") },
                  { href: "/notes", label: t("command.notes") },
                  { href: "/about", label: t("command.about") },
                  { href: "/contact", label: t("command.contact") },
                  { href: "/privacy", label: t("command.privacy") },
                  { href: "/imprint", label: t("command.imprint") },
                ].map((page) => (
                  <Command.Item
                    key={page.href}
                    onSelect={() => navigate(page.href)}
                    className={itemClass}
                  >
                    <span>{page.label}</span>
                    <span className="font-mono text-xs text-ink-muted">{page.href}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupProjects")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                {featuredProjects.map((project) => (
                  <Command.Item
                    key={project.slug}
                    value={`${project.name} ${project.stackSummary}`}
                    onSelect={() => navigate(`/work/${project.slug}`)}
                    className={itemClass}
                  >
                    <span>{project.name}</span>
                    <span className="font-mono text-xs text-ink-muted">/work/{project.slug}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading={t("command.groupActions")}
                className="mt-2 px-2 py-1 font-mono text-xs text-ink-muted"
              >
                <Command.Item onSelect={handleCopyEmail} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copyStatus === "copied"
                      ? t("command.emailCopied")
                      : copyStatus === "error"
                        ? t("command.copyFailed")
                        : t("command.copyEmail")}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{siteConfig.email}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => {
                    window.open(siteConfig.links.resumePdf, "_blank", "noopener,noreferrer");
                    setCommandOpen(false);
                  }}
                  className={itemClass}
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.openResume")}
                  </span>
                </Command.Item>
                <Command.Item onSelect={handleToggleTheme} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {theme === "dark"
                      ? t("command.toggleThemeLight")
                      : t("command.toggleThemeDark")}
                  </span>
                </Command.Item>
                <Command.Item onSelect={handleSwitchLocale} className={itemClass}>
                  <span className="inline-flex items-center gap-2">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("command.switchLocale")}
                  </span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { CommandPalette };
